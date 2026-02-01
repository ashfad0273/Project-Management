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
    
    // ============================================================
    // =================== 🆔 ID GENERATION =======================
    // ============================================================
    
    /**
     * Generate a unique ID with prefix
     * @param {string} prefix - 'p' for projects, 'm' for members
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
    
    // ============================================================
    // =================== ⏱️ TIMER CALCULATIONS ==================
    // ============================================================
    
    /**
     * Calculate time remaining until deadline (in milliseconds)
     * @param {string} deadline - Deadline date string
     * @param {number} pausedDuration - Total paused time in ms (optional)
     * @returns {number} Milliseconds remaining (negative if overdue)
     */
    calculateTimeRemaining(deadline, pausedDuration = 0) {
        if (!deadline) return 0;
        
        const deadlineDate = this.parseDate(deadline);
        if (!deadlineDate) return 0;
        
        // Set deadline to end of day
        deadlineDate.setHours(23, 59, 59, 999);
        
        const now = new Date();
        
        // Add paused duration to effective deadline
        const effectiveDeadline = new Date(deadlineDate.getTime() + pausedDuration);
        
        return effectiveDeadline.getTime() - now.getTime();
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
     * @param {number} pausedDuration - Total paused time in ms (optional)
     * @returns {boolean} True if overdue
     */
    isOverdue(deadline, status, pausedDuration = 0) {
        // Terminal states are never considered overdue
        if (status === 'Completed' || status === 'Cancelled') return false;
        
        // On Hold projects are not considered overdue
        if (status === 'On Hold') return false;
        
        if (!deadline) return false;
        
        const remaining = this.calculateTimeRemaining(deadline, pausedDuration);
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
        const pausedDuration = parseInt(project.paused_duration) || 0;
        if (this.isOverdue(project.deadline, status, pausedDuration)) {
            return 'overdue';
        }
        
        return 'active';
    },
    
    // ============================================================
    // =================== ⏸️ PAUSE LOGIC =========================
    // ============================================================
    
    /**
     * Calculate how long a project has been paused
     * @param {string} statusChangedAt - ISO timestamp when status changed to "On Hold"
     * @returns {number} Milliseconds paused
     */
    calculateCurrentPauseDuration(statusChangedAt) {
        if (!statusChangedAt) return 0;
        
        const pausedAt = new Date(statusChangedAt);
        if (isNaN(pausedAt.getTime())) return 0;
        
        const now = new Date();
        return Math.max(0, now.getTime() - pausedAt.getTime());
    },
    
    /**
     * Calculate extended deadline after resuming from pause
     * @param {string} originalDeadline - Original deadline date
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
     * Format paused duration for display
     * @param {number} ms - Milliseconds paused
     * @returns {string} Human readable string (e.g., "2 days, 5 hours")
     */
    formatPausedDuration(ms) {
        if (!ms || ms <= 0) return 'No time';
        
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        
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
        
        const formatted = `${isNegative ? '-' : ''}${pad(days)} : ${pad(hours)} : ${pad(minutes)} : ${pad(seconds)}`;
        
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
        return status === 'Completed' || status === 'Cancelled';
    },
    
    /**
     * Check if status is paused
     * @param {string} status - Project status
     * @returns {boolean}
     */
    isPausedStatus(status) {
        return status === 'On Hold';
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
        return `${icon} ${urgency}`;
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
        return `${emoji} ${mood}`;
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
            hash = hash & hash; // Convert to 32bit integer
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
            
            // Handle null/undefined
            if (aVal == null && bVal == null) return 0;
            if (aVal == null) return ascending ? 1 : -1;
            if (bVal == null) return ascending ? -1 : 1;
            
            // Compare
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
            // Fallback for older browsers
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
    }
};

// Make Util available globally
window.Util = Util;