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
    BASE_URL: 'https://script.google.com/macros/s/AKfycbxk14O9nbP2dq5GGyFdr6lXvXYsyyN0tvmWv7YfnmY7ODr0S-vMU_mKfxRMsmUieeg/exec',
    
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
     * Debug mode - set to true to log all requests/responses
     */
    DEBUG: false,
    
    // ============================================================
    // =================== 🔧 CORE REQUEST ========================
    // ============================================================
    
    /**
     * Make API request to Google Apps Script
     * @param {string} action - Action name (e.g., 'getProjects', 'saveProject')
     * @param {Object} data - Request payload data
     * @param {Object} options - Request options
     * @returns {Promise<Object>} Response object { success: boolean, data?: any, error?: string }
     */
    async request(action, data = {}, options = {}) {
        const { 
            timeout = this.TIMEOUT,
            retry = true,
            retryAttempt = 0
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
                
                // Retry on timeout if enabled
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
                
                // Retry on network error if enabled
                if (retry && retryAttempt < this.RETRY.maxAttempts) {
                    return this._retryRequest(action, data, options, retryAttempt);
                }
                
                return networkError;
            }
            
            // Return generic error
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
        return `req_${Date.now().toString(36)}_${Math.random().toString(36).substr(2, 5)}`;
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
     * Get all projects
     * @returns {Promise<Object>} { success: boolean, data: Array, count: number }
     */
    async getProjects() {
        return await this.request('getProjects');
    },
    
    /**
     * Get single project by ID
     * @param {string} projectId - Project ID
     * @returns {Promise<Object>} { success: boolean, data: Object }
     */
    async getProject(projectId) {
        if (!projectId) {
            return { success: false, error: 'Project ID is required' };
        }
        return await this.request('getProject', { id: projectId });
    },
    
    /**
     * Save project (create or update based on ID existence in sheet)
     * @param {Object} project - Project data object
     * @returns {Promise<Object>} { success: boolean, action: 'created'|'updated', id: string }
     */
    async saveProject(project) {
        if (!project) {
            return { success: false, error: 'Project data is required' };
        }
        
        if (!project.id) {
            return { success: false, error: 'Project ID is required' };
        }
        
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
            client_mood: projectData.client_mood || 'Curious',
            urgency: projectData.urgency || 'Medium'
        };
        
        return await this.saveProject(project);
    },
    
    /**
     * Update an existing project
     * @param {string} projectId - Project ID
     * @param {Object} updates - Fields to update
     * @returns {Promise<Object>} { success: boolean }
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
            id: projectId // Ensure ID is not overwritten
        };
        
        return await this.saveProject(updatedProject);
    },
    
    /**
     * Update project status with automatic status_changed_at timestamp
     * @param {string} projectId - Project ID
     * @param {string} newStatus - New status value
     * @param {Object} currentProject - Current project data (optional, for calculating pause duration)
     * @returns {Promise<Object>} { success: boolean }
     */
    async updateProjectStatus(projectId, newStatus, currentProject = null) {
        if (!projectId || !newStatus) {
            return { success: false, error: 'Project ID and status are required' };
        }
        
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
        });
    },
    
    /**
     * Add file to project
     * @param {string} projectId - Project ID
     * @param {string} fileName - File name
     * @param {string} fileLink - File URL
     * @param {Object} currentProject - Current project data
     * @returns {Promise<Object>} { success: boolean }
     */
    async addFile(projectId, fileName, fileLink, currentProject) {
        if (!projectId || !fileName || !fileLink) {
            return { success: false, error: 'Project ID, file name, and file link are required' };
        }
        
        const files = Util.mapFilesToArray(
            currentProject.file_links || '', 
            currentProject.file_names || ''
        );
        
        files.push({ name: fileName, link: fileLink });
        
        const { links, names } = Util.mapArrayToFiles(files);
        
        return await this.updateProject(projectId, {
            file_links: links,
            file_names: names
        });
    },
    
    /**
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
    
    // ============================================================
    // =================== 👥 MEMBERS CRUD ========================
    // ============================================================
    
    /**
     * Get all members
     * @returns {Promise<Object>} { success: boolean, data: Array, count: number }
     */
    async getMembers() {
        return await this.request('getMembers');
    },
    
    /**
     * Get single member by ID
     * @param {string} memberId - Member ID
     * @returns {Promise<Object>} { success: boolean, data: Object }
     */
    async getMember(memberId) {
        if (!memberId) {
            return { success: false, error: 'Member ID is required' };
        }
        return await this.request('getMember', { member_id: memberId });
    },
    
    /**
     * Save member (create or update based on ID existence in sheet)
     * @param {Object} member - Member data object
     * @returns {Promise<Object>} { success: boolean, action: 'created'|'updated', member_id: string }
     */
    async saveMember(member) {
        if (!member) {
            return { success: false, error: 'Member data is required' };
        }
        
        if (!member.member_id) {
            return { success: false, error: 'Member ID is required' };
        }
        
        if (!member.name || member.name.trim() === '') {
            return { success: false, error: 'Member name is required' };
        }
        
        return await this.request('saveMember', { member });
    },
    
    /**
     * Create a new member
     * @param {Object} memberData - Member data (without ID)
     * @returns {Promise<Object>} { success: boolean, member_id: string }
     */
    async createMember(memberData) {
        const member = {
            member_id: Util.generateId('m'),
            name: memberData.name || '',
            role: memberData.role || '',
            avatar_url: memberData.avatar_url || '',
            status: memberData.status || 'Available'
        };
        
        return await this.saveMember(member);
    },
    
    /**
     * Update an existing member
     * @param {string} memberId - Member ID
     * @param {Object} updates - Fields to update
     * @returns {Promise<Object>} { success: boolean }
     */
    async updateMember(memberId, updates) {
        if (!memberId) {
            return { success: false, error: 'Member ID is required' };
        }
        
        // Get existing member first
        const existingResult = await this.getMember(memberId);
        
        if (!existingResult.success) {
            return existingResult;
        }
        
        // Merge updates with existing data
        const updatedMember = {
            ...existingResult.data,
            ...updates,
            member_id: memberId // Ensure ID is not overwritten
        };
        
        return await this.saveMember(updatedMember);
    },
    
    /**
     * Delete member by ID
     * @param {string} memberId - Member ID to delete
     * @returns {Promise<Object>} { success: boolean }
     */
    async deleteMember(memberId) {
        if (!memberId) {
            return { success: false, error: 'Member ID is required' };
        }
        return await this.request('deleteMember', { member_id: memberId });
    },
    
    // ============================================================
    // =================== 📦 BATCH OPERATIONS ====================
    // ============================================================
    
    /**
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
        if (!Array.isArray(projects)) {
            return { success: false, error: 'Projects must be an array' };
        }
        
        if (projects.length === 0) {
            return { success: true, created: 0, updated: 0, errors: [] };
        }
        
        return await this.request('bulkUpdateProjects', { projects });
    },
    
    /**
     * Bulk update members
     * @param {Array} members - Array of member objects
     * @returns {Promise<Object>} { success: boolean, created: number, updated: number, errors: Array }
     */
    async bulkUpdateMembers(members) {
        if (!Array.isArray(members)) {
            return { success: false, error: 'Members must be an array' };
        }
        
        if (members.length === 0) {
            return { success: true, created: 0, updated: 0, errors: [] };
        }
        
        return await this.request('bulkUpdateMembers', { members });
    },
    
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
    
    // ============================================================
    // =================== 🏥 HEALTH & UTILITY ====================
    // ============================================================
    
    /**
     * Check if API is reachable (health check)
     * @returns {Promise<boolean>} True if API is working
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
     * @returns {Promise<Object>} { success: boolean, projectColumns: Array, memberColumns: Array }
     */
    async getSchema() {
        return await this.request('getSchema');
    },
    
    /**
     * Check if API URL is configured (not placeholder)
     * @returns {boolean} True if BASE_URL is set properly
     */
    isConfigured() {
        return this.BASE_URL && 
               this.BASE_URL !== 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL' &&
               this.BASE_URL.startsWith('https://script.google.com');
    },
    
    /**
     * Set API URL dynamically
     * @param {string} url - Google Apps Script Web App URL
     * @returns {boolean} True if URL was set successfully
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
     * @param {boolean} enabled - Debug mode state
     */
    setDebug(enabled) {
        this.DEBUG = !!enabled;
        this._log('info', `Debug mode ${this.DEBUG ? 'enabled' : 'disabled'}`);
    },
    
    /**
     * Get API configuration info
     * @returns {Object} Configuration object
     */
    getConfig() {
        return {
            baseUrl: this.BASE_URL,
            isConfigured: this.isConfigured(),
            timeout: this.TIMEOUT,
            retryConfig: this.RETRY,
            debugMode: this.DEBUG
        };
    },
    
    // ============================================================
    // =================== 🧪 TESTING HELPERS =====================
    // ============================================================
    
    /**
     * Test API connection and basic operations
     * @returns {Promise<Object>} Test results
     */
    async runDiagnostics() {
        const results = {
            timestamp: new Date().toISOString(),
            configured: this.isConfigured(),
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
        });
        
        // Summary
        results.allPassed = results.tests.every(t => t.passed);
        results.totalDuration = results.tests.reduce((sum, t) => sum + t.duration, 0);
        results.message = results.allPassed 
            ? 'All tests passed!' 
            : 'Some tests failed. Check individual test results.';
        
        this._log('info', 'Diagnostics complete:', results);
        
        return results;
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
    }
};

