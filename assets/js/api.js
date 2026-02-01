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
<<<<<<< HEAD
    BASE_URL: 'https://script.google.com/macros/s/AKfycbwGwjkrh0sYXfMd8dUFn0vlZAYU1jfUNftn2E1E9Ov7O0VYgcEWVKRBqhRHOnz8QJfhwg/exec',
=======
    BASE_URL: 'https://script.google.com/macros/s/AKfycbxk14O9nbP2dq5GGyFdr6lXvXYsyyN0tvmWv7YfnmY7ODr0S-vMU_mKfxRMsmUieeg/exec',
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    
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
<<<<<<< HEAD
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
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * Debug mode - set to true to log all requests/responses
     */
    DEBUG: false,
    
    // ============================================================
<<<<<<< HEAD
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
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // =================== 🔧 CORE REQUEST ========================
    // ============================================================
    
    /**
     * Make API request to Google Apps Script
<<<<<<< HEAD
     * @param {string} action - Action name
     * @param {Object} data - Request payload data
     * @param {Object} options - Request options
     * @returns {Promise<Object>} Response object
=======
     * @param {string} action - Action name (e.g., 'getProjects', 'saveProject')
     * @param {Object} data - Request payload data
     * @param {Object} options - Request options
     * @returns {Promise<Object>} Response object { success: boolean, data?: any, error?: string }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async request(action, data = {}, options = {}) {
        const { 
            timeout = this.TIMEOUT,
            retry = true,
<<<<<<< HEAD
            retryAttempt = 0,
            includeAuth = false
=======
            retryAttempt = 0
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
            
<<<<<<< HEAD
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
            
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
            
<<<<<<< HEAD
            // Handle session expiry
            if (result.code === 'SESSION_EXPIRED' || result.code === 'INVALID_SESSION') {
                this._clearSession();
                if (typeof window.handleSessionExpired === 'function') {
                    window.handleSessionExpired();
                }
            }
            
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
                
<<<<<<< HEAD
=======
                // Retry on timeout if enabled
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
                
<<<<<<< HEAD
=======
                // Retry on network error if enabled
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
                if (retry && retryAttempt < this.RETRY.maxAttempts) {
                    return this._retryRequest(action, data, options, retryAttempt);
                }
                
                return networkError;
            }
            
<<<<<<< HEAD
=======
            // Return generic error
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
        return 'req_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
=======
        return `req_${Date.now().toString(36)}_${Math.random().toString(36).substr(2, 5)}`;
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
     * Get all projects (admin only)
     * @returns {Promise<Object>} { success, data, count }
=======
     * Get all projects
     * @returns {Promise<Object>} { success: boolean, data: Array, count: number }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async getProjects() {
        return await this.request('getProjects');
    },
    
    /**
     * Get single project by ID
     * @param {string} projectId - Project ID
<<<<<<< HEAD
     * @returns {Promise<Object>} { success, data }
=======
     * @returns {Promise<Object>} { success: boolean, data: Object }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async getProject(projectId) {
        if (!projectId) {
            return { success: false, error: 'Project ID is required' };
        }
        return await this.request('getProject', { id: projectId });
    },
    
    /**
<<<<<<< HEAD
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
=======
     * Save project (create or update based on ID existence in sheet)
     * @param {Object} project - Project data object
     * @returns {Promise<Object>} { success: boolean, action: 'created'|'updated', id: string }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async saveProject(project) {
        if (!project) {
            return { success: false, error: 'Project data is required' };
        }
        
        if (!project.id) {
            return { success: false, error: 'Project ID is required' };
        }
        
<<<<<<< HEAD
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
        
=======
        if (!project.name || project.name.trim() === '') {
            return { success: false, error: 'Project name is required' };
        }
        
        // Validate date range
        if (project.start_date && project.deadline) {
            if (!Util.validateDateRange(project.start_date, project.deadline)) {
                return { success: false, error: 'Start date cannot be after deadline' };
            }
        }
        
        return await this.request('saveProject', { project });
    },
    
    /**
     * Create a new project
     * @param {Object} projectData - Project data (without ID)
     * @returns {Promise<Object>} { success: boolean, id: string }
     */
    async createProject(projectData) {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
            total_paused_ms: 0,
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
            client_mood: projectData.client_mood || 'Curious',
            urgency: projectData.urgency || 'Medium'
        };
        
        return await this.saveProject(project);
    },
    
    /**
     * Update an existing project
     * @param {string} projectId - Project ID
     * @param {Object} updates - Fields to update
<<<<<<< HEAD
     * @returns {Promise<Object>} { success }
=======
     * @returns {Promise<Object>} { success: boolean }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
            id: projectId
=======
            id: projectId // Ensure ID is not overwritten
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        };
        
        return await this.saveProject(updatedProject);
    },
    
    /**
<<<<<<< HEAD
     * Update project status with automatic pause handling
     * Available to admin and member
     * @param {string} projectId - Project ID
     * @param {string} newStatus - New status value
     * @returns {Promise<Object>} { success, data, deadlineExtended, newDeadline }
     */
    async updateProjectStatus(projectId, newStatus) {
=======
     * Update project status with automatic status_changed_at timestamp
     * @param {string} projectId - Project ID
     * @param {string} newStatus - New status value
     * @param {Object} currentProject - Current project data (optional, for calculating pause duration)
     * @returns {Promise<Object>} { success: boolean }
     */
    async updateProjectStatus(projectId, newStatus, currentProject = null) {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        if (!projectId || !newStatus) {
            return { success: false, error: 'Project ID and status are required' };
        }
        
<<<<<<< HEAD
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
=======
        const updates = {
            status: newStatus,
            status_changed_at: new Date().toISOString()
        };
        
        // If resuming from "On Hold", extend the deadline
        if (currentProject && currentProject.status === 'On Hold' && newStatus === 'Active') {
            const pausedAt = currentProject.status_changed_at;
            if (pausedAt) {
                const pauseDuration = Util.calculateCurrentPauseDuration(pausedAt);
                const extendedDeadline = Util.calculateExtendedDeadline(
                    currentProject.deadline, 
                    pauseDuration
                );
                updates.deadline = extendedDeadline;
            }
        }
        
        return await this.updateProject(projectId, updates);
    },
    
    /**
     * Delete project by ID
     * @param {string} projectId - Project ID to delete
     * @returns {Promise<Object>} { success: boolean }
     */
    async deleteProject(projectId) {
        if (!projectId) {
            return { success: false, error: 'Project ID is required' };
        }
        return await this.request('deleteProject', { id: projectId });
    },
    
    /**
     * Add team member to project
     * @param {string} projectId - Project ID
     * @param {string} memberId - Member ID to add
     * @param {Object} currentProject - Current project data
     * @returns {Promise<Object>} { success: boolean }
     */
    async addTeamMember(projectId, memberId, currentProject) {
        if (!projectId || !memberId) {
            return { success: false, error: 'Project ID and Member ID are required' };
        }
        
        const teamIds = Util.splitIds(currentProject.team_ids || '');
        
        if (teamIds.includes(memberId)) {
            return { success: false, error: 'Member already assigned to this project' };
        }
        
        teamIds.push(memberId);
        
        return await this.updateProject(projectId, {
            team_ids: Util.joinIds(teamIds)
        });
    },
    
    /**
     * Remove team member from project
     * @param {string} projectId - Project ID
     * @param {string} memberId - Member ID to remove
     * @param {Object} currentProject - Current project data
     * @returns {Promise<Object>} { success: boolean }
     */
    async removeTeamMember(projectId, memberId, currentProject) {
        if (!projectId || !memberId) {
            return { success: false, error: 'Project ID and Member ID are required' };
        }
        
        const teamIds = Util.splitIds(currentProject.team_ids || '');
        const index = teamIds.indexOf(memberId);
        
        if (index === -1) {
            return { success: false, error: 'Member not found in project' };
        }
        
        teamIds.splice(index, 1);
        
        return await this.updateProject(projectId, {
            team_ids: Util.joinIds(teamIds)
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        });
    },
    
    /**
     * Add file to project
<<<<<<< HEAD
     * Available to admin and member
     * @param {string} projectId - Project ID
     * @param {string} fileName - File name
     * @param {string} fileLink - File URL
     * @returns {Promise<Object>} { success }
     */
    async addProjectFile(projectId, fileName, fileLink) {
=======
     * @param {string} projectId - Project ID
     * @param {string} fileName - File name
     * @param {string} fileLink - File URL
     * @param {Object} currentProject - Current project data
     * @returns {Promise<Object>} { success: boolean }
     */
    async addFile(projectId, fileName, fileLink, currentProject) {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        if (!projectId || !fileName || !fileLink) {
            return { success: false, error: 'Project ID, file name, and file link are required' };
        }
        
<<<<<<< HEAD
        // Check permissions
        if (this.isClient()) {
            return { success: false, error: 'Clients cannot add files', code: 'PERMISSION_DENIED' };
        }
        
        return await this.request('addProjectFile', {
            id: projectId,
            fileName,
            fileLink: Util.sanitizeUrl(fileLink)
=======
        const files = Util.mapFilesToArray(
            currentProject.file_links || '', 
            currentProject.file_names || ''
        );
        
        files.push({ name: fileName, link: fileLink });
        
        const { links, names } = Util.mapArrayToFiles(files);
        
        return await this.updateProject(projectId, {
            file_links: links,
            file_names: names
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        });
    },
    
    /**
<<<<<<< HEAD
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
=======
     * Remove file from project
     * @param {string} projectId - Project ID
     * @param {number} fileIndex - Index of file to remove
     * @param {Object} currentProject - Current project data
     * @returns {Promise<Object>} { success: boolean }
     */
    async removeFile(projectId, fileIndex, currentProject) {
        if (!projectId || fileIndex === undefined) {
            return { success: false, error: 'Project ID and file index are required' };
        }
        
        const files = Util.mapFilesToArray(
            currentProject.file_links || '', 
            currentProject.file_names || ''
        );
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        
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
    
<<<<<<< HEAD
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
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // ============================================================
    // =================== 👥 MEMBERS CRUD ========================
    // ============================================================
    
    /**
     * Get all members
<<<<<<< HEAD
     * @returns {Promise<Object>} { success, data, count }
=======
     * @returns {Promise<Object>} { success: boolean, data: Array, count: number }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async getMembers() {
        return await this.request('getMembers');
    },
    
    /**
     * Get single member by ID
     * @param {string} memberId - Member ID
<<<<<<< HEAD
     * @returns {Promise<Object>} { success, data }
=======
     * @returns {Promise<Object>} { success: boolean, data: Object }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async getMember(memberId) {
        if (!memberId) {
            return { success: false, error: 'Member ID is required' };
        }
        return await this.request('getMember', { member_id: memberId });
    },
    
    /**
<<<<<<< HEAD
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
=======
     * Save member (create or update based on ID existence in sheet)
     * @param {Object} member - Member data object
     * @returns {Promise<Object>} { success: boolean, action: 'created'|'updated', member_id: string }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async saveMember(member) {
        if (!member) {
            return { success: false, error: 'Member data is required' };
        }
        
        if (!member.member_id) {
            return { success: false, error: 'Member ID is required' };
        }
        
<<<<<<< HEAD
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can manage members', code: 'PERMISSION_DENIED' };
=======
        if (!member.name || member.name.trim() === '') {
            return { success: false, error: 'Member name is required' };
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        }
        
        return await this.request('saveMember', { member });
    },
    
    /**
<<<<<<< HEAD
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
=======
     * Create a new member
     * @param {Object} memberData - Member data (without ID)
     * @returns {Promise<Object>} { success: boolean, member_id: string }
     */
    async createMember(memberData) {
        const member = {
            member_id: Util.generateId('m'),
            name: memberData.name || '',
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
            role: memberData.role || '',
            avatar_url: memberData.avatar_url || '',
            status: memberData.status || 'Available'
        };
        
        return await this.saveMember(member);
    },
    
    /**
<<<<<<< HEAD
     * Update an existing member (admin only)
     * @param {string} memberId - Member ID
     * @param {Object} updates - Fields to update
     * @returns {Promise<Object>} { success }
=======
     * Update an existing member
     * @param {string} memberId - Member ID
     * @param {Object} updates - Fields to update
     * @returns {Promise<Object>} { success: boolean }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async updateMember(memberId, updates) {
        if (!memberId) {
            return { success: false, error: 'Member ID is required' };
        }
        
<<<<<<< HEAD
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can update members', code: 'PERMISSION_DENIED' };
        }
        
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        // Get existing member first
        const existingResult = await this.getMember(memberId);
        
        if (!existingResult.success) {
            return existingResult;
        }
        
<<<<<<< HEAD
        // Merge updates
        const updatedMember = {
            ...existingResult.data,
            ...updates,
            member_id: memberId
=======
        // Merge updates with existing data
        const updatedMember = {
            ...existingResult.data,
            ...updates,
            member_id: memberId // Ensure ID is not overwritten
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        };
        
        return await this.saveMember(updatedMember);
    },
    
    /**
<<<<<<< HEAD
     * Delete member by ID (admin only)
     * @param {string} memberId - Member ID to delete
     * @returns {Promise<Object>} { success }
=======
     * Delete member by ID
     * @param {string} memberId - Member ID to delete
     * @returns {Promise<Object>} { success: boolean }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async deleteMember(memberId) {
        if (!memberId) {
            return { success: false, error: 'Member ID is required' };
        }
<<<<<<< HEAD
        
        if (!this.isAdmin()) {
            return { success: false, error: 'Only admins can delete members', code: 'PERMISSION_DENIED' };
        }
        
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        return await this.request('deleteMember', { member_id: memberId });
    },
    
    // ============================================================
<<<<<<< HEAD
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
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // =================== 📦 BATCH OPERATIONS ====================
    // ============================================================
    
    /**
<<<<<<< HEAD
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
        
=======
     * Get all data (projects and members) in one request
     * Optimized for initial app load
     * @returns {Promise<Object>} { success: boolean, projects: Array, members: Array }
     */
    async getAllData() {
        const result = await this.request('getAllData');
        
        if (result.success) {
            return {
                success: true,
                projects: result.projects || [],
                members: result.members || [],
                projectCount: result.projectCount || (result.projects?.length || 0),
                memberCount: result.memberCount || (result.members?.length || 0),
                timestamp: result.timestamp || new Date().toISOString()
            };
        }
        
        return result;
    },
    
    /**
     * Bulk update projects
     * @param {Array} projects - Array of project objects
     * @returns {Promise<Object>} { success: boolean, created: number, updated: number, errors: Array }
     */
    async bulkUpdateProjects(projects) {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        if (!Array.isArray(projects)) {
            return { success: false, error: 'Projects must be an array' };
        }
        
        if (projects.length === 0) {
            return { success: true, created: 0, updated: 0, errors: [] };
        }
        
        return await this.request('bulkUpdateProjects', { projects });
    },
    
    /**
<<<<<<< HEAD
     * Bulk update members (admin only)
     * @param {Array} members - Array of member objects
     * @returns {Promise<Object>} { success, created, updated, errors }
     */
    async bulkUpdateMembers(members) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Admin access required', code: 'PERMISSION_DENIED' };
        }
        
=======
     * Bulk update members
     * @param {Array} members - Array of member objects
     * @returns {Promise<Object>} { success: boolean, created: number, updated: number, errors: Array }
     */
    async bulkUpdateMembers(members) {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        if (!Array.isArray(members)) {
            return { success: false, error: 'Members must be an array' };
        }
        
        if (members.length === 0) {
            return { success: true, created: 0, updated: 0, errors: [] };
        }
        
        return await this.request('bulkUpdateMembers', { members });
    },
    
<<<<<<< HEAD
=======
    /**
     * Fetch projects and members in parallel
     * Alternative to getAllData if that endpoint is not available
     * @returns {Promise<Object>} { success: boolean, projects: Array, members: Array }
     */
    async fetchAllDataParallel() {
        try {
            const [projectsResult, membersResult] = await Promise.all([
                this.getProjects(),
                this.getMembers()
            ]);
            
            return {
                success: projectsResult.success && membersResult.success,
                projects: projectsResult.success ? projectsResult.data : [],
                members: membersResult.success ? membersResult.data : [],
                projectCount: projectsResult.count || 0,
                memberCount: membersResult.count || 0,
                errors: [
                    ...(!projectsResult.success ? [{ type: 'projects', error: projectsResult.error }] : []),
                    ...(!membersResult.success ? [{ type: 'members', error: membersResult.error }] : [])
                ]
            };
        } catch (error) {
            return {
                success: false,
                error: error.message,
                projects: [],
                members: []
            };
        }
    },
    
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // ============================================================
    // =================== 🏥 HEALTH & UTILITY ====================
    // ============================================================
    
    /**
<<<<<<< HEAD
     * Check if API is reachable
     * @returns {Promise<boolean>}
=======
     * Check if API is reachable (health check)
     * @returns {Promise<boolean>} True if API is working
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
     * @returns {Promise<Object>}
=======
     * @returns {Promise<Object>} { success: boolean, projectColumns: Array, memberColumns: Array }
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async getSchema() {
        return await this.request('getSchema');
    },
    
    /**
<<<<<<< HEAD
     * Check if API URL is configured
     * @returns {boolean}
=======
     * Check if API URL is configured (not placeholder)
     * @returns {boolean} True if BASE_URL is set properly
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    isConfigured() {
        return this.BASE_URL && 
               this.BASE_URL !== 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL' &&
               this.BASE_URL.startsWith('https://script.google.com');
    },
    
    /**
     * Set API URL dynamically
     * @param {string} url - Google Apps Script Web App URL
<<<<<<< HEAD
     * @returns {boolean}
=======
     * @returns {boolean} True if URL was set successfully
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
     * @param {boolean} enabled
=======
     * @param {boolean} enabled - Debug mode state
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    setDebug(enabled) {
        this.DEBUG = !!enabled;
        this._log('info', `Debug mode ${this.DEBUG ? 'enabled' : 'disabled'}`);
    },
    
    /**
     * Get API configuration info
<<<<<<< HEAD
     * @returns {Object}
=======
     * @returns {Object} Configuration object
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    getConfig() {
        return {
            baseUrl: this.BASE_URL,
            isConfigured: this.isConfigured(),
            timeout: this.TIMEOUT,
            retryConfig: this.RETRY,
<<<<<<< HEAD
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
=======
            debugMode: this.DEBUG
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        };
    },
    
    // ============================================================
    // =================== 🧪 TESTING HELPERS =====================
    // ============================================================
    
    /**
<<<<<<< HEAD
     * Test API connection and authentication
     * @returns {Promise<Object>}
=======
     * Test API connection and basic operations
     * @returns {Promise<Object>} Test results
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    async runDiagnostics() {
        const results = {
            timestamp: new Date().toISOString(),
            configured: this.isConfigured(),
<<<<<<< HEAD
            authenticated: !!this.getCurrentUser(),
            currentRole: this.getCurrentRole(),
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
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
=======
            results.message = 'API health check failed. Cannot proceed with other tests.';
            return results;
        }
        
        // Test 2: Get Projects
        const projectsStart = performance.now();
        const projectsResult = await this.getProjects();
        results.tests.push({
            name: 'Get Projects',
            passed: projectsResult.success,
            duration: Math.round(performance.now() - projectsStart),
            count: projectsResult.data?.length || 0
        });
        
        // Test 3: Get Members
        const membersStart = performance.now();
        const membersResult = await this.getMembers();
        results.tests.push({
            name: 'Get Members',
            passed: membersResult.success,
            duration: Math.round(performance.now() - membersStart),
            count: membersResult.data?.length || 0
        });
        
        // Test 4: Get All Data
        const allDataStart = performance.now();
        const allDataResult = await this.getAllData();
        results.tests.push({
            name: 'Get All Data',
            passed: allDataResult.success,
            duration: Math.round(performance.now() - allDataStart)
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        });
        
        // Summary
        results.allPassed = results.tests.every(t => t.passed);
        results.totalDuration = results.tests.reduce((sum, t) => sum + t.duration, 0);
        results.message = results.allPassed 
            ? 'All tests passed!' 
<<<<<<< HEAD
            : 'Some tests failed.';
=======
            : 'Some tests failed. Check individual test results.';
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        
        this._log('info', 'Diagnostics complete:', results);
        
        return results;
<<<<<<< HEAD
=======
    },
    
    /**
     * Create a test project (for development/testing)
     * @returns {Promise<Object>} Created project result
     */
    async createTestProject() {
        return await this.createProject({
            name: `Test Project ${Date.now()}`,
            description: '<p>This is a <strong>test project</strong> created for debugging.</p>',
            status: 'Active',
            start_date: Util.getToday(),
            deadline: Util.formatDateForInput(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)),
            client_mood: 'Curious',
            urgency: 'Medium'
        });
    },
    
    /**
     * Create a test member (for development/testing)
     * @returns {Promise<Object>} Created member result
     */
    async createTestMember() {
        return await this.createMember({
            name: `Test User ${Date.now()}`,
            role: 'Test Role',
            avatar_url: '',
            status: 'Available'
        });
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    }
};

// ============================================================
// =================== 🔄 OFFLINE SUPPORT =====================
// ============================================================

/**
 * Offline queue for storing requests when offline
<<<<<<< HEAD
=======
 * Requests are automatically retried when connection is restored
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
 */
const OfflineQueue = {
    STORAGE_KEY: 'squidx_offline_queue',
    
    /**
     * Add request to offline queue
<<<<<<< HEAD
=======
     * @param {string} action - API action
     * @param {Object} data - Request data
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
     */
    getQueue() {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
=======
     * @returns {Array}
     */
    getQueue() {
        return Util.storageGet(this.STORAGE_KEY, []);
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    },
    
    /**
     * Save queue to storage
<<<<<<< HEAD
     */
    saveQueue(queue) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(queue));
        } catch (e) {
            console.error('Failed to save offline queue:', e);
        }
=======
     * @param {Array} queue
     */
    saveQueue(queue) {
        Util.storageSet(this.STORAGE_KEY, queue);
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    },
    
    /**
     * Clear the queue
     */
    clear() {
<<<<<<< HEAD
        try {
            localStorage.removeItem(this.STORAGE_KEY);
        } catch (e) {
            console.error('Failed to clear offline queue:', e);
        }
=======
        Util.storageRemove(this.STORAGE_KEY);
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    },
    
    /**
     * Process all queued requests
<<<<<<< HEAD
=======
     * @returns {Promise<Object>} Results
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
        
<<<<<<< HEAD
=======
        // Keep only failed items in queue
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
=======
     * @returns {number}
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
        
<<<<<<< HEAD
=======
        // Process any queued requests
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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

<<<<<<< HEAD
// Initialize connection listeners
=======
// Initialize connection listeners when DOM is ready
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupConnectionListeners);
} else {
    setupConnectionListeners();
}

// ============================================================
// =================== 🌍 GLOBAL EXPORTS ======================
// ============================================================

<<<<<<< HEAD
=======
// Make API available globally
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
window.API = API;
window.OfflineQueue = OfflineQueue;