<<<<<<< HEAD
// ============================================================
// =================== ⚙️ CONFIGURATION =======================
// ============================================================

/**
 * 🔗 YOUR GOOGLE SHEET ID
 * The ID is already configured for your sheet
 */
const SHEET_ID = '1jo5QuLjW_-DQvEUp_4our9xwDBhI98WOiP28_fmhhcA';

/**
 * Sheet/Tab names - must match exactly with your Google Sheet tabs
 */
const SHEETS = {
    PROJECTS: 'Projects',
    MEMBERS: 'Members',
    USERS: 'Users'
};

/**
 * Column headers for Projects sheet
 * Schema v4.0 - Added total_paused_ms for accurate pause tracking
 */
const PROJECT_COLUMNS = [
    'id',
    'name',
    'description',
    'team_ids',
    'file_links',
    'file_names',
    'status',
    'start_date',
    'deadline',
    'status_changed_at',
    'total_paused_ms',
    'client_mood',
    'urgency'
];

/**
 * Column headers for Members sheet
 * Schema v4.0 - Added email for user linking
 */
const MEMBER_COLUMNS = [
    'member_id',
    'name',
    'email',
    'role',
    'avatar_url',
    'status'
];

/**
 * Column headers for Users sheet (NEW)
 * For authentication and RBAC
 */
const USER_COLUMNS = [
    'user_id',
    'email',
    'password',
    'role',
    'linked_project_id',
    'status',
    'created_at'
];

/**
 * Valid values for dropdowns
 */
const VALID_VALUES = {
    PROJECT_STATUS: ['Active', 'On Hold', 'Completed', 'Cancelled'],
    MEMBER_STATUS: ['Available', 'Busy', 'On Leave'],
    CLIENT_MOOD: ['Curious', 'Happy', 'Neutral', 'Concerned', 'Upset'],
    URGENCY: ['Low', 'Medium', 'High', 'Urgent'],
    USER_ROLE: ['admin', 'member', 'client'],
    USER_STATUS: ['active', 'disabled']
};

/**
 * Session duration in milliseconds (24 hours)
 */
const SESSION_DURATION_MS = 24 * 60 * 60 * 1000;

/**
 * API Version
 */
const API_VERSION = '4.0';

// ============================================================
// =================== 🌐 WEB APP HANDLERS ====================
// ============================================================

/**
 * Handle GET requests
 * Used for health checks and basic info
 */
function doGet(e) {
    const response = {
        success: true,
        message: 'SquidX Pro API is running',
        version: API_VERSION,
        timestamp: new Date().toISOString(),
        endpoints: [
            'login', 'validateSession', 'getUsers', 'getUser', 'saveUser', 'deleteUser',
            'getProjects', 'getProject', 'getProjectsForMember', 'saveProject', 'deleteProject',
            'getMembers', 'getMember', 'getMemberByEmail', 'saveMember', 'deleteMember',
            'getAllData', 'getAllDataForRole', 'ping', 'getSchema'
        ]
    };
    
    return createJsonResponse(response);
}

/**
 * Handle POST requests
 * Main entry point for all API operations
 */
function doPost(e) {
    const startTime = new Date().getTime();
    
    try {
        // Parse request body
        const requestData = JSON.parse(e.postData.contents);
        const action = requestData.action;
        const requestId = requestData.requestId || generateRequestId();
        
        // Log incoming request
        console.log(`[${requestId}] Action: ${action}`);
        
        // Route to appropriate handler
        let result;
        
        switch (action) {
            // =================== AUTHENTICATION ===================
            case 'login':
                result = login(requestData.email, requestData.password);
                break;
                
            case 'validateSession':
                result = validateSession(requestData.sessionToken, requestData.userId);
                break;
                
            // =================== USERS ============================
            case 'getUsers':
                result = getUsers();
                break;
                
            case 'getUser':
                result = getUser(requestData.user_id);
                break;
                
            case 'getUserByEmail':
                result = getUserByEmail(requestData.email);
                break;
                
            case 'saveUser':
                result = saveUser(requestData.user);
                break;
                
            case 'deleteUser':
                result = deleteUser(requestData.user_id);
                break;
                
            // =================== PROJECTS =========================
            case 'getProjects':
                result = getProjects();
                break;
                
            case 'getProject':
                result = getProject(requestData.id);
                break;
                
            case 'getProjectsForMember':
                result = getProjectsForMember(requestData.member_id);
                break;
                
            case 'getProjectForClient':
                result = getProjectForClient(requestData.project_id);
                break;
                
            case 'saveProject':
                result = saveProject(requestData.project, requestData.userRole, requestData.memberId);
                break;
                
            case 'deleteProject':
                result = deleteProject(requestData.id);
                break;
                
            case 'updateProjectStatus':
                result = updateProjectStatus(requestData.id, requestData.status, requestData.previousStatus);
                break;
                
            case 'addProjectFile':
                result = addProjectFile(requestData.id, requestData.fileName, requestData.fileLink);
                break;
                
            // =================== MEMBERS ==========================
            case 'getMembers':
                result = getMembers();
                break;
                
            case 'getMember':
                result = getMember(requestData.member_id);
                break;
                
            case 'getMemberByEmail':
                result = getMemberByEmail(requestData.email);
                break;
                
            case 'saveMember':
                result = saveMember(requestData.member);
                break;
                
            case 'deleteMember':
                result = deleteMember(requestData.member_id);
                break;
                
            // =================== BATCH ============================
            case 'getAllData':
                result = getAllData();
                break;
                
            case 'getAllDataForRole':
                result = getAllDataForRole(
                    requestData.role, 
                    requestData.memberId, 
                    requestData.linkedProjectId
                );
                break;
                
            case 'bulkUpdateProjects':
                result = bulkUpdateProjects(requestData.projects);
                break;
                
            case 'bulkUpdateMembers':
                result = bulkUpdateMembers(requestData.members);
                break;
                
            // =================== UTILITY ==========================
            case 'ping':
                result = {
                    success: true,
                    message: 'pong',
                    version: API_VERSION,
                    timestamp: new Date().toISOString()
                };
                break;
                
            case 'getSchema':
                result = {
                    success: true,
                    version: API_VERSION,
                    projectColumns: PROJECT_COLUMNS,
                    memberColumns: MEMBER_COLUMNS,
                    userColumns: USER_COLUMNS,
                    validValues: VALID_VALUES
                };
                break;
                
            default:
                result = {
                    success: false,
                    error: `Unknown action: ${action}`,
                    code: 'UNKNOWN_ACTION'
                };
        }
        
        // Add request metadata
        const endTime = new Date().getTime();
        result.requestId = requestId;
        result.duration = endTime - startTime;
        
        return createJsonResponse(result);
        
    } catch (error) {
        console.error('doPost Error:', error);
        return createJsonResponse({
            success: false,
            error: error.message || 'Internal server error',
            code: 'INTERNAL_ERROR',
            timestamp: new Date().toISOString()
        });
    }
}

/**
 * Create JSON response with proper CORS headers
 * @param {Object} data - Response data
 * @returns {TextOutput} Content service response
 */