// ============================================================
// =================== 🔄 OFFLINE SUPPORT =====================
// ============================================================

/**
 * Offline queue for storing requests when offline
 * Requests are automatically retried when connection is restored
 */
const OfflineQueue = {
    STORAGE_KEY: 'squidx_offline_queue',
    
    /**
     * Add request to offline queue
     * @param {string} action - API action
     * @param {Object} data - Request data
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
     * @returns {Array}
     */
    getQueue() {
        return Util.storageGet(this.STORAGE_KEY, []);
    },
    
    /**
     * Save queue to storage
     * @param {Array} queue
     */
    saveQueue(queue) {
        Util.storageSet(this.STORAGE_KEY, queue);
    },
    
    /**
     * Clear the queue
     */
    clear() {
        Util.storageRemove(this.STORAGE_KEY);
    },
    
    /**
     * Process all queued requests
     * @returns {Promise<Object>} Results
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
        
        // Keep only failed items in queue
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
     * @returns {number}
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
        
        // Process any queued requests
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

// Initialize connection listeners when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupConnectionListeners);
} else {
    setupConnectionListeners();
}

// ============================================================
// =================== 🌍 GLOBAL EXPORTS ======================
// ============================================================

// Make API available globally
window.API = API;
window.OfflineQueue = OfflineQueue;