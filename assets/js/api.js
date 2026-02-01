// ============================================================
// =================== 🔌 API MODULE ==========================
// ============================================================

const API = {
    
    // ============================================================
    // =================== ⚙️ CONFIGURATION =======================
    // ============================================================
    
    /**
     * 🔗 Google Apps Script Web App URL
     * This is your deployed Apps Script endpoint
     */
    BASE_URL: 'https://script.google.com/macros/s/AKfycbwGwjkrh0sYXfMd8dUFn0vlZAYU1jfUNftn2E1E9Ov7O0VYgcEWVKRBqhRHOnz8QJfhwg/exec',
    
    /**
     * Request timeout in milliseconds (30 seconds)
     */
    TIMEOUT: 30000,
    
    /**
     * Retry configuration
     */
    RETRY: {
        maxAttempts: 3,
        delayMs: 1000,
        backoffMultiplier: 2
    },
    
    /**
     * Session storage keys
     */
    STORAGE_KEYS: {
        SESSION_TOKEN: 'squidx_session_token',
        USER_DATA: 'squidx_user_data',
        MEMBER_DATA: 'squidx_member_data',
        SESSION_EXPIRY: 'squidx_session_expiry'
    },
    
    /**
     * Session duration in milliseconds (24 hours)
     */
    SESSION_DURATION: 24 * 60 * 60 * 1000,
    
    /**
     * Debug mode - set to true to log all requests/responses
     */
    DEBUG: false,
    
    // ============================================================
    // =================== 🔐 AUTHENTICATION ======================
    // ============================================================
    
    /**
     * Login with email and password
     * @param {string} email - User email
     * @param {string} password - User password
     * @returns {Promise<Object>} { success, user, member, sessionToken, expiresAt }
     */
    async login(email, password) {
        if (!email || !password) {
            return { 
                success: false, 
                error: 'Email and password are required',
                code: 'MISSING_CREDENTIALS'
            };
        }
        
        const result = await this.request('login', { 
            email: email.toLowerCase().trim(), 
            password 
        }, { retry: false });
        
        if (result.success) {
            // Store session data
            this._saveSession(result);
            this._log('info', 'Login successful:', result.user.email, '(' + result.user.role + ')');
        }
        
        return result;
    },
    
    /**
     * Logout - clear session data
     */
    logout() {
        this._clearSession();
        this._log('info', 'User logged out');
    },
    
    /**
     * Check if user is currently logged in with valid session
     * @returns {Promise<Object>} { isLoggedIn, user, member, needsReauth }
     */
    async checkAuth() {
        const sessionToken = this._getStoredValue(this.STORAGE_KEYS.SESSION_TOKEN);
        const userData = this._getStoredValue(this.STORAGE_KEYS.USER_DATA);
        const sessionExpiry = this._getStoredValue(this.STORAGE_KEYS.SESSION_EXPIRY);
        
        // No session data
        if (!sessionToken || !userData) {
            return { isLoggedIn: false, user: null, member: null, needsReauth: false };
        }
        
        // Check if session expired locally
        if (sessionExpiry && Date.now() > parseInt(sessionExpiry, 10)) {
            this._clearSession();
            return { isLoggedIn: false, user: null, member: null, needsReauth: true };
        }
        
        // Validate session with server
        const validationResult = await this.validateSession();
        
        if (validationResult.valid) {
            const memberData = this._getStoredValue(this.STORAGE_KEYS.MEMBER_DATA);
            return {
                isLoggedIn: true,
                user: userData,
                member: memberData,
                needsReauth: false
            };
        } else {
            this._clearSession();
            return { 
                isLoggedIn: false, 
                user: null, 
                member: null, 
                needsReauth: true,
                reason: validationResult.reason 
            };
        }
    },
    
    /**
     * Validate current session token with server
     * @returns {Promise<Object>} { success, valid, user, expiresAt }
     */
    async validateSession() {
        const sessionToken = this._getStoredValue(this.STORAGE_KEYS.SESSION_TOKEN);
        const userData = this._getStoredValue(this.STORAGE_KEYS.USER_DATA);
        
        if (!sessionToken || !userData) {
            return { success: true, valid: false, reason: 'No session' };
        }
        
        const result = await this.request('validateSession', {
            sessionToken,
            userId: userData.user_id
        }, { retry: false });
        
        if (result.success && result.valid) {
            // Update expiry time
            if (result.expiresAt) {
                localStorage.setItem(
                    this.STORAGE_KEYS.SESSION_EXPIRY, 
                    new Date(result.expiresAt).getTime().toString()
                );
            }
        }
        
        return result;
    },
    
    /**
     * Get current user data from session
     * @returns {Object|null} User data or null
     */
    getCurrentUser() {
        return this._getStoredValue(this.STORAGE_KEYS.USER_DATA);
    },
    
    /**
     * Get current member data from session (for member role)
     * @returns {Object|null} Member data or null
     */
    getCurrentMember() {
        return this._getStoredValue(this.STORAGE_KEYS.MEMBER_DATA);
    },
    
    /**
     * Get current user's role
     * @returns {string|null} Role ('admin', 'member', 'client') or null
     */
    getCurrentRole() {
        const user = this.getCurrentUser();
        return user ? user.role : null;
    },
    
    /**
     * Check if current user has specific role
     * @param {string|string[]} roles - Role(s) to check
     * @returns {boolean}
     */
    hasRole(roles) {
        const currentRole = this.getCurrentRole();
        if (!currentRole) return false;
        
        if (Array.isArray(roles)) {
            return roles.includes(currentRole);
        }
        return currentRole === roles;
    },
    
    /**
     * Check if current user is admin
     * @returns {boolean}
     */
    isAdmin() {
        return this.hasRole('admin');
    },
    
    /**
     * Check if current user is member
     * @returns {boolean}
     */
    isMember() {
        return this.hasRole('member');
    },
    
    /**
     * Check if current user is client
     * @returns {boolean}
     */
    isClient() {
        return this.hasRole('client');
    },
    
    /**
     * Save session data to localStorage
     * @private
     */
    _saveSession(loginResult) {
        try {
            localStorage.setItem(this.STORAGE_KEYS.SESSION_TOKEN, loginResult.sessionToken);
            localStorage.setItem(this.STORAGE_KEYS.USER_DATA, JSON.stringify(loginResult.user));
            
            if (loginResult.member) {
                localStorage.setItem(this.STORAGE_KEYS.MEMBER_DATA, JSON.stringify(loginResult.member));
            }
            
            const expiryTime = loginResult.expiresAt 
                ? new Date(loginResult.expiresAt).getTime()
                : Date.now() + this.SESSION_DURATION;
            localStorage.setItem(this.STORAGE_KEYS.SESSION_EXPIRY, expiryTime.toString());
            
        } catch (e) {
            console.error('Failed to save session:', e);
        }
    },
    
    /**
     * Clear session data from localStorage
     * @private
     */
    _clearSession() {
        try {
            localStorage.removeItem(this.STORAGE_KEYS.SESSION_TOKEN);
            localStorage.removeItem(this.STORAGE_KEYS.USER_DATA);
            localStorage.removeItem(this.STORAGE_KEYS.MEMBER_DATA);
            localStorage.removeItem(this.STORAGE_KEYS.SESSION_EXPIRY);
        } catch (e) {
            console.error('Failed to clear session:', e);
        }
    },
    
    /**
     * Get stored value from localStorage
     * @private
     */
    _getStoredValue(key) {
        try {
            const value = localStorage.getItem(key);
            if (!value) return null;
            
            // Try to parse as JSON
            try {
                return JSON.parse(value);
            } catch {
                return value;
            }
        } catch (e) {
            return null;
        }
    },
    
    // ============================================================
    // =================== 🔧 CORE REQUEST ========================
    // ============================================================
    
    /**
     * Make API request to Google Apps Script
     * @param {string} action - Action name
     * @param {Object} data - Request payload data
     * @param {Object} options - Request options
     * @returns {Promise<Object>} Response object
     */
    async request(action, data = {}, options = {}) {
        const { 
            timeout = this.TIMEOUT,
            retry = true,
            retryAttempt = 0,
            includeAuth = false
        } = options;
        
        // Check if URL is configured
        if (!this.isConfigured()) {
            this._log('warn', 'API URL not configured. Using demo mode.');
            return { 
                success: false, 
                error: 'API not configured', 
                demo: true 
            };
        }
        
        const requestId = this._generateRequestId();
        const startTime = performance.now();
        
        this._log('info', `[${requestId}] Request: ${action}`, data);
        
        try {
            // Create abort controller for timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), timeout);
            
            // Build request payload
            const payload = {
                action,
                ...data,
                timestamp: Date.now(),
                requestId
            };
            
            // Include auth data if requested
            if (includeAuth) {
                const user = this.getCurrentUser();
                const member = this.getCurrentMember();
                
                if (user) {
                    payload.userRole = user.role;
                    payload.userId = user.user_id;
                }
                
                if (member) {
                    payload.memberId = member.member_id;
                }
            }
            
            // Make the fetch request
            const response = await fetch(this.BASE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'text/plain',
                },
                body: JSON.stringify(payload),
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            // Check HTTP status
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            // Parse response
            const result = await response.json();
            
            const duration = Math.round(performance.now() - startTime);
            this._log('info', `[${requestId}] Response (${duration}ms):`, result);
            
            // Handle session expiry
            if (result.code === 'SESSION_EXPIRED' || result.code === 'INVALID_SESSION') {
                this._clearSession();
                if (typeof window.handleSessionExpired === 'function') {
                    window.handleSessionExpired();
                }
            }
            
            return result;
            
        } catch (error) {
            const duration = Math.round(performance.now() - startTime);
            this._log('error', `[${requestId}] Error (${duration}ms):`, error.message);
            
            // Handle abort/timeout
            if (error.name === 'AbortError') {
                const timeoutError = { 
                    success: false, 
                    error: 'Request timeout. Please check your connection and try again.',
                    code: 'TIMEOUT'
                };
                
                if (retry && retryAttempt < this.RETRY.maxAttempts) {
                    return this._retryRequest(action, data, options, retryAttempt);
                }
                
                return timeoutError;
            }
            
            // Handle network errors
            if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
                const networkError = { 
                    success: false, 
                    error: 'Network error. Please check your internet connection.',
                    code: 'NETWORK_ERROR'
                };
                
                if (retry && retryAttempt < this.RETRY.maxAttempts) {
                    return this._retryRequest(action, data, options, retryAttempt);
                }
                
                return networkError;
            }
            
            return { 
                success: false, 
                error: error.message || 'An unexpected error occurred.',
                code: 'UNKNOWN_ERROR'
            };
        }
    },
    
    /**
     * Retry a failed request with exponential backoff
     * @private
     */
    async _retryRequest(action, data, options, currentAttempt) {
        const nextAttempt = currentAttempt + 1;
        const delay = this.RETRY.delayMs * Math.pow(this.RETRY.backoffMultiplier, currentAttempt);
        
        this._log('warn', `Retrying request (attempt ${nextAttempt}/${this.RETRY.maxAttempts}) after ${delay}ms...`);
        
        await this._sleep(delay);
        
        return this.request(action, data, {
            ...options,
            retryAttempt: nextAttempt
        });
    },
    
    /**
     * Generate unique request ID for tracking
     * @private
     */
    _generateRequestId() {
        return 'req_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
    },
    
    /**
     * Sleep utility
     * @private
     */
    _sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    
    /**
     * Logging utility
     * @private
     */
    _log(level, ...args) {
        if (!this.DEBUG && level !== 'error') return;
        
        const timestamp = new Date().toISOString().substr(11, 12);
        const prefix = `[API ${timestamp}]`;
        
        switch (level) {
            case 'info':
                console.log(prefix, ...args);
                break;
            case 'warn':
                console.warn(prefix, ...args);
                break;
            case 'error':
                console.error(prefix, ...args);
                break;
            default:
                console.log(prefix, ...args);
        }
    },
    
    // ============================================================
    // =================== 📊 PROJECTS CRUD =======================
    // ============================================================
    
    /**
     * Get all projects (admin only)
     * @returns {Promise<Object>} { success, data, count }
     */
    async getProjects() {
        return await this.request('getProjects');
    },
    
    /**
     * Get single project by ID
     * @param {string} projectId - Project ID
     * @returns {Promise<Object>} { success, data }
     */
    async getProject(projectId) {
        if (!projectId) {
            return { success: false, error: 'Project ID is required' };
        }
        return await this.request('getProject', { id: projectId });
    },
    
    /**
     * Get projects for a specific member
     * @param {string} memberId - Member ID
     * @returns {Promise<Object>} { success, data, count }
     */
    async getProjectsForMember(memberId) {
        if (!memberId) {
            return { success: false, error: 'Member ID is required' };
        }
        return await this.request('getProjectsForMember', { member_id: memberId });
    },
    
    /**
     * Get project for client (read-only)
     * @param {string} projectId - Project ID linked to client
     * @returns {Promise<Object>} { success, data }
     */
    async getProjectForClient(projectId) {
        if (!projectId) {
            return { success: false, error: 'Project ID is required' };
        }
        return await this.request('getProjectForClient', { project_id: projectId });
    },
    
    /**
     * Save project (create or update)
     * Respects role-based permissions
     * @param {Object} project - Project data
     * @returns {Promise<Object>} { success, action, id, data }
     */
    async saveProject(project) {
        if (!project) {
            return { success: false, error: 'Project data is required' };
        }
        
        if (!project.id) {
            return { success: false, error: 'Project ID is required' };
        }
        
        const user = this.getCurrentUser();
        const member = this.getCurrentMember();
        
        // Client cannot save
        if (user && user.role === 'client') {
            return { success: false, error: 'Clients cannot modify projects', code: 'PERMISSION_DENIED' };
        }
        
        return await this.request('saveProject', {
            project,
            userRole: user ? user.role : 'admin',
            memberId: member ? member.member_id : null
        });
    },
    
    /**
     * Create a new project (admin only)
     * @param {Object} projectData - Project data (without ID)
     * @returns {Promise<Object>} { success, id }
     */
    async createProject(projectData) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can create projects', code: 'PERMISSION_DENIED' };
        }
        
        const project = {
            id: Util.generateId('p'),
            name: projectData.name || '',
            description: projectData.description || '',
            team_ids: projectData.team_ids || '',
            file_links: projectData.file_links || '',
            file_names: projectData.file_names || '',
            status: projectData.status || 'Active',
            start_date: projectData.start_date || Util.getToday(),
            deadline: projectData.deadline || '',
            status_changed_at: '',
            total_paused_ms: 0,
            client_mood: projectData.client_mood || 'Curious',
            urgency: projectData.urgency || 'Medium'
        };
        
        return await this.saveProject(project);
    },
    
    /**
     * Update an existing project
     * @param {string} projectId - Project ID
     * @param {Object} updates - Fields to update
     * @returns {Promise<Object>} { success }
     */
    async updateProject(projectId, updates) {
        if (!projectId) {
            return { success: false, error: 'Project ID is required' };
        }
        
        // Get existing project first
        const existingResult = await this.getProject(projectId);
        
        if (!existingResult.success) {
            return existingResult;
        }
        
        // Merge updates with existing data
        const updatedProject = {
            ...existingResult.data,
            ...updates,
            id: projectId
        };
        
        return await this.saveProject(updatedProject);
    },
    
    /**
     * Update project status with automatic pause handling
     * Available to admin and member
     * @param {string} projectId - Project ID
     * @param {string} newStatus - New status value
     * @returns {Promise<Object>} { success, data, deadlineExtended, newDeadline }
     */
    async updateProjectStatus(projectId, newStatus) {
        if (!projectId || !newStatus) {
            return { success: false, error: 'Project ID and status are required' };
        }
        
        // Check permissions
        if (this.isClient()) {
            return { success: false, error: 'Clients cannot change status', code: 'PERMISSION_DENIED' };
        }
        
        // Get current project to pass previous status
        const currentResult = await this.getProject(projectId);
        if (!currentResult.success) {
            return currentResult;
        }
        
        return await this.request('updateProjectStatus', {
            id: projectId,
            status: newStatus,
            previousStatus: currentResult.data.status
        });
    },
    
    /**
     * Add file to project
     * Available to admin and member
     * @param {string} projectId - Project ID
     * @param {string} fileName - File name
     * @param {string} fileLink - File URL
     * @returns {Promise<Object>} { success }
     */
    async addProjectFile(projectId, fileName, fileLink) {
        if (!projectId || !fileName || !fileLink) {
            return { success: false, error: 'Project ID, file name, and file link are required' };
        }
        
        // Check permissions
        if (this.isClient()) {
            return { success: false, error: 'Clients cannot add files', code: 'PERMISSION_DENIED' };
        }
        
        return await this.request('addProjectFile', {
            id: projectId,
            fileName,
            fileLink: Util.sanitizeUrl(fileLink)
        });
    },
    
    /**
     * Remove file from project (admin only)
     * @param {string} projectId - Project ID
     * @param {number} fileIndex - Index of file to remove
     * @returns {Promise<Object>} { success }
     */
    async removeProjectFile(projectId, fileIndex) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can remove files', code: 'PERMISSION_DENIED' };
        }
        
        // Get current project
        const currentResult = await this.getProject(projectId);
        if (!currentResult.success) {
            return currentResult;
        }
        
        const project = currentResult.data;
        const files = Util.mapFilesToArray(project.file_links, project.file_names);
        
        if (fileIndex < 0 || fileIndex >= files.length) {
            return { success: false, error: 'Invalid file index' };
        }
        
        files.splice(fileIndex, 1);
        
        const { links, names } = Util.mapArrayToFiles(files);
        
        return await this.updateProject(projectId, {
            file_links: links,
            file_names: names
        });
    },
    
    /**
     * Delete project by ID (admin only)
     * @param {string} projectId - Project ID to delete
     * @returns {Promise<Object>} { success }
     */
    async deleteProject(projectId) {
        if (!projectId) {
            return { success: false, error: 'Project ID is required' };
        }
        
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can delete projects', code: 'PERMISSION_DENIED' };
        }
        
        return await this.request('deleteProject', { id: projectId });
    },
    
    /**
     * Add team member to project (admin only)
     * @param {string} projectId - Project ID
     * @param {string} memberId - Member ID to add
     * @returns {Promise<Object>} { success }
     */
    async addTeamMember(projectId, memberId) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can manage team members', code: 'PERMISSION_DENIED' };
        }
        
        const currentResult = await this.getProject(projectId);
        if (!currentResult.success) {
            return currentResult;
        }
        
        const project = currentResult.data;
        const teamIds = Util.splitIds(project.team_ids);
        
        if (teamIds.includes(memberId)) {
            return { success: false, error: 'Member already assigned to this project' };
        }
        
        teamIds.push(memberId);
        
        return await this.updateProject(projectId, {
            team_ids: Util.joinIds(teamIds)
        });
    },
    
    /**
     * Remove team member from project (admin only)
     * @param {string} projectId - Project ID
     * @param {string} memberId - Member ID to remove
     * @returns {Promise<Object>} { success }
     */
    async removeTeamMember(projectId, memberId) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can manage team members', code: 'PERMISSION_DENIED' };
        }
        
        const currentResult = await this.getProject(projectId);
        if (!currentResult.success) {
            return currentResult;
        }
        
        const project = currentResult.data;
        const teamIds = Util.splitIds(project.team_ids);
        const index = teamIds.indexOf(memberId);
        
        if (index === -1) {
            return { success: false, error: 'Member not found in project' };
        }
        
        teamIds.splice(index, 1);
        
        return await this.updateProject(projectId, {
            team_ids: Util.joinIds(teamIds)
        });
    },
    
    // ============================================================
    // =================== 👥 MEMBERS CRUD ========================
    // ============================================================
    
    /**
     * Get all members
     * @returns {Promise<Object>} { success, data, count }
     */
    async getMembers() {
        return await this.request('getMembers');
    },
    
    /**
     * Get single member by ID
     * @param {string} memberId - Member ID
     * @returns {Promise<Object>} { success, data }
     */
    async getMember(memberId) {
        if (!memberId) {
            return { success: false, error: 'Member ID is required' };
        }
        return await this.request('getMember', { member_id: memberId });
    },
    
    /**
     * Get member by email (case-insensitive)
     * @param {string} email - Member email
     * @returns {Promise<Object>} { success, data }
     */
    async getMemberByEmail(email) {
        if (!email) {
            return { success: false, error: 'Email is required' };
        }
        return await this.request('getMemberByEmail', { email: email.toLowerCase().trim() });
    },
    
    /**
     * Save member (admin only)
     * @param {Object} member - Member data
     * @returns {Promise<Object>} { success, action, member_id }
     */
    async saveMember(member) {
        if (!member) {
            return { success: false, error: 'Member data is required' };
        }
        
        if (!member.member_id) {
            return { success: false, error: 'Member ID is required' };
        }
        
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can manage members', code: 'PERMISSION_DENIED' };
        }
        
        return await this.request('saveMember', { member });
    },
    
    /**
     * Create a new member (admin only)
     * @param {Object} memberData - Member data (without ID)
     * @returns {Promise<Object>} { success, member_id }
     */
    async createMember(memberData) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can create members', code: 'PERMISSION_DENIED' };
        }
        
        const member = {
            member_id: Util.generateId('m'),
            name: memberData.name || '',
            email: memberData.email ? memberData.email.toLowerCase().trim() : '',
            role: memberData.role || '',
            avatar_url: memberData.avatar_url || '',
            status: memberData.status || 'Available'
        };
        
        return await this.saveMember(member);
    },
    
    /**
     * Update an existing member (admin only)
     * @param {string} memberId - Member ID
     * @param {Object} updates - Fields to update
     * @returns {Promise<Object>} { success }
     */
    async updateMember(memberId, updates) {
        if (!memberId) {
            return { success: false, error: 'Member ID is required' };
        }
        
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can update members', code: 'PERMISSION_DENIED' };
        }
        
        // Get existing member first
        const existingResult = await this.getMember(memberId);
        
        if (!existingResult.success) {
            return existingResult;
        }
        
        // Merge updates
        const updatedMember = {
            ...existingResult.data,
            ...updates,
            member_id: memberId
        };
        
        return await this.saveMember(updatedMember);
    },
    
    /**
     * Delete member by ID (admin only)
     * @param {string} memberId - Member ID to delete
     * @returns {Promise<Object>} { success }
     */
    async deleteMember(memberId) {
        if (!memberId) {
            return { success: false, error: 'Member ID is required' };
        }
        
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can delete members', code: 'PERMISSION_DENIED' };
        }
        
        return await this.request('deleteMember', { member_id: memberId });
    },
    
    // ============================================================
    // =================== 👤 USERS (READ ONLY) ===================
    // ============================================================
    
    /**
     * Get all users (admin only - for reference, managed via sheet)
     * @returns {Promise<Object>} { success, data, count }
     */
    async getUsers() {
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can view users', code: 'PERMISSION_DENIED' };
        }
        return await this.request('getUsers');
    },
    
    /**
     * Get user by ID (admin only)
     * @param {string} userId - User ID
     * @returns {Promise<Object>} { success, data }
     */
    async getUser(userId) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can view users', code: 'PERMISSION_DENIED' };
        }
        return await this.request('getUser', { user_id: userId });
    },
    
    // ============================================================
    // =================== 📦 BATCH OPERATIONS ====================
    // ============================================================
    
    /**
     * Get all data based on current user's role
     * - Admin: All projects and members
     * - Member: Only assigned projects, all members
     * - Client: Only linked project, only project team members
     * @returns {Promise<Object>} { success, projects, members }
     */
    async getAllData() {
        const user = this.getCurrentUser();
        
        if (!user) {
            // Not logged in, try to get all (will fail with auth error)
            return await this.request('getAllData');
        }
        
        const member = this.getCurrentMember();
        
        return await this.request('getAllDataForRole', {
            role: user.role,
            memberId: member ? member.member_id : null,
            linkedProjectId: user.linked_project_id || null
        });
    },
    
    /**
     * Get all data for admin (all projects and members)
     * @returns {Promise<Object>} { success, projects, members }
     */
    async getAllDataAdmin() {
        if (!this.isAdmin()) {
            return { success: false, error: 'Admin access required', code: 'PERMISSION_DENIED' };
        }
        return await this.request('getAllData');
    },
    
    /**
     * Get data for member (assigned projects only)
     * @returns {Promise<Object>} { success, projects, members }
     */
    async getAllDataMember() {
        const member = this.getCurrentMember();
        
        if (!member) {
            return { success: false, error: 'Member data not found', code: 'NO_MEMBER_DATA' };
        }
        
        return await this.request('getAllDataForRole', {
            role: 'member',
            memberId: member.member_id,
            linkedProjectId: null
        });
    },
    
    /**
     * Get data for client (linked project only)
     * @returns {Promise<Object>} { success, projects, members }
     */
    async getAllDataClient() {
        const user = this.getCurrentUser();
        
        if (!user || !user.linked_project_id) {
            return { success: false, error: 'No linked project', code: 'NO_LINKED_PROJECT' };
        }
        
        return await this.request('getAllDataForRole', {
            role: 'client',
            memberId: null,
            linkedProjectId: user.linked_project_id
        });
    },
    
    /**
     * Bulk update projects (admin only)
     * @param {Array} projects - Array of project objects
     * @returns {Promise<Object>} { success, created, updated, errors }
     */
    async bulkUpdateProjects(projects) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Admin access required', code: 'PERMISSION_DENIED' };
        }
        
        if (!Array.isArray(projects)) {
            return { success: false, error: 'Projects must be an array' };
        }
        
        if (projects.length === 0) {
            return { success: true, created: 0, updated: 0, errors: [] };
        }
        
        return await this.request('bulkUpdateProjects', { projects });
    },
    
    /**
     * Bulk update members (admin only)
     * @param {Array} members - Array of member objects
     * @returns {Promise<Object>} { success, created, updated, errors }
     */
    async bulkUpdateMembers(members) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Admin access required', code: 'PERMISSION_DENIED' };
        }
        
        if (!Array.isArray(members)) {
            return { success: false, error: 'Members must be an array' };
        }
        
        if (members.length === 0) {
            return { success: true, created: 0, updated: 0, errors: [] };
        }
        
        return await this.request('bulkUpdateMembers', { members });
    },
    
    // ============================================================
    // =================== 🏥 HEALTH & UTILITY ====================
    // ============================================================
    
    /**
     * Check if API is reachable
     * @returns {Promise<boolean>}
     */
    async healthCheck() {
        try {
            const result = await this.request('ping', {}, { 
                timeout: 10000,
                retry: false 
            });
            return result.success === true;
        } catch {
            return false;
        }
    },
    
    /**
     * Get API schema information
     * @returns {Promise<Object>}
     */
    async getSchema() {
        return await this.request('getSchema');
    },
    
    /**
     * Check if API URL is configured
     * @returns {boolean}
     */
    isConfigured() {
        return this.BASE_URL && 
               this.BASE_URL !== 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL' &&
               this.BASE_URL.startsWith('https://script.google.com');
    },
    
    /**
     * Set API URL dynamically
     * @param {string} url - Google Apps Script Web App URL
     * @returns {boolean}
     */
    setUrl(url) {
        if (url && typeof url === 'string' && url.startsWith('https://')) {
            this.BASE_URL = url.trim();
            this._log('info', 'API URL updated:', this.BASE_URL);
            return true;
        }
        this._log('warn', 'Invalid API URL:', url);
        return false;
    },
    
    /**
     * Enable/disable debug mode
     * @param {boolean} enabled
     */
    setDebug(enabled) {
        this.DEBUG = !!enabled;
        this._log('info', `Debug mode ${this.DEBUG ? 'enabled' : 'disabled'}`);
    },
    
    /**
     * Get API configuration info
     * @returns {Object}
     */
    getConfig() {
        return {
            baseUrl: this.BASE_URL,
            isConfigured: this.isConfigured(),
            timeout: this.TIMEOUT,
            retryConfig: this.RETRY,
            debugMode: this.DEBUG,
            currentUser: this.getCurrentUser(),
            currentRole: this.getCurrentRole(),
            isAuthenticated: !!this.getCurrentUser()
        };
    },
    
    // ============================================================
    // =================== 🔒 PERMISSION HELPERS ==================
    // ============================================================
    
    /**
     * Check if current user can edit a specific project
     * @param {Object} project - Project object
     * @returns {boolean}
     */
    canEditProject(project) {
        const role = this.getCurrentRole();
        
        if (role === 'admin') return true;
        if (role === 'client') return false;
        
        if (role === 'member') {
            const member = this.getCurrentMember();
            if (!member || !project) return false;
            
            const teamIds = Util.splitIds(project.team_ids);
            return teamIds.includes(member.member_id);
        }
        
        return false;
    },
    
    /**
     * Check if current user can change project status
     * @param {Object} project - Project object
     * @returns {boolean}
     */
    canChangeStatus(project) {
        // Admin and member can change status (if assigned)
        return this.canEditProject(project);
    },
    
    /**
     * Check if current user can add files to project
     * @param {Object} project - Project object
     * @returns {boolean}
     */
    canAddFiles(project) {
        // Admin and member can add files (if assigned)
        return this.canEditProject(project);
    },
    
    /**
     * Check if current user can edit all project fields (admin only)
     * @returns {boolean}
     */
    canEditAllFields() {
        return this.isAdmin();
    },
    
    /**
     * Check if current user can delete projects
     * @returns {boolean}
     */
    canDeleteProjects() {
        return this.isAdmin();
    },
    
    /**
     * Check if current user can manage team members
     * @returns {boolean}
     */
    canManageTeam() {
        return this.isAdmin();
    },
    
    /**
     * Check if current user can manage members
     * @returns {boolean}
     */
    canManageMembers() {
        return this.isAdmin();
    },
    
    /**
     * Get allowed actions for current user on a project
     * @param {Object} project - Project object
     * @returns {Object} { canView, canEditStatus, canEditAll, canAddFiles, canDelete, canManageTeam }
     */
    getProjectPermissions(project) {
        const role = this.getCurrentRole();
        const canEdit = this.canEditProject(project);
        
        return {
            canView: true,
            canEditStatus: canEdit,
            canEditAll: this.isAdmin(),
            canAddFiles: canEdit,
            canDelete: this.isAdmin(),
            canManageTeam: this.isAdmin()
        };
    },
    
    // ============================================================
    // =================== 🧪 TESTING HELPERS =====================
    // ============================================================
    
    /**
     * Test API connection and authentication
     * @returns {Promise<Object>}
     */
    async runDiagnostics() {
        const results = {
            timestamp: new Date().toISOString(),
            configured: this.isConfigured(),
            authenticated: !!this.getCurrentUser(),
            currentRole: this.getCurrentRole(),
            tests: []
        };
        
        // Test 1: Health check
        const healthStart = performance.now();
        const healthResult = await this.healthCheck();
        results.tests.push({
            name: 'Health Check',
            passed: healthResult,
            duration: Math.round(performance.now() - healthStart)
        });
        
        if (!healthResult) {
            results.allPassed = false;
            results.message = 'API health check failed.';
            return results;
        }
        
        // Test 2: Session validation (if logged in)
        if (this.getCurrentUser()) {
            const sessionStart = performance.now();
            const sessionResult = await this.validateSession();
            results.tests.push({
                name: 'Session Validation',
                passed: sessionResult.valid,
                duration: Math.round(performance.now() - sessionStart)
            });
        }
        
        // Test 3: Get Data (role-based)
        const dataStart = performance.now();
        const dataResult = await this.getAllData();
        results.tests.push({
            name: 'Get All Data',
            passed: dataResult.success,
            duration: Math.round(performance.now() - dataStart),
            projectCount: dataResult.projectCount || 0,
            memberCount: dataResult.memberCount || 0
        });
        
        // Summary
        results.allPassed = results.tests.every(t => t.passed);
        results.totalDuration = results.tests.reduce((sum, t) => sum + t.duration, 0);
        results.message = results.allPassed 
            ? 'All tests passed!' 
            : 'Some tests failed.';
        
        this._log('info', 'Diagnostics complete:', results);
        
        return results;
    }
};