function createJsonResponse(data) {
    return ContentService
        .createTextOutput(JSON.stringify(data))
        .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Generate unique request ID
 * @returns {string}
 */
function generateRequestId() {
    return 'req_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}

// ============================================================
// =================== 🔐 AUTHENTICATION ======================
// ============================================================

/**
 * Authenticate user with email and password
 * @param {string} email - User email
 * @param {string} password - User password (plain text)
 * @returns {Object} { success: boolean, user: Object, member: Object|null, sessionToken: string, expiresAt: string }
 */
function login(email, password) {
    try {
        if (!email || !password) {
            return { 
                success: false, 
                error: 'Email and password are required', 
                code: 'MISSING_CREDENTIALS' 
            };
        }
        
        // Normalize email (case-insensitive)
        const normalizedEmail = email.toLowerCase().trim();
        
        // Find user by email
        const sheet = getSheet(SHEETS.USERS);
        const users = sheetToArray(sheet, USER_COLUMNS);
        
        const user = users.find(u => 
            u.email && u.email.toLowerCase().trim() === normalizedEmail
        );
        
        if (!user) {
            return { 
                success: false, 
                error: 'Invalid email or password', 
                code: 'INVALID_CREDENTIALS' 
            };
        }
        
        // Check password (plain text comparison)
        if (user.password !== password) {
            return { 
                success: false, 
                error: 'Invalid email or password', 
                code: 'INVALID_CREDENTIALS' 
            };
        }
        
        // Check if user is active
        if (user.status === 'disabled') {
            return { 
                success: false, 
                error: 'Your account has been disabled. Please contact an administrator.', 
                code: 'ACCOUNT_DISABLED' 
            };
        }
        
        // Generate session token
        const sessionToken = generateSessionToken(user.user_id);
        const expiresAt = new Date(Date.now() + SESSION_DURATION_MS).toISOString();
        
        // Build user response (exclude password)
        const userResponse = {
            user_id: user.user_id,
            email: user.email,
            role: user.role,
            linked_project_id: user.linked_project_id || null,
            status: user.status
        };
        
        // If role is 'member', find their member_id from Members sheet
        let memberData = null;
        if (user.role === 'member') {
            const memberResult = getMemberByEmail(normalizedEmail);
            if (memberResult.success) {
                memberData = memberResult.data;
            }
        }
        
        console.log(`User logged in: ${user.email} (${user.role})`);
        
        return {
            success: true,
            user: userResponse,
            member: memberData,
            sessionToken: sessionToken,
            expiresAt: expiresAt,
            message: 'Login successful'
        };
        
    } catch (error) {
        console.error('login Error:', error);
        return { success: false, error: error.message, code: 'LOGIN_ERROR' };
    }
}

/**
 * Validate session token
 * @param {string} sessionToken - Session token to validate
 * @param {string} userId - User ID
 * @returns {Object} { success: boolean, valid: boolean }
 */
function validateSession(sessionToken, userId) {
    try {
        if (!sessionToken || !userId) {
            return { success: true, valid: false, reason: 'Missing token or user ID' };
        }
        
        // Decode and validate session token
        const tokenData = decodeSessionToken(sessionToken);
        
        if (!tokenData) {
            return { success: true, valid: false, reason: 'Invalid token format' };
        }
        
        // Check if token is for the correct user
        if (tokenData.userId !== userId) {
            return { success: true, valid: false, reason: 'Token user mismatch' };
        }
        
        // Check if token has expired
        if (Date.now() > tokenData.expiresAt) {
            return { success: true, valid: false, reason: 'Token expired' };
        }
        
        // Verify user still exists and is active
        const userResult = getUser(userId);
        if (!userResult.success || userResult.data.status === 'disabled') {
            return { success: true, valid: false, reason: 'User not found or disabled' };
        }
        
        return { 
            success: true, 
            valid: true,
            user: {
                user_id: userResult.data.user_id,
                email: userResult.data.email,
                role: userResult.data.role,
                linked_project_id: userResult.data.linked_project_id,
                status: userResult.data.status
            },
            expiresAt: new Date(tokenData.expiresAt).toISOString()
        };
        
    } catch (error) {
        console.error('validateSession Error:', error);
        return { success: false, valid: false, error: error.message };
    }
}

/**
 * Generate session token
 * Simple token format: base64(userId:expiresAt:randomString)
 * @param {string} userId - User ID
 * @returns {string} Session token
 */
function generateSessionToken(userId) {
    const expiresAt = Date.now() + SESSION_DURATION_MS;
    const random = Math.random().toString(36).substr(2, 16);
    const payload = `${userId}:${expiresAt}:${random}`;
    return Utilities.base64Encode(payload);
}

/**
 * Decode session token
 * @param {string} token - Session token
 * @returns {Object|null} { userId, expiresAt, random } or null if invalid
 */
function decodeSessionToken(token) {
    try {
        const decoded = Utilities.newBlob(Utilities.base64Decode(token)).getDataAsString();
        const parts = decoded.split(':');
        
        if (parts.length !== 3) {
            return null;
        }
        
        return {
            userId: parts[0],
            expiresAt: parseInt(parts[1], 10),
            random: parts[2]
        };
    } catch (e) {
        return null;
    }
}

// ============================================================
// =================== 👤 USERS CRUD ==========================
// ============================================================

/**
 * Get all users
 * @returns {Object} { success: boolean, data: Array, count: number }
 */
function getUsers() {
    try {
        const sheet = getSheet(SHEETS.USERS);
        const data = sheetToArray(sheet, USER_COLUMNS);
        
        // Remove passwords from response
        const sanitizedData = data.map(user => ({
            ...user,
            password: undefined
        }));
        
        // Sort by email
        sanitizedData.sort((a, b) => (a.email || '').localeCompare(b.email || ''));
        
        return {
            success: true,
            data: sanitizedData,
            count: sanitizedData.length
        };
    } catch (error) {
        console.error('getUsers Error:', error);
        return { success: false, error: error.message, code: 'GET_USERS_ERROR' };
    }
}

/**
 * Get single user by ID
 * @param {string} userId - User ID
 * @returns {Object} { success: boolean, data: Object }
 */
function getUser(userId) {
    try {
        if (!userId) {
            return { success: false, error: 'User ID is required', code: 'MISSING_ID' };
        }
        
        const sheet = getSheet(SHEETS.USERS);
        const rowIndex = findRowById(sheet, userId, 'user_id');
        
        if (rowIndex === -1) {
            return { success: false, error: 'User not found', code: 'NOT_FOUND' };
        }
        
        const row = sheet.getRange(rowIndex, 1, 1, USER_COLUMNS.length).getValues()[0];
        const user = rowToObject(row, USER_COLUMNS);
        
        // Remove password from response
        delete user.password;
        
        return {
            success: true,
            data: user
        };
    } catch (error) {
        console.error('getUser Error:', error);
        return { success: false, error: error.message, code: 'GET_USER_ERROR' };
    }
}

/**
 * Get user by email (case-insensitive)
 * @param {string} email - User email
 * @returns {Object} { success: boolean, data: Object }
 */
function getUserByEmail(email) {
    try {
        if (!email) {
            return { success: false, error: 'Email is required', code: 'MISSING_EMAIL' };
        }
        
        const normalizedEmail = email.toLowerCase().trim();
        const sheet = getSheet(SHEETS.USERS);
        const users = sheetToArray(sheet, USER_COLUMNS);
        
        const user = users.find(u => 
            u.email && u.email.toLowerCase().trim() === normalizedEmail
        );
        
        if (!user) {
            return { success: false, error: 'User not found', code: 'NOT_FOUND' };
        }
        
        // Remove password from response
        delete user.password;
        
        return {
            success: true,
            data: user
        };
    } catch (error) {
        console.error('getUserByEmail Error:', error);
        return { success: false, error: error.message, code: 'GET_USER_ERROR' };
    }
}

/**
 * Save user (create or update)
 * @param {Object} user - User data object
 * @returns {Object} { success: boolean, action: 'created'|'updated', user_id: string }
 */
function saveUser(user) {
    try {
        // Validate required fields
        if (!user) {
            return { success: false, error: 'User data is required', code: 'MISSING_DATA' };
        }
        
        if (!user.user_id) {
            return { success: false, error: 'User ID is required', code: 'MISSING_ID' };
        }
        
        if (!user.email || user.email.trim() === '') {
            return { success: false, error: 'Email is required', code: 'MISSING_EMAIL' };
        }
        
        if (!user.password || user.password.trim() === '') {
            return { success: false, error: 'Password is required', code: 'MISSING_PASSWORD' };
        }
        
        // Validate role
        if (user.role && !VALID_VALUES.USER_ROLE.includes(user.role)) {
            return {
                success: false,
                error: `Invalid role. Must be one of: ${VALID_VALUES.USER_ROLE.join(', ')}`,
                code: 'INVALID_ROLE'
            };
        }
        
        // Validate status
        if (user.status && !VALID_VALUES.USER_STATUS.includes(user.status)) {
            return {
                success: false,
                error: `Invalid status. Must be one of: ${VALID_VALUES.USER_STATUS.join(', ')}`,
                code: 'INVALID_STATUS'
            };
        }
        
        // Check for duplicate email (except for current user)
        const sheet = getSheet(SHEETS.USERS);
        const existingUsers = sheetToArray(sheet, USER_COLUMNS);
        const normalizedEmail = user.email.toLowerCase().trim();
        
        const duplicate = existingUsers.find(u => 
            u.email && 
            u.email.toLowerCase().trim() === normalizedEmail && 
            u.user_id !== user.user_id
        );
        
        if (duplicate) {
            return { success: false, error: 'Email already exists', code: 'DUPLICATE_EMAIL' };
        }
        
        const rowIndex = findRowById(sheet, user.user_id, 'user_id');
        
        // Set defaults
        const userData = {
            user_id: user.user_id,
            email: user.email.toLowerCase().trim(),
            password: user.password,
            role: user.role || 'member',
            linked_project_id: user.linked_project_id || '',
            status: user.status || 'active',
            created_at: user.created_at || new Date().toISOString()
        };
        
        // Prepare row data
        const rowData = USER_COLUMNS.map(col => {
            const value = userData[col];
            return value !== undefined && value !== null ? value : '';
        });
        
        if (rowIndex === -1) {
            // Create new user
            sheet.appendRow(rowData);
            console.log(`Created user: ${user.user_id} (${user.email})`);
            
            return {
                success: true,
                action: 'created',
                user_id: user.user_id,
                message: 'User created successfully'
            };
        } else {
            // Update existing user
            sheet.getRange(rowIndex, 1, 1, USER_COLUMNS.length).setValues([rowData]);
            console.log(`Updated user: ${user.user_id}`);
            
            return {
                success: true,
                action: 'updated',
                user_id: user.user_id,
                message: 'User updated successfully'
            };
        }
    } catch (error) {
        console.error('saveUser Error:', error);
        return { success: false, error: error.message, code: 'SAVE_USER_ERROR' };
    }
}

/**
 * Delete user by ID
 * @param {string} userId - User ID to delete
 * @returns {Object} { success: boolean }
 */
function deleteUser(userId) {
    try {
        if (!userId) {
            return { success: false, error: 'User ID is required', code: 'MISSING_ID' };
        }
        
        const sheet = getSheet(SHEETS.USERS);
        const rowIndex = findRowById(sheet, userId, 'user_id');
        
        if (rowIndex === -1) {
            return { success: false, error: 'User not found', code: 'NOT_FOUND' };
        }
        
        sheet.deleteRow(rowIndex);
        console.log(`Deleted user: ${userId}`);
        
        return {
            success: true,
            action: 'deleted',
            user_id: userId,
            message: 'User deleted successfully'
        };
    } catch (error) {
        console.error('deleteUser Error:', error);
        return { success: false, error: error.message, code: 'DELETE_USER_ERROR' };
    }
}

// ============================================================
// =================== 📊 PROJECTS CRUD =======================
// ============================================================

/**
 * Get all projects
 * @returns {Object} { success: boolean, data: Array, count: number }
 */
function getProjects() {
    try {
        const sheet = getSheet(SHEETS.PROJECTS);
        const data = sheetToArray(sheet, PROJECT_COLUMNS);
        
        // Sort by deadline (most urgent first), then by name
        data.sort((a, b) => {
            // Active projects first
            const statusOrder = { 'Active': 0, 'On Hold': 1, 'Completed': 2, 'Cancelled': 3 };
            const statusDiff = (statusOrder[a.status] || 0) - (statusOrder[b.status] || 0);
            if (statusDiff !== 0) return statusDiff;
            
            // Then by deadline
            if (a.deadline && b.deadline) {
                return new Date(a.deadline) - new Date(b.deadline);
            }
            if (a.deadline) return -1;
            if (b.deadline) return 1;
            
            // Then by name
            return (a.name || '').localeCompare(b.name || '');
        });
        
        return {
            success: true,
            data: data,
            count: data.length
        };
    } catch (error) {
        console.error('getProjects Error:', error);
        return { success: false, error: error.message, code: 'GET_PROJECTS_ERROR' };
    }
}

/**
 * Get single project by ID
 * @param {string} id - Project ID
 * @returns {Object} { success: boolean, data: Object }
 */
function getProject(id) {
    try {
        if (!id) {
            return { success: false, error: 'Project ID is required', code: 'MISSING_ID' };
        }
        
        const sheet = getSheet(SHEETS.PROJECTS);
        const rowIndex = findRowById(sheet, id, 'id');
        
        if (rowIndex === -1) {
            return { success: false, error: 'Project not found', code: 'NOT_FOUND' };
        }
        
        const row = sheet.getRange(rowIndex, 1, 1, PROJECT_COLUMNS.length).getValues()[0];
        const project = rowToObject(row, PROJECT_COLUMNS);
        
        return {
            success: true,
            data: project
        };
    } catch (error) {
        console.error('getProject Error:', error);
        return { success: false, error: error.message, code: 'GET_PROJECT_ERROR' };
    }
}

/**
 * Get projects for a specific member (filtered by team_ids)
 * @param {string} memberId - Member ID
 * @returns {Object} { success: boolean, data: Array, count: number }
 */
function getProjectsForMember(memberId) {
    try {
        if (!memberId) {
            return { success: false, error: 'Member ID is required', code: 'MISSING_ID' };
        }
        
        const allProjectsResult = getProjects();
        
        if (!allProjectsResult.success) {
            return allProjectsResult;
        }
        
        // Filter projects where member is in team_ids
        const memberProjects = allProjectsResult.data.filter(project => {
            if (!project.team_ids) return false;
            
            const teamIds = project.team_ids.split(',').map(id => id.trim());
            return teamIds.includes(memberId);
        });
        
        return {
            success: true,
            data: memberProjects,
            count: memberProjects.length
        };
    } catch (error) {
        console.error('getProjectsForMember Error:', error);
        return { success: false, error: error.message, code: 'GET_PROJECTS_ERROR' };
    }
}

/**
 * Get single project for client (read-only access check)
 * @param {string} projectId - Project ID that client is linked to
 * @returns {Object} { success: boolean, data: Object }
 */
function getProjectForClient(projectId) {
    try {
        if (!projectId) {
            return { success: false, error: 'Project ID is required', code: 'MISSING_ID' };
        }
        
        return getProject(projectId);
    } catch (error) {
        console.error('getProjectForClient Error:', error);
        return { success: false, error: error.message, code: 'GET_PROJECT_ERROR' };
    }
}

/**
 * Save project (create or update based on ID existence)
 * Handles role-based restrictions and pause tracking
 * @param {Object} project - Project data object
 * @param {string} userRole - Role of the user making the request (admin/member/client)
 * @param {string} memberId - Member ID if role is 'member' (for permission checks)
 * @returns {Object} { success: boolean, action: 'created'|'updated', id: string }
 */
function saveProject(project, userRole, memberId) {
    try {
        // Validate required fields
        if (!project) {
            return { success: false, error: 'Project data is required', code: 'MISSING_DATA' };
        }
        
        if (!project.id) {
            return { success: false, error: 'Project ID is required', code: 'MISSING_ID' };
        }
        
        // Role-based restrictions
        if (userRole === 'client') {
            return { success: false, error: 'Clients cannot modify projects', code: 'PERMISSION_DENIED' };
        }
        
        const sheet = getSheet(SHEETS.PROJECTS);
        const rowIndex = findRowById(sheet, project.id, 'id');
        const isNewProject = rowIndex === -1;
        
        // Members cannot create projects
        if (userRole === 'member' && isNewProject) {
            return { success: false, error: 'Members cannot create projects', code: 'PERMISSION_DENIED' };
        }
        
        // Get existing project for comparison (if updating)
        let existingProject = null;
        if (!isNewProject) {
            const existingRow = sheet.getRange(rowIndex, 1, 1, PROJECT_COLUMNS.length).getValues()[0];
            existingProject = rowToObject(existingRow, PROJECT_COLUMNS);
            
            // Members can only modify projects they're assigned to
            if (userRole === 'member' && memberId) {
                const teamIds = (existingProject.team_ids || '').split(',').map(id => id.trim());
                if (!teamIds.includes(memberId)) {
                    return { success: false, error: 'You are not assigned to this project', code: 'PERMISSION_DENIED' };
                }
            }
        }
        
        // Build project data based on role permissions
        let projectData;
        
        if (userRole === 'admin') {
            // Admin can modify everything
            if (!project.name || project.name.trim() === '') {
                return { success: false, error: 'Project name is required', code: 'MISSING_NAME' };
            }
            
            // Validate date range
            if (project.start_date && project.deadline) {
                const startDate = new Date(project.start_date);
                const deadlineDate = new Date(project.deadline);
                startDate.setHours(0, 0, 0, 0);
                deadlineDate.setHours(0, 0, 0, 0);
                
                if (startDate > deadlineDate) {
                    return {
                        success: false,
                        error: 'Start date cannot be after deadline',
                        code: 'INVALID_DATE_RANGE'
                    };
                }
            }
            
            // Validate status
            if (project.status && !VALID_VALUES.PROJECT_STATUS.includes(project.status)) {
                return {
                    success: false,
                    error: `Invalid status. Must be one of: ${VALID_VALUES.PROJECT_STATUS.join(', ')}`,
                    code: 'INVALID_STATUS'
                };
            }
            
            // Validate urgency
            if (project.urgency && !VALID_VALUES.URGENCY.includes(project.urgency)) {
                return {
                    success: false,
                    error: `Invalid urgency. Must be one of: ${VALID_VALUES.URGENCY.join(', ')}`,
                    code: 'INVALID_URGENCY'
                };
            }
            
            // Validate client mood
            if (project.client_mood && !VALID_VALUES.CLIENT_MOOD.includes(project.client_mood)) {
                return {
                    success: false,
                    error: `Invalid client mood. Must be one of: ${VALID_VALUES.CLIENT_MOOD.join(', ')}`,
                    code: 'INVALID_MOOD'
                };
            }
            
            projectData = {
                id: project.id,
                name: project.name.trim(),
                description: project.description || '',
                team_ids: project.team_ids || '',
                file_links: project.file_links || '',
                file_names: project.file_names || '',
                status: project.status || 'Active',
                start_date: project.start_date || formatDateForSheet(new Date()),
                deadline: project.deadline || '',
                status_changed_at: project.status_changed_at || '',
                total_paused_ms: project.total_paused_ms || 0,
                client_mood: project.client_mood || 'Curious',
                urgency: project.urgency || 'Medium'
            };
            
        } else if (userRole === 'member') {
            // Members can only modify: status, file_links, file_names
            if (!existingProject) {
                return { success: false, error: 'Project not found', code: 'NOT_FOUND' };
            }
            
            // Validate status if provided
            if (project.status && !VALID_VALUES.PROJECT_STATUS.includes(project.status)) {
                return {
                    success: false,
                    error: `Invalid status. Must be one of: ${VALID_VALUES.PROJECT_STATUS.join(', ')}`,
                    code: 'INVALID_STATUS'
                };
            }
            
            // Keep all existing fields, only allow status and files to change
            projectData = {
                ...existingProject,
                status: project.status !== undefined ? project.status : existingProject.status,
                file_links: project.file_links !== undefined ? project.file_links : existingProject.file_links,
                file_names: project.file_names !== undefined ? project.file_names : existingProject.file_names,
                status_changed_at: project.status_changed_at !== undefined ? project.status_changed_at : existingProject.status_changed_at,
                total_paused_ms: project.total_paused_ms !== undefined ? project.total_paused_ms : existingProject.total_paused_ms
            };
        }
        
        // Handle status change logic (pause tracking)
        if (existingProject && projectData.status !== existingProject.status) {
            projectData.status_changed_at = new Date().toISOString();
            
            // Handle pause duration tracking
            const pauseResult = handleStatusChange(
                existingProject.status,
                projectData.status,
                existingProject.status_changed_at,
                parseFloat(existingProject.total_paused_ms) || 0,
                existingProject.deadline
            );
            
            projectData.total_paused_ms = pauseResult.totalPausedMs;
            
            // Auto-extend deadline if resuming from pause
            if (pauseResult.extendedDeadline) {
                projectData.deadline = pauseResult.extendedDeadline;
            }
        }
        
        // Prepare row data in column order
        const rowData = PROJECT_COLUMNS.map(col => {
            const value = projectData[col];
            return value !== undefined && value !== null ? value : '';
        });
        
        if (isNewProject) {
            // Create new project - append row
            sheet.appendRow(rowData);
            console.log(`Created project: ${project.id}`);
            
            return {
                success: true,
                action: 'created',
                id: project.id,
                message: 'Project created successfully',
                data: projectData
            };
        } else {
            // Update existing project
            sheet.getRange(rowIndex, 1, 1, PROJECT_COLUMNS.length).setValues([rowData]);
            console.log(`Updated project: ${project.id}`);
            
            return {
                success: true,
                action: 'updated',
                id: project.id,
                message: 'Project updated successfully',
                data: projectData
            };
        }
    } catch (error) {
        console.error('saveProject Error:', error);
        return { success: false, error: error.message, code: 'SAVE_PROJECT_ERROR' };
    }
}

/**
 * Handle status change logic for pause tracking
 * @param {string} oldStatus - Previous status
 * @param {string} newStatus - New status
 * @param {string} statusChangedAt - Timestamp when previous status was set
 * @param {number} currentPausedMs - Current total paused milliseconds
 * @param {string} currentDeadline - Current deadline
 * @returns {Object} { totalPausedMs: number, extendedDeadline: string|null }
 */
function handleStatusChange(oldStatus, newStatus, statusChangedAt, currentPausedMs, currentDeadline) {
    let totalPausedMs = currentPausedMs || 0;
    let extendedDeadline = null;
    
    // If transitioning FROM "On Hold" TO "Active", calculate pause duration and extend deadline
    if (oldStatus === 'On Hold' && newStatus === 'Active' && statusChangedAt) {
        const pauseStartTime = new Date(statusChangedAt).getTime();
        const pauseEndTime = Date.now();
        const thisPauseDuration = pauseEndTime - pauseStartTime;
        
        // Add this pause duration to total
        totalPausedMs += thisPauseDuration;
        
        // Extend deadline by pause duration
        if (currentDeadline) {
            const deadlineDate = new Date(currentDeadline);
            deadlineDate.setTime(deadlineDate.getTime() + thisPauseDuration);
            extendedDeadline = formatDateForSheet(deadlineDate);
        }
        
        console.log(`Project resumed: Paused for ${thisPauseDuration}ms, Total paused: ${totalPausedMs}ms`);
        if (extendedDeadline) {
            console.log(`Deadline extended to: ${extendedDeadline}`);
        }
    }
    
    return {
        totalPausedMs: totalPausedMs,
        extendedDeadline: extendedDeadline
    };
}

/**
 * Update project status with automatic pause handling
 * Convenience method for status-only updates
 * @param {string} projectId - Project ID
 * @param {string} newStatus - New status value
 * @param {string} previousStatus - Previous status (for pause calculation)
 * @returns {Object} { success: boolean, data: Object }
 */
function updateProjectStatus(projectId, newStatus, previousStatus) {
    try {
        if (!projectId || !newStatus) {
            return { success: false, error: 'Project ID and status are required', code: 'MISSING_PARAMS' };
        }
        
        // Validate status
        if (!VALID_VALUES.PROJECT_STATUS.includes(newStatus)) {
            return {
                success: false,
                error: `Invalid status. Must be one of: ${VALID_VALUES.PROJECT_STATUS.join(', ')}`,
                code: 'INVALID_STATUS'
            };
        }
        
        // Get current project
        const currentResult = getProject(projectId);
        if (!currentResult.success) {
            return currentResult;
        }
        
        const project = currentResult.data;
        const oldStatus = previousStatus || project.status;
        
        // Handle status change
        const pauseResult = handleStatusChange(
            oldStatus,
            newStatus,
            project.status_changed_at,
            parseFloat(project.total_paused_ms) || 0,
            project.deadline
        );
        
        // Update project
        project.status = newStatus;
        project.status_changed_at = new Date().toISOString();
        project.total_paused_ms = pauseResult.totalPausedMs;
        
        if (pauseResult.extendedDeadline) {
            project.deadline = pauseResult.extendedDeadline;
        }
        
        // Save
        const sheet = getSheet(SHEETS.PROJECTS);
        const rowIndex = findRowById(sheet, projectId, 'id');
        
        const rowData = PROJECT_COLUMNS.map(col => {
            const value = project[col];
            return value !== undefined && value !== null ? value : '';
        });
        
        sheet.getRange(rowIndex, 1, 1, PROJECT_COLUMNS.length).setValues([rowData]);
        
        return {
            success: true,
            action: 'updated',
            id: projectId,
            message: `Status changed to ${newStatus}`,
            data: project,
            deadlineExtended: !!pauseResult.extendedDeadline,
            newDeadline: pauseResult.extendedDeadline,
            totalPausedMs: pauseResult.totalPausedMs
        };
        
    } catch (error) {
        console.error('updateProjectStatus Error:', error);
        return { success: false, error: error.message, code: 'UPDATE_STATUS_ERROR' };
    }
}

/**
 * Add file to project (for members)
 * @param {string} projectId - Project ID
 * @param {string} fileName - File name
 * @param {string} fileLink - File URL
 * @returns {Object} { success: boolean }
 */
function addProjectFile(projectId, fileName, fileLink) {
    try {
        if (!projectId || !fileName || !fileLink) {
            return { success: false, error: 'Project ID, file name, and file link are required', code: 'MISSING_PARAMS' };
        }
        
        // Get current project
        const currentResult = getProject(projectId);
        if (!currentResult.success) {
            return currentResult;
        }
        
        const project = currentResult.data;
        
        // Parse existing files
        const existingLinks = project.file_links ? project.file_links.split(',').map(l => l.trim()).filter(Boolean) : [];
        const existingNames = project.file_names ? project.file_names.split(',').map(n => n.trim()).filter(Boolean) : [];
        
        // Add new file
        existingLinks.push(fileLink.trim());
        existingNames.push(fileName.trim());
        
        // Update project
        project.file_links = existingLinks.join(',');
        project.file_names = existingNames.join(',');
        
        // Save
        const sheet = getSheet(SHEETS.PROJECTS);
        const rowIndex = findRowById(sheet, projectId, 'id');
        
        const rowData = PROJECT_COLUMNS.map(col => {
            const value = project[col];
            return value !== undefined && value !== null ? value : '';
        });
        
        sheet.getRange(rowIndex, 1, 1, PROJECT_COLUMNS.length).setValues([rowData]);
        
        return {
            success: true,
            action: 'file_added',
            id: projectId,
            message: 'File added successfully',
            data: project
        };
        
    } catch (error) {
        console.error('addProjectFile Error:', error);
        return { success: false, error: error.message, code: 'ADD_FILE_ERROR' };
    }
}

/**
 * Delete project by ID
 * @param {string} id - Project ID to delete
 * @returns {Object} { success: boolean }
 */
function deleteProject(id) {
    try {
        if (!id) {
            return { success: false, error: 'Project ID is required', code: 'MISSING_ID' };
        }
        
        const sheet = getSheet(SHEETS.PROJECTS);
        const rowIndex = findRowById(sheet, id, 'id');
        
        if (rowIndex === -1) {
            return { success: false, error: 'Project not found', code: 'NOT_FOUND' };
        }
        
        sheet.deleteRow(rowIndex);
        console.log(`Deleted project: ${id}`);
        
        return {
            success: true,
            action: 'deleted',
            id: id,
            message: 'Project deleted successfully'
        };
    } catch (error) {
        console.error('deleteProject Error:', error);
        return { success: false, error: error.message, code: 'DELETE_PROJECT_ERROR' };
    }
}

// ============================================================
// =================== 👥 MEMBERS CRUD ========================
// ============================================================

/**
 * Get all members
 * @returns {Object} { success: boolean, data: Array, count: number }
 */
function getMembers() {
    try {
        const sheet = getSheet(SHEETS.MEMBERS);
        const data = sheetToArray(sheet, MEMBER_COLUMNS);
        
        // Sort by name
        data.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
        
        return {
            success: true,
            data: data,
            count: data.length
        };
    } catch (error) {
        console.error('getMembers Error:', error);
        return { success: false, error: error.message, code: 'GET_MEMBERS_ERROR' };
    }
}

/**
 * Get single member by ID
 * @param {string} memberId - Member ID
 * @returns {Object} { success: boolean, data: Object }
 */
function getMember(memberId) {
    try {
        if (!memberId) {
            return { success: false, error: 'Member ID is required', code: 'MISSING_ID' };
        }
        
        const sheet = getSheet(SHEETS.MEMBERS);
        const rowIndex = findRowById(sheet, memberId, 'member_id');
        
        if (rowIndex === -1) {
            return { success: false, error: 'Member not found', code: 'NOT_FOUND' };
        }
        
        const row = sheet.getRange(rowIndex, 1, 1, MEMBER_COLUMNS.length).getValues()[0];
        const member = rowToObject(row, MEMBER_COLUMNS);
        
        return {
            success: true,
            data: member
        };
    } catch (error) {
        console.error('getMember Error:', error);
        return { success: false, error: error.message, code: 'GET_MEMBER_ERROR' };
    }
}

/**
 * Get member by email (case-insensitive)
 * Used to link Users to Members
 * @param {string} email - Member email
 * @returns {Object} { success: boolean, data: Object }
 */
function getMemberByEmail(email) {
    try {
        if (!email) {
            return { success: false, error: 'Email is required', code: 'MISSING_EMAIL' };
        }
        
        const normalizedEmail = email.toLowerCase().trim();
        const sheet = getSheet(SHEETS.MEMBERS);
        const members = sheetToArray(sheet, MEMBER_COLUMNS);
        
        const member = members.find(m => 
            m.email && m.email.toLowerCase().trim() === normalizedEmail
        );
        
        if (!member) {
            return { success: false, error: 'Member not found', code: 'NOT_FOUND' };
        }
        
        return {
            success: true,
            data: member
        };
    } catch (error) {
        console.error('getMemberByEmail Error:', error);
        return { success: false, error: error.message, code: 'GET_MEMBER_ERROR' };
    }
}

/**
 * Save member (create or update based on ID existence)
 * @param {Object} member - Member data object
 * @returns {Object} { success: boolean, action: 'created'|'updated', member_id: string }
 */
function saveMember(member) {
    try {
        // Validate required fields
        if (!member) {
            return { success: false, error: 'Member data is required', code: 'MISSING_DATA' };
        }
        
        if (!member.member_id) {
            return { success: false, error: 'Member ID is required', code: 'MISSING_ID' };
        }
        
        if (!member.name || member.name.trim() === '') {
            return { success: false, error: 'Member name is required', code: 'MISSING_NAME' };
        }
        
        // Validate status
        if (member.status && !VALID_VALUES.MEMBER_STATUS.includes(member.status)) {
            return {
                success: false,
                error: `Invalid status. Must be one of: ${VALID_VALUES.MEMBER_STATUS.join(', ')}`,
                code: 'INVALID_STATUS'
            };
        }
        
        const sheet = getSheet(SHEETS.MEMBERS);
        const rowIndex = findRowById(sheet, member.member_id, 'member_id');
        
        // Set defaults for missing optional fields
        const memberData = {
            member_id: member.member_id,
            name: member.name.trim(),
            email: member.email ? member.email.toLowerCase().trim() : '',
            role: member.role || '',
            avatar_url: member.avatar_url || '',
            status: member.status || 'Available'
        };
        
        // Prepare row data in column order
        const rowData = MEMBER_COLUMNS.map(col => {
            const value = memberData[col];
            return value !== undefined && value !== null ? value : '';
        });
        
        if (rowIndex === -1) {
            // Create new member - append row
            sheet.appendRow(rowData);
            console.log(`Created member: ${member.member_id}`);
            
            return {
                success: true,
                action: 'created',
                member_id: member.member_id,
                message: 'Member created successfully'
            };
        } else {
            // Update existing member
            sheet.getRange(rowIndex, 1, 1, MEMBER_COLUMNS.length).setValues([rowData]);
            console.log(`Updated member: ${member.member_id}`);
            
            return {
                success: true,
                action: 'updated',
                member_id: member.member_id,
                message: 'Member updated successfully'
            };
        }
    } catch (error) {
        console.error('saveMember Error:', error);
        return { success: false, error: error.message, code: 'SAVE_MEMBER_ERROR' };
    }
}

/**
 * Delete member by ID
 * @param {string} memberId - Member ID to delete
 * @returns {Object} { success: boolean }
 */
function deleteMember(memberId) {
    try {
        if (!memberId) {
            return { success: false, error: 'Member ID is required', code: 'MISSING_ID' };
        }
        
        const sheet = getSheet(SHEETS.MEMBERS);
        const rowIndex = findRowById(sheet, memberId, 'member_id');
        
        if (rowIndex === -1) {
            return { success: false, error: 'Member not found', code: 'NOT_FOUND' };
        }
        
        sheet.deleteRow(rowIndex);
        console.log(`Deleted member: ${memberId}`);
        
        return {
            success: true,
            action: 'deleted',
            member_id: memberId,
            message: 'Member deleted successfully'
        };
    } catch (error) {
        console.error('deleteMember Error:', error);
        return { success: false, error: error.message, code: 'DELETE_MEMBER_ERROR' };
    }
}

// ============================================================
// =================== 📦 BATCH OPERATIONS ====================
// ============================================================

/**
 * Get all data (projects, members, users) in one request
 * For admin use - returns everything
 * @returns {Object} { success: boolean, projects: Array, members: Array }
 */
function getAllData() {
    try {
        const projectsResult = getProjects();
        const membersResult = getMembers();
        
        return {
            success: projectsResult.success && membersResult.success,
            projects: projectsResult.success ? projectsResult.data : [],
            members: membersResult.success ? membersResult.data : [],
            projectCount: projectsResult.success ? projectsResult.count : 0,
            memberCount: membersResult.success ? membersResult.count : 0,
            version: API_VERSION,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error('getAllData Error:', error);
        return { success: false, error: error.message, code: 'GET_ALL_DATA_ERROR' };
    }
}

/**
 * Get all data filtered by role
 * @param {string} role - User role ('admin', 'member', 'client')
 * @param {string} memberId - Member ID (for 'member' role)
 * @param {string} linkedProjectId - Linked project ID (for 'client' role)
 * @returns {Object} { success: boolean, projects: Array, members: Array }
 */
function getAllDataForRole(role, memberId, linkedProjectId) {
    try {
        let projectsData = [];
        let membersData = [];
        
        switch (role) {
            case 'admin':
                // Admin gets everything
                const allData = getAllData();
                return allData;
                
            case 'member':
                // Member gets only their assigned projects
                if (!memberId) {
                    return { success: false, error: 'Member ID is required', code: 'MISSING_MEMBER_ID' };
                }
                
                const memberProjectsResult = getProjectsForMember(memberId);
                const allMembersResult = getMembers();
                
                return {
                    success: memberProjectsResult.success && allMembersResult.success,
                    projects: memberProjectsResult.success ? memberProjectsResult.data : [],
                    members: allMembersResult.success ? allMembersResult.data : [],
                    projectCount: memberProjectsResult.success ? memberProjectsResult.count : 0,
                    memberCount: allMembersResult.success ? allMembersResult.count : 0,
                    version: API_VERSION,
                    timestamp: new Date().toISOString()
                };
                
            case 'client':
                // Client gets only their linked project
                if (!linkedProjectId) {
                    return { success: false, error: 'Linked project ID is required', code: 'MISSING_PROJECT_ID' };
                }
                
                const clientProjectResult = getProject(linkedProjectId);
                const clientMembersResult = getMembers();
                
                if (!clientProjectResult.success) {
                    return {
                        success: false,
                        error: 'Project not found or access denied',
                        code: 'PROJECT_NOT_FOUND'
                    };
                }
                
                // Get only the team members for this project
                const project = clientProjectResult.data;
                const teamIds = project.team_ids ? project.team_ids.split(',').map(id => id.trim()) : [];
                const projectMembers = clientMembersResult.success 
                    ? clientMembersResult.data.filter(m => teamIds.includes(m.member_id))
                    : [];
                
                return {
                    success: true,
                    projects: [project],
                    members: projectMembers,
                    projectCount: 1,
                    memberCount: projectMembers.length,
                    version: API_VERSION,
                    timestamp: new Date().toISOString()
                };
                
            default:
                return { success: false, error: 'Invalid role', code: 'INVALID_ROLE' };
        }
    } catch (error) {
        console.error('getAllDataForRole Error:', error);
        return { success: false, error: error.message, code: 'GET_DATA_ERROR' };
    }
}

/**
 * Bulk update projects
 * @param {Array} projects - Array of project objects
 * @returns {Object} { success: boolean, created: number, updated: number, errors: Array }
 */
function bulkUpdateProjects(projects) {
    try {
        if (!Array.isArray(projects)) {
            return { success: false, error: 'Projects must be an array', code: 'INVALID_INPUT' };
        }
        
        if (projects.length === 0) {
            return { success: true, created: 0, updated: 0, errors: [] };
        }
        
        let created = 0;
        let updated = 0;
        const errors = [];
        
        projects.forEach((project, index) => {
            const result = saveProject(project, 'admin', null);
            if (result.success) {
                if (result.action === 'created') created++;
                if (result.action === 'updated') updated++;
            } else {
                errors.push({
                    index: index,
                    id: project.id,
                    error: result.error,
                    code: result.code
                });
            }
        });
        
        return {
            success: errors.length === 0,
            created: created,
            updated: updated,
            total: projects.length,
            errors: errors
        };
    } catch (error) {
        console.error('bulkUpdateProjects Error:', error);
        return { success: false, error: error.message, code: 'BULK_UPDATE_ERROR' };
    }
}

/**
 * Bulk update members
 * @param {Array} members - Array of member objects
 * @returns {Object} { success: boolean, created: number, updated: number, errors: Array }
 */
function bulkUpdateMembers(members) {
    try {
        if (!Array.isArray(members)) {
            return { success: false, error: 'Members must be an array', code: 'INVALID_INPUT' };
        }
        
        if (members.length === 0) {
            return { success: true, created: 0, updated: 0, errors: [] };
        }
        
        let created = 0;
        let updated = 0;
        const errors = [];
        
        members.forEach((member, index) => {
            const result = saveMember(member);
            if (result.success) {
                if (result.action === 'created') created++;
                if (result.action === 'updated') updated++;
            } else {
                errors.push({
                    index: index,
                    member_id: member.member_id,
                    error: result.error,
                    code: result.code
                });
            }
        });
        
        return {
            success: errors.length === 0,
            created: created,
            updated: updated,
            total: members.length,
            errors: errors
        };
    } catch (error) {
        console.error('bulkUpdateMembers Error:', error);
        return { success: false, error: error.message, code: 'BULK_UPDATE_ERROR' };
    }
}

// ============================================================
// =================== 🛠️ HELPER FUNCTIONS ====================
// ============================================================

/**
 * Get spreadsheet instance
 * @returns {Spreadsheet} Google Spreadsheet object
 */
function getSpreadsheet() {
    try {
        return SpreadsheetApp.openById(SHEET_ID);
    } catch (error) {
        throw new Error('Cannot access spreadsheet. Check SHEET_ID and permissions.');
    }
}

/**
 * Get specific sheet by name
 * @param {string} sheetName - Name of the sheet/tab
 * @returns {Sheet} Google Sheet object
 */
function getSheet(sheetName) {
    const spreadsheet = getSpreadsheet();
    const sheet = spreadsheet.getSheetByName(sheetName);
    
    if (!sheet) {
        throw new Error(`Sheet "${sheetName}" not found. Run setupSheets() first.`);
    }
    
    return sheet;
}

/**
 * Convert sheet data to array of objects
 * @param {Sheet} sheet - Google Sheet object
 * @param {Array} columns - Column names array
 * @returns {Array} Array of objects
 */
function sheetToArray(sheet, columns) {
    const lastRow = sheet.getLastRow();
    
    // If only header row or empty, return empty array
    if (lastRow <= 1) {
        return [];
    }
    
    const dataRange = sheet.getRange(2, 1, lastRow - 1, columns.length);
    const values = dataRange.getValues();
    
    return values
        .map(row => rowToObject(row, columns))
        .filter(obj => {
            // Filter out empty rows (check first column)
            const firstColValue = obj[columns[0]];
            return firstColValue !== '' && firstColValue !== null && firstColValue !== undefined;
        });
}

/**
 * Convert row array to object
 * @param {Array} row - Row values array
 * @param {Array} columns - Column names array
 * @returns {Object} Object with column names as keys
 */
function rowToObject(row, columns) {
    const obj = {};
    columns.forEach((col, index) => {
        let value = row[index];
        
        // Handle dates - convert to YYYY-MM-DD string
        if (value instanceof Date) {
            value = formatDateForOutput(value);
        }
        
        // Handle empty values
        obj[col] = value !== undefined && value !== null ? value : '';
    });
    return obj;
}

/**
 * Find row index by ID column
 * @param {Sheet} sheet - Google Sheet object
 * @param {string} id - ID value to find
 * @param {string} idColumn - Name of ID column (for logging)
 * @returns {number} Row index (1-based) or -1 if not found
 */
function findRowById(sheet, id, idColumn) {
    const lastRow = sheet.getLastRow();
    
    if (lastRow <= 1) {
        return -1;
    }
    
    // ID column is always the first column in our schema
    const idRange = sheet.getRange(2, 1, lastRow - 1, 1);
    const idValues = idRange.getValues();
    
    for (let i = 0; i < idValues.length; i++) {
        if (idValues[i][0] === id) {
            return i + 2; // +2 because row 1 is header and array is 0-indexed
        }
    }
    
    return -1;
}

/**
 * Format date for JSON output
 * @param {Date} date - Date object
 * @returns {string} YYYY-MM-DD format
 */
function formatDateForOutput(date) {
    if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
        return '';
    }
    
    try {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    } catch (e) {
        return '';
    }
}

/**
 * Format date for sheet storage
 * @param {Date} date - Date object
 * @returns {string} YYYY-MM-DD format
 */
function formatDateForSheet(date) {
    return formatDateForOutput(date);
}

/**
 * Get current timestamp in ISO format
 * @returns {string} ISO timestamp
 */
function getCurrentTimestamp() {
    return new Date().toISOString();
}

// ============================================================
// =================== 🔧 SETUP FUNCTIONS =====================
// ============================================================

/**
 * Initialize all sheets with headers
 * Run this function once to set up your Google Sheet
 * 
 * Schema v4.0:
 * - Projects: id, name, description, team_ids, file_links, file_names,
 *             status, start_date, deadline, status_changed_at, total_paused_ms, client_mood, urgency
 * - Members: member_id, name, email, role, avatar_url, status
 * - Users: user_id, email, password, role, linked_project_id, status, created_at
 */
function setupSheets() {
    const spreadsheet = getSpreadsheet();
    
    console.log('Setting up SquidX Pro Dashboard sheets...');
    console.log('Schema Version: ' + API_VERSION);
    
    // =================== PROJECTS SHEET ===================
    let projectsSheet = spreadsheet.getSheetByName(SHEETS.PROJECTS);
    
    if (!projectsSheet) {
        projectsSheet = spreadsheet.insertSheet(SHEETS.PROJECTS);
        console.log('Created Projects sheet');
    } else {
        // Clear existing headers to update schema
        const lastCol = projectsSheet.getLastColumn();
        if (lastCol > 0) {
            projectsSheet.getRange(1, 1, 1, Math.max(lastCol, PROJECT_COLUMNS.length)).clearContent();
        }
        console.log('Updating Projects sheet headers');
    }
    
    // Set headers for Projects
    const projectsHeaderRange = projectsSheet.getRange(1, 1, 1, PROJECT_COLUMNS.length);
    projectsHeaderRange.setValues([PROJECT_COLUMNS]);
    projectsHeaderRange.setFontWeight('bold');
    projectsHeaderRange.setBackground('#8b5cf6');
    projectsHeaderRange.setFontColor('#ffffff');
    projectsHeaderRange.setHorizontalAlignment('center');
    projectsHeaderRange.setVerticalAlignment('middle');
    
    // Set row height for header
    projectsSheet.setRowHeight(1, 40);
    
    // Freeze header row
    projectsSheet.setFrozenRows(1);
    
    // Set column widths for Projects
    const projectColumnWidths = {
        'id': 180,
        'name': 280,
        'description': 350,
        'team_ids': 180,
        'file_links': 250,
        'file_names': 180,
        'status': 100,
        'start_date': 110,
        'deadline': 110,
        'status_changed_at': 180,
        'total_paused_ms': 120,
        'client_mood': 100,
        'urgency': 90
    };
    
    PROJECT_COLUMNS.forEach((col, index) => {
        const width = projectColumnWidths[col] || 120;
        projectsSheet.setColumnWidth(index + 1, width);
    });
    
    // Add data validation for status column
    const statusColumn = PROJECT_COLUMNS.indexOf('status') + 1;
    const lastDataRow = Math.max(projectsSheet.getLastRow(), 100);
    const statusValidation = SpreadsheetApp.newDataValidation()
        .requireValueInList(VALID_VALUES.PROJECT_STATUS, true)
        .setAllowInvalid(false)
        .build();
    projectsSheet.getRange(2, statusColumn, lastDataRow, 1).setDataValidation(statusValidation);
    
    // Add data validation for urgency column
    const urgencyColumn = PROJECT_COLUMNS.indexOf('urgency') + 1;
    const urgencyValidation = SpreadsheetApp.newDataValidation()
        .requireValueInList(VALID_VALUES.URGENCY, true)
        .setAllowInvalid(false)
        .build();
    projectsSheet.getRange(2, urgencyColumn, lastDataRow, 1).setDataValidation(urgencyValidation);
    
    // Add data validation for client_mood column
    const moodColumn = PROJECT_COLUMNS.indexOf('client_mood') + 1;
    const moodValidation = SpreadsheetApp.newDataValidation()
        .requireValueInList(VALID_VALUES.CLIENT_MOOD, true)
        .setAllowInvalid(false)
        .build();
    projectsSheet.getRange(2, moodColumn, lastDataRow, 1).setDataValidation(moodValidation);
    
    console.log('Projects sheet setup complete');
    
    // =================== MEMBERS SHEET ====================
    let membersSheet = spreadsheet.getSheetByName(SHEETS.MEMBERS);
    
    if (!membersSheet) {
        membersSheet = spreadsheet.insertSheet(SHEETS.MEMBERS);
        console.log('Created Members sheet');
    } else {
        const lastCol = membersSheet.getLastColumn();
        if (lastCol > 0) {
            membersSheet.getRange(1, 1, 1, Math.max(lastCol, MEMBER_COLUMNS.length)).clearContent();
        }
        console.log('Updating Members sheet headers');
    }
    
    // Set headers for Members
    const membersHeaderRange = membersSheet.getRange(1, 1, 1, MEMBER_COLUMNS.length);
    membersHeaderRange.setValues([MEMBER_COLUMNS]);
    membersHeaderRange.setFontWeight('bold');
    membersHeaderRange.setBackground('#8b5cf6');
    membersHeaderRange.setFontColor('#ffffff');
    membersHeaderRange.setHorizontalAlignment('center');
    membersHeaderRange.setVerticalAlignment('middle');
    
    membersSheet.setRowHeight(1, 40);
    membersSheet.setFrozenRows(1);
    
    // Set column widths for Members
    const memberColumnWidths = {
        'member_id': 180,
        'name': 200,
        'email': 220,
        'role': 180,
        'avatar_url': 300,
        'status': 100
    };
    
    MEMBER_COLUMNS.forEach((col, index) => {
        const width = memberColumnWidths[col] || 120;
        membersSheet.setColumnWidth(index + 1, width);
    });
    
    // Add data validation for status column
    const memberStatusColumn = MEMBER_COLUMNS.indexOf('status') + 1;
    const memberStatusValidation = SpreadsheetApp.newDataValidation()
        .requireValueInList(VALID_VALUES.MEMBER_STATUS, true)
        .setAllowInvalid(false)
        .build();
    membersSheet.getRange(2, memberStatusColumn, 100, 1).setDataValidation(memberStatusValidation);
    
    console.log('Members sheet setup complete');
    
    // =================== USERS SHEET ======================
    let usersSheet = spreadsheet.getSheetByName(SHEETS.USERS);
    
    if (!usersSheet) {
        usersSheet = spreadsheet.insertSheet(SHEETS.USERS);
        console.log('Created Users sheet');
    } else {
        const lastCol = usersSheet.getLastColumn();
        if (lastCol > 0) {
            usersSheet.getRange(1, 1, 1, Math.max(lastCol, USER_COLUMNS.length)).clearContent();
        }
        console.log('Updating Users sheet headers');
    }
    
    // Set headers for Users
    const usersHeaderRange = usersSheet.getRange(1, 1, 1, USER_COLUMNS.length);
    usersHeaderRange.setValues([USER_COLUMNS]);
    usersHeaderRange.setFontWeight('bold');
    usersHeaderRange.setBackground('#8b5cf6');
    usersHeaderRange.setFontColor('#ffffff');
    usersHeaderRange.setHorizontalAlignment('center');
    usersHeaderRange.setVerticalAlignment('middle');
    
    usersSheet.setRowHeight(1, 40);
    usersSheet.setFrozenRows(1);
    
    // Set column widths for Users
    const userColumnWidths = {
        'user_id': 180,
        'email': 250,
        'password': 150,
        'role': 100,
        'linked_project_id': 180,
        'status': 100,
        'created_at': 180
    };
    
    USER_COLUMNS.forEach((col, index) => {
        const width = userColumnWidths[col] || 120;
        usersSheet.setColumnWidth(index + 1, width);
    });
    
    // Add data validation for role column
    const roleColumn = USER_COLUMNS.indexOf('role') + 1;
    const roleValidation = SpreadsheetApp.newDataValidation()
        .requireValueInList(VALID_VALUES.USER_ROLE, true)
        .setAllowInvalid(false)
        .build();
    usersSheet.getRange(2, roleColumn, 100, 1).setDataValidation(roleValidation);
    
    // Add data validation for status column
    const userStatusColumn = USER_COLUMNS.indexOf('status') + 1;
    const userStatusValidation = SpreadsheetApp.newDataValidation()
        .requireValueInList(VALID_VALUES.USER_STATUS, true)
        .setAllowInvalid(false)
        .build();
    usersSheet.getRange(2, userStatusColumn, 100, 1).setDataValidation(userStatusValidation);
    
    console.log('Users sheet setup complete');
    
    return `Sheets setup complete! Schema version: ${API_VERSION}`;
}

/**
 * Add sample data for testing including sample users
 */
function addSampleData() {
    const today = new Date();
    const todayStr = formatDateForOutput(today);
    
    // Helper functions for dates
    function addDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return formatDateForOutput(result);
    }
    
    function subtractDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() - days);
        return formatDateForOutput(result);
    }
    
    console.log('Adding sample data...');
    
    // =================== SAMPLE USERS ===================
    const sampleUsers = [
        {
            user_id: 'u_admin_001',
            email: 'admin@squidx.com',
            password: 'admin123',
            role: 'admin',
            linked_project_id: '',
            status: 'active',
            created_at: new Date().toISOString()
        },
        {
            user_id: 'u_member_001',
            email: 'alex@squidx.com',
            password: 'member123',
            role: 'member',
            linked_project_id: '',
            status: 'active',
            created_at: new Date().toISOString()
        },
        {
            user_id: 'u_member_002',
            email: 'sarah@squidx.com',
            password: 'member123',
            role: 'member',
            linked_project_id: '',
            status: 'active',
            created_at: new Date().toISOString()
        },
        {
            user_id: 'u_client_001',
            email: 'client@acme.com',
            password: 'client123',
            role: 'client',
            linked_project_id: 'p_sample_001',
            status: 'active',
            created_at: new Date().toISOString()
        }
    ];
    
    // =================== SAMPLE MEMBERS ===================
    const sampleMembers = [
        {
            member_id: 'm_sample_001',
            name: 'Alex Johnson',
            email: 'alex@squidx.com',
            role: 'Lead Developer',
            avatar_url: 'https://i.pravatar.cc/150?u=alex',
            status: 'Available'
        },
        {
            member_id: 'm_sample_002',
            name: 'Sarah Chen',
            email: 'sarah@squidx.com',
            role: 'UI/UX Designer',
            avatar_url: 'https://i.pravatar.cc/150?u=sarah',
            status: 'Busy'
        },
        {
            member_id: 'm_sample_003',
            name: 'Mike Williams',
            email: 'mike@squidx.com',
            role: 'Project Manager',
            avatar_url: 'https://i.pravatar.cc/150?u=mike',
            status: 'Available'
        },
        {
            member_id: 'm_sample_004',
            name: 'Emma Davis',
            email: '', // No email - contractor without login
            role: 'Backend Developer',
            avatar_url: 'https://i.pravatar.cc/150?u=emma',
            status: 'On Leave'
        },
        {
            member_id: 'm_sample_005',
            name: 'James Wilson',
            email: '',
            role: 'Content Strategist',
            avatar_url: 'https://i.pravatar.cc/150?u=james',
            status: 'Available'
        }
    ];
    
    // =================== SAMPLE PROJECTS ===================
    const sampleProjects = [
        {
            id: 'p_sample_001',
            name: 'E-commerce Website Redesign',
            description: '<p>Complete overhaul of the client\'s online store with <strong>modern UI/UX</strong>.</p><ul><li>Mobile-first responsive design</li><li>Improved checkout flow</li><li>New product page layouts</li><li>Performance optimization</li></ul>',
            team_ids: 'm_sample_001,m_sample_002',
            file_links: 'https://figma.com/example-design,https://docs.google.com/example-brief',
            file_names: 'Design Mockups,Project Brief',
            status: 'Active',
            start_date: subtractDays(today, 14),
            deadline: addDays(today, 21),
            status_changed_at: '',
            total_paused_ms: 0,
            client_mood: 'Happy',
            urgency: 'High'
        },
        {
            id: 'p_sample_002',
            name: 'Mobile App Development',
            description: '<p>Native iOS and Android app for fitness tracking.</p><p>Key features include:</p><ul><li>Workout logging</li><li>Progress charts</li><li>Social features</li><li>Integration with wearables</li></ul>',
            team_ids: 'm_sample_001,m_sample_003,m_sample_004',
            file_links: 'https://github.com/example-repo',
            file_names: 'GitHub Repository',
            status: 'Active',
            start_date: subtractDays(today, 30),
            deadline: addDays(today, 60),
            status_changed_at: '',
            total_paused_ms: 0,
            client_mood: 'Curious',
            urgency: 'Medium'
        },
        {
            id: 'p_sample_003',
            name: 'Brand Identity Package',
            description: '<p>Complete brand identity refresh including:</p><ul><li>Logo redesign</li><li>Color palette</li><li>Typography guidelines</li><li>Brand voice document</li></ul>',
            team_ids: 'm_sample_002',
            file_links: '',
            file_names: '',
            status: 'On Hold',
            start_date: subtractDays(today, 45),
            deadline: subtractDays(today, 5),
            status_changed_at: subtractDays(today, 10) + 'T14:30:00.000Z',
            total_paused_ms: 0,
            client_mood: 'Concerned',
            urgency: 'Low'
        },
        {
            id: 'p_sample_004',
            name: 'Marketing Campaign Q1',
            description: '<p>End of quarter marketing initiative across all digital channels.</p><p>Included social media, email marketing, and PPC campaigns.</p>',
            team_ids: 'm_sample_001,m_sample_002,m_sample_003,m_sample_005',
            file_links: 'https://docs.google.com/campaign-results',
            file_names: 'Campaign Results',
            status: 'Completed',
            start_date: subtractDays(today, 90),
            deadline: subtractDays(today, 30),
            status_changed_at: subtractDays(today, 28) + 'T16:00:00.000Z',
            total_paused_ms: 0,
            client_mood: 'Happy',
            urgency: 'Medium'
        },
        {
            id: 'p_sample_005',
            name: 'Social Media Strategy',
            description: '<p>Develop comprehensive social media content calendar and engagement strategy.</p>',
            team_ids: 'm_sample_003,m_sample_005',
            file_links: '',
            file_names: '',
            status: 'Active',
            start_date: subtractDays(today, 10),
            deadline: subtractDays(today, 3),
            status_changed_at: '',
            total_paused_ms: 0,
            client_mood: 'Upset',
            urgency: 'Urgent'
        },
        {
            id: 'p_sample_006',
            name: 'Internal Dashboard Tool',
            description: '<p>Build an internal analytics dashboard for tracking KPIs.</p><ul><li>Real-time data updates</li><li>Custom report generation</li><li>Role-based access</li></ul>',
            team_ids: 'm_sample_001,m_sample_004',
            file_links: '',
            file_names: '',
            status: 'Active',
            start_date: todayStr,
            deadline: addDays(today, 45),
            status_changed_at: '',
            total_paused_ms: 0,
            client_mood: 'Curious',
            urgency: 'Medium'
        }
    ];
    
    // Add users first
    let usersAdded = 0;
    sampleUsers.forEach(user => {
        const result = saveUser(user);
        if (result.success) usersAdded++;
    });
    console.log(`Added ${usersAdded} users`);
    
    // Add members
    let membersAdded = 0;
    sampleMembers.forEach(member => {
        const result = saveMember(member);
        if (result.success) membersAdded++;
    });
    console.log(`Added ${membersAdded} members`);
    
    // Add projects
    let projectsAdded = 0;
    sampleProjects.forEach(project => {
        const result = saveProject(project, 'admin', null);
        if (result.success) projectsAdded++;
    });
    console.log(`Added ${projectsAdded} projects`);
    
    return `Sample data added: ${usersAdded} users, ${membersAdded} members, ${projectsAdded} projects\n\nTest Logins:\n- Admin: admin@squidx.com / admin123\n- Member: alex@squidx.com / member123\n- Client: client@acme.com / client123`;
}

