// ============================================================
// =================== 🛠️ UTILITY FUNCTIONS ===================
// ============================================================

const Util = {
    
    // ============================================================
    // =================== 📋 CONSTANTS ===========================
    // ============================================================
    
    /**
     * Project Status Options
     */
    PROJECT_STATUSES: ['Active', 'On Hold', 'Completed', 'Cancelled'],
    
    /**
<<<<<<< HEAD
     * Terminal statuses (project is finished)
     */
    TERMINAL_STATUSES: ['Completed', 'Cancelled'],
    
    /**
     * Paused status
     */
    PAUSED_STATUS: 'On Hold',
    
    /**
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * Member Status Options
     */
    MEMBER_STATUSES: ['Available', 'Busy', 'On Leave'],
    
    /**
     * Urgency Levels (in order of priority)
     */
    URGENCY_LEVELS: ['Low', 'Medium', 'High', 'Urgent'],
    
    /**
     * Client Mood Options (Curious is first/default)
     */
    CLIENT_MOODS: ['Curious', 'Happy', 'Neutral', 'Concerned', 'Upset'],
    
    /**
<<<<<<< HEAD
     * User Roles
     */
    USER_ROLES: ['admin', 'member', 'client'],
    
    /**
     * User Status Options
     */
    USER_STATUSES: ['active', 'disabled'],
    
    /**
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * Mood Emoji Map
     */
    MOOD_EMOJIS: {
        'Curious': '🤔',
        'Happy': '😊',
        'Neutral': '😐',
        'Concerned': '😟',
        'Upset': '😡'
    },
    
    /**
     * Urgency Icons
     */
    URGENCY_ICONS: {
        'Low': '🟢',
        'Medium': '🟡',
        'High': '🟠',
        'Urgent': '🔴'
    },
    
<<<<<<< HEAD
    /**
     * Session duration in milliseconds (24 hours)
     */
    SESSION_DURATION_MS: 24 * 60 * 60 * 1000,
    
    // ============================================================
    // =================== 🔐 ROLE & PERMISSION HELPERS ===========
    // ============================================================
    
    /**
     * Check if a role is valid
     * @param {string} role - Role to check
     * @returns {boolean}
     */
    isValidRole(role) {
        return this.USER_ROLES.includes(role);
    },
    
    /**
     * Check if role is admin
     * @param {string} role - Role to check
     * @returns {boolean}
     */
    isAdminRole(role) {
        return role === 'admin';
    },
    
    /**
     * Check if role is member
     * @param {string} role - Role to check
     * @returns {boolean}
     */
    isMemberRole(role) {
        return role === 'member';
    },
    
    /**
     * Check if role is client
     * @param {string} role - Role to check
     * @returns {boolean}
     */
    isClientRole(role) {
        return role === 'client';
    },
    
    /**
     * Check if role has permission
     * @param {string} role - User role
     * @param {string} permission - Permission to check
     * @returns {boolean}
     */
    hasPermission(role, permission) {
        const permissions = {
            admin: [
                'view_all_projects', 'create_project', 'edit_project', 'delete_project',
                'change_status', 'add_files', 'remove_files', 'manage_team',
                'view_members', 'create_member', 'edit_member', 'delete_member',
                'view_users'
            ],
            member: [
                'view_assigned_projects', 'change_status', 'add_files',
                'view_members'
            ],
            client: [
                'view_linked_project', 'view_project_team'
            ]
        };
        
        return permissions[role]?.includes(permission) || false;
    },
    
    /**
     * Check if member is assigned to project
     * @param {string} memberId - Member ID
     * @param {Object} project - Project object
     * @returns {boolean}
     */
    isMemberAssignedToProject(memberId, project) {
        if (!memberId || !project || !project.team_ids) return false;
        
        const teamIds = this.splitIds(project.team_ids);
        return teamIds.includes(memberId);
    },
    
    /**
     * Check if user can edit project based on role and assignment
     * @param {string} role - User role
     * @param {string} memberId - Member ID (for member role)
     * @param {Object} project - Project object
     * @returns {boolean}
     */
    canEditProject(role, memberId, project) {
        if (role === 'admin') return true;
        if (role === 'client') return false;
        if (role === 'member' && memberId) {
            return this.isMemberAssignedToProject(memberId, project);
        }
        return false;
    },
    
    /**
     * Get role display name
     * @param {string} role - Role key
     * @returns {string} Display name
     */
    getRoleDisplayName(role) {
        const names = {
            'admin': 'Administrator',
            'member': 'Team Member',
            'client': 'Client'
        };
        return names[role] || role;
    },
    
    /**
     * Get role badge classes
     * @param {string} role - Role key
     * @returns {string} CSS classes
     */
    getRoleBadgeClasses(role) {
        const classes = {
            'admin': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
            'member': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
            'client': 'bg-green-500/20 text-green-400 border-green-500/30'
        };
        return classes[role] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    },
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // ============================================================
    // =================== 🆔 ID GENERATION =======================
    // ============================================================
    
    /**
     * Generate a unique ID with prefix
<<<<<<< HEAD
     * @param {string} prefix - 'p' for projects, 'm' for members, 'u' for users
=======
     * @param {string} prefix - 'p' for projects, 'm' for members
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * @returns {string} Unique ID
     */
    generateId(prefix = 'id') {
        const timestamp = Date.now().toString(36);
        const random = Math.random().toString(36).substring(2, 11);
        return `${prefix}_${timestamp}_${random}`;
    },
    
    /**
     * Check if ID is valid
     * @param {string} id - ID to validate
     * @returns {boolean}
     */
    isValidId(id) {
        return typeof id === 'string' && id.trim().length > 0;
    },
    
    // ============================================================
    // =================== 🔗 STRING SPLITTING ====================
    // ============================================================
    
    /**
     * Split comma-separated string into array of IDs
     * @param {string} str - Comma-separated string
     * @returns {string[]} Array of trimmed, non-empty strings
     */
    splitIds(str) {
        if (!str || typeof str !== 'string') return [];
        return str.split(',')
            .map(id => id.trim())
            .filter(id => id.length > 0);
    },
    
    /**
     * Join array of IDs into comma-separated string
     * @param {string[]} arr - Array of IDs
     * @returns {string} Comma-separated string
     */
    joinIds(arr) {
        if (!Array.isArray(arr)) return '';
        return arr.filter(id => id && id.trim()).join(',');
    },
    
    // ============================================================
    // =================== 👥 MEMBER LOOKUP =======================
    // ============================================================
    
    /**
     * Get member by ID
     * @param {string} memberId - Member ID to find
     * @param {Array} members - Array of member objects
     * @returns {Object|null} Member object or null
     */
    getMemberById(memberId, members) {
        if (!memberId || !Array.isArray(members)) return null;
        return members.find(m => m.member_id === memberId) || null;
    },
    
    /**
<<<<<<< HEAD
     * Get member by email (case-insensitive)
     * @param {string} email - Email to find
     * @param {Array} members - Array of member objects
     * @returns {Object|null} Member object or null
     */
    getMemberByEmail(email, members) {
        if (!email || !Array.isArray(members)) return null;
        const normalizedEmail = email.toLowerCase().trim();
        return members.find(m => 
            m.email && m.email.toLowerCase().trim() === normalizedEmail
        ) || null;
    },
    
    /**
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * Get multiple members by their IDs
     * @param {string[]} memberIds - Array of member IDs
     * @param {Array} members - Array of all member objects
     * @returns {Array} Array of found member objects
     */
    getMembersByIds(memberIds, members) {
        if (!Array.isArray(memberIds) || !Array.isArray(members)) return [];
        return memberIds
            .map(id => this.getMemberById(id, members))
            .filter(member => member !== null);
    },
    
    /**
     * Get member names as comma-separated string
     * @param {string} teamIdsStr - Comma-separated member IDs
     * @param {Array} members - Array of all member objects
     * @returns {string} Comma-separated member names
     */
    getMemberNames(teamIdsStr, members) {
        const ids = this.splitIds(teamIdsStr);
        const memberObjs = this.getMembersByIds(ids, members);
        return memberObjs.map(m => m.name).join(', ');
    },
    
    /**
     * Calculate member workload (number of active projects)
     * @param {string} memberId - Member ID
     * @param {Array} projects - Array of all projects
     * @returns {number} Number of active projects assigned
     */
    getMemberWorkload(memberId, projects) {
        if (!memberId || !Array.isArray(projects)) return 0;
        
        return projects.filter(project => {
            // Only count active projects
            if (project.status !== 'Active') return false;
            
            const teamIds = this.splitIds(project.team_ids);
            return teamIds.includes(memberId);
        }).length;
    },
    
    /**
     * Get all projects assigned to a member
     * @param {string} memberId - Member ID
     * @param {Array} projects - Array of all projects
     * @returns {Array} Array of projects assigned to member
     */
    getMemberProjects(memberId, projects) {
        if (!memberId || !Array.isArray(projects)) return [];
        
        return projects.filter(project => {
            const teamIds = this.splitIds(project.team_ids);
            return teamIds.includes(memberId);
        });
    },
    
<<<<<<< HEAD
    /**
     * Get active projects assigned to a member
     * @param {string} memberId - Member ID
     * @param {Array} projects - Array of all projects
     * @returns {Array} Array of active projects
     */
    getMemberActiveProjects(memberId, projects) {
        return this.getMemberProjects(memberId, projects)
            .filter(p => p.status === 'Active');
    },
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // ============================================================
    // =================== 📁 FILE MAPPING ========================
    // ============================================================
    
    /**
     * Map file_links and file_names strings to array of objects
     * @param {string} linksStr - Comma-separated file links
     * @param {string} namesStr - Comma-separated file names
     * @returns {Array} Array of {name, link} objects
     */
    mapFilesToArray(linksStr, namesStr) {
        const links = this.splitIds(linksStr);
        const names = this.splitIds(namesStr);
        
        const files = [];
        const maxLength = Math.max(links.length, names.length);
        
        for (let i = 0; i < maxLength; i++) {
            if (links[i]) {
                files.push({
                    name: names[i] || `File ${i + 1}`,
                    link: links[i]
                });
            }
        }
        
        return files;
    },
    
    /**
     * Map array of file objects back to comma-separated strings
     * @param {Array} files - Array of {name, link} objects
     * @returns {Object} {links: string, names: string}
     */
    mapArrayToFiles(files) {
        if (!Array.isArray(files)) return { links: '', names: '' };
        
        const links = files.map(f => f.link).filter(Boolean);
        const names = files.map(f => f.name).filter(Boolean);
        
        return {
            links: links.join(','),
            names: names.join(',')
        };
    },
    
    /**
     * Get file icon based on URL or name
     * @param {string} link - File URL
     * @param {string} name - File name
     * @returns {string} Ionicon name
     */
    getFileIcon(link, name) {
        const url = (link || '').toLowerCase();
        const fileName = (name || '').toLowerCase();
        
        // Check URL patterns
        if (url.includes('figma.com')) return 'color-palette-outline';
        if (url.includes('docs.google.com')) return 'document-text-outline';
        if (url.includes('sheets.google.com')) return 'grid-outline';
        if (url.includes('slides.google.com')) return 'easel-outline';
        if (url.includes('drive.google.com')) return 'folder-outline';
        if (url.includes('github.com')) return 'logo-github';
        if (url.includes('notion.so')) return 'book-outline';
        if (url.includes('trello.com')) return 'clipboard-outline';
        
        // Check file extensions
        if (fileName.match(/\.(jpg|jpeg|png|gif|svg|webp)$/)) return 'image-outline';
        if (fileName.match(/\.(pdf)$/)) return 'document-outline';
        if (fileName.match(/\.(doc|docx)$/)) return 'document-text-outline';
        if (fileName.match(/\.(xls|xlsx)$/)) return 'grid-outline';
        if (fileName.match(/\.(ppt|pptx)$/)) return 'easel-outline';
        if (fileName.match(/\.(zip|rar|7z)$/)) return 'archive-outline';
        if (fileName.match(/\.(mp4|mov|avi)$/)) return 'videocam-outline';
        if (fileName.match(/\.(mp3|wav)$/)) return 'musical-notes-outline';
        
        return 'link-outline';
    },
    
    // ============================================================
    // =================== 📅 DATE FORMATTING =====================
    // ============================================================
    
    /**
     * Format date string to readable format
     * @param {string} dateStr - ISO date string or YYYY-MM-DD
     * @returns {string} Formatted date or 'No date'
     */
    formatDate(dateStr) {
        if (!dateStr) return 'No date';
        
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return dateStr;
            
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        } catch {
            return dateStr;
        }
    },
    
    /**
<<<<<<< HEAD
     * Format date with time
     * @param {string} dateStr - ISO date string
     * @returns {string} Formatted date and time
     */
    formatDateTime(dateStr) {
        if (!dateStr) return 'No date';
        
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return dateStr;
            
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
            });
        } catch {
            return dateStr;
        }
    },
    
    /**
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * Format date to YYYY-MM-DD for input fields
     * @param {string|Date} date - Date to format
     * @returns {string} YYYY-MM-DD format
     */
    formatDateForInput(date) {
        if (!date) return '';
        
        try {
            const d = date instanceof Date ? date : new Date(date);
            if (isNaN(d.getTime())) return '';
            
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        } catch {
            return '';
        }
    },
    
    /**
     * Get today's date in YYYY-MM-DD format
     * @returns {string} Today's date
     */
    getToday() {
        return this.formatDateForInput(new Date());
    },
    
    /**
     * Parse date string to Date object
     * @param {string} dateStr - Date string
     * @returns {Date|null} Date object or null
     */
    parseDate(dateStr) {
        if (!dateStr) return null;
        
        try {
            const date = new Date(dateStr);
            return isNaN(date.getTime()) ? null : date;
        } catch {
            return null;
        }
    },
    
    /**
     * Check if date1 is before date2
     * @param {string} date1 - First date
     * @param {string} date2 - Second date
     * @returns {boolean}
     */
    isDateBefore(date1, date2) {
        const d1 = this.parseDate(date1);
        const d2 = this.parseDate(date2);
        if (!d1 || !d2) return false;
        
        d1.setHours(0, 0, 0, 0);
        d2.setHours(0, 0, 0, 0);
        return d1 < d2;
    },
    
    /**
     * Check if date1 is after date2
     * @param {string} date1 - First date
     * @param {string} date2 - Second date
     * @returns {boolean}
     */
    isDateAfter(date1, date2) {
        const d1 = this.parseDate(date1);
        const d2 = this.parseDate(date2);
        if (!d1 || !d2) return false;
        
        d1.setHours(0, 0, 0, 0);
        d2.setHours(0, 0, 0, 0);
        return d1 > d2;
    },
    
    /**
     * Validate that start date is not after deadline
     * @param {string} startDate - Start date
     * @param {string} deadline - Deadline date
     * @returns {boolean} True if valid (start <= deadline)
     */
    validateDateRange(startDate, deadline) {
        if (!startDate || !deadline) return true;
        return !this.isDateAfter(startDate, deadline);
    },
    
