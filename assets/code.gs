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
}