/**
 * Clear all data (except headers)
 * Use with caution!
 */
function clearAllData() {
    const spreadsheet = getSpreadsheet();
    
    console.log('Clearing all data...');
    
    // Clear Projects
    const projectsSheet = spreadsheet.getSheetByName(SHEETS.PROJECTS);
    if (projectsSheet && projectsSheet.getLastRow() > 1) {
        projectsSheet.deleteRows(2, projectsSheet.getLastRow() - 1);
        console.log('Cleared Projects data');
    }
    
    // Clear Members
    const membersSheet = spreadsheet.getSheetByName(SHEETS.MEMBERS);
    if (membersSheet && membersSheet.getLastRow() > 1) {
        membersSheet.deleteRows(2, membersSheet.getLastRow() - 1);
        console.log('Cleared Members data');
    }
    
    // Clear Users
    const usersSheet = spreadsheet.getSheetByName(SHEETS.USERS);
    if (usersSheet && usersSheet.getLastRow() > 1) {
        usersSheet.deleteRows(2, usersSheet.getLastRow() - 1);
        console.log('Cleared Users data');
    }
    
    return 'All data cleared! Headers preserved.';
}

// ============================================================
// =================== 🔄 MIGRATION FUNCTIONS =================
// ============================================================

/**
 * Migrate from v3.0 to v4.0 schema
 * Adds: total_paused_ms to Projects, email to Members, Users sheet
 * 
 * Run this if upgrading from previous version
 */