<<<<<<< HEAD
    /**
     * Add days to a date
     * @param {string|Date} date - Starting date
     * @param {number} days - Days to add
     * @returns {Date} New date
     */
    addDays(date, days) {
        const d = date instanceof Date ? new Date(date) : new Date(date);
        d.setDate(d.getDate() + days);
        return d;
    },
    
    /**
     * Add milliseconds to a date
     * @param {string|Date} date - Starting date
     * @param {number} ms - Milliseconds to add
     * @returns {Date} New date
     */
    addMilliseconds(date, ms) {
        const d = date instanceof Date ? new Date(date) : new Date(date);
        d.setTime(d.getTime() + ms);
        return d;
    },
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // ============================================================
    // =================== ⏱️ TIMER CALCULATIONS ==================
    // ============================================================
    
    /**
     * Calculate time remaining until deadline (in milliseconds)
<<<<<<< HEAD
     * Does NOT account for pause - use getEffectiveTimeRemaining for that
     * @param {string} deadline - Deadline date string
     * @returns {number} Milliseconds remaining (negative if overdue)
     */
    calculateTimeRemaining(deadline) {
=======
     * @param {string} deadline - Deadline date string
     * @param {number} pausedDuration - Total paused time in ms (optional)
     * @returns {number} Milliseconds remaining (negative if overdue)
     */
    calculateTimeRemaining(deadline, pausedDuration = 0) {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        if (!deadline) return 0;
        
        const deadlineDate = this.parseDate(deadline);
        if (!deadlineDate) return 0;
        
        // Set deadline to end of day
        deadlineDate.setHours(23, 59, 59, 999);
        
        const now = new Date();
<<<<<<< HEAD
        return deadlineDate.getTime() - now.getTime();
    },
    
    /**
     * Get effective time remaining accounting for pause state
     * If project is paused, returns time remaining at moment of pause
     * @param {Object} project - Project object
     * @returns {number} Milliseconds remaining
     */
    getEffectiveTimeRemaining(project) {
        if (!project || !project.deadline) return 0;
        
        const status = project.status || 'Active';
        
        // For paused projects, show frozen time at moment of pause
        if (status === 'On Hold' && project.status_changed_at) {
            const pausedAt = new Date(project.status_changed_at);
            const deadlineDate = this.parseDate(project.deadline);
            
            if (deadlineDate) {
                deadlineDate.setHours(23, 59, 59, 999);
                return deadlineDate.getTime() - pausedAt.getTime();
            }
        }
        
        // For completed/cancelled, return 0
        if (this.isTerminalStatus(status)) {
            return 0;
        }
        
        // For active projects, calculate normally
        return this.calculateTimeRemaining(project.deadline);
=======
        
        // Add paused duration to effective deadline
        const effectiveDeadline = new Date(deadlineDate.getTime() + pausedDuration);
        
        return effectiveDeadline.getTime() - now.getTime();
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    },
    
    /**
     * Calculate elapsed time from start date to end date (or now)
     * @param {string} startDate - Start date string
     * @param {string} endDate - End date string (optional, defaults to now)
     * @returns {number} Milliseconds elapsed
     */
    calculateElapsedTime(startDate, endDate = null) {
        const start = this.parseDate(startDate);
        if (!start) return 0;
        
        const end = endDate ? this.parseDate(endDate) : new Date();
        if (!end) return 0;
        
        return Math.max(0, end.getTime() - start.getTime());
    },
    
    /**
<<<<<<< HEAD
     * Calculate total time taken for completed/cancelled projects
     * @param {Object} project - Project object
     * @returns {number} Milliseconds from start to completion
     */
    calculateTotalTimeTaken(project) {
        if (!project || !project.start_date) return 0;
        
        // Use status_changed_at as end time for terminal states
        const endTime = this.isTerminalStatus(project.status) && project.status_changed_at
            ? project.status_changed_at
            : new Date().toISOString();
        
        return this.calculateElapsedTime(project.start_date, endTime);
    },
    
    /**
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * Calculate timeline progress percentage
     * @param {string} startDate - Start date
     * @param {string} deadline - Deadline date
     * @returns {number} Percentage (0-100, can exceed 100 if overdue)
     */
    calculateTimelineProgress(startDate, deadline) {
        const start = this.parseDate(startDate);
        const end = this.parseDate(deadline);
        
        if (!start || !end) return 0;
        
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);
        
        const now = new Date();
        const total = end.getTime() - start.getTime();
        const elapsed = now.getTime() - start.getTime();
        
        if (total <= 0) return 100;
        
        const percentage = (elapsed / total) * 100;
        return Math.round(percentage * 10) / 10; // Round to 1 decimal
    },
    
    /**
     * Check if a project is overdue
     * @param {string} deadline - Deadline date string
     * @param {string} status - Project status
<<<<<<< HEAD
     * @returns {boolean} True if overdue
     */
    isOverdue(deadline, status) {
        // Terminal states are never considered overdue
        if (this.isTerminalStatus(status)) return false;
=======
     * @param {number} pausedDuration - Total paused time in ms (optional)
     * @returns {boolean} True if overdue
     */
    isOverdue(deadline, status, pausedDuration = 0) {
        // Terminal states are never considered overdue
        if (status === 'Completed' || status === 'Cancelled') return false;
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        
        // On Hold projects are not considered overdue
        if (status === 'On Hold') return false;
        
        if (!deadline) return false;
        
<<<<<<< HEAD
        const remaining = this.calculateTimeRemaining(deadline);
=======
        const remaining = this.calculateTimeRemaining(deadline, pausedDuration);
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        return remaining < 0;
    },
    
    /**
     * Get timer state for a project
     * @param {Object} project - Project object
     * @returns {string} 'active' | 'overdue' | 'paused' | 'completed' | 'cancelled'
     */
    getTimerState(project) {
        if (!project) return 'active';
        
        const status = project.status || 'Active';
        
        if (status === 'Completed') return 'completed';
        if (status === 'Cancelled') return 'cancelled';
        if (status === 'On Hold') return 'paused';
        
        // Check if overdue
<<<<<<< HEAD
        if (this.isOverdue(project.deadline, status)) {
=======
        const pausedDuration = parseInt(project.paused_duration) || 0;
        if (this.isOverdue(project.deadline, status, pausedDuration)) {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
            return 'overdue';
        }
        
        return 'active';
    },
    
<<<<<<< HEAD
    /**
     * Get timer display label based on state
     * @param {string} timerState - Timer state from getTimerState()
     * @returns {string} Label text
     */
    getTimerLabel(timerState) {
        const labels = {
            'active': 'Time Remaining',
            'overdue': 'Overdue By',
            'paused': 'Time Remaining (Paused)',
            'completed': 'Total Time Taken',
            'cancelled': 'Total Time Taken'
        };
        return labels[timerState] || 'Time';
    },
    
    /**
     * Get timer icon based on state
     * @param {string} timerState - Timer state
     * @returns {string} Ionicon name
     */
    getTimerIcon(timerState) {
        const icons = {
            'active': 'timer-outline',
            'overdue': 'alert-circle-outline',
            'paused': 'pause-circle-outline',
            'completed': 'checkmark-circle-outline',
            'cancelled': 'close-circle-outline'
        };
        return icons[timerState] || 'timer-outline';
    },
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // ============================================================
    // =================== ⏸️ PAUSE LOGIC =========================
    // ============================================================
    
    /**
<<<<<<< HEAD
     * Calculate how long a project has been paused (current pause only)
     * @param {string} statusChangedAt - ISO timestamp when status changed to "On Hold"
     * @returns {number} Milliseconds paused (current pause session)
=======
     * Calculate how long a project has been paused
     * @param {string} statusChangedAt - ISO timestamp when status changed to "On Hold"
     * @returns {number} Milliseconds paused
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     */
    calculateCurrentPauseDuration(statusChangedAt) {
        if (!statusChangedAt) return 0;
        
        const pausedAt = new Date(statusChangedAt);
        if (isNaN(pausedAt.getTime())) return 0;
        
        const now = new Date();
        return Math.max(0, now.getTime() - pausedAt.getTime());
    },
    
    /**
<<<<<<< HEAD
     * Get total paused duration including current pause if applicable
     * @param {Object} project - Project object
     * @returns {number} Total milliseconds paused
     */
    getTotalPausedDuration(project) {
        if (!project) return 0;
        
        let total = parseFloat(project.total_paused_ms) || 0;
        
        // If currently paused, add current pause duration
        if (project.status === 'On Hold' && project.status_changed_at) {
            total += this.calculateCurrentPauseDuration(project.status_changed_at);
        }
        
        return total;
    },
    
    /**
     * Calculate extended deadline after resuming from pause
     * @param {string} originalDeadline - Original deadline date (YYYY-MM-DD)
=======
     * Calculate extended deadline after resuming from pause
     * @param {string} originalDeadline - Original deadline date
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * @param {number} pausedDuration - Total paused time in ms
     * @returns {string} New deadline in YYYY-MM-DD format
     */
    calculateExtendedDeadline(originalDeadline, pausedDuration) {
        const deadline = this.parseDate(originalDeadline);
        if (!deadline || !pausedDuration || pausedDuration <= 0) {
            return originalDeadline;
        }
        
        const newDeadline = new Date(deadline.getTime() + pausedDuration);
        return this.formatDateForInput(newDeadline);
    },
    
    /**
<<<<<<< HEAD
     * Calculate pause extension when resuming project
     * @param {Object} project - Project with status changing from "On Hold" to "Active"
     * @returns {Object} { currentPauseDuration, newTotalPausedMs, extendedDeadline }
     */
    calculatePauseExtension(project) {
        if (!project) {
            return { currentPauseDuration: 0, newTotalPausedMs: 0, extendedDeadline: null };
        }
        
        // Calculate current pause duration
        const currentPauseDuration = this.calculateCurrentPauseDuration(project.status_changed_at);
        
        // Add to existing total
        const existingTotal = parseFloat(project.total_paused_ms) || 0;
        const newTotalPausedMs = existingTotal + currentPauseDuration;
        
        // Calculate extended deadline
        let extendedDeadline = null;
        if (project.deadline && currentPauseDuration > 0) {
            extendedDeadline = this.calculateExtendedDeadline(project.deadline, currentPauseDuration);
        }
        
        return {
            currentPauseDuration,
            newTotalPausedMs,
            extendedDeadline
        };
    },
    
    /**
     * Format paused duration for display
     * @param {number} ms - Milliseconds paused
     * @returns {string} Human readable string (e.g., "2d 5h 30m")
     */
    formatPausedDuration(ms) {
        if (!ms || ms <= 0) return '0m';
        
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        
        const remainingHours = hours % 24;
        const remainingMinutes = minutes % 60;
        
        const parts = [];
        
        if (days > 0) parts.push(`${days}d`);
        if (remainingHours > 0) parts.push(`${remainingHours}h`);
        if (remainingMinutes > 0 || parts.length === 0) parts.push(`${remainingMinutes}m`);
        
        return parts.join(' ');
    },
    
    /**
     * Format paused duration in long form
     * @param {number} ms - Milliseconds paused
     * @returns {string} Long form (e.g., "2 days, 5 hours, 30 minutes")
     */
    formatPausedDurationLong(ms) {
=======
     * Format paused duration for display
     * @param {number} ms - Milliseconds paused
     * @returns {string} Human readable string (e.g., "2 days, 5 hours")
     */
    formatPausedDuration(ms) {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        if (!ms || ms <= 0) return 'No time';
        
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        
<<<<<<< HEAD
        const remainingHours = hours % 24;
        const remainingMinutes = minutes % 60;
        
        const parts = [];
        
        if (days > 0) parts.push(`${days} day${days !== 1 ? 's' : ''}`);
        if (remainingHours > 0) parts.push(`${remainingHours} hour${remainingHours !== 1 ? 's' : ''}`);
        if (remainingMinutes > 0) parts.push(`${remainingMinutes} minute${remainingMinutes !== 1 ? 's' : ''}`);
        
        if (parts.length === 0) return 'Less than a minute';
        
        return parts.join(', ');
    },
    
    /**
     * Check if project was ever paused
     * @param {Object} project - Project object
     * @returns {boolean}
     */
    wasEverPaused(project) {
        if (!project) return false;
        const totalPaused = parseFloat(project.total_paused_ms) || 0;
        return totalPaused > 0 || project.status === 'On Hold';
=======
        if (days > 0) {
            const remainingHours = hours % 24;
            return `${days}d ${remainingHours}h`;
        }
        
        if (hours > 0) {
            const remainingMinutes = minutes % 60;
            return `${hours}h ${remainingMinutes}m`;
        }
        
        if (minutes > 0) {
            return `${minutes}m`;
        }
        
        return `${seconds}s`;
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    },
    
    // ============================================================
    // =================== 🕐 COUNTDOWN FORMATTING ================
    // ============================================================
    
    /**
     * Format milliseconds to countdown display (DD : HH : MM : SS)
     * @param {number} ms - Milliseconds (positive = remaining, negative = overdue)
     * @returns {Object} { days, hours, minutes, seconds, isNegative, formatted }
     */
    formatCountdown(ms) {
        const isNegative = ms < 0;
        const absMs = Math.abs(ms);
        
        const totalSeconds = Math.floor(absMs / 1000);
        const days = Math.floor(totalSeconds / (24 * 60 * 60));
        const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
        const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
        const seconds = totalSeconds % 60;
        
        const pad = (num) => String(num).padStart(2, '0');
        
<<<<<<< HEAD
        const formatted = `${isNegative ? '-' : ''}${pad(days)}:${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
=======
        const formatted = `${isNegative ? '-' : ''}${pad(days)} : ${pad(hours)} : ${pad(minutes)} : ${pad(seconds)}`;
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        
        return {
            days: pad(days),
            hours: pad(hours),
            minutes: pad(minutes),
            seconds: pad(seconds),
            isNegative,
            formatted,
            totalMs: ms
        };
    },
    
    /**
     * Format countdown for display in cards (shorter format)
     * @param {number} ms - Milliseconds
     * @returns {string} Short format (e.g., "5d 12h" or "-2d 5h")
     */
    formatCountdownShort(ms) {
        const isNegative = ms < 0;
        const absMs = Math.abs(ms);
        
        const totalSeconds = Math.floor(absMs / 1000);
        const days = Math.floor(totalSeconds / (24 * 60 * 60));
        const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
        const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
        
        const prefix = isNegative ? '-' : '';
        
        if (days > 0) {
            return `${prefix}${days}d ${hours}h`;
        }
        
        if (hours > 0) {
            return `${prefix}${hours}h ${minutes}m`;
        }
        
        return `${prefix}${minutes}m`;
    },
    
    /**
     * Get countdown display values for timer segments
     * @param {number} ms - Milliseconds remaining
     * @returns {Object} { days, hours, minutes, seconds, isNegative }
     */
    getCountdownSegments(ms) {
        return this.formatCountdown(ms);
    },
    
    // ============================================================
    // =================== 📊 STATUS HELPERS ======================
    // ============================================================
    
    /**
     * Get CSS classes for project status badge
     * @param {string} status - Project status
     * @returns {string} CSS classes
     */
    getStatusClasses(status) {
        const statusMap = {
            'Active': 'status-active',
            'On Hold': 'status-on-hold',
            'Completed': 'status-completed',
            'Cancelled': 'status-cancelled'
        };
        return `status-badge ${statusMap[status] || 'status-active'}`;
    },
    
    /**
     * Get CSS classes for member status badge
     * @param {string} status - Member status
     * @returns {string} CSS classes
     */
    getMemberStatusClasses(status) {
        const statusMap = {
            'Available': 'status-available',
            'Busy': 'status-busy',
            'On Leave': 'status-on-leave'
        };
        return `status-badge ${statusMap[status] || 'status-available'}`;
    },
    
    /**
     * Check if status is a terminal state
     * @param {string} status - Project status
     * @returns {boolean}
     */
    isTerminalStatus(status) {
<<<<<<< HEAD
        return this.TERMINAL_STATUSES.includes(status);
=======
        return status === 'Completed' || status === 'Cancelled';
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    },
    
    /**
     * Check if status is paused
     * @param {string} status - Project status
     * @returns {boolean}
     */
    isPausedStatus(status) {
<<<<<<< HEAD
        return status === this.PAUSED_STATUS;
    },
    
    /**
     * Check if status is active
     * @param {string} status - Project status
     * @returns {boolean}
     */
    isActiveStatus(status) {
        return status === 'Active';
    },
    
    /**
     * Get status icon
     * @param {string} status - Project status
     * @returns {string} Ionicon name
     */
    getStatusIcon(status) {
        const icons = {
            'Active': 'play-circle-outline',
            'On Hold': 'pause-circle-outline',
            'Completed': 'checkmark-circle-outline',
            'Cancelled': 'close-circle-outline'
        };
        return icons[status] || 'ellipse-outline';
=======
        return status === 'On Hold';
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    },
    
    // ============================================================
    // =================== ⚡ URGENCY HELPERS =====================
    // ============================================================
    
    /**
     * Get CSS classes for urgency badge
     * @param {string} urgency - Urgency level
     * @returns {string} CSS classes
     */
    getUrgencyClasses(urgency) {
        const urgencyMap = {
            'Low': 'urgency-low',
            'Medium': 'urgency-medium',
            'High': 'urgency-high',
            'Urgent': 'urgency-urgent'
        };
        return `urgency-badge ${urgencyMap[urgency] || 'urgency-medium'}`;
    },
    
    /**
     * Get icon/emoji for urgency level
     * @param {string} urgency - Urgency level
     * @returns {string} Emoji
     */
    getUrgencyIcon(urgency) {
        return this.URGENCY_ICONS[urgency] || this.URGENCY_ICONS['Medium'];
    },
    
    /**
     * Get urgency display text with icon
     * @param {string} urgency - Urgency level
     * @returns {string} Text with icon
     */
    getUrgencyDisplay(urgency) {
        const icon = this.getUrgencyIcon(urgency);
<<<<<<< HEAD
        return `${icon} ${urgency || 'Medium'}`;
=======
        return `${icon} ${urgency}`;
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    },
    
    /**
     * Compare urgency levels
     * @param {string} a - First urgency
     * @param {string} b - Second urgency
     * @returns {number} -1, 0, or 1
     */
    compareUrgency(a, b) {
        const order = { 'Low': 0, 'Medium': 1, 'High': 2, 'Urgent': 3 };
        return (order[a] || 0) - (order[b] || 0);
    },
    
<<<<<<< HEAD
    /**
     * Get urgency level index (for sorting)
     * @param {string} urgency - Urgency level
     * @returns {number} 0-3
     */
    getUrgencyIndex(urgency) {
        const order = { 'Low': 0, 'Medium': 1, 'High': 2, 'Urgent': 3 };
        return order[urgency] || 1;
    },
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // ============================================================
    // =================== 😊 MOOD HELPERS ========================
    // ============================================================
    
    /**
     * Get emoji for client mood
     * @param {string} mood - Client mood string
     * @returns {string} Emoji
     */
    getMoodEmoji(mood) {
        return this.MOOD_EMOJIS[mood] || this.MOOD_EMOJIS['Neutral'];
    },
    
    /**
     * Get mood CSS classes
     * @param {string} mood - Client mood string
     * @returns {string} CSS classes
     */
    getMoodClasses(mood) {
        const moodMap = {
            'Curious': 'text-blue-400',
            'Happy': 'text-green-400',
            'Neutral': 'text-gray-400',
            'Concerned': 'text-yellow-400',
            'Upset': 'text-red-400'
        };
        return moodMap[mood] || moodMap['Neutral'];
    },
    
    /**
     * Get mood display with emoji
     * @param {string} mood - Client mood
     * @returns {string} Emoji + mood text
     */
    getMoodDisplay(mood) {
        const emoji = this.getMoodEmoji(mood);
<<<<<<< HEAD
        return `${emoji} ${mood || 'Neutral'}`;
=======
        return `${emoji} ${mood}`;
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    },
    
    // ============================================================
    // =================== 🖼️ AVATAR HELPERS ======================
    // ============================================================
    
    /**
     * Get default avatar URL using UI Avatars service
     * @param {string} name - Person's name
     * @returns {string} Avatar URL
     */
    getDefaultAvatar(name) {
        const initials = this.getInitials(name);
        const colors = ['8b5cf6', '6366f1', '3b82f6', '06b6d4', '10b981', 'f59e0b', 'ef4444', 'ec4899'];
        const colorIndex = name ? Math.abs(this.hashCode(name)) % colors.length : 0;
        const bgColor = colors[colorIndex];
        
        return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=${bgColor}&color=fff&size=128&font-size=0.4&bold=true`;
    },
    
    /**
     * Get initials from name
     * @param {string} name - Full name
     * @returns {string} Initials (max 2 characters)
     */
    getInitials(name) {
        if (!name || typeof name !== 'string') return '??';
        
        const words = name.trim().split(/\s+/).filter(Boolean);
        if (words.length === 0) return '??';
        if (words.length === 1) {
            return words[0].substring(0, 2).toUpperCase();
        }
        return (words[0][0] + words[words.length - 1][0]).toUpperCase();
    },
    
    /**
     * Simple hash code for string (for consistent color selection)
     * @param {string} str - String to hash
     * @returns {number} Hash code
     */
    hashCode(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
<<<<<<< HEAD
            hash = hash & hash;
=======
            hash = hash & hash; // Convert to 32bit integer
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        }
        return hash;
    },
    
    // ============================================================
    // =================== 📝 DESCRIPTION HELPERS =================
    // ============================================================
    
    /**
     * Strip HTML tags from string
     * @param {string} html - HTML string
     * @returns {string} Plain text
     */
    stripHtml(html) {
        if (!html) return '';
        
        const div = document.createElement('div');
        div.innerHTML = html;
        return div.textContent || div.innerText || '';
    },
    
    /**
     * Truncate text to specified length
     * @param {string} text - Text to truncate
     * @param {number} maxLength - Maximum length
     * @returns {string} Truncated text
     */
    truncateText(text, maxLength = 100) {
        if (!text || text.length <= maxLength) return text;
        return text.substring(0, maxLength).trim() + '...';
    },
    
    /**
     * Check if description content is longer than visible preview
     * @param {string} html - HTML content
     * @param {number} maxChars - Max characters for preview
     * @returns {boolean}
     */
    isDescriptionExpandable(html, maxChars = 300) {
        const plainText = this.stripHtml(html);
        return plainText.length > maxChars;
    },
    
    /**
     * Get plain text preview of description
     * @param {string} html - HTML content
     * @param {number} maxLength - Max length
     * @returns {string}
     */
    getDescriptionPreview(html, maxLength = 200) {
        const plainText = this.stripHtml(html);
        return this.truncateText(plainText, maxLength);
    },
    
    // ============================================================
    // =================== 🔒 SECURITY ============================
    // ============================================================
    
    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped HTML
     */
    escapeHtml(text) {
        if (!text) return '';
        if (typeof text !== 'string') return String(text);
        
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },
    
    /**
     * Sanitize URL
     * @param {string} url - URL to sanitize
     * @returns {string} Sanitized URL or empty string
     */
    sanitizeUrl(url) {
        if (!url || typeof url !== 'string') return '';
        
        const trimmed = url.trim();
        
        // Only allow http, https protocols
        if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
            return trimmed;
        }
        
        // If no protocol, assume https
        if (!trimmed.includes('://') && trimmed.includes('.')) {
            return 'https://' + trimmed;
        }
        
        return '';
    },
    
<<<<<<< HEAD
    /**
     * Validate email format
     * @param {string} email - Email to validate
     * @returns {boolean} True if valid
     */
    isValidEmail(email) {
        if (!email) return false;
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },
    
    /**
     * Normalize email for comparison
     * @param {string} email - Email to normalize
     * @returns {string} Lowercase, trimmed email
     */
    normalizeEmail(email) {
        if (!email || typeof email !== 'string') return '';
        return email.toLowerCase().trim();
    },
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // ============================================================
    // =================== ⏳ DEBOUNCE & THROTTLE =================
    // ============================================================
    
    /**
     * Debounce function
     * @param {Function} fn - Function to debounce
     * @param {number} delay - Delay in milliseconds
     * @returns {Function} Debounced function
     */
    debounce(fn, delay = 300) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn.apply(this, args), delay);
        };
    },
    
    /**
     * Throttle function
     * @param {Function} fn - Function to throttle
     * @param {number} limit - Time limit in milliseconds
     * @returns {Function} Throttled function
     */
    throttle(fn, limit = 300) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                fn.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // ============================================================
    // =================== ✅ VALIDATION ==========================
    // ============================================================
    
    /**
<<<<<<< HEAD
=======
     * Validate email format
     * @param {string} email - Email to validate
     * @returns {boolean} True if valid
     */
    isValidEmail(email) {
        if (!email) return false;
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },
    
    /**
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * Validate URL format
     * @param {string} url - URL to validate
     * @returns {boolean} True if valid
     */
    isValidUrl(url) {
        if (!url) return false;
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    },
    
    /**
     * Check if string is empty or whitespace
     * @param {string} str - String to check
     * @returns {boolean} True if empty
     */
    isEmpty(str) {
        return !str || str.trim().length === 0;
    },
    
    /**
     * Validate required fields in object
     * @param {Object} obj - Object to validate
     * @param {string[]} requiredFields - Array of required field names
     * @returns {Object} { valid: boolean, missingFields: string[] }
     */
    validateRequired(obj, requiredFields) {
        const missing = requiredFields.filter(field => this.isEmpty(obj[field]));
        return {
            valid: missing.length === 0,
            missingFields: missing
        };
    },
    