// ============================================================
// =================== 🔄 OFFLINE SUPPORT =====================
// ============================================================

/**
 * Offline queue for storing requests when offline
 */
const OfflineQueue = {
    STORAGE_KEY: 'squidx_offline_queue',
    
    /**
     * Add request to offline queue
     */
    add(action, data) {
        const queue = this.getQueue();
        queue.push({
            action,
            data,
            timestamp: Date.now(),
            id: Util.generateId('offline')
        });
        this.saveQueue(queue);
        console.log('[Offline] Request queued:', action);
    },
    
    /**
     * Get current queue
     */
    getQueue() {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    },
    
    /**
     * Save queue to storage
     */
    saveQueue(queue) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(queue));
        } catch (e) {
            console.error('Failed to save offline queue:', e);
        }
    },
    
    /**
     * Clear the queue
     */
    clear() {
        try {
            localStorage.removeItem(this.STORAGE_KEY);
        } catch (e) {
            console.error('Failed to clear offline queue:', e);
        }
    },
    
    /**
     * Process all queued requests
     */
    async processQueue() {
        const queue = this.getQueue();
        
        if (queue.length === 0) {
            return { processed: 0, success: 0, failed: 0 };
        }
        
        console.log(`[Offline] Processing ${queue.length} queued requests...`);
        
        let success = 0;
        let failed = 0;
        const failedItems = [];
        
        for (const item of queue) {
            try {
                const result = await API.request(item.action, item.data, { retry: false });
                if (result.success) {
                    success++;
                } else {
                    failed++;
                    failedItems.push(item);
                }
            } catch {
                failed++;
                failedItems.push(item);
            }
        }
        
        this.saveQueue(failedItems);
        
        console.log(`[Offline] Processed: ${success} success, ${failed} failed`);
        
        return {
            processed: queue.length,
            success,
            failed
        };
    },
    
    /**
     * Get queue size
     */
    size() {
        return this.getQueue().length;
    }
};

// ============================================================
// =================== 🌐 ONLINE/OFFLINE LISTENERS ============
// ============================================================

/**
 * Set up online/offline event listeners
 */
function setupConnectionListeners() {
    window.addEventListener('online', async () => {
        console.log('[Network] Connection restored');
        
        if (OfflineQueue.size() > 0) {
            const results = await OfflineQueue.processQueue();
            
            if (results.success > 0 && typeof window.showToast === 'function') {
                window.showToast(`Synced ${results.success} offline changes`, 'success');
            }
        }
    });
    
    window.addEventListener('offline', () => {
        console.log('[Network] Connection lost');
        
        if (typeof window.showToast === 'function') {
            window.showToast('You are offline. Changes will be synced when connection is restored.', 'warning');
        }
    });
}

// Initialize connection listeners
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupConnectionListeners);
} else {
    setupConnectionListeners();
}

// ============================================================
// =================== 🌍 GLOBAL EXPORTS ======================
// ============================================================

window.API = API;
window.OfflineQueue = OfflineQueue;