function migrateToV4() {
    const spreadsheet = getSpreadsheet();
    
    console.log('Starting migration to v4.0...');
    
    // =================== MIGRATE PROJECTS ===================
    const projectsSheet = spreadsheet.getSheetByName(SHEETS.PROJECTS);
    
    if (projectsSheet) {
        const lastRow = projectsSheet.getLastRow();
        
        if (lastRow > 1) {
            // Get current headers
            const currentHeaders = projectsSheet.getRange(1, 1, 1, 20).getValues()[0].filter(h => h !== '');
            console.log('Current project headers:', currentHeaders.join(', '));
            
            // Check if already has total_paused_ms
            if (!currentHeaders.includes('total_paused_ms')) {
                console.log('Adding total_paused_ms column to Projects...');
                
                // Get all data
                const allData = projectsSheet.getRange(1, 1, lastRow, currentHeaders.length).getValues();
                const headers = allData[0];
                const data = allData.slice(1);
                
                // Map old column indices
                const columnMap = {};
                headers.forEach((header, index) => {
                    columnMap[header] = index;
                });
                
                // Transform data to new schema
                const newData = data.map(row => {
                    const oldObj = {};
                    headers.forEach((header, index) => {
                        oldObj[header] = row[index];
                    });
                    
                    return {
                        id: oldObj.id || '',
                        name: oldObj.name || '',
                        description: oldObj.description || oldObj.brief || '',
                        team_ids: oldObj.team_ids || '',
                        file_links: oldObj.file_links || '',
                        file_names: oldObj.file_names || '',
                        status: oldObj.status || 'Active',
                        start_date: formatDateValue(oldObj.start_date),
                        deadline: formatDateValue(oldObj.deadline),
                        status_changed_at: oldObj.status_changed_at || '',
                        total_paused_ms: 0, // New column
                        client_mood: oldObj.client_mood || 'Curious',
                        urgency: oldObj.urgency || 'Medium'
                    };
                });
                
                // Clear and rewrite
                projectsSheet.clear();
                projectsSheet.getRange(1, 1, 1, PROJECT_COLUMNS.length).setValues([PROJECT_COLUMNS]);
                
                newData.forEach(project => {
                    if (project.id) {
                        saveProject(project, 'admin', null);
                    }
                });
                
                console.log(`Migrated ${newData.length} projects`);
            }
        }
    }
    
    // =================== MIGRATE MEMBERS ===================
    const membersSheet = spreadsheet.getSheetByName(SHEETS.MEMBERS);
    
    if (membersSheet) {
        const lastRow = membersSheet.getLastRow();
        
        if (lastRow > 1) {
            const currentHeaders = membersSheet.getRange(1, 1, 1, 10).getValues()[0].filter(h => h !== '');
            
            // Check if already has email column
            if (!currentHeaders.includes('email')) {
                console.log('Adding email column to Members...');
                
                const allData = membersSheet.getRange(1, 1, lastRow, currentHeaders.length).getValues();
                const headers = allData[0];
                const data = allData.slice(1);
                
                const newData = data.map(row => {
                    const oldObj = {};
                    headers.forEach((header, index) => {
                        oldObj[header] = row[index];
                    });
                    
                    return {
                        member_id: oldObj.member_id || '',
                        name: oldObj.name || '',
                        email: '', // New column - empty by default
                        role: oldObj.role || '',
                        avatar_url: oldObj.avatar_url || '',
                        status: oldObj.status || 'Available'
                    };
                });
                
                // Clear and rewrite
                membersSheet.clear();
                membersSheet.getRange(1, 1, 1, MEMBER_COLUMNS.length).setValues([MEMBER_COLUMNS]);
                
                newData.forEach(member => {
                    if (member.member_id) {
                        saveMember(member);
                    }
                });
                
                console.log(`Migrated ${newData.length} members`);
            }
        }
    }
    
    // =================== CREATE USERS SHEET ===================
    let usersSheet = spreadsheet.getSheetByName(SHEETS.USERS);
    
    if (!usersSheet) {
        console.log('Creating Users sheet...');
        setupSheets();
    }
    
    console.log('Migration to v4.0 complete!');
    
    return `Migration to v4.0 complete! Please run setupSheets() to ensure all validations are in place.`;
}