<<<<<<< HEAD
    /**
     * Validate project data
     * @param {Object} project - Project to validate
     * @returns {Object} { valid: boolean, errors: string[] }
     */
    validateProject(project) {
        const errors = [];
        
        if (!project) {
            return { valid: false, errors: ['Project data is required'] };
        }
        
        if (this.isEmpty(project.name)) {
            errors.push('Project name is required');
        }
        
        if (project.start_date && project.deadline) {
            if (!this.validateDateRange(project.start_date, project.deadline)) {
                errors.push('Start date cannot be after deadline');
            }
        }
        
        if (project.status && !this.PROJECT_STATUSES.includes(project.status)) {
            errors.push(`Invalid status: ${project.status}`);
        }
        
        if (project.urgency && !this.URGENCY_LEVELS.includes(project.urgency)) {
            errors.push(`Invalid urgency: ${project.urgency}`);
        }
        
        return {
            valid: errors.length === 0,
            errors
        };
    },
    
    /**
     * Validate member data
     * @param {Object} member - Member to validate
     * @returns {Object} { valid: boolean, errors: string[] }
     */
    validateMember(member) {
        const errors = [];
        
        if (!member) {
            return { valid: false, errors: ['Member data is required'] };
        }
        
        if (this.isEmpty(member.name)) {
            errors.push('Member name is required');
        }
        
        if (member.email && !this.isValidEmail(member.email)) {
            errors.push('Invalid email format');
        }
        
        if (member.status && !this.MEMBER_STATUSES.includes(member.status)) {
            errors.push(`Invalid status: ${member.status}`);
        }
        
        return {
            valid: errors.length === 0,
            errors
        };
    },
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // ============================================================
    // =================== 🔢 NUMBER HELPERS ======================
    // ============================================================
    
    /**
     * Clamp number between min and max
     * @param {number} num - Number to clamp
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @returns {number} Clamped value
     */
    clamp(num, min, max) {
        return Math.min(Math.max(num, min), max);
    },
    
    /**
     * Parse number with default value
     * @param {any} value - Value to parse
     * @param {number} defaultValue - Default if parsing fails
     * @returns {number} Parsed number or default
     */
    parseNumber(value, defaultValue = 0) {
        const parsed = parseFloat(value);
        return isNaN(parsed) ? defaultValue : parsed;
    },
    
    /**
     * Parse integer with default value
     * @param {any} value - Value to parse
     * @param {number} defaultValue - Default if parsing fails
     * @returns {number} Parsed integer or default
     */
    parseInt(value, defaultValue = 0) {
        const parsed = parseInt(value, 10);
        return isNaN(parsed) ? defaultValue : parsed;
    },
    
    /**
     * Format number with commas
     * @param {number} num - Number to format
     * @returns {string} Formatted number
     */
    formatNumber(num) {
        if (typeof num !== 'number') return '0';
        return num.toLocaleString('en-US');
    },
    
    // ============================================================
    // =================== 📚 ARRAY HELPERS =======================
    // ============================================================
    
    /**
     * Remove duplicates from array
     * @param {Array} arr - Array with possible duplicates
     * @returns {Array} Array without duplicates
     */
    unique(arr) {
        if (!Array.isArray(arr)) return [];
        return [...new Set(arr)];
    },
    
    /**
     * Sort array of objects by key
     * @param {Array} arr - Array to sort
     * @param {string} key - Key to sort by
     * @param {boolean} ascending - Sort direction
     * @returns {Array} Sorted array
     */
    sortBy(arr, key, ascending = true) {
        if (!Array.isArray(arr)) return [];
        return [...arr].sort((a, b) => {
            const aVal = a[key];
            const bVal = b[key];
            
<<<<<<< HEAD
=======
            // Handle null/undefined
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
            if (aVal == null && bVal == null) return 0;
            if (aVal == null) return ascending ? 1 : -1;
            if (bVal == null) return ascending ? -1 : 1;
            
<<<<<<< HEAD
=======
            // Compare
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
            let comparison;
            if (typeof aVal === 'string' && typeof bVal === 'string') {
                comparison = aVal.localeCompare(bVal);
            } else {
                comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
            }
            
            return ascending ? comparison : -comparison;
        });
    },
    
    /**
<<<<<<< HEAD
     * Sort projects by urgency and deadline
     * @param {Array} projects - Projects to sort
     * @returns {Array} Sorted projects
     */
    sortProjectsByPriority(projects) {
        if (!Array.isArray(projects)) return [];
        
        return [...projects].sort((a, b) => {
            // Status order: Active first, then On Hold, then terminal
            const statusOrder = { 'Active': 0, 'On Hold': 1, 'Completed': 2, 'Cancelled': 3 };
            const statusDiff = (statusOrder[a.status] || 0) - (statusOrder[b.status] || 0);
            if (statusDiff !== 0) return statusDiff;
            
            // Urgency order: Urgent first
            const urgencyDiff = this.getUrgencyIndex(b.urgency) - this.getUrgencyIndex(a.urgency);
            if (urgencyDiff !== 0) return urgencyDiff;
            
            // Deadline order: Soonest first
            if (a.deadline && b.deadline) {
                return new Date(a.deadline) - new Date(b.deadline);
            }
            if (a.deadline) return -1;
            if (b.deadline) return 1;
            
            return 0;
        });
    },
    
    /**
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * Group array of objects by key
     * @param {Array} arr - Array to group
     * @param {string} key - Key to group by
     * @returns {Object} Grouped object
     */
    groupBy(arr, key) {
        if (!Array.isArray(arr)) return {};
        return arr.reduce((groups, item) => {
            const value = item[key] || 'undefined';
            groups[value] = groups[value] || [];
            groups[value].push(item);
            return groups;
        }, {});
    },
    
    /**
     * Find item in array by key value
     * @param {Array} arr - Array to search
     * @param {string} key - Key to match
     * @param {any} value - Value to find
     * @returns {Object|null} Found item or null
     */
    findBy(arr, key, value) {
        if (!Array.isArray(arr)) return null;
        return arr.find(item => item[key] === value) || null;
    },
    
    // ============================================================
    // =================== 📋 DEEP CLONE ==========================
    // ============================================================
    
    /**
     * Deep clone an object
     * @param {any} obj - Object to clone
     * @returns {any} Cloned object
     */
    deepClone(obj) {
        if (obj === null || typeof obj !== 'object') return obj;
        
        try {
            return JSON.parse(JSON.stringify(obj));
        } catch {
            return obj;
        }
    },
    
    /**
     * Check if two objects are deeply equal
     * @param {any} a - First object
     * @param {any} b - Second object
     * @returns {boolean}
     */
    deepEqual(a, b) {
        if (a === b) return true;
        if (typeof a !== typeof b) return false;
        if (typeof a !== 'object' || a === null || b === null) return false;
        
        const keysA = Object.keys(a);
        const keysB = Object.keys(b);
        
        if (keysA.length !== keysB.length) return false;
        
        return keysA.every(key => this.deepEqual(a[key], b[key]));
    },
    
    // ============================================================
    // =================== 💾 LOCAL STORAGE =======================
    // ============================================================
    
    /**
     * Safe localStorage get with JSON parse
     * @param {string} key - Storage key
     * @param {any} defaultValue - Default if not found
     * @returns {any} Stored value or default
     */
    storageGet(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch {
            return defaultValue;
        }
    },
    
    /**
     * Safe localStorage set with JSON stringify
     * @param {string} key - Storage key
     * @param {any} value - Value to store
     * @returns {boolean} Success
     */
    storageSet(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Storage set error:', e);
            return false;
        }
    },
    
    /**
     * Remove item from localStorage
     * @param {string} key - Storage key
     */
    storageRemove(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('Storage remove error:', e);
        }
    },
    
    // ============================================================