/**
 * Helper to format date values during migration
 */
function formatDateValue(value) {
    if (!value) return '';
    if (value instanceof Date) return formatDateForOutput(value);
    if (typeof value === 'string' && value.trim() !== '') return value;
    return '';
}

// ============================================================
// =================== 🧪 TEST FUNCTIONS ======================
// ============================================================

/**
 * Test API connectivity and basic operations
 */
function testAPI() {
    console.log('='.repeat(50));
    console.log('SquidX Pro API Test Suite');
    console.log('Version: ' + API_VERSION);
    console.log('='.repeat(50));
    
    const results = [];
    
    // Test 1: Get Projects
    console.log('\n[Test 1] getProjects()');
    const projects = getProjects();
    results.push({
        name: 'Get Projects',
        passed: projects.success,
        count: projects.count || 0
    });
    console.log(`  Result: ${projects.success ? 'PASS' : 'FAIL'} (${projects.count || 0} projects)`);
    
    // Test 2: Get Members
    console.log('\n[Test 2] getMembers()');
    const members = getMembers();
    results.push({
        name: 'Get Members',
        passed: members.success,
        count: members.count || 0
    });
    console.log(`  Result: ${members.success ? 'PASS' : 'FAIL'} (${members.count || 0} members)`);
    
    // Test 3: Get Users
    console.log('\n[Test 3] getUsers()');
    const users = getUsers();
    results.push({
        name: 'Get Users',
        passed: users.success,
        count: users.count || 0
    });
    console.log(`  Result: ${users.success ? 'PASS' : 'FAIL'} (${users.count || 0} users)`);
    
    // Test 4: Get All Data
    console.log('\n[Test 4] getAllData()');
    const allData = getAllData();
    results.push({
        name: 'Get All Data',
        passed: allData.success
    });
    console.log(`  Result: ${allData.success ? 'PASS' : 'FAIL'}`);
    
    // Test 5: Login Test
    console.log('\n[Test 5] login() with invalid credentials');
    const invalidLogin = login('invalid@test.com', 'wrongpassword');
    const loginTestPassed = !invalidLogin.success && invalidLogin.code === 'INVALID_CREDENTIALS';
    results.push({
        name: 'Login Validation',
        passed: loginTestPassed
    });
    console.log(`  Result: ${loginTestPassed ? 'PASS' : 'FAIL'}`);
    
    // Test 6: Role-based data filtering
    console.log('\n[Test 6] getAllDataForRole() - Member filtering');
    if (members.success && members.data.length > 0) {
        const testMember = members.data[0];
        const memberData = getAllDataForRole('member', testMember.member_id, null);
        results.push({
            name: 'Role-based Filtering',
            passed: memberData.success
        });
        console.log(`  Result: ${memberData.success ? 'PASS' : 'FAIL'} (${memberData.projectCount || 0} projects for member)`);
    } else {
        results.push({
            name: 'Role-based Filtering',
            passed: false
        });
        console.log('  Result: SKIP (no members)');
    }
    
    // Test 7: Session token generation and validation
    console.log('\n[Test 7] Session token generation');
    const testToken = generateSessionToken('test_user_123');
    const tokenData = decodeSessionToken(testToken);
    const tokenTestPassed = tokenData && tokenData.userId === 'test_user_123';
    results.push({
        name: 'Session Tokens',
        passed: tokenTestPassed
    });
    console.log(`  Result: ${tokenTestPassed ? 'PASS' : 'FAIL'}`);
    
    // Summary
    console.log('\n' + '='.repeat(50));
    console.log('Test Summary');
    console.log('='.repeat(50));
    
    const passed = results.filter(r => r.passed).length;
    const total = results.length;
    
    results.forEach(r => {
        console.log(`  ${r.passed ? '✓' : '✗'} ${r.name}`);
    });
    
    console.log(`\nTotal: ${passed}/${total} tests passed`);
    console.log('='.repeat(50));
    
    return {
        passed: passed,
        total: total,
        allPassed: passed === total,
        results: results
    };
}

/**
 * Test login flow
 */
function testLogin() {
    console.log('Testing login flow...');
    
    // Test with sample admin
    const result = login('admin@squidx.com', 'admin123');
    console.log('Login result:', JSON.stringify(result, null, 2));
    
    if (result.success) {
        console.log('Session token:', result.sessionToken);
        console.log('Expires at:', result.expiresAt);
        
        // Validate session
        const validateResult = validateSession(result.sessionToken, result.user.user_id);
        console.log('Session validation:', JSON.stringify(validateResult, null, 2));
    }
    
    return result;
}

/**
 * Test pause/resume logic
 */
function testPauseLogic() {
    console.log('Testing pause/resume logic...');
    
    // Simulate a pause scenario
    const oldStatus = 'On Hold';
    const newStatus = 'Active';
    const pausedAt = new Date(Date.now() - (2 * 24 * 60 * 60 * 1000)).toISOString(); // 2 days ago
    const currentPausedMs = 0;
    const deadline = formatDateForOutput(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)); // 7 days from now
    
    const result = handleStatusChange(oldStatus, newStatus, pausedAt, currentPausedMs, deadline);
    
    console.log('Pause test result:', {
        totalPausedMs: result.totalPausedMs,
        totalPausedDays: (result.totalPausedMs / (24 * 60 * 60 * 1000)).toFixed(2),
        originalDeadline: deadline,
        extendedDeadline: result.extendedDeadline
    });
    
    return result;
}

/**
 * Get schema information
 */
function getSchemaInfo() {
    return {
        version: API_VERSION,
        projectColumns: PROJECT_COLUMNS,
        memberColumns: MEMBER_COLUMNS,
        userColumns: USER_COLUMNS,
        validValues: VALID_VALUES,
        sheetId: SHEET_ID,
        sessionDuration: SESSION_DURATION_MS
    };
}

/**
 * Display current data counts
 */