<<<<<<< HEAD
    // =================== 📊 STATISTICS ==========================
    // ============================================================
    
    /**
     * Calculate project statistics
     * @param {Array} projects - Array of projects
     * @returns {Object} Statistics object
     */
    calculateProjectStats(projects) {
        if (!Array.isArray(projects)) {
            return {
                total: 0,
                active: 0,
                onHold: 0,
                completed: 0,
                cancelled: 0,
                overdue: 0,
                urgent: 0
            };
        }
        
        return {
            total: projects.length,
            active: projects.filter(p => p.status === 'Active').length,
            onHold: projects.filter(p => p.status === 'On Hold').length,
            completed: projects.filter(p => p.status === 'Completed').length,
            cancelled: projects.filter(p => p.status === 'Cancelled').length,
            overdue: projects.filter(p => this.isOverdue(p.deadline, p.status)).length,
            urgent: projects.filter(p => p.urgency === 'Urgent' && p.status === 'Active').length
        };
    },
    
    /**
     * Calculate member statistics
     * @param {Array} members - Array of members
     * @returns {Object} Statistics object
     */
    calculateMemberStats(members) {
        if (!Array.isArray(members)) {
            return {
                total: 0,
                available: 0,
                busy: 0,
                onLeave: 0
            };
        }
        
        return {
            total: members.length,
            available: members.filter(m => m.status === 'Available').length,
            busy: members.filter(m => m.status === 'Busy').length,
            onLeave: members.filter(m => m.status === 'On Leave').length
        };
    },
    
    // ============================================================
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // =================== 🎲 MISC HELPERS ========================
    // ============================================================
    
    /**
     * Sleep for specified milliseconds
     * @param {number} ms - Milliseconds to sleep
     * @returns {Promise}
     */
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    
    /**
     * Copy text to clipboard
     * @param {string} text - Text to copy
     * @returns {Promise<boolean>} Success
     */
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
<<<<<<< HEAD
=======
            // Fallback for older browsers
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
            try {
                const textarea = document.createElement('textarea');
                textarea.value = text;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                return true;
            } catch {
                return false;
            }
        }
    },
    
    /**
     * Generate random color hex
     * @returns {string} Hex color
     */
    randomColor() {
        return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    },
    
    /**
     * Check if device is mobile
     * @returns {boolean}
     */
    isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },
    
    /**
     * Check if device supports touch
     * @returns {boolean}
     */
    isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