function getDataCounts() {
    const projects = getProjects();
    const members = getMembers();
    const users = getUsers();
    
    const statusCounts = {};
    const urgencyCounts = {};
    const roleCounts = {};
    
    if (projects.success) {
        projects.data.forEach(p => {
            statusCounts[p.status] = (statusCounts[p.status] || 0) + 1;
            urgencyCounts[p.urgency] = (urgencyCounts[p.urgency] || 0) + 1;
        });
    }
    
    if (users.success) {
        users.data.forEach(u => {
            roleCounts[u.role] = (roleCounts[u.role] || 0) + 1;
        });
    }
    
    return {
        projects: {
            total: projects.count || 0,
            byStatus: statusCounts,
            byUrgency: urgencyCounts
        },
        members: {
            total: members.count || 0
        },
        users: {
            total: users.count || 0,
            byRole: roleCounts
        }
    };
=======
// ============================================================
// =================== ⚙️ CONFIGURATION =======================
// ============================================================

/**
 * 🔗 YOUR GOOGLE SHEET ID
 * The ID is already configured for your sheet
 */
const SHEET_ID = '1jo5QuLjW_-DQvEUp_4our9xwDBhI98WOiP28_fmhhcA';

/**
 * Sheet/Tab names - must match exactly with your Google Sheet tabs
 */
const SHEETS = {
    PROJECTS: 'Projects',
    MEMBERS: 'Members'
};

/**
 * Column headers for Projects sheet
 * Schema v3.0 - With timer states, urgency, and status tracking
 */
const PROJECT_COLUMNS = [
    'id',
    'name',
    'description',
    'team_ids',
    'file_links',
    'file_names',
    'status',
    'start_date',
    'deadline',
    'status_changed_at',
    'client_mood',
    'urgency'
];

/**
 * Column headers for Members sheet
 */
const MEMBER_COLUMNS = [
    'member_id',
    'name',
    'role',
    'avatar_url',
    'status'
];

/**
 * Valid values for dropdowns
 */
const VALID_VALUES = {
    PROJECT_STATUS: ['Active', 'On Hold', 'Completed', 'Cancelled'],
    MEMBER_STATUS: ['Available', 'Busy', 'On Leave'],
    CLIENT_MOOD: ['Curious', 'Happy', 'Neutral', 'Concerned', 'Upset'],
    URGENCY: ['Low', 'Medium', 'High', 'Urgent']
};

/**
 * API Version
 */
const API_VERSION = '3.0';

// ============================================================
// =================== 🌐 WEB APP HANDLERS ====================
// ============================================================

/**
 * Handle GET requests
 * Used for health checks and basic info
 */
function doGet(e) {
    const response = {
        success: true,
        message: 'SquidX Pro API is running',
        version: API_VERSION,
        timestamp: new Date().toISOString(),
        endpoints: [
            'getProjects', 'getProject', 'saveProject', 'deleteProject',
            'getMembers', 'getMember', 'saveMember', 'deleteMember',
            'getAllData', 'ping', 'getSchema'
        ]
    };
    
    return createJsonResponse(response);
}

/**
 * Handle POST requests
 * Main entry point for all API operations
 */
function doPost(e) {
    const startTime = new Date().getTime();
    
    try {
        // Parse request body
        const requestData = JSON.parse(e.postData.contents);
        const action = requestData.action;
        const requestId = requestData.requestId || generateRequestId();
        
        // Log incoming request
        console.log(`[${requestId}] Action: ${action}`);
        
        // Route to appropriate handler
        let result;
        
        switch (action) {
            // =================== PROJECTS ===================
            case 'getProjects':
                result = getProjects();
                break;
                
            case 'getProject':
                result = getProject(requestData.id);
                break;
                
            case 'saveProject':
                result = saveProject(requestData.project);
                break;
                
            case 'deleteProject':
                result = deleteProject(requestData.id);
                break;
                
            // =================== MEMBERS ====================
            case 'getMembers':
                result = getMembers();
                break;
                
            case 'getMember':
                result = getMember(requestData.member_id);
                break;
                
            case 'saveMember':
                result = saveMember(requestData.member);
                break;
                
            case 'deleteMember':
                result = deleteMember(requestData.member_id);
                break;
                
            // =================== BATCH ======================
            case 'getAllData':
                result = getAllData();
                break;
                
            case 'bulkUpdateProjects':
                result = bulkUpdateProjects(requestData.projects);
                break;
                
            case 'bulkUpdateMembers':
                result = bulkUpdateMembers(requestData.members);
                break;
                
            // =================== UTILITY ====================
            case 'ping':
                result = {
                    success: true,
                    message: 'pong',
                    version: API_VERSION,
                    timestamp: new Date().toISOString()
                };
                break;
                
            case 'getSchema':
                result = {
                    success: true,
                    version: API_VERSION,
                    projectColumns: PROJECT_COLUMNS,
                    memberColumns: MEMBER_COLUMNS,
                    validValues: VALID_VALUES
                };
                break;
                
            default:
                result = {
                    success: false,
                    error: `Unknown action: ${action}`,
                    code: 'UNKNOWN_ACTION'
                };
        }
        
        // Add request metadata
        const endTime = new Date().getTime();
        result.requestId = requestId;
        result.duration = endTime - startTime;
        
        return createJsonResponse(result);
        
    } catch (error) {
        console.error('doPost Error:', error);
        return createJsonResponse({
            success: false,
            error: error.message || 'Internal server error',
            code: 'INTERNAL_ERROR',
            timestamp: new Date().toISOString()
        });
    }
}

/**
 * Create JSON response with proper CORS headers
 * @param {Object} data - Response data
 * @returns {TextOutput} Content service response
 */
function createJsonResponse(data) {
    return ContentService
        .createTextOutput(JSON.stringify(data))
        .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Generate unique request ID
 * @returns {string}
 */
function generateRequestId() {
    return 'req_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}

// ============================================================
// =================== 📊 PROJECTS CRUD =======================
// ============================================================

/**
 * Get all projects
 * @returns {Object} { success: boolean, data: Array, count: number }
 */
function getProjects() {
    try {
        const sheet = getSheet(SHEETS.PROJECTS);
        const data = sheetToArray(sheet, PROJECT_COLUMNS);
        
        // Sort by deadline (most urgent first), then by name
        data.sort((a, b) => {
            // Active projects first
            const statusOrder = { 'Active': 0, 'On Hold': 1, 'Completed': 2, 'Cancelled': 3 };
            const statusDiff = (statusOrder[a.status] || 0) - (statusOrder[b.status] || 0);
            if (statusDiff !== 0) return statusDiff;
            
            // Then by deadline
            if (a.deadline && b.deadline) {
                return new Date(a.deadline) - new Date(b.deadline);
            }
            if (a.deadline) return -1;
            if (b.deadline) return 1;
            
            // Then by name
            return (a.name || '').localeCompare(b.name || '');
        });
        
        return {
            success: true,
            data: data,
            count: data.length
        };
    } catch (error) {
        console.error('getProjects Error:', error);
        return { success: false, error: error.message, code: 'GET_PROJECTS_ERROR' };
    }
}

/**
 * Get single project by ID
 * @param {string} id - Project ID
 * @returns {Object} { success: boolean, data: Object }
 */
function getProject(id) {
    try {
        if (!id) {
            return { success: false, error: 'Project ID is required', code: 'MISSING_ID' };
        }
        
        const sheet = getSheet(SHEETS.PROJECTS);
        const rowIndex = findRowById(sheet, id, 'id');
        
        if (rowIndex === -1) {
            return { success: false, error: 'Project not found', code: 'NOT_FOUND' };
        }
        
        const row = sheet.getRange(rowIndex, 1, 1, PROJECT_COLUMNS.length).getValues()[0];
        const project = rowToObject(row, PROJECT_COLUMNS);
        
        return {
            success: true,
            data: project
        };
    } catch (error) {
        console.error('getProject Error:', error);
        return { success: false, error: error.message, code: 'GET_PROJECT_ERROR' };
    }
}

/**
 * Save project (create or update based on ID existence)
 * Handles status changes and date validation
 * @param {Object} project - Project data object
 * @returns {Object} { success: boolean, action: 'created'|'updated', id: string }
 */
function saveProject(project) {
    try {
        // Validate required fields
        if (!project) {
            return { success: false, error: 'Project data is required', code: 'MISSING_DATA' };
        }
        
        if (!project.id) {
            return { success: false, error: 'Project ID is required', code: 'MISSING_ID' };
        }
        
        if (!project.name || project.name.trim() === '') {
            return { success: false, error: 'Project name is required', code: 'MISSING_NAME' };
        }
        
        // Validate date range: start_date must not be after deadline
        if (project.start_date && project.deadline) {
            const startDate = new Date(project.start_date);
            const deadlineDate = new Date(project.deadline);
            
            startDate.setHours(0, 0, 0, 0);
            deadlineDate.setHours(0, 0, 0, 0);
            
            if (startDate > deadlineDate) {
                return {
                    success: false,
                    error: 'Start date cannot be after deadline',
                    code: 'INVALID_DATE_RANGE'
                };
            }
        }
        
        // Validate status
        if (project.status && !VALID_VALUES.PROJECT_STATUS.includes(project.status)) {
            return {
                success: false,
                error: `Invalid status. Must be one of: ${VALID_VALUES.PROJECT_STATUS.join(', ')}`,
                code: 'INVALID_STATUS'
            };
        }
        
        // Validate urgency
        if (project.urgency && !VALID_VALUES.URGENCY.includes(project.urgency)) {
            return {
                success: false,
                error: `Invalid urgency. Must be one of: ${VALID_VALUES.URGENCY.join(', ')}`,
                code: 'INVALID_URGENCY'
            };
        }
        
        // Validate client mood
        if (project.client_mood && !VALID_VALUES.CLIENT_MOOD.includes(project.client_mood)) {
            return {
                success: false,
                error: `Invalid client mood. Must be one of: ${VALID_VALUES.CLIENT_MOOD.join(', ')}`,
                code: 'INVALID_MOOD'
            };
        }
        
        const sheet = getSheet(SHEETS.PROJECTS);
        const rowIndex = findRowById(sheet, project.id, 'id');
        
        // Set defaults for missing optional fields
        const projectData = {
            id: project.id,
            name: project.name.trim(),
            description: project.description || '',
            team_ids: project.team_ids || '',
            file_links: project.file_links || '',
            file_names: project.file_names || '',
            status: project.status || 'Active',
            start_date: project.start_date || formatDateForSheet(new Date()),
            deadline: project.deadline || '',
            status_changed_at: project.status_changed_at || '',
            client_mood: project.client_mood || 'Curious',
            urgency: project.urgency || 'Medium'
        };
        
        // Prepare row data in column order
        const rowData = PROJECT_COLUMNS.map(col => {
            const value = projectData[col];
            return value !== undefined && value !== null ? value : '';
        });
        
        if (rowIndex === -1) {
            // Create new project - append row
            sheet.appendRow(rowData);
            console.log(`Created project: ${project.id}`);
            
            return {
                success: true,
                action: 'created',
                id: project.id,
                message: 'Project created successfully'
            };
        } else {
            // Update existing project
            sheet.getRange(rowIndex, 1, 1, PROJECT_COLUMNS.length).setValues([rowData]);
            console.log(`Updated project: ${project.id}`);
            
            return {
                success: true,
                action: 'updated',
                id: project.id,
                message: 'Project updated successfully'
            };
        }
    } catch (error) {
        console.error('saveProject Error:', error);
        return { success: false, error: error.message, code: 'SAVE_PROJECT_ERROR' };
    }
}

/**
 * Delete project by ID
 * @param {string} id - Project ID to delete
 * @returns {Object} { success: boolean }
 */
function deleteProject(id) {
    try {
        if (!id) {
            return { success: false, error: 'Project ID is required', code: 'MISSING_ID' };
        }
        
        const sheet = getSheet(SHEETS.PROJECTS);
        const rowIndex = findRowById(sheet, id, 'id');
        
        if (rowIndex === -1) {
            return { success: false, error: 'Project not found', code: 'NOT_FOUND' };
        }
        
        sheet.deleteRow(rowIndex);
        console.log(`Deleted project: ${id}`);
        
        return {
            success: true,
            action: 'deleted',
            id: id,
            message: 'Project deleted successfully'
        };
    } catch (error) {
        console.error('deleteProject Error:', error);
        return { success: false, error: error.message, code: 'DELETE_PROJECT_ERROR' };
    }
}

// ============================================================
// =================== 👥 MEMBERS CRUD ========================
// ============================================================

/**
 * Get all members
 * @returns {Object} { success: boolean, data: Array, count: number }
 */
function getMembers() {
    try {
        const sheet = getSheet(SHEETS.MEMBERS);
        const data = sheetToArray(sheet, MEMBER_COLUMNS);
        
        // Sort by name
        data.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
        
        return {
            success: true,
            data: data,
            count: data.length
        };
    } catch (error) {
        console.error('getMembers Error:', error);
        return { success: false, error: error.message, code: 'GET_MEMBERS_ERROR' };
    }
}

/**
 * Get single member by ID
 * @param {string} memberId - Member ID
 * @returns {Object} { success: boolean, data: Object }
 */
function getMember(memberId) {
    try {
        if (!memberId) {
            return { success: false, error: 'Member ID is required', code: 'MISSING_ID' };
        }
        
        const sheet = getSheet(SHEETS.MEMBERS);
        const rowIndex = findRowById(sheet, memberId, 'member_id');
        
        if (rowIndex === -1) {
            return { success: false, error: 'Member not found', code: 'NOT_FOUND' };
        }
        
        const row = sheet.getRange(rowIndex, 1, 1, MEMBER_COLUMNS.length).getValues()[0];
        const member = rowToObject(row, MEMBER_COLUMNS);
        
        return {
            success: true,
            data: member
        };
    } catch (error) {
        console.error('getMember Error:', error);
        return { success: false, error: error.message, code: 'GET_MEMBER_ERROR' };
    }
}

/**
 * Save member (create or update based on ID existence)
 * @param {Object} member - Member data object
 * @returns {Object} { success: boolean, action: 'created'|'updated', member_id: string }
 */
function saveMember(member) {
    try {
        // Validate required fields
        if (!member) {
            return { success: false, error: 'Member data is required', code: 'MISSING_DATA' };
        }
        
        if (!member.member_id) {
            return { success: false, error: 'Member ID is required', code: 'MISSING_ID' };
        }
        
        if (!member.name || member.name.trim() === '') {
            return { success: false, error: 'Member name is required', code: 'MISSING_NAME' };
        }
        
        // Validate status
        if (member.status && !VALID_VALUES.MEMBER_STATUS.includes(member.status)) {
            return {
                success: false,
                error: `Invalid status. Must be one of: ${VALID_VALUES.MEMBER_STATUS.join(', ')}`,
                code: 'INVALID_STATUS'
            };
        }
        
        const sheet = getSheet(SHEETS.MEMBERS);
        const rowIndex = findRowById(sheet, member.member_id, 'member_id');
        
        // Set defaults for missing optional fields
        const memberData = {
            member_id: member.member_id,
            name: member.name.trim(),
            role: member.role || '',
            avatar_url: member.avatar_url || '',
            status: member.status || 'Available'
        };
        
        // Prepare row data in column order
        const rowData = MEMBER_COLUMNS.map(col => {
            const value = memberData[col];
            return value !== undefined && value !== null ? value : '';
        });
        
        if (rowIndex === -1) {
            // Create new member - append row
            sheet.appendRow(rowData);
            console.log(`Created member: ${member.member_id}`);
            
            return {
                success: true,
                action: 'created',
                member_id: member.member_id,
                message: 'Member created successfully'
            };
        } else {
            // Update existing member
            sheet.getRange(rowIndex, 1, 1, MEMBER_COLUMNS.length).setValues([rowData]);
            console.log(`Updated member: ${member.member_id}`);
            
            return {
                success: true,
                action: 'updated',
                member_id: member.member_id,
                message: 'Member updated successfully'
            };
        }
    } catch (error) {
        console.error('saveMember Error:', error);
        return { success: false, error: error.message, code: 'SAVE_MEMBER_ERROR' };
    }
}

/**
 * Delete member by ID
 * @param {string} memberId - Member ID to delete
 * @returns {Object} { success: boolean }
 */
function deleteMember(memberId) {
    try {
        if (!memberId) {
            return { success: false, error: 'Member ID is required', code: 'MISSING_ID' };
        }
        
        const sheet = getSheet(SHEETS.MEMBERS);
        const rowIndex = findRowById(sheet, memberId, 'member_id');
        
        if (rowIndex === -1) {
            return { success: false, error: 'Member not found', code: 'NOT_FOUND' };
        }
        
        sheet.deleteRow(rowIndex);
        console.log(`Deleted member: ${memberId}`);
        
        return {
            success: true,
            action: 'deleted',
            member_id: memberId,
            message: 'Member deleted successfully'
        };
    } catch (error) {
        console.error('deleteMember Error:', error);
        return { success: false, error: error.message, code: 'DELETE_MEMBER_ERROR' };
    }
}

// ============================================================
// =================== 📦 BATCH OPERATIONS ====================
// ============================================================

/**
 * Get all data (projects and members) in one request
 * Optimized for initial app load
 * @returns {Object} { success: boolean, projects: Array, members: Array }
 */
function getAllData() {
    try {
        const projectsResult = getProjects();
        const membersResult = getMembers();
        
        return {
            success: projectsResult.success && membersResult.success,
            projects: projectsResult.success ? projectsResult.data : [],
            members: membersResult.success ? membersResult.data : [],
            projectCount: projectsResult.success ? projectsResult.count : 0,
            memberCount: membersResult.success ? membersResult.count : 0,
            version: API_VERSION,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error('getAllData Error:', error);
        return { success: false, error: error.message, code: 'GET_ALL_DATA_ERROR' };
    }
}

/**
 * Bulk update projects
 * @param {Array} projects - Array of project objects
 * @returns {Object} { success: boolean, created: number, updated: number, errors: Array }
 */
function bulkUpdateProjects(projects) {
    try {
        if (!Array.isArray(projects)) {
            return { success: false, error: 'Projects must be an array', code: 'INVALID_INPUT' };
        }
        
        if (projects.length === 0) {
            return { success: true, created: 0, updated: 0, errors: [] };
        }
        
        let created = 0;
        let updated = 0;
        const errors = [];
        
        projects.forEach((project, index) => {
            const result = saveProject(project);
            if (result.success) {
                if (result.action === 'created') created++;
                if (result.action === 'updated') updated++;
            } else {
                errors.push({
                    index: index,
                    id: project.id,
                    error: result.error,
                    code: result.code
                });
            }
        });
        
        return {
            success: errors.length === 0,
            created: created,
            updated: updated,
            total: projects.length,
            errors: errors
        };
    } catch (error) {
        console.error('bulkUpdateProjects Error:', error);
        return { success: false, error: error.message, code: 'BULK_UPDATE_ERROR' };
    }
}

/**
 * Bulk update members
 * @param {Array} members - Array of member objects
 * @returns {Object} { success: boolean, created: number, updated: number, errors: Array }
 */
function bulkUpdateMembers(members) {
    try {
        if (!Array.isArray(members)) {
            return { success: false, error: 'Members must be an array', code: 'INVALID_INPUT' };
        }
        
        if (members.length === 0) {
            return { success: true, created: 0, updated: 0, errors: [] };
        }
        
        let created = 0;
        let updated = 0;
        const errors = [];
        
        members.forEach((member, index) => {
            const result = saveMember(member);
            if (result.success) {
                if (result.action === 'created') created++;
                if (result.action === 'updated') updated++;
            } else {
                errors.push({
                    index: index,
                    member_id: member.member_id,
                    error: result.error,
                    code: result.code
                });
            }
        });
        
        return {
            success: errors.length === 0,
            created: created,
            updated: updated,
            total: members.length,
            errors: errors
        };
    } catch (error) {
        console.error('bulkUpdateMembers Error:', error);
        return { success: false, error: error.message, code: 'BULK_UPDATE_ERROR' };
    }
}

// ============================================================
// =================== 🛠️ HELPER FUNCTIONS ====================
// ============================================================

/**
 * Get spreadsheet instance
 * @returns {Spreadsheet} Google Spreadsheet object
 */
function getSpreadsheet() {
    try {
        return SpreadsheetApp.openById(SHEET_ID);
    } catch (error) {
        throw new Error('Cannot access spreadsheet. Check SHEET_ID and permissions.');
    }
}

/**
 * Get specific sheet by name
 * @param {string} sheetName - Name of the sheet/tab
 * @returns {Sheet} Google Sheet object
 */
function getSheet(sheetName) {
    const spreadsheet = getSpreadsheet();
    const sheet = spreadsheet.getSheetByName(sheetName);
    
    if (!sheet) {
        throw new Error(`Sheet "${sheetName}" not found. Run setupSheets() first.`);
    }
    
    return sheet;
}

/**
 * Convert sheet data to array of objects
 * @param {Sheet} sheet - Google Sheet object
 * @param {Array} columns - Column names array
 * @returns {Array} Array of objects
 */
function sheetToArray(sheet, columns) {
    const lastRow = sheet.getLastRow();
    
    // If only header row or empty, return empty array
    if (lastRow <= 1) {
        return [];
    }
    
    const dataRange = sheet.getRange(2, 1, lastRow - 1, columns.length);
    const values = dataRange.getValues();
    
    return values
        .map(row => rowToObject(row, columns))
        .filter(obj => {
            // Filter out empty rows (check first column)
            const firstColValue = obj[columns[0]];
            return firstColValue !== '' && firstColValue !== null && firstColValue !== undefined;
        });
}

/**
 * Convert row array to object
 * @param {Array} row - Row values array
 * @param {Array} columns - Column names array
 * @returns {Object} Object with column names as keys
 */
function rowToObject(row, columns) {
    const obj = {};
    columns.forEach((col, index) => {
        let value = row[index];
        
        // Handle dates - convert to YYYY-MM-DD string
        if (value instanceof Date) {
            value = formatDateForOutput(value);
        }
        
        // Handle empty values
        obj[col] = value !== undefined && value !== null ? value : '';
    });
    return obj;
}

/**
 * Find row index by ID column
 * @param {Sheet} sheet - Google Sheet object
 * @param {string} id - ID value to find
 * @param {string} idColumn - Name of ID column (for logging)
 * @returns {number} Row index (1-based) or -1 if not found
 */
function findRowById(sheet, id, idColumn) {
    const lastRow = sheet.getLastRow();
    
    if (lastRow <= 1) {
        return -1;
    }
    
    // ID column is always the first column in our schema
    const idRange = sheet.getRange(2, 1, lastRow - 1, 1);
    const idValues = idRange.getValues();
    
    for (let i = 0; i < idValues.length; i++) {
        if (idValues[i][0] === id) {
            return i + 2; // +2 because row 1 is header and array is 0-indexed
        }
    }
    
    return -1;
}

/**
 * Format date for JSON output
 * @param {Date} date - Date object
 * @returns {string} YYYY-MM-DD format
 */
function formatDateForOutput(date) {
    if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
        return '';
    }
    
    try {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    } catch (e) {
        return '';
    }
}

/**
 * Format date for sheet storage
 * @param {Date} date - Date object
 * @returns {string} YYYY-MM-DD format
 */
function formatDateForSheet(date) {
    return formatDateForOutput(date);
}

/**
 * Get current timestamp in ISO format
 * @returns {string} ISO timestamp
 */
function getCurrentTimestamp() {
    return new Date().toISOString();
}

// ============================================================
// =================== 🔧 SETUP FUNCTIONS =====================
// ============================================================

/**
 * Initialize sheets with headers
 * Run this function once to set up your Google Sheet
 * 
 * Schema v3.0:
 * - Projects: id, name, description, team_ids, file_links, file_names,
 *             status, start_date, deadline, status_changed_at, client_mood, urgency
 * - Members: member_id, name, role, avatar_url, status
 */
function setupSheets() {
    const spreadsheet = getSpreadsheet();
    
    console.log('Setting up SquidX Pro Dashboard sheets...');
    console.log('Schema Version: ' + API_VERSION);
    
    // =================== PROJECTS SHEET ===================
    let projectsSheet = spreadsheet.getSheetByName(SHEETS.PROJECTS);
    
    if (!projectsSheet) {
        projectsSheet = spreadsheet.insertSheet(SHEETS.PROJECTS);
        console.log('Created Projects sheet');
    } else {
        // Clear existing headers to update schema
        const lastCol = projectsSheet.getLastColumn();
        if (lastCol > 0) {
            projectsSheet.getRange(1, 1, 1, Math.max(lastCol, PROJECT_COLUMNS.length)).clearContent();
        }
        console.log('Updating Projects sheet headers');
    }
    
    // Set headers for Projects
    const projectsHeaderRange = projectsSheet.getRange(1, 1, 1, PROJECT_COLUMNS.length);
    projectsHeaderRange.setValues([PROJECT_COLUMNS]);
    projectsHeaderRange.setFontWeight('bold');
    projectsHeaderRange.setBackground('#8b5cf6');
    projectsHeaderRange.setFontColor('#ffffff');
    projectsHeaderRange.setHorizontalAlignment('center');
    projectsHeaderRange.setVerticalAlignment('middle');
    
    // Set row height for header
    projectsSheet.setRowHeight(1, 40);
    
    // Freeze header row
    projectsSheet.setFrozenRows(1);
    
    // Set column widths for Projects
    const projectColumnWidths = {
        'id': 180,
        'name': 280,
        'description': 350,
        'team_ids': 180,
        'file_links': 250,
        'file_names': 180,
        'status': 100,
        'start_date': 110,
        'deadline': 110,
        'status_changed_at': 180,
        'client_mood': 100,
        'urgency': 90
    };
    
    PROJECT_COLUMNS.forEach((col, index) => {
        const width = projectColumnWidths[col] || 120;
        projectsSheet.setColumnWidth(index + 1, width);
    });
    
    // Add data validation for status column
    const statusColumn = PROJECT_COLUMNS.indexOf('status') + 1;
    const lastDataRow = Math.max(projectsSheet.getLastRow(), 100); // Prepare for up to 100 rows
    const statusValidation = SpreadsheetApp.newDataValidation()
        .requireValueInList(VALID_VALUES.PROJECT_STATUS, true)
        .setAllowInvalid(false)
        .build();
    projectsSheet.getRange(2, statusColumn, lastDataRow, 1).setDataValidation(statusValidation);
    
    // Add data validation for urgency column
    const urgencyColumn = PROJECT_COLUMNS.indexOf('urgency') + 1;
    const urgencyValidation = SpreadsheetApp.newDataValidation()
        .requireValueInList(VALID_VALUES.URGENCY, true)
        .setAllowInvalid(false)
        .build();
    projectsSheet.getRange(2, urgencyColumn, lastDataRow, 1).setDataValidation(urgencyValidation);
    
    // Add data validation for client_mood column
    const moodColumn = PROJECT_COLUMNS.indexOf('client_mood') + 1;
    const moodValidation = SpreadsheetApp.newDataValidation()
        .requireValueInList(VALID_VALUES.CLIENT_MOOD, true)
        .setAllowInvalid(false)
        .build();
    projectsSheet.getRange(2, moodColumn, lastDataRow, 1).setDataValidation(moodValidation);
    
    console.log('Projects sheet setup complete');
    
    // =================== MEMBERS SHEET ====================
    let membersSheet = spreadsheet.getSheetByName(SHEETS.MEMBERS);
    
    if (!membersSheet) {
        membersSheet = spreadsheet.insertSheet(SHEETS.MEMBERS);
        console.log('Created Members sheet');
    } else {
        // Clear existing headers to update schema
        const lastCol = membersSheet.getLastColumn();
        if (lastCol > 0) {
            membersSheet.getRange(1, 1, 1, Math.max(lastCol, MEMBER_COLUMNS.length)).clearContent();
        }
        console.log('Updating Members sheet headers');
    }
    
    // Set headers for Members
    const membersHeaderRange = membersSheet.getRange(1, 1, 1, MEMBER_COLUMNS.length);
    membersHeaderRange.setValues([MEMBER_COLUMNS]);
    membersHeaderRange.setFontWeight('bold');
    membersHeaderRange.setBackground('#8b5cf6');
    membersHeaderRange.setFontColor('#ffffff');
    membersHeaderRange.setHorizontalAlignment('center');
    membersHeaderRange.setVerticalAlignment('middle');
    
    // Set row height for header
    membersSheet.setRowHeight(1, 40);
    
    // Freeze header row
    membersSheet.setFrozenRows(1);
    
    // Set column widths for Members
    const memberColumnWidths = {
        'member_id': 180,
        'name': 200,
        'role': 180,
        'avatar_url': 300,
        'status': 100
    };
    
    MEMBER_COLUMNS.forEach((col, index) => {
        const width = memberColumnWidths[col] || 120;
        membersSheet.setColumnWidth(index + 1, width);
    });
    
    // Add data validation for status column
    const memberStatusColumn = MEMBER_COLUMNS.indexOf('status') + 1;
    const memberStatusValidation = SpreadsheetApp.newDataValidation()
        .requireValueInList(VALID_VALUES.MEMBER_STATUS, true)
        .setAllowInvalid(false)
        .build();
    membersSheet.getRange(2, memberStatusColumn, 100, 1).setDataValidation(memberStatusValidation);
    
    console.log('Members sheet setup complete');
    
    return `Sheets setup complete! Schema version: ${API_VERSION}`;
}

/**
 * Add sample data for testing
 * Run this function to populate sheets with demo data
 */
function addSampleData() {
    const today = new Date();
    const todayStr = formatDateForOutput(today);
    
    // Helper functions for dates
    function addDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return formatDateForOutput(result);
    }
    
    function subtractDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() - days);
        return formatDateForOutput(result);
    }
    
    console.log('Adding sample data...');
    
    // Sample Members
    const sampleMembers = [
        {
            member_id: 'm_sample_001',
            name: 'Alex Johnson',
            role: 'Lead Developer',
            avatar_url: 'https://i.pravatar.cc/150?u=alex',
            status: 'Available'
        },
        {
            member_id: 'm_sample_002',
            name: 'Sarah Chen',
            role: 'UI/UX Designer',
            avatar_url: 'https://i.pravatar.cc/150?u=sarah',
            status: 'Busy'
        },
        {
            member_id: 'm_sample_003',
            name: 'Mike Williams',
            role: 'Project Manager',
            avatar_url: 'https://i.pravatar.cc/150?u=mike',
            status: 'Available'
        },
        {
            member_id: 'm_sample_004',
            name: 'Emma Davis',
            role: 'Backend Developer',
            avatar_url: 'https://i.pravatar.cc/150?u=emma',
            status: 'On Leave'
        },
        {
            member_id: 'm_sample_005',
            name: 'James Wilson',
            role: 'Content Strategist',
            avatar_url: 'https://i.pravatar.cc/150?u=james',
            status: 'Available'
        }
    ];
    
    // Sample Projects
    const sampleProjects = [
        {
            id: 'p_sample_001',
            name: 'E-commerce Website Redesign',
            description: '<p>Complete overhaul of the client\'s online store with <strong>modern UI/UX</strong>.</p><ul><li>Mobile-first responsive design</li><li>Improved checkout flow</li><li>New product page layouts</li><li>Performance optimization</li></ul>',
            team_ids: 'm_sample_001,m_sample_002',
            file_links: 'https://figma.com/example-design,https://docs.google.com/example-brief',
            file_names: 'Design Mockups,Project Brief',
            status: 'Active',
            start_date: subtractDays(today, 14),
            deadline: addDays(today, 21),
            status_changed_at: '',
            client_mood: 'Happy',
            urgency: 'High'
        },
        {
            id: 'p_sample_002',
            name: 'Mobile App Development',
            description: '<p>Native iOS and Android app for fitness tracking.</p><p>Key features include:</p><ul><li>Workout logging</li><li>Progress charts</li><li>Social features</li><li>Integration with wearables</li></ul>',
            team_ids: 'm_sample_001,m_sample_003,m_sample_004',
            file_links: 'https://github.com/example-repo',
            file_names: 'GitHub Repository',
            status: 'Active',
            start_date: subtractDays(today, 30),
            deadline: addDays(today, 60),
            status_changed_at: '',
            client_mood: 'Curious',
            urgency: 'Medium'
        },
        {
            id: 'p_sample_003',
            name: 'Brand Identity Package',
            description: '<p>Complete brand identity refresh including:</p><ul><li>Logo redesign</li><li>Color palette</li><li>Typography guidelines</li><li>Brand voice document</li></ul>',
            team_ids: 'm_sample_002',
            file_links: '',
            file_names: '',
            status: 'On Hold',
            start_date: subtractDays(today, 45),
            deadline: subtractDays(today, 5),
            status_changed_at: subtractDays(today, 10) + 'T14:30:00.000Z',
            client_mood: 'Concerned',
            urgency: 'Low'
        },
        {
            id: 'p_sample_004',
            name: 'Marketing Campaign Q1',
            description: '<p>End of quarter marketing initiative across all digital channels.</p><p>Included social media, email marketing, and PPC campaigns.</p>',
            team_ids: 'm_sample_001,m_sample_002,m_sample_003,m_sample_005',
            file_links: 'https://docs.google.com/campaign-results',
            file_names: 'Campaign Results',
            status: 'Completed',
            start_date: subtractDays(today, 90),
            deadline: subtractDays(today, 30),
            status_changed_at: subtractDays(today, 28) + 'T16:00:00.000Z',
            client_mood: 'Happy',
            urgency: 'Medium'
        },
        {
            id: 'p_sample_005',
            name: 'Social Media Strategy',
            description: '<p>Develop comprehensive social media content calendar and engagement strategy.</p>',
            team_ids: 'm_sample_003,m_sample_005',
            file_links: '',
            file_names: '',
            status: 'Active',
            start_date: subtractDays(today, 10),
            deadline: subtractDays(today, 3),
            status_changed_at: '',
            client_mood: 'Upset',
            urgency: 'Urgent'
        },
        {
            id: 'p_sample_006',
            name: 'Internal Dashboard Tool',
            description: '<p>Build an internal analytics dashboard for tracking KPIs.</p><ul><li>Real-time data updates</li><li>Custom report generation</li><li>Role-based access</li></ul>',
            team_ids: 'm_sample_001,m_sample_004',
            file_links: '',
            file_names: '',
            status: 'Active',
            start_date: todayStr,
            deadline: addDays(today, 45),
            status_changed_at: '',
            client_mood: 'Curious',
            urgency: 'Medium'
        }
    ];
    
    // Add members first
    let membersAdded = 0;
    sampleMembers.forEach(member => {
        const result = saveMember(member);
        if (result.success) membersAdded++;
    });
    console.log(`Added ${membersAdded} members`);
    
    // Add projects
    let projectsAdded = 0;
    sampleProjects.forEach(project => {
        const result = saveProject(project);
        if (result.success) projectsAdded++;
    });
    console.log(`Added ${projectsAdded} projects`);
    
    return `Sample data added: ${projectsAdded} projects, ${membersAdded} members`;
}