<<<<<<< HEAD
    },
    
    /**
     * Get time ago string
     * @param {string} dateStr - ISO date string
     * @returns {string} Time ago text (e.g., "2 hours ago")
     */
    timeAgo(dateStr) {
        if (!dateStr) return 'Unknown';
        
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return 'Unknown';
        
        const now = new Date();
        const diffMs = now - date;
        const diffSecs = Math.floor(diffMs / 1000);
        const diffMins = Math.floor(diffSecs / 60);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);
        
        if (diffDays > 30) {
            return this.formatDate(dateStr);
        } else if (diffDays > 0) {
            return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
        } else if (diffHours > 0) {
            return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
        } else if (diffMins > 0) {
            return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
        } else {
            return 'Just now';
        }
    },
    
    /**
     * Format relative time (for deadlines)
     * @param {string} dateStr - Date string
     * @returns {string} Relative time (e.g., "in 3 days", "2 days ago")
     */
    formatRelativeTime(dateStr) {
        if (!dateStr) return 'No date';
        
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return 'Invalid date';
        
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        date.setHours(0, 0, 0, 0);
        
        const diffDays = Math.round((date - now) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Tomorrow';
        if (diffDays === -1) return 'Yesterday';
        if (diffDays > 1) return `in ${diffDays} days`;
        if (diffDays < -1) return `${Math.abs(diffDays)} days ago`;
        
        return this.formatDate(dateStr);
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    }
};

// Make Util available globally
window.Util = Util;