/**
 * Clear all data (except headers)
 * Use with caution!
 */
function clearAllData() {
    const spreadsheet = getSpreadsheet();
    
    console.log('Clearing all data...');
    
    // Clear Projects
    const projectsSheet = spreadsheet.getSheetByName(SHEETS.PROJECTS);
    if (projectsSheet && projectsSheet.getLastRow() > 1) {
        projectsSheet.deleteRows(2, projectsSheet.getLastRow() - 1);
        console.log('Cleared Projects data');
    }
    
    // Clear Members
    const membersSheet = spreadsheet.getSheetByName(SHEETS.MEMBERS);
    if (membersSheet && membersSheet.getLastRow() > 1) {
        membersSheet.deleteRows(2, membersSheet.getLastRow() - 1);
        console.log('Cleared Members data');
    }
    
    return 'All data cleared! Headers preserved.';
}

// ============================================================
// =================== 🔄 MIGRATION FUNCTIONS =================
// ============================================================

/**
 * Migrate from v2.0 to v3.0 schema
 * Adds: urgency column (with default "Medium")
 * Renames: brief -> description (if exists)
 * 
 * Run this if upgrading from previous version
 */
function migrateToV3() {
    const spreadsheet = getSpreadsheet();
    const projectsSheet = spreadsheet.getSheetByName(SHEETS.PROJECTS);
    
    if (!projectsSheet) {
        return 'Projects sheet not found. Run setupSheets() first.';
    }
    
    const lastRow = projectsSheet.getLastRow();
    if (lastRow <= 1) {
        // Just update headers if no data
        setupSheets();
        return 'No data to migrate. Headers updated to v3.0.';
    }
    
    console.log('Starting migration to v3.0...');
    
    // Get current headers
    const currentHeaders = projectsSheet.getRange(1, 1, 1, 20).getValues()[0].filter(h => h !== '');
    console.log('Current headers:', currentHeaders.join(', '));
    
    // Check if already v3.0
    if (currentHeaders.includes('urgency') && currentHeaders.includes('description')) {
        return 'Already on v3.0 schema. No migration needed.';
    }
    
    // Get all data
    const dataRange = projectsSheet.getRange(1, 1, lastRow, currentHeaders.length);
    const allData = dataRange.getValues();
    const headers = allData[0];
    const data = allData.slice(1);
    
    // Map old column indices
    const columnMap = {};
    headers.forEach((header, index) => {
        columnMap[header] = index;
    });
    
    // Transform data to new schema
    const newData = data.map(row => {
        const oldObj = {};
        headers.forEach((header, index) => {
            oldObj[header] = row[index];
        });
        
        // Create new object with v3.0 schema
        return {
            id: oldObj.id || '',
            name: oldObj.name || '',
            description: oldObj.description || oldObj.brief || '', // Support both old and new
            team_ids: oldObj.team_ids || '',
            file_links: oldObj.file_links || '',
            file_names: oldObj.file_names || '',
            status: oldObj.status || 'Active',
            start_date: formatDateValue(oldObj.start_date),
            deadline: formatDateValue(oldObj.deadline),
            status_changed_at: oldObj.status_changed_at || '',
            client_mood: oldObj.client_mood || 'Curious',
            urgency: oldObj.urgency || 'Medium' // Default urgency for existing projects
        };
    });
    
    // Clear sheet
    projectsSheet.clear();
    
    // Write new headers
    const headerRange = projectsSheet.getRange(1, 1, 1, PROJECT_COLUMNS.length);
    headerRange.setValues([PROJECT_COLUMNS]);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#8b5cf6');
    headerRange.setFontColor('#ffffff');
    headerRange.setHorizontalAlignment('center');
    
    // Write migrated data
    newData.forEach(project => {
        if (project.id) {
            saveProject(project);
        }
    });
    
    console.log(`Migration complete! Migrated ${newData.length} projects to v3.0.`);
    
    // Run setup to add data validations
    setupSheets();
    
    return `Migration to v3.0 complete! Migrated ${newData.length} projects.`;
}

/**
 * Helper to format date values during migration
 */
function formatDateValue(value) {
    if (!value) return '';
    if (value instanceof Date) return formatDateForOutput(value);
    if (typeof value === 'string' && value.trim() !== '') return value;
    return '';
}

// ============================================================
// =================== 🧪 TEST FUNCTIONS ======================
// ============================================================

/**
 * Test API connectivity and basic operations
 */
function testAPI() {
    console.log('='.repeat(50));
    console.log('SquidX Pro API Test Suite');
    console.log('Version: ' + API_VERSION);
    console.log('='.repeat(50));
    
    const results = [];
    
    // Test 1: Get Projects
    console.log('\n[Test 1] getProjects()');
    const projects = getProjects();
    results.push({
        name: 'Get Projects',
        passed: projects.success,
        count: projects.count || 0
    });
    console.log(`  Result: ${projects.success ? 'PASS' : 'FAIL'} (${projects.count || 0} projects)`);
    
    // Test 2: Get Members
    console.log('\n[Test 2] getMembers()');
    const members = getMembers();
    results.push({
        name: 'Get Members',
        passed: members.success,
        count: members.count || 0
    });
    console.log(`  Result: ${members.success ? 'PASS' : 'FAIL'} (${members.count || 0} members)`);
    
    // Test 3: Get All Data
    console.log('\n[Test 3] getAllData()');
    const allData = getAllData();
    results.push({
        name: 'Get All Data',
        passed: allData.success
    });
    console.log(`  Result: ${allData.success ? 'PASS' : 'FAIL'}`);
    
    // Test 4: Date Validation
    console.log('\n[Test 4] Date Validation (should reject invalid dates)');
    const invalidProject = {
        id: 'test_invalid_' + Date.now(),
        name: 'Test Invalid Dates',
        start_date: '2024-12-31',
        deadline: '2024-01-01' // Before start_date - should fail
    };
    const validationResult = saveProject(invalidProject);
    const validationPassed = !validationResult.success && validationResult.code === 'INVALID_DATE_RANGE';
    results.push({
        name: 'Date Validation',
        passed: validationPassed
    });
    console.log(`  Result: ${validationPassed ? 'PASS' : 'FAIL'} (${validationResult.error || 'No error'})`);
    
    // Test 5: Create and Delete Test Project
    console.log('\n[Test 5] Create/Delete Project');
    const testProject = {
        id: 'test_crud_' + Date.now(),
        name: 'Test CRUD Project',
        status: 'Active',
        start_date: formatDateForOutput(new Date()),
        deadline: formatDateForOutput(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)),
        client_mood: 'Curious',
        urgency: 'Medium'
    };
    
    const createResult = saveProject(testProject);
    const deleteResult = createResult.success ? deleteProject(testProject.id) : { success: false };
    const crudPassed = createResult.success && deleteResult.success;
    results.push({
        name: 'Create/Delete Project',
        passed: crudPassed
    });
    console.log(`  Result: ${crudPassed ? 'PASS' : 'FAIL'}`);
    
    // Summary
    console.log('\n' + '='.repeat(50));
    console.log('Test Summary');
    console.log('='.repeat(50));
    
    const passed = results.filter(r => r.passed).length;
    const total = results.length;
    
    results.forEach(r => {
        console.log(`  ${r.passed ? '✓' : '✗'} ${r.name}`);
    });
    
    console.log(`\nTotal: ${passed}/${total} tests passed`);
    console.log('='.repeat(50));
    
    return {
        passed: passed,
        total: total,
        allPassed: passed === total,
        results: results
    };
}

/**
 * Quick test - create a test project
 */
function testCreateProject() {
    const project = {
        id: 'test_' + Date.now(),
        name: 'Quick Test Project ' + new Date().toLocaleTimeString(),
        description: '<p>This is a <strong>test project</strong> created for debugging.</p>',
        status: 'Active',
        start_date: formatDateForOutput(new Date()),
        deadline: formatDateForOutput(new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)),
        client_mood: 'Curious',
        urgency: 'Medium'
    };
    
    console.log('Creating test project:', project);
    const result = saveProject(project);
    console.log('Result:', result);
    
    return result;
}

/**
 * Get schema information
 */
function getSchemaInfo() {
    return {
        version: API_VERSION,
        projectColumns: PROJECT_COLUMNS,
        memberColumns: MEMBER_COLUMNS,
        validValues: VALID_VALUES,
        sheetId: SHEET_ID
    };
}

/**
 * Display current data counts
 */
function getDataCounts() {
    const projects = getProjects();
    const members = getMembers();
    
    const statusCounts = {};
    const urgencyCounts = {};
    
    if (projects.success) {
        projects.data.forEach(p => {
            statusCounts[p.status] = (statusCounts[p.status] || 0) + 1;
            urgencyCounts[p.urgency] = (urgencyCounts[p.urgency] || 0) + 1;
        });
    }
    
    return {
        projects: {
            total: projects.count || 0,
            byStatus: statusCounts,
            byUrgency: urgencyCounts
        },
        members: {
            total: members.count || 0
        }
    };
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
}