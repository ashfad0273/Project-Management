// ============================================================
// =================== ⚙️ CONFIGURATION =======================
// ============================================================

const CONFIG = {
    /**
     * 🔑 Agency Key for authentication
     * Change this to your preferred password
     */
    AGENCY_KEY: 'squidx2024',
    
    /**
     * Timer update interval in milliseconds
     */
    TIMER_INTERVAL: 1000,
    
    /**
     * Auto-save delay for project changes (ms)
     */
    AUTO_SAVE_DELAY: 2000,
    
    /**
     * Storage keys
     */
    STORAGE: {
        AUTH: 'squidx_auth',
        THEME: 'squidx_theme'
    }
};

// ============================================================
// =================== 📦 GLOBAL STATE ========================
// ============================================================

const STATE = {
    // Project Modal - Temporary data for team members and files
    modalTeamIds: [],      // Array of member IDs selected in modal
    modalFiles: [],        // Array of {name, link} objects for files

    // Data
    projects: [],
    members: [],
    filteredProjects: [],
    
    // Navigation
    currentPage: 'dashboard',
    currentProjectId: null,
    currentMemberId: null,
    
    // UI State
    isLoading: false,
    isAuthenticated: false,
    isEditMode: false,
    hasUnsavedChanges: false,
    
    // Original data for cancel/revert
    originalProjectData: null,
    originalMemberData: null,
    
    // Timers
    timerIntervals: {}, // { projectId: intervalId }
    dashboardTimerInterval: null,
    
    // Quill editors
    quillEditor: null, // For project modal
    quillDetailEditor: null, // For project detail page
    
    // Delete context
    deleteContext: null, // { type: 'project' | 'member', id: string, name: string }
    
    // Discard context
    discardCallback: null // Function to call after discard confirmation
};

// ============================================================
// =================== 🎯 DOM REFERENCES ======================
// ============================================================

const DOM = {};

/**
 * Initialize DOM references after DOMContentLoaded
 */
function initDOMReferences() {
    // Auth
    DOM.authOverlay = document.getElementById('authOverlay');
    DOM.authForm = document.getElementById('authForm');
    DOM.authKeyInput = document.getElementById('authKeyInput');
    DOM.authError = document.getElementById('authError');
    
    // Main App
    DOM.mainApp = document.getElementById('mainApp');
    DOM.pageContainer = document.getElementById('pageContainer');
    DOM.loadingState = document.getElementById('loadingState');
    
    // Navigation
    DOM.navLinks = document.querySelectorAll('.nav-link');
    DOM.refreshBtn = document.getElementById('refreshBtn');
    DOM.logoutBtn = document.getElementById('logoutBtn');
    
    // Pages
    DOM.pageDashboard = document.getElementById('pageDashboard');
    DOM.pageMembers = document.getElementById('pageMembers');
    DOM.pageProjectDetail = document.getElementById('pageProjectDetail');
    
    // Dashboard
    DOM.searchInput = document.getElementById('searchInput');
    DOM.statusFilter = document.getElementById('statusFilter');
    DOM.urgencyFilter = document.getElementById('urgencyFilter');
    DOM.statsBar = document.getElementById('statsBar');
    DOM.statTotal = document.getElementById('statTotal');
    DOM.statActive = document.getElementById('statActive');
    DOM.statOnHold = document.getElementById('statOnHold');
    DOM.statOverdue = document.getElementById('statOverdue');
    DOM.statUrgent = document.getElementById('statUrgent');
    DOM.projectsGrid = document.getElementById('projectsGrid');
    DOM.emptyProjectsState = document.getElementById('emptyProjectsState');
    DOM.noResultsState = document.getElementById('noResultsState');
    DOM.addProjectBtn = document.getElementById('addProjectBtn');
    
    // Members Page
    DOM.membersGrid = document.getElementById('membersGrid');
    DOM.emptyMembersState = document.getElementById('emptyMembersState');
    DOM.memberStatTotal = document.getElementById('memberStatTotal');
    DOM.memberStatAvailable = document.getElementById('memberStatAvailable');
    DOM.memberStatBusy = document.getElementById('memberStatBusy');
    DOM.memberStatOnLeave = document.getElementById('memberStatOnLeave');
    DOM.addMemberBtn = document.getElementById('addMemberBtn');
    
    // Project Detail - Header
    DOM.backToDashboardBtn = document.getElementById('backToDashboardBtn');
    DOM.editProjectBtn = document.getElementById('editProjectBtn');
    DOM.cancelEditBtn = document.getElementById('cancelEditBtn');
    DOM.saveProjectBtn = document.getElementById('saveProjectBtn');
    DOM.deleteProjectBtn = document.getElementById('deleteProjectBtn');
    
    // Project Detail - Content
    DOM.projectNameDisplay = document.getElementById('projectNameDisplay');
    DOM.projectNameInput = document.getElementById('projectNameInput');
    DOM.projectStatusBadge = document.getElementById('projectStatusBadge');
    DOM.projectUrgencyBadge = document.getElementById('projectUrgencyBadge');
    DOM.projectMoodBadge = document.getElementById('projectMoodBadge');
    
    // Project Detail - Description
    DOM.expandDescriptionBtn = document.getElementById('expandDescriptionBtn');
    DOM.descriptionDisplay = document.getElementById('descriptionDisplay');
    DOM.descriptionContent = document.getElementById('descriptionContent');
    DOM.descriptionExpandOverlay = document.getElementById('descriptionExpandOverlay');
    DOM.descriptionEditorWrapper = document.getElementById('descriptionEditorWrapper');
    DOM.descriptionEditor = document.getElementById('descriptionEditor');
    
    // Project Detail - Meta Fields (Display)
    DOM.projectStatusDisplay = document.getElementById('projectStatusDisplay');
    DOM.projectMoodDisplay = document.getElementById('projectMoodDisplay');
    DOM.projectStartDateDisplay = document.getElementById('projectStartDateDisplay');
    DOM.projectDeadlineDisplay = document.getElementById('projectDeadlineDisplay');
    DOM.projectUrgencyDisplay = document.getElementById('projectUrgencyDisplay');
    
    // Project Detail - Meta Fields (Edit)
    DOM.projectStatusEditWrapper = document.getElementById('projectStatusEditWrapper');
    DOM.projectStatusSelect = document.getElementById('projectStatusSelect');
    DOM.projectMoodEditWrapper = document.getElementById('projectMoodEditWrapper');
    DOM.projectMoodSelect = document.getElementById('projectMoodSelect');
    DOM.projectStartDateInput = document.getElementById('projectStartDateInput');
    DOM.projectDeadlineInput = document.getElementById('projectDeadlineInput');
    DOM.projectUrgencyEditWrapper = document.getElementById('projectUrgencyEditWrapper');
    DOM.projectUrgencySelect = document.getElementById('projectUrgencySelect');
    
    // Project Detail - Timer
    DOM.timerLabel = document.getElementById('timerLabel');
    DOM.timerStateLabel = document.getElementById('timerStateLabel');
    DOM.pausedBadge = document.getElementById('pausedBadge');
    DOM.completedBadge = document.getElementById('completedBadge');
    DOM.timerCountdown = document.getElementById('timerCountdown');
    DOM.timerDays = document.getElementById('timerDays');
    DOM.timerHours = document.getElementById('timerHours');
    DOM.timerMinutes = document.getElementById('timerMinutes');
    DOM.timerSeconds = document.getElementById('timerSeconds');
    DOM.timelineStartLabel = document.getElementById('timelineStartLabel');
    DOM.timelineEndLabel = document.getElementById('timelineEndLabel');
    DOM.timelineProgress = document.getElementById('timelineProgress');
    DOM.timelinePercentage = document.getElementById('timelinePercentage');
    
    // Project Detail - Team
    DOM.addTeamMemberBtn = document.getElementById('addTeamMemberBtn');
    DOM.teamMemberSelector = document.getElementById('teamMemberSelector');
    DOM.teamMemberSelect = document.getElementById('teamMemberSelect');
    DOM.confirmAddMember = document.getElementById('confirmAddMember');
    DOM.cancelAddMember = document.getElementById('cancelAddMember');
    DOM.emptyTeamState = document.getElementById('emptyTeamState');
    DOM.teamMembersList = document.getElementById('teamMembersList');
    
    // Project Detail - Files
    DOM.addFileBtn = document.getElementById('addFileBtn');
    DOM.fileInputSection = document.getElementById('fileInputSection');
    DOM.fileNameInput = document.getElementById('fileNameInput');
    DOM.fileLinkInput = document.getElementById('fileLinkInput');
    DOM.confirmAddFile = document.getElementById('confirmAddFile');
    DOM.cancelAddFile = document.getElementById('cancelAddFile');
    DOM.emptyFilesState = document.getElementById('emptyFilesState');
    DOM.filesList = document.getElementById('filesList');
    
    // Project Modal
    DOM.projectModal = document.getElementById('projectModal');
    DOM.projectModalOverlay = document.getElementById('projectModalOverlay');
    DOM.projectModalTitle = document.getElementById('projectModalTitle');
    DOM.closeProjectModal = document.getElementById('closeProjectModal');
    DOM.projectForm = document.getElementById('projectForm');
    DOM.projectFormId = document.getElementById('projectFormId');
    DOM.projectFormName = document.getElementById('projectFormName');
    DOM.projectFormDescriptionEditor = document.getElementById('projectFormDescriptionEditor');
    DOM.projectFormDescription = document.getElementById('projectFormDescription');
    DOM.projectFormStatus = document.getElementById('projectFormStatus');
    DOM.projectFormMood = document.getElementById('projectFormMood');
    DOM.projectFormStartDate = document.getElementById('projectFormStartDate');
    DOM.projectFormDeadline = document.getElementById('projectFormDeadline');
    DOM.projectFormUrgency = document.getElementById('projectFormUrgency');
    DOM.dateValidationError = document.getElementById('dateValidationError');
    DOM.projectFormSubmit = document.getElementById('projectFormSubmit');
    DOM.projectFormSubmitText = document.getElementById('projectFormSubmitText');
    DOM.projectFormSpinner = document.getElementById('projectFormSpinner');
    
    // Project Modal - Team Members
    DOM.projectFormAddMemberBtn = document.getElementById('projectFormAddMemberBtn');
    DOM.projectFormMemberSelector = document.getElementById('projectFormMemberSelector');
    DOM.projectFormMemberSelect = document.getElementById('projectFormMemberSelect');
    DOM.projectFormConfirmAddMember = document.getElementById('projectFormConfirmAddMember');
    DOM.projectFormCancelAddMember = document.getElementById('projectFormCancelAddMember');
    DOM.projectFormMembersList = document.getElementById('projectFormMembersList');
    DOM.projectFormNoMembers = document.getElementById('projectFormNoMembers');
    DOM.projectFormTeamIds = document.getElementById('projectFormTeamIds');

    // Project Modal - Files
    DOM.projectFormAddFileBtn = document.getElementById('projectFormAddFileBtn');
    DOM.projectFormFileInput = document.getElementById('projectFormFileInput');
    DOM.projectFormFileName = document.getElementById('projectFormFileName');
    DOM.projectFormFileLink = document.getElementById('projectFormFileLink');
    DOM.projectFormConfirmAddFile = document.getElementById('projectFormConfirmAddFile');
    DOM.projectFormCancelAddFile = document.getElementById('projectFormCancelAddFile');
    DOM.projectFormFilesList = document.getElementById('projectFormFilesList');
    DOM.projectFormNoFiles = document.getElementById('projectFormNoFiles');
    DOM.projectFormFileLinks = document.getElementById('projectFormFileLinks');
    DOM.projectFormFileNames = document.getElementById('projectFormFileNames');
    
    // Member Modal
    DOM.memberModal = document.getElementById('memberModal');
    DOM.memberModalOverlay = document.getElementById('memberModalOverlay');
    DOM.memberModalTitle = document.getElementById('memberModalTitle');
    DOM.closeMemberModal = document.getElementById('closeMemberModal');
    DOM.memberForm = document.getElementById('memberForm');
    DOM.memberFormId = document.getElementById('memberFormId');
    DOM.memberFormName = document.getElementById('memberFormName');
    DOM.memberFormRole = document.getElementById('memberFormRole');
    DOM.memberFormStatus = document.getElementById('memberFormStatus');
    DOM.memberFormAvatar = document.getElementById('memberFormAvatar');
    DOM.memberFormSubmit = document.getElementById('memberFormSubmit');
    DOM.memberFormSubmitText = document.getElementById('memberFormSubmitText');
    DOM.memberFormSpinner = document.getElementById('memberFormSpinner');
    
    // Member Detail Popup
    DOM.memberDetailPopup = document.getElementById('memberDetailPopup');
    DOM.memberDetailOverlay = document.getElementById('memberDetailOverlay');
    DOM.closeMemberDetailPopup = document.getElementById('closeMemberDetailPopup');
    DOM.editMemberInPopupBtn = document.getElementById('editMemberInPopupBtn');
    DOM.deleteMemberInPopupBtn = document.getElementById('deleteMemberInPopupBtn');
    DOM.memberPopupAvatar = document.getElementById('memberPopupAvatar');
    DOM.memberPopupDisplayMode = document.getElementById('memberPopupDisplayMode');
    DOM.memberPopupName = document.getElementById('memberPopupName');
    DOM.memberPopupRole = document.getElementById('memberPopupRole');
    DOM.memberPopupStatusBadge = document.getElementById('memberPopupStatusBadge');
    DOM.memberPopupEditMode = document.getElementById('memberPopupEditMode');
    DOM.memberPopupNameInput = document.getElementById('memberPopupNameInput');
    DOM.memberPopupRoleInput = document.getElementById('memberPopupRoleInput');
    DOM.memberPopupStatusSelect = document.getElementById('memberPopupStatusSelect');
    DOM.memberPopupAvatarInput = document.getElementById('memberPopupAvatarInput');
    DOM.memberPopupEditActions = document.getElementById('memberPopupEditActions');
    DOM.saveMemberPopupBtn = document.getElementById('saveMemberPopupBtn');
    DOM.cancelMemberPopupEditBtn = document.getElementById('cancelMemberPopupEditBtn');
    DOM.memberPopupWorkload = document.getElementById('memberPopupWorkload');
    DOM.memberPopupNoProjects = document.getElementById('memberPopupNoProjects');
    DOM.memberPopupProjectsList = document.getElementById('memberPopupProjectsList');
    
    // Description Modal
    DOM.descriptionModal = document.getElementById('descriptionModal');
    DOM.descriptionModalOverlay = document.getElementById('descriptionModalOverlay');
    DOM.closeDescriptionModal = document.getElementById('closeDescriptionModal');
    DOM.descriptionModalContent = document.getElementById('descriptionModalContent');
    
    // Discard Modal
    DOM.discardModal = document.getElementById('discardModal');
    DOM.discardModalOverlay = document.getElementById('discardModalOverlay');
    DOM.cancelDiscardBtn = document.getElementById('cancelDiscardBtn');
    DOM.confirmDiscardBtn = document.getElementById('confirmDiscardBtn');
    
    // Delete Modal
    DOM.deleteModal = document.getElementById('deleteModal');
    DOM.deleteModalOverlay = document.getElementById('deleteModalOverlay');
    DOM.deleteModalText = document.getElementById('deleteModalText');
    DOM.cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    DOM.confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    DOM.deleteSpinner = document.getElementById('deleteSpinner');
    
    // Toast
    DOM.toast = document.getElementById('toast');
    DOM.toastIconWrapper = document.getElementById('toastIconWrapper');
    DOM.toastIcon = document.getElementById('toastIcon');
    DOM.toastMessage = document.getElementById('toastMessage');
}

// ============================================================
// =================== 🔐 AUTHENTICATION ======================
// ============================================================

/**
 * Check if user is authenticated
 */
function checkAuth() {
    const isAuth = localStorage.getItem(CONFIG.STORAGE.AUTH) === 'true';
    if (isAuth) {
        STATE.isAuthenticated = true;
        showMainApp();
    } else {
        DOM.authOverlay.classList.remove('hidden');
        setTimeout(() => DOM.authKeyInput.focus(), 100);
    }
}

/**
 * Attempt to login with provided key
 * @param {string} key - Agency key
 * @returns {boolean} Success
 */
function login(key) {
    if (key === CONFIG.AGENCY_KEY) {
        localStorage.setItem(CONFIG.STORAGE.AUTH, 'true');
        STATE.isAuthenticated = true;
        showMainApp();
        return true;
    }
    return false;
}

/**
 * Logout and clear session
 */
function logout() {
    localStorage.removeItem(CONFIG.STORAGE.AUTH);
    STATE.isAuthenticated = false;
    STATE.projects = [];
    STATE.members = [];
    stopAllTimers();
    window.location.reload();
}

/**
 * Show main application after authentication
 */
function showMainApp() {
    DOM.authOverlay.classList.add('hidden');
    DOM.mainApp.classList.remove('hidden');
    initApp();
}

// ============================================================
// =================== 🚀 INITIALIZATION ======================
// ============================================================

/**
 * Initialize the application
 */
async function initApp() {
    showLoading(true);
    
    // Initialize Quill editor for project modal
    initQuillEditor();
    
    // Load data
    await loadAllData();
    
    showLoading(false);
    
    // Navigate to dashboard
    navigateTo('dashboard');
}

/**
 * Initialize Quill.js rich text editor
 */
function initQuillEditor() {
    // Editor for Create Project Modal
    if (DOM.projectFormDescriptionEditor && !STATE.quillEditor) {
        STATE.quillEditor = new Quill('#projectFormDescriptionEditor', {
            theme: 'snow',
            placeholder: 'Write a project description...',
            modules: {
                toolbar: [
                    ['bold', 'italic'],
                    [{ 'list': 'ordered' }, { 'list': 'bullet' }],
                    ['link'],
                    ['clean']
                ]
            }
        });
        
        // Sync content to hidden input
        STATE.quillEditor.on('text-change', () => {
            DOM.projectFormDescription.value = STATE.quillEditor.root.innerHTML;
        });
    }
}

/**
 * Initialize Quill editor for project detail page
 */
function initDetailQuillEditor() {
    if (DOM.descriptionEditor && !STATE.quillDetailEditor) {
        STATE.quillDetailEditor = new Quill('#descriptionEditor', {
            theme: 'snow',
            placeholder: 'Write a project description...',
            modules: {
                toolbar: [
                    ['bold', 'italic'],
                    [{ 'list': 'ordered' }, { 'list': 'bullet' }],
                    ['link'],
                    ['clean']
                ]
            }
        });
    }
}

/**
 * Load all data from API
 */
async function loadAllData() {
    try {
        const result = await API.getAllData();
        
        if (result.success) {
            STATE.projects = result.projects || [];
            STATE.members = result.members || [];
        } else {
            // Use demo data if API fails
            console.warn('API failed, using demo data:', result.error);
            STATE.projects = getDemoProjects();
            STATE.members = getDemoMembers();
            showToast('Using demo data. API connection failed.', 'warning');
        }
        
        STATE.filteredProjects = [...STATE.projects];
        
    } catch (error) {
        console.error('Failed to load data:', error);
        STATE.projects = getDemoProjects();
        STATE.members = getDemoMembers();
        STATE.filteredProjects = [...STATE.projects];
        showToast('Failed to load data. Using demo mode.', 'error');
    }
}

/**
 * Show/hide loading state
 * @param {boolean} show
 */
function showLoading(show) {
    STATE.isLoading = show;
    DOM.loadingState.classList.toggle('hidden', !show);
    
    if (show) {
        DOM.pageDashboard.classList.add('hidden');
        DOM.pageMembers.classList.add('hidden');
        DOM.pageProjectDetail.classList.add('hidden');
    }
}

// ============================================================
// =================== 🧭 NAVIGATION / ROUTING ================
// ============================================================

/**
 * Navigate to a page
 * @param {string} page - Page name ('dashboard', 'members', 'projectDetail')
 * @param {Object} params - Page parameters
 */
function navigateTo(page, params = {}) {
    // Check for unsaved changes before navigating
    if (STATE.hasUnsavedChanges && STATE.currentPage === 'projectDetail') {
        STATE.discardCallback = () => {
            STATE.hasUnsavedChanges = false;
            navigateTo(page, params);
        };
        openDiscardModal();
        return;
    }
    
    STATE.currentPage = page;
    STATE.isEditMode = false;
    STATE.hasUnsavedChanges = false;
    
    // Stop detail page timer
    stopProjectDetailTimer();
    
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Update nav link states
    DOM.navLinks.forEach(link => {
        const linkPage = link.dataset.nav;
        const isActive = linkPage === page || (page === 'projectDetail' && linkPage === 'dashboard');
        link.classList.toggle('text-white', isActive);
        link.classList.toggle('bg-dark-700', isActive);
        link.classList.toggle('text-gray-400', !isActive);
    });
    
    // Show selected page and render content
    switch (page) {
        case 'dashboard':
            DOM.pageDashboard.classList.remove('hidden');
            renderDashboard();
            break;
            
        case 'members':
            DOM.pageMembers.classList.remove('hidden');
            renderMembers();
            break;
            
        case 'projectDetail':
            if (params.id) {
                STATE.currentProjectId = params.id;
                DOM.pageProjectDetail.classList.remove('hidden');
                renderProjectDetail(params.id);
            } else {
                navigateTo('dashboard');
            }
            break;
            
        default:
            navigateTo('dashboard');
    }
}

// ============================================================
// =================== 📊 DASHBOARD ===========================
// ============================================================

/**
 * Render dashboard page
 */
function renderDashboard() {
    updateStats();
    applyFilters();
    startDashboardTimers();
}

/**
 * Update dashboard statistics
 */
function updateStats() {
    const total = STATE.projects.length;
    const active = STATE.projects.filter(p => p.status === 'Active').length;
    const onHold = STATE.projects.filter(p => p.status === 'On Hold').length;
    const overdue = STATE.projects.filter(p => Util.isOverdue(p.deadline, p.status)).length;
    const urgent = STATE.projects.filter(p => p.urgency === 'Urgent').length;
    
    DOM.statTotal.textContent = total;
    DOM.statActive.textContent = active;
    DOM.statOnHold.textContent = onHold;
    DOM.statOverdue.textContent = overdue;
    DOM.statUrgent.textContent = urgent;
}

/**
 * Apply search and filter to projects
 */
function applyFilters() {
    const searchTerm = DOM.searchInput.value.toLowerCase().trim();
    const statusFilter = DOM.statusFilter.value;
    const urgencyFilter = DOM.urgencyFilter.value;
    
    STATE.filteredProjects = STATE.projects.filter(project => {
        const matchesSearch = !searchTerm || 
            project.name.toLowerCase().includes(searchTerm) ||
            (project.description && Util.stripHtml(project.description).toLowerCase().includes(searchTerm));
        const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
        const matchesUrgency = urgencyFilter === 'all' || project.urgency === urgencyFilter;
        
        return matchesSearch && matchesStatus && matchesUrgency;
    });
    
    renderProjectsGrid();
}

/**
 * Render projects grid
 */
function renderProjectsGrid() {
    // Handle empty states
    if (STATE.projects.length === 0) {
        DOM.projectsGrid.classList.add('hidden');
        DOM.noResultsState.classList.add('hidden');
        DOM.emptyProjectsState.classList.remove('hidden');
        return;
    }
    
    if (STATE.filteredProjects.length === 0) {
        DOM.projectsGrid.classList.add('hidden');
        DOM.emptyProjectsState.classList.add('hidden');
        DOM.noResultsState.classList.remove('hidden');
        return;
    }
    
    // Show projects grid
    DOM.emptyProjectsState.classList.add('hidden');
    DOM.noResultsState.classList.add('hidden');
    DOM.projectsGrid.classList.remove('hidden');
    
    DOM.projectsGrid.innerHTML = STATE.filteredProjects.map((project, index) => {
        const timerState = Util.getTimerState(project);
        const teamIds = Util.splitIds(project.team_ids);
        const teamMembers = Util.getMembersByIds(teamIds, STATE.members);
        const timeRemaining = Util.calculateTimeRemaining(project.deadline);
        const countdown = Util.formatCountdown(timeRemaining);
        
        // Card classes based on state
        let cardStateClass = '';
        if (timerState === 'overdue') cardStateClass = 'overdue';
        else if (timerState === 'paused') cardStateClass = 'paused';
        else if (timerState === 'completed') cardStateClass = 'completed';
        
        // Timer display classes
        let timerClass = 'timer-active';
        if (timerState === 'overdue') timerClass = 'timer-overdue';
        else if (timerState === 'paused') timerClass = 'timer-paused';
        else if (timerState === 'completed') timerClass = 'timer-completed';
        
        return `
            <div 
                class="project-card relative bg-dark-700 rounded-2xl p-5 border overflow-hidden border-dark-600 ${cardStateClass}"
                style="animation: fadeIn 0.4s ease-out ${index * 50}ms both"
                data-project-id="${project.id}"
            >
                <!-- Header -->
                <div class="flex items-start justify-between gap-3 mb-3">
                    <h3 class="font-semibold text-base leading-snug line-clamp-2">${Util.escapeHtml(project.name)}</h3>
                    <span class="text-xl flex-shrink-0" title="${project.client_mood || 'Neutral'}">${Util.getMoodEmoji(project.client_mood)}</span>
                </div>
                
                <!-- Badges -->
                <div class="flex flex-wrap items-center gap-2 mb-4">
                    <span class="${Util.getStatusClasses(project.status)}">
                        ${project.status}
                    </span>
                    <span class="${Util.getUrgencyClasses(project.urgency)}">
                        ${project.urgency || 'Medium'}
                    </span>
                </div>
                
                <!-- Timer Display -->
                <div class="card-timer ${timerClass} mb-4" data-timer-id="${project.id}">
                    ${timerState === 'paused' ? '<ion-icon name="pause-outline" class="text-sm"></ion-icon>' : ''}
                    ${timerState === 'completed' ? '<ion-icon name="checkmark-circle-outline" class="text-sm"></ion-icon>' : ''}
                    <span class="timer-display" data-timer-display="${project.id}">
                        ${countdown.isNegative ? '-' : ''}${countdown.days}:${countdown.hours}:${countdown.minutes}:${countdown.seconds}
                    </span>
                </div>
                
                <!-- Team Avatars -->
                ${teamMembers.length > 0 ? `
                    <div class="flex items-center gap-1 mb-4">
                        <div class="flex -space-x-2">
                            ${teamMembers.slice(0, 4).map(member => `
                                <img 
                                    src="${member.avatar_url || Util.getDefaultAvatar(member.name)}" 
                                    alt="${Util.escapeHtml(member.name)}"
                                    class="w-7 h-7 rounded-full border-2 border-dark-700 object-cover"
                                    title="${Util.escapeHtml(member.name)}"
                                    onerror="this.src='${Util.getDefaultAvatar(member.name)}'"
                                >
                            `).join('')}
                            ${teamMembers.length > 4 ? `
                                <div class="w-7 h-7 rounded-full border-2 border-dark-700 bg-dark-600 flex items-center justify-center text-xs font-medium">
                                    +${teamMembers.length - 4}
                                </div>
                            ` : ''}
                        </div>
                        <span class="text-xs text-gray-400 ml-2">${teamMembers.length} member${teamMembers.length !== 1 ? 's' : ''}</span>
                    </div>
                ` : ''}
                
                <!-- Footer -->
                <div class="flex items-center justify-between text-xs text-gray-400">
                    <div class="flex items-center gap-1.5">
                        <ion-icon name="calendar-outline" class="text-sm"></ion-icon>
                        <span>${Util.formatDate(project.deadline)}</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <ion-icon name="play-outline" class="text-sm"></ion-icon>
                        <span>${Util.formatDate(project.start_date)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Add click handlers
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.dataset.projectId;
            navigateTo('projectDetail', { id: projectId });
        });
    });
}

/**
 * Start timers for all projects on dashboard
 */
function startDashboardTimers() {
    stopDashboardTimers();
    
    STATE.dashboardTimerInterval = setInterval(() => {
        updateDashboardTimers();
    }, CONFIG.TIMER_INTERVAL);
}

/**
 * Update all timer displays on dashboard
 */
function updateDashboardTimers() {
    STATE.filteredProjects.forEach(project => {
        const timerDisplay = document.querySelector(`[data-timer-display="${project.id}"]`);
        if (!timerDisplay) return;
        
        const timerState = Util.getTimerState(project);
        
        // Don't update paused or completed timers
        if (timerState === 'paused' || timerState === 'completed' || timerState === 'cancelled') {
            return;
        }
        
        const timeRemaining = Util.calculateTimeRemaining(project.deadline);
        const countdown = Util.formatCountdown(timeRemaining);
        
        timerDisplay.textContent = `${countdown.isNegative ? '-' : ''}${countdown.days}:${countdown.hours}:${countdown.minutes}:${countdown.seconds}`;
    });
}

/**
 * Stop dashboard timers
 */
function stopDashboardTimers() {
    if (STATE.dashboardTimerInterval) {
        clearInterval(STATE.dashboardTimerInterval);
        STATE.dashboardTimerInterval = null;
    }
}

// ============================================================
// =================== 👥 MEMBERS PAGE ========================
// ============================================================

/**
 * Render members page
 */
function renderMembers() {
    updateMemberStats();
    renderMembersGrid();
}

/**
 * Update member statistics
 */
function updateMemberStats() {
    const total = STATE.members.length;
    const available = STATE.members.filter(m => m.status === 'Available').length;
    const busy = STATE.members.filter(m => m.status === 'Busy').length;
    const onLeave = STATE.members.filter(m => m.status === 'On Leave').length;
    
    DOM.memberStatTotal.textContent = total;
    DOM.memberStatAvailable.textContent = available;
    DOM.memberStatBusy.textContent = busy;
    DOM.memberStatOnLeave.textContent = onLeave;
}

/**
 * Render members grid
 */
function renderMembersGrid() {
    if (STATE.members.length === 0) {
        DOM.membersGrid.classList.add('hidden');
        DOM.emptyMembersState.classList.remove('hidden');
        return;
    }
    
    DOM.emptyMembersState.classList.add('hidden');
    DOM.membersGrid.classList.remove('hidden');
    
    DOM.membersGrid.innerHTML = STATE.members.map((member, index) => {
        const workload = Util.getMemberWorkload(member.member_id, STATE.projects);
        
        let workloadClass = '';
        if (workload === 0) workloadClass = 'workload-0';
        else if (workload >= 5) workloadClass = 'workload-high';
        
        return `
            <div 
                class="member-card bg-dark-700 rounded-2xl p-5 border border-dark-600"
                style="animation: fadeIn 0.4s ease-out ${index * 50}ms both"
                data-member-id="${member.member_id}"
            >
                <!-- Avatar & Info -->
                <div class="flex items-center gap-4 mb-4">
                    <img 
                        src="${member.avatar_url || Util.getDefaultAvatar(member.name)}" 
                        alt="${Util.escapeHtml(member.name)}"
                        class="w-14 h-14 rounded-full object-cover border-2 border-dark-600"
                        onerror="this.src='${Util.getDefaultAvatar(member.name)}'"
                    >
                    <div class="flex-1 min-w-0">
                        <h3 class="font-semibold truncate">${Util.escapeHtml(member.name)}</h3>
                        <p class="text-sm text-gray-400 truncate">${Util.escapeHtml(member.role || 'Team Member')}</p>
                    </div>
                </div>
                
                <!-- Status & Workload -->
                <div class="flex items-center justify-between">
                    <span class="${Util.getMemberStatusClasses(member.status)}">
                        ${member.status || 'Available'}
                    </span>
                    <div class="flex items-center gap-2">
                        <span class="text-xs text-gray-400">Projects:</span>
                        <span class="workload-badge ${workloadClass}">${workload}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Add click handlers - opens popup, not edit
    document.querySelectorAll('.member-card').forEach(card => {
        card.addEventListener('click', () => {
            const memberId = card.dataset.memberId;
            openMemberDetailPopup(memberId);
        });
    });
}

// ============================================================
// =================== 👤 MEMBER DETAIL POPUP =================
// ============================================================

/**
 * Open member detail popup
 * @param {string} memberId
 */
function openMemberDetailPopup(memberId) {
    const member = Util.getMemberById(memberId, STATE.members);
    if (!member) {
        showToast('Member not found', 'error');
        return;
    }
    
    STATE.currentMemberId = memberId;
    STATE.originalMemberData = Util.deepClone(member);
    
    // Populate popup
    DOM.memberPopupAvatar.src = member.avatar_url || Util.getDefaultAvatar(member.name);
    DOM.memberPopupAvatar.onerror = () => {
        DOM.memberPopupAvatar.src = Util.getDefaultAvatar(member.name);
    };
    
    // Display mode
    DOM.memberPopupName.textContent = member.name;
    DOM.memberPopupRole.textContent = member.role || 'Team Member';
    DOM.memberPopupStatusBadge.textContent = member.status || 'Available';
    DOM.memberPopupStatusBadge.className = Util.getMemberStatusClasses(member.status);
    
    // Edit mode fields
    DOM.memberPopupNameInput.value = member.name;
    DOM.memberPopupRoleInput.value = member.role || '';
    DOM.memberPopupStatusSelect.value = member.status || 'Available';
    DOM.memberPopupAvatarInput.value = member.avatar_url || '';
    
    // Workload
    const workload = Util.getMemberWorkload(memberId, STATE.projects);
    DOM.memberPopupWorkload.textContent = workload;
    
    // Assigned projects
    renderMemberPopupProjects(memberId);
    
    // Reset to display mode
    exitMemberPopupEditMode();
    
    // Show popup
    DOM.memberDetailPopup.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/**
 * Close member detail popup
 */
function closeMemberDetailPopup() {
    DOM.memberDetailPopup.classList.add('hidden');
    document.body.style.overflow = '';
    STATE.currentMemberId = null;
    STATE.originalMemberData = null;
    exitMemberPopupEditMode();
}

/**
 * Render assigned projects in member popup
 * @param {string} memberId
 */
function renderMemberPopupProjects(memberId) {
    const projects = Util.getMemberProjects(memberId, STATE.projects);
    
    if (projects.length === 0) {
        DOM.memberPopupProjectsList.classList.add('hidden');
        DOM.memberPopupNoProjects.classList.remove('hidden');
        return;
    }
    
    DOM.memberPopupNoProjects.classList.add('hidden');
    DOM.memberPopupProjectsList.classList.remove('hidden');
    
    DOM.memberPopupProjectsList.innerHTML = projects.map(project => `
        <div 
            class="member-project-item"
            data-project-id="${project.id}"
        >
            <div class="project-indicator status-${project.status.toLowerCase().replace(' ', '-')}"></div>
            <div class="flex-1 min-w-0">
                <p class="font-medium text-sm truncate">${Util.escapeHtml(project.name)}</p>
                <p class="text-xs text-gray-400">${project.status} • ${Util.formatDate(project.deadline)}</p>
            </div>
            <span class="${Util.getUrgencyClasses(project.urgency)} text-xs">
                ${project.urgency || 'Medium'}
            </span>
        </div>
    `).join('');
    
    // Add click handlers to navigate to project
    document.querySelectorAll('.member-project-item').forEach(item => {
        item.addEventListener('click', () => {
            const projectId = item.dataset.projectId;
            closeMemberDetailPopup();
            navigateTo('projectDetail', { id: projectId });
        });
    });
}

/**
 * Enter edit mode in member popup
 */
function enterMemberPopupEditMode() {
    DOM.memberPopupDisplayMode.classList.add('hidden');
    DOM.memberPopupEditMode.classList.remove('hidden');
    DOM.memberPopupEditActions.classList.remove('hidden');
    DOM.memberPopupNameInput.focus();
}

/**
 * Exit edit mode in member popup
 */
function exitMemberPopupEditMode() {
    DOM.memberPopupDisplayMode.classList.remove('hidden');
    DOM.memberPopupEditMode.classList.add('hidden');
    DOM.memberPopupEditActions.classList.add('hidden');
    
    // Reset to original values
    if (STATE.originalMemberData) {
        DOM.memberPopupNameInput.value = STATE.originalMemberData.name;
        DOM.memberPopupRoleInput.value = STATE.originalMemberData.role || '';
        DOM.memberPopupStatusSelect.value = STATE.originalMemberData.status || 'Available';
        DOM.memberPopupAvatarInput.value = STATE.originalMemberData.avatar_url || '';
    }
}

/**
 * Save member from popup
 */
async function saveMemberFromPopup() {
    const memberId = STATE.currentMemberId;
    if (!memberId) return;
    
    const name = DOM.memberPopupNameInput.value.trim();
    if (!name) {
        showToast('Member name is required', 'error');
        return;
    }
    
    const memberData = {
        member_id: memberId,
        name: name,
        role: DOM.memberPopupRoleInput.value.trim(),
        status: DOM.memberPopupStatusSelect.value,
        avatar_url: DOM.memberPopupAvatarInput.value.trim()
    };
    
    DOM.saveMemberPopupBtn.disabled = true;
    DOM.saveMemberPopupBtn.innerHTML = '<ion-icon name="sync-outline" class="animate-spin"></ion-icon> Saving...';
    
    const result = await API.saveMember(memberData);
    
    if (result.success) {
        // Update local state
        const index = STATE.members.findIndex(m => m.member_id === memberId);
        if (index > -1) {
            STATE.members[index] = memberData;
        }
        
        // Update popup display
        DOM.memberPopupName.textContent = memberData.name;
        DOM.memberPopupRole.textContent = memberData.role || 'Team Member';
        DOM.memberPopupStatusBadge.textContent = memberData.status;
        DOM.memberPopupStatusBadge.className = Util.getMemberStatusClasses(memberData.status);
        DOM.memberPopupAvatar.src = memberData.avatar_url || Util.getDefaultAvatar(memberData.name);
        
        STATE.originalMemberData = Util.deepClone(memberData);
        
        exitMemberPopupEditMode();
        showToast('Member updated successfully!', 'success');
        
        // Re-render members grid if on members page
        if (STATE.currentPage === 'members') {
            renderMembers();
        }
    } else {
        showToast(result.error || 'Failed to save member', 'error');
    }
    
    DOM.saveMemberPopupBtn.disabled = false;
    DOM.saveMemberPopupBtn.innerHTML = '<ion-icon name="save-outline"></ion-icon> Save Changes';
}

// ============================================================
// =================== 📋 PROJECT DETAIL PAGE =================
// ============================================================

/**
 * Render project detail page
 * @param {string} projectId
 */
function renderProjectDetail(projectId) {
    const project = STATE.projects.find(p => p.id === projectId);
    
    if (!project) {
        showToast('Project not found', 'error');
        navigateTo('dashboard');
        return;
    }
    
    STATE.currentProjectId = projectId;
    STATE.originalProjectData = Util.deepClone(project);
    
    // Initialize detail Quill editor if not done
    initDetailQuillEditor();
    
    // Set to read mode
    setProjectDetailReadMode();
    
    // Populate all fields
    populateProjectDetail(project);
    
    // Start timer
    startProjectDetailTimer(project);
}

/**
 * Populate project detail fields
 * @param {Object} project
 */
function populateProjectDetail(project) {
    // Title
    DOM.projectNameDisplay.textContent = project.name;
    DOM.projectNameInput.value = project.name;
    
    // Badges
    DOM.projectStatusBadge.textContent = project.status;
    DOM.projectStatusBadge.className = Util.getStatusClasses(project.status);
    
    DOM.projectUrgencyBadge.textContent = project.urgency || 'Medium';
    DOM.projectUrgencyBadge.className = Util.getUrgencyClasses(project.urgency);
    
    DOM.projectMoodBadge.textContent = Util.getMoodEmoji(project.client_mood);
    DOM.projectMoodBadge.title = project.client_mood || 'Neutral';
    
    // Description
    const descriptionHtml = project.description || '<p>No description provided.</p>';
    DOM.descriptionContent.innerHTML = descriptionHtml;
    
    if (STATE.quillDetailEditor) {
        STATE.quillDetailEditor.root.innerHTML = project.description || '';
    }
    
    // Meta fields - Display
    DOM.projectStatusDisplay.textContent = project.status;
    DOM.projectMoodDisplay.textContent = Util.getMoodDisplay(project.client_mood);
    DOM.projectStartDateDisplay.textContent = Util.formatDate(project.start_date);
    DOM.projectDeadlineDisplay.textContent = Util.formatDate(project.deadline);
    DOM.projectUrgencyDisplay.textContent = Util.getUrgencyDisplay(project.urgency);
    
    // Meta fields - Edit
    DOM.projectStatusSelect.value = project.status || 'Active';
    DOM.projectMoodSelect.value = project.client_mood || 'Curious';
    DOM.projectStartDateInput.value = project.start_date || '';
    DOM.projectDeadlineInput.value = project.deadline || '';
    DOM.projectUrgencySelect.value = project.urgency || 'Medium';
    
    // Timeline labels
    DOM.timelineStartLabel.textContent = `Started: ${Util.formatDate(project.start_date)}`;
    DOM.timelineEndLabel.textContent = `Deadline: ${Util.formatDate(project.deadline)}`;
    
    // Team & Files
    renderProjectTeamMembers(project);
    renderProjectFiles(project);
    populateTeamMemberSelector(project);
}

/**
 * Start project detail timer
 * @param {Object} project
 */
function startProjectDetailTimer(project) {
    stopProjectDetailTimer();
    
    // Initial update
    updateProjectDetailTimer(project);
    
    // Set interval
    STATE.timerIntervals[project.id] = setInterval(() => {
        // Get fresh project data
        const currentProject = STATE.projects.find(p => p.id === project.id);
        if (currentProject) {
            updateProjectDetailTimer(currentProject);
        }
    }, CONFIG.TIMER_INTERVAL);
}

/**
 * Update project detail timer display
 * @param {Object} project
 */
function updateProjectDetailTimer(project) {
    const timerState = Util.getTimerState(project);
    const timerContainer = DOM.timerCountdown.parentElement;
    
    // Reset classes
    timerContainer.className = timerContainer.className.replace(/timer-\w+/g, '');
    DOM.timerLabel.classList.remove('overdue-label');
    
    // Hide state badges
    DOM.pausedBadge.classList.add('hidden');
    DOM.completedBadge.classList.add('hidden');
    
    let timeValue;
    
    switch (timerState) {
        case 'paused':
            timerContainer.classList.add('timer-paused');
            DOM.pausedBadge.classList.remove('hidden');
            DOM.timerLabel.textContent = 'Time Remaining (Paused)';
            
            // Show frozen time at moment of pause
            if (project.status_changed_at) {
                const pausedAt = new Date(project.status_changed_at);
                const deadline = new Date(project.deadline);
                deadline.setHours(23, 59, 59, 999);
                timeValue = deadline.getTime() - pausedAt.getTime();
            } else {
                timeValue = Util.calculateTimeRemaining(project.deadline);
            }
            break;
            
        case 'completed':
        case 'cancelled':
            timerContainer.classList.add('timer-completed');
            DOM.completedBadge.classList.remove('hidden');
            DOM.completedBadge.innerHTML = `
                <ion-icon name="${timerState === 'completed' ? 'checkmark-circle-outline' : 'close-circle-outline'}" class="align-middle mr-1"></ion-icon>
                ${timerState === 'completed' ? 'Completed' : 'Cancelled'}
            `;
            DOM.timerLabel.textContent = 'Total Time Taken';
            
            // Calculate elapsed time from start to status change
            const endDate = project.status_changed_at || new Date().toISOString();
            timeValue = Util.calculateElapsedTime(project.start_date, endDate);
            break;
            
        case 'overdue':
            timerContainer.classList.add('timer-overdue');
            DOM.timerLabel.textContent = 'Overdue By';
            DOM.timerLabel.classList.add('overdue-label');
            timeValue = Util.calculateTimeRemaining(project.deadline);
            break;
            
        default: // active
            timerContainer.classList.add('timer-active');
            DOM.timerLabel.textContent = 'Time Remaining';
            timeValue = Util.calculateTimeRemaining(project.deadline);
    }
    
    // Update countdown display
    const countdown = Util.formatCountdown(timeValue);
    
    DOM.timerDays.textContent = countdown.days;
    DOM.timerHours.textContent = countdown.hours;
    DOM.timerMinutes.textContent = countdown.minutes;
    DOM.timerSeconds.textContent = countdown.seconds;
    
    // Add negative indicator
    if (countdown.isNegative && timerState === 'overdue') {
        DOM.timerDays.textContent = '-' + countdown.days;
    }
    
    // Update timeline progress
    updateTimelineProgress(project);
}

/**
 * Update timeline progress bar
 * @param {Object} project
 */
function updateTimelineProgress(project) {
    const progress = Util.calculateTimelineProgress(project.start_date, project.deadline);
    const clampedProgress = Math.min(100, Math.max(0, progress));
    
    DOM.timelineProgress.style.width = `${clampedProgress}%`;
    
    if (progress > 100) {
        DOM.timelineProgress.classList.add('overdue');
        DOM.timelinePercentage.textContent = `${Math.round(progress)}% of time elapsed (overdue)`;
        DOM.timelinePercentage.classList.add('text-red-400');
    } else {
        DOM.timelineProgress.classList.remove('overdue');
        DOM.timelinePercentage.textContent = `${Math.round(progress)}% of time elapsed`;
        DOM.timelinePercentage.classList.remove('text-red-400');
    }
}

/**
 * Stop project detail timer
 */
function stopProjectDetailTimer() {
    if (STATE.currentProjectId && STATE.timerIntervals[STATE.currentProjectId]) {
        clearInterval(STATE.timerIntervals[STATE.currentProjectId]);
        delete STATE.timerIntervals[STATE.currentProjectId];
    }
}

/**
 * Stop all timers
 */
function stopAllTimers() {
    stopDashboardTimers();
    Object.keys(STATE.timerIntervals).forEach(id => {
        clearInterval(STATE.timerIntervals[id]);
    });
    STATE.timerIntervals = {};
}

// ============================================================
// =================== 📝 EDIT MODE ===========================
// ============================================================

/**
 * Set project detail to read mode
 */
function setProjectDetailReadMode() {
    STATE.isEditMode = false;
    
    // Toggle buttons
    DOM.editProjectBtn.classList.remove('hidden');
    DOM.cancelEditBtn.classList.add('hidden');
    DOM.saveProjectBtn.classList.add('hidden');
    
    // Show display fields, hide edit fields
    DOM.projectNameDisplay.classList.remove('hidden');
    DOM.projectNameInput.classList.add('hidden');
    
    DOM.projectStatusDisplay.parentElement.querySelector('p').classList.remove('hidden');
    DOM.projectStatusEditWrapper.classList.add('hidden');
    
    DOM.projectMoodDisplay.classList.remove('hidden');
    DOM.projectMoodEditWrapper.classList.add('hidden');
    
    DOM.projectStartDateDisplay.classList.remove('hidden');
    DOM.projectStartDateInput.classList.add('hidden');
    
    DOM.projectDeadlineDisplay.classList.remove('hidden');
    DOM.projectDeadlineInput.classList.add('hidden');
    
    DOM.projectUrgencyDisplay.classList.remove('hidden');
    DOM.projectUrgencyEditWrapper.classList.add('hidden');
    
    // Description
    DOM.descriptionDisplay.classList.remove('hidden');
    DOM.descriptionEditorWrapper.classList.add('hidden');
    
    // Hide add buttons for team/files
    DOM.addTeamMemberBtn.classList.add('hidden');
    DOM.addFileBtn.classList.add('hidden');
    
    // Hide remove buttons
    document.querySelectorAll('.remove-team-member-btn, .remove-file-btn').forEach(btn => {
        btn.classList.add('hidden');
    });
}

/**
 * Set project detail to edit mode
 */
function setProjectDetailEditMode() {
    STATE.isEditMode = true;
    
    // Toggle buttons
    DOM.editProjectBtn.classList.add('hidden');
    DOM.cancelEditBtn.classList.remove('hidden');
    DOM.saveProjectBtn.classList.remove('hidden');
    
    // Hide display fields, show edit fields
    DOM.projectNameDisplay.classList.add('hidden');
    DOM.projectNameInput.classList.remove('hidden');
    
    DOM.projectStatusDisplay.classList.add('hidden');
    DOM.projectStatusEditWrapper.classList.remove('hidden');
    
    DOM.projectMoodDisplay.classList.add('hidden');
    DOM.projectMoodEditWrapper.classList.remove('hidden');
    
    DOM.projectStartDateDisplay.classList.add('hidden');
    DOM.projectStartDateInput.classList.remove('hidden');
    
    DOM.projectDeadlineDisplay.classList.add('hidden');
    DOM.projectDeadlineInput.classList.remove('hidden');
    
    DOM.projectUrgencyDisplay.classList.add('hidden');
    DOM.projectUrgencyEditWrapper.classList.remove('hidden');
    
    // Description
    DOM.descriptionDisplay.classList.add('hidden');
    DOM.descriptionEditorWrapper.classList.remove('hidden');
    
    // Show add buttons for team/files
    DOM.addTeamMemberBtn.classList.remove('hidden');
    DOM.addFileBtn.classList.remove('hidden');
    
    // Show remove buttons
    document.querySelectorAll('.remove-team-member-btn, .remove-file-btn').forEach(btn => {
        btn.classList.remove('hidden');
    });
    
    // Focus name input
    DOM.projectNameInput.focus();
}

/**
 * Toggle edit mode
 */
function toggleEditMode() {
    if (STATE.isEditMode) {
        cancelEdit();
    } else {
        setProjectDetailEditMode();
    }
}

/**
 * Cancel editing
 */
function cancelEdit() {
    if (checkForChanges()) {
        STATE.discardCallback = () => {
            revertChanges();
            setProjectDetailReadMode();
            STATE.hasUnsavedChanges = false;
        };
        openDiscardModal();
    } else {
        revertChanges();
        setProjectDetailReadMode();
    }
}

/**
 * Revert all changes to original data
 */
function revertChanges() {
    if (STATE.originalProjectData) {
        populateProjectDetail(STATE.originalProjectData);
    }
}

/**
 * Check if there are unsaved changes
 * @returns {boolean}
 */
function checkForChanges() {
    if (!STATE.originalProjectData) return false;
    
    const original = STATE.originalProjectData;
    
    // Check each field
    if (DOM.projectNameInput.value !== original.name) return true;
    if (DOM.projectStatusSelect.value !== original.status) return true;
    if (DOM.projectMoodSelect.value !== (original.client_mood || 'Curious')) return true;
    if (DOM.projectStartDateInput.value !== (original.start_date || '')) return true;
    if (DOM.projectDeadlineInput.value !== (original.deadline || '')) return true;
    if (DOM.projectUrgencySelect.value !== (original.urgency || 'Medium')) return true;
    
    // Check description
    if (STATE.quillDetailEditor) {
        const currentDesc = STATE.quillDetailEditor.root.innerHTML;
        const originalDesc = original.description || '';
        if (currentDesc !== originalDesc) return true;
    }
    
    return false;
}

/**
 * Save project changes
 */
async function saveProjectChanges() {
    const projectId = STATE.currentProjectId;
    if (!projectId) return;
    
    // Validate name
    const name = DOM.projectNameInput.value.trim();
    if (!name) {
        showToast('Project name is required', 'error');
        DOM.projectNameInput.focus();
        return;
    }
    
    // Validate dates
    const startDate = DOM.projectStartDateInput.value;
    const deadline = DOM.projectDeadlineInput.value;
    
    if (startDate && deadline && !Util.validateDateRange(startDate, deadline)) {
        showToast('Start date cannot be after deadline', 'error');
        return;
    }
    
    // Get current project with all local changes (including team_ids and files)
    const currentProject = STATE.projects.find(p => p.id === projectId);
    if (!currentProject) {
        showToast('Project not found', 'error');
        return;
    }
    
    const originalStatus = STATE.originalProjectData?.status;
    const newStatus = DOM.projectStatusSelect.value;
    
    // Build update object - INCLUDE team_ids, file_links, file_names
    const updates = {
        name: name,
        description: STATE.quillDetailEditor ? STATE.quillDetailEditor.root.innerHTML : '',
        status: newStatus,
        client_mood: DOM.projectMoodSelect.value,
        start_date: startDate,
        deadline: deadline,
        urgency: DOM.projectUrgencySelect.value,
        // Include team members and files from local state
        team_ids: currentProject.team_ids || '',
        file_links: currentProject.file_links || '',
        file_names: currentProject.file_names || ''
    };
    
    // Handle status change timestamp
    if (newStatus !== originalStatus) {
        updates.status_changed_at = new Date().toISOString();
        
        // If resuming from "On Hold", extend deadline
        if (originalStatus === 'On Hold' && newStatus === 'Active' && STATE.originalProjectData?.status_changed_at) {
            const pauseDuration = Util.calculateCurrentPauseDuration(STATE.originalProjectData.status_changed_at);
            if (pauseDuration > 0 && deadline) {
                updates.deadline = Util.calculateExtendedDeadline(deadline, pauseDuration);
                showToast(`Deadline extended by ${Util.formatPausedDuration(pauseDuration)}`, 'info');
            }
        }
    }
    
    // Show loading state
    DOM.saveProjectBtn.disabled = true;
    DOM.saveProjectBtn.innerHTML = '<ion-icon name="sync-outline" class="text-lg animate-spin"></ion-icon> Saving...';
    
    // Save via API
    const result = await API.updateProject(projectId, updates);
    
    if (result.success) {
        // Update local state with all the updates
        const index = STATE.projects.findIndex(p => p.id === projectId);
        if (index > -1) {
            STATE.projects[index] = { ...STATE.projects[index], ...updates };
        }
        
        // Update original data to the new saved state
        STATE.originalProjectData = Util.deepClone(STATE.projects[index]);
        
        // Update display
        populateProjectDetail(STATE.projects[index]);
        
        // Exit edit mode
        setProjectDetailReadMode();
        STATE.hasUnsavedChanges = false;
        
        showToast('Project saved successfully!', 'success');
    } else {
        showToast(result.error || 'Failed to save project', 'error');
    }
    
    // Reset button
    DOM.saveProjectBtn.disabled = false;
    DOM.saveProjectBtn.innerHTML = '<ion-icon name="save-outline" class="text-lg"></ion-icon> Save Changes';
}

// ============================================================
// =================== 👥 TEAM MEMBERS ========================
// ============================================================

/**
 * Render project team members
 * @param {Object} project
 */
function renderProjectTeamMembers(project) {
    const teamIds = Util.splitIds(project.team_ids);
    const teamMembers = Util.getMembersByIds(teamIds, STATE.members);
    
    if (teamMembers.length === 0) {
        DOM.teamMembersList.classList.add('hidden');
        DOM.emptyTeamState.classList.remove('hidden');
        return;
    }
    
    DOM.emptyTeamState.classList.add('hidden');
    DOM.teamMembersList.classList.remove('hidden');
    
    DOM.teamMembersList.innerHTML = teamMembers.map(member => `
        <div class="flex items-center justify-between p-3 bg-dark-700 rounded-xl border border-dark-600">
            <div class="flex items-center gap-3">
                <img 
                    src="${member.avatar_url || Util.getDefaultAvatar(member.name)}" 
                    alt="${Util.escapeHtml(member.name)}"
                    class="w-10 h-10 rounded-full object-cover"
                    onerror="this.src='${Util.getDefaultAvatar(member.name)}'"
                >
                <div>
                    <p class="font-medium text-sm">${Util.escapeHtml(member.name)}</p>
                    <p class="text-xs text-gray-400">${Util.escapeHtml(member.role || 'Team Member')}</p>
                </div>
            </div>
            <button 
                class="remove-team-member-btn p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors ${STATE.isEditMode ? '' : 'hidden'}"
                data-member-id="${member.member_id}"
                title="Remove from project"
            >
                <ion-icon name="close-outline" class="text-lg"></ion-icon>
            </button>
        </div>
    `).join('');
    
    // Add remove handlers
    document.querySelectorAll('.remove-team-member-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const memberId = btn.dataset.memberId;
            removeTeamMember(memberId);
        });
    });
}

/**
 * Populate team member selector dropdown
 * @param {Object} project
 */
function populateTeamMemberSelector(project) {
    const teamIds = Util.splitIds(project.team_ids);
    const availableMembers = STATE.members.filter(m => !teamIds.includes(m.member_id));
    
    DOM.teamMemberSelect.innerHTML = '<option value="">Select a member...</option>' +
        availableMembers.map(member => `
            <option value="${member.member_id}">${Util.escapeHtml(member.name)} (${Util.escapeHtml(member.role || 'Team Member')})</option>
        `).join('');
}

/**
 * Show team member selector
 */
function showTeamMemberSelector() {
    DOM.teamMemberSelector.classList.remove('hidden');
    DOM.teamMemberSelect.focus();
}

/**
 * Hide team member selector
 */
function hideTeamMemberSelector() {
    DOM.teamMemberSelector.classList.add('hidden');
    DOM.teamMemberSelect.value = '';
}

/**
 * Add team member to current project
 */
async function addTeamMember() {
    const memberId = DOM.teamMemberSelect.value;
    if (!memberId) {
        showToast('Please select a member', 'error');
        return;
    }
    
    const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
    if (!project) return;
    
    const teamIds = Util.splitIds(project.team_ids);
    if (!teamIds.includes(memberId)) {
        teamIds.push(memberId);
        project.team_ids = Util.joinIds(teamIds);
        
        // Update display
        renderProjectTeamMembers(project);
        populateTeamMemberSelector(project);
        
        STATE.hasUnsavedChanges = true;
    }
    
    hideTeamMemberSelector();
}

/**
 * Remove team member from current project
 * @param {string} memberId
 */
function removeTeamMember(memberId) {
    const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
    if (!project) return;
    
    const teamIds = Util.splitIds(project.team_ids);
    const index = teamIds.indexOf(memberId);
    
    if (index > -1) {
        teamIds.splice(index, 1);
        project.team_ids = Util.joinIds(teamIds);
        
        // Update display
        renderProjectTeamMembers(project);
        populateTeamMemberSelector(project);
        
        STATE.hasUnsavedChanges = true;
    }
}

// ============================================================
// =================== 📁 FILES ===============================
// ============================================================

/**
 * Render project files
 * @param {Object} project
 */
function renderProjectFiles(project) {
    const files = Util.mapFilesToArray(project.file_links, project.file_names);
    
    if (files.length === 0) {
        DOM.filesList.classList.add('hidden');
        DOM.emptyFilesState.classList.remove('hidden');
        return;
    }
    
    DOM.emptyFilesState.classList.add('hidden');
    DOM.filesList.classList.remove('hidden');
    
    DOM.filesList.innerHTML = files.map((file, index) => `
        <div class="flex items-center justify-between p-3 bg-dark-700 rounded-xl border border-dark-600">
            <a 
                href="${Util.escapeHtml(file.link)}" 
                target="_blank" 
                rel="noopener noreferrer"
                class="flex items-center gap-3 flex-1 min-w-0 hover:text-primary transition-colors"
            >
                <div class="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ion-icon name="${Util.getFileIcon(file.link, file.name)}" class="text-primary text-lg"></ion-icon>
                </div>
                <div class="min-w-0">
                    <p class="font-medium text-sm truncate">${Util.escapeHtml(file.name)}</p>
                    <p class="text-xs text-gray-400 truncate">${Util.escapeHtml(file.link)}</p>
                </div>
            </a>
            <button 
                class="remove-file-btn p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors ml-2 ${STATE.isEditMode ? '' : 'hidden'}"
                data-file-index="${index}"
                title="Remove file"
            >
                <ion-icon name="close-outline" class="text-lg"></ion-icon>
            </button>
        </div>
    `).join('');
    
    // Add remove handlers
    document.querySelectorAll('.remove-file-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const fileIndex = parseInt(btn.dataset.fileIndex);
            removeFile(fileIndex);
        });
    });
}

/**
 * Show file input section
 */
function showFileInput() {
    DOM.fileInputSection.classList.remove('hidden');
    DOM.fileNameInput.focus();
}

/**
 * Hide file input section
 */
function hideFileInput() {
    DOM.fileInputSection.classList.add('hidden');
    DOM.fileNameInput.value = '';
    DOM.fileLinkInput.value = '';
}

/**
 * Add file to current project
 */
function addFile() {
    const fileName = DOM.fileNameInput.value.trim();
    const fileLink = DOM.fileLinkInput.value.trim();
    
    if (!fileName || !fileLink) {
        showToast('Please enter both file name and URL', 'error');
        return;
    }
    
    const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
    if (!project) return;
    
    const files = Util.mapFilesToArray(project.file_links, project.file_names);
    files.push({ name: fileName, link: Util.sanitizeUrl(fileLink) });
    
    const { links, names } = Util.mapArrayToFiles(files);
    project.file_links = links;
    project.file_names = names;
    
    // Update display
    renderProjectFiles(project);
    hideFileInput();
    
    STATE.hasUnsavedChanges = true;
}

/**
 * Remove file from current project
 * @param {number} index
 */
function removeFile(index) {
    const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
    if (!project) return;
    
    const files = Util.mapFilesToArray(project.file_links, project.file_names);
    
    if (index >= 0 && index < files.length) {
        files.splice(index, 1);
        
        const { links, names } = Util.mapArrayToFiles(files);
        project.file_links = links;
        project.file_names = names;
        
        // Update display
        renderProjectFiles(project);
        
        STATE.hasUnsavedChanges = true;
    }
}

// ============================================================
// =================== 📄 DESCRIPTION MODAL ===================
// ============================================================

/**
 * Open description modal
 */
function openDescriptionModal() {
    const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
    if (!project) return;
    
    DOM.descriptionModalContent.innerHTML = project.description || '<p>No description provided.</p>';
    DOM.descriptionModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/**
 * Close description modal
 */
function closeDescriptionModal() {
    DOM.descriptionModal.classList.add('hidden');
    document.body.style.overflow = '';
}

// ============================================================
// =================== 📝 PROJECT MODAL =======================
// ============================================================

/**
 * Open project modal for create/edit
 * @param {string|null} projectId - Project ID for edit, null for create
 */
function openProjectModal(projectId = null) {
    const isEdit = !!projectId;
    const project = isEdit ? STATE.projects.find(p => p.id === projectId) : null;
    
    // Update modal title and button
    DOM.projectModalTitle.textContent = isEdit ? 'Edit Project' : 'Create New Project';
    DOM.projectFormSubmitText.textContent = isEdit ? 'Save Changes' : 'Create Project';
    
    // Reset form
    DOM.projectForm.reset();
    DOM.dateValidationError.classList.add('hidden');
    
    // Reset modal state
    STATE.modalTeamIds = [];
    STATE.modalFiles = [];
    
    // Set default values
    DOM.projectFormId.value = isEdit ? project.id : '';
    DOM.projectFormName.value = isEdit ? project.name : '';
    DOM.projectFormStatus.value = isEdit ? project.status : 'Active';
    DOM.projectFormMood.value = isEdit ? (project.client_mood || 'Curious') : 'Curious';
    DOM.projectFormStartDate.value = isEdit ? project.start_date : Util.getToday();
    DOM.projectFormDeadline.value = isEdit ? project.deadline : '';
    DOM.projectFormUrgency.value = isEdit ? (project.urgency || 'Medium') : 'Medium';
    
    // Set Quill content
    if (STATE.quillEditor) {
        STATE.quillEditor.root.innerHTML = isEdit ? (project.description || '') : '';
    }
    
    // Populate team members if editing
    if (isEdit && project.team_ids) {
        STATE.modalTeamIds = Util.splitIds(project.team_ids);
    }
    DOM.projectFormTeamIds.value = Util.joinIds(STATE.modalTeamIds);
    
    // Populate files if editing
    if (isEdit) {
        STATE.modalFiles = Util.mapFilesToArray(project.file_links, project.file_names);
    }
    const filesData = Util.mapArrayToFiles(STATE.modalFiles);
    DOM.projectFormFileLinks.value = filesData.links;
    DOM.projectFormFileNames.value = filesData.names;
    
    // Render team members and files in modal
    renderModalTeamMembers();
    renderModalFiles();
    populateModalMemberSelector();
    
    // Hide selectors
    hideModalMemberSelector();
    hideModalFileInput();
    
    // Show modal
    DOM.projectModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => DOM.projectFormName.focus(), 100);
}

/**
 * Close project modal
 */
function closeProjectModal() {
    DOM.projectModal.classList.add('hidden');
    document.body.style.overflow = '';
    DOM.projectForm.reset();
    DOM.dateValidationError.classList.add('hidden');
    
    // Reset modal state
    STATE.modalTeamIds = [];
    STATE.modalFiles = [];
    
    // Reset hidden inputs
    DOM.projectFormTeamIds.value = '';
    DOM.projectFormFileLinks.value = '';
    DOM.projectFormFileNames.value = '';
    
    if (STATE.quillEditor) {
        STATE.quillEditor.root.innerHTML = '';
    }
    
    // Reset lists
    renderModalTeamMembers();
    renderModalFiles();
    
    // Hide selectors
    hideModalMemberSelector();
    hideModalFileInput();
}

/**
 * Submit project form
 * @param {Event} e
 */
async function submitProjectForm(e) {
    e.preventDefault();
    
    const isEdit = !!DOM.projectFormId.value;
    
    // Get values
    const name = DOM.projectFormName.value.trim();
    const startDate = DOM.projectFormStartDate.value;
    const deadline = DOM.projectFormDeadline.value;
    
    // Validate name
    if (!name) {
        showToast('Project name is required', 'error');
        DOM.projectFormName.focus();
        return;
    }
    
    // Validate dates
    if (startDate && deadline && !Util.validateDateRange(startDate, deadline)) {
        DOM.dateValidationError.classList.remove('hidden');
        return;
    }
    DOM.dateValidationError.classList.add('hidden');
    
    // Get team members and files from modal state
    const teamIds = Util.joinIds(STATE.modalTeamIds);
    const filesData = Util.mapArrayToFiles(STATE.modalFiles);
    
    // Build project data
    const projectData = {
        id: isEdit ? DOM.projectFormId.value : Util.generateId('p'),
        name: name,
        description: STATE.quillEditor ? STATE.quillEditor.root.innerHTML : '',
        team_ids: teamIds,
        file_links: filesData.links,
        file_names: filesData.names,
        status: DOM.projectFormStatus.value,
        start_date: startDate || Util.getToday(),
        deadline: deadline || '',
        status_changed_at: '',
        client_mood: DOM.projectFormMood.value,
        urgency: DOM.projectFormUrgency.value
    };
    
    // Preserve status_changed_at if editing
    if (isEdit) {
        const existing = STATE.projects.find(p => p.id === projectData.id);
        if (existing) {
            projectData.status_changed_at = existing.status_changed_at || '';
        }
    }
    
    // Show loading
    setProjectFormLoading(true);
    
    // Save via API
    const result = await API.saveProject(projectData);
    
    if (result.success) {
        if (isEdit) {
            // Update existing
            const index = STATE.projects.findIndex(p => p.id === projectData.id);
            if (index > -1) {
                STATE.projects[index] = projectData;
            }
        } else {
            // Add new
            STATE.projects.unshift(projectData);
        }
        
        STATE.filteredProjects = [...STATE.projects];
        
        showToast(isEdit ? 'Project updated!' : 'Project created!', 'success');
        closeProjectModal();
        
        if (STATE.currentPage === 'dashboard') {
            renderDashboard();
        }
    } else {
        showToast(result.error || 'Failed to save project', 'error');
    }
    
    setProjectFormLoading(false);
}

/**
 * Set project form loading state
 * @param {boolean} loading
 */
function setProjectFormLoading(loading) {
    DOM.projectFormSubmit.disabled = loading;
    DOM.projectFormSpinner.classList.toggle('hidden', !loading);
    DOM.projectFormSubmitText.textContent = loading 
        ? 'Saving...' 
        : (DOM.projectFormId.value ? 'Save Changes' : 'Create Project');
}

// ============================================================
// =================== 📝 PROJECT MODAL - TEAM MEMBERS ========
// ============================================================

/**
 * Render team members list in project modal
 */
function renderModalTeamMembers() {
    const teamMembers = Util.getMembersByIds(STATE.modalTeamIds, STATE.members);
    
    if (teamMembers.length === 0) {
        DOM.projectFormMembersList.classList.add('hidden');
        DOM.projectFormNoMembers.classList.remove('hidden');
        return;
    }
    
    DOM.projectFormNoMembers.classList.add('hidden');
    DOM.projectFormMembersList.classList.remove('hidden');
    
    DOM.projectFormMembersList.innerHTML = teamMembers.map(member => `
        <div class="flex items-center justify-between p-2 bg-dark-700 rounded-lg border border-dark-600">
            <div class="flex items-center gap-2">
                <img 
                    src="${member.avatar_url || Util.getDefaultAvatar(member.name)}" 
                    alt="${Util.escapeHtml(member.name)}"
                    class="w-8 h-8 rounded-full object-cover"
                    onerror="this.src='${Util.getDefaultAvatar(member.name)}'"
                >
                <div>
                    <p class="font-medium text-sm">${Util.escapeHtml(member.name)}</p>
                    <p class="text-xs text-gray-400">${Util.escapeHtml(member.role || 'Team Member')}</p>
                </div>
            </div>
            <button 
                type="button"
                class="remove-modal-member-btn p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                data-member-id="${member.member_id}"
                title="Remove member"
            >
                <ion-icon name="close-outline" class="text-lg"></ion-icon>
            </button>
        </div>
    `).join('');
    
    // Add remove handlers
    document.querySelectorAll('.remove-modal-member-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const memberId = btn.dataset.memberId;
            removeModalTeamMember(memberId);
        });
    });
}

/**
 * Populate member selector dropdown in project modal
 */
function populateModalMemberSelector() {
    const availableMembers = STATE.members.filter(m => !STATE.modalTeamIds.includes(m.member_id));
    
    DOM.projectFormMemberSelect.innerHTML = '<option value="">Select a member...</option>' +
        availableMembers.map(member => `
            <option value="${member.member_id}">${Util.escapeHtml(member.name)} (${Util.escapeHtml(member.role || 'Team Member')})</option>
        `).join('');
}

/**
 * Show member selector in project modal
 */
function showModalMemberSelector() {
    DOM.projectFormMemberSelector.classList.remove('hidden');
    DOM.projectFormMemberSelect.focus();
}

/**
 * Hide member selector in project modal
 */
function hideModalMemberSelector() {
    DOM.projectFormMemberSelector.classList.add('hidden');
    DOM.projectFormMemberSelect.value = '';
}

/**
 * Add team member in project modal
 */
function addModalTeamMember() {
    const memberId = DOM.projectFormMemberSelect.value;
    if (!memberId) {
        showToast('Please select a member', 'error');
        return;
    }
    
    if (!STATE.modalTeamIds.includes(memberId)) {
        STATE.modalTeamIds.push(memberId);
        DOM.projectFormTeamIds.value = Util.joinIds(STATE.modalTeamIds);
        
        renderModalTeamMembers();
        populateModalMemberSelector();
    }
    
    hideModalMemberSelector();
}

/**
 * Remove team member from modal
 * @param {string} memberId
 */
function removeModalTeamMember(memberId) {
    const index = STATE.modalTeamIds.indexOf(memberId);
    if (index > -1) {
        STATE.modalTeamIds.splice(index, 1);
        DOM.projectFormTeamIds.value = Util.joinIds(STATE.modalTeamIds);
        
        renderModalTeamMembers();
        populateModalMemberSelector();
    }
}

// ============================================================
// =================== 📝 PROJECT MODAL - FILES ===============
// ============================================================

/**
 * Render files list in project modal
 */
function renderModalFiles() {
    if (STATE.modalFiles.length === 0) {
        DOM.projectFormFilesList.classList.add('hidden');
        DOM.projectFormNoFiles.classList.remove('hidden');
        return;
    }
    
    DOM.projectFormNoFiles.classList.add('hidden');
    DOM.projectFormFilesList.classList.remove('hidden');
    
    DOM.projectFormFilesList.innerHTML = STATE.modalFiles.map((file, index) => `
        <div class="flex items-center justify-between p-2 bg-dark-700 rounded-lg border border-dark-600">
            <div class="flex items-center gap-2 flex-1 min-w-0">
                <div class="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ion-icon name="${Util.getFileIcon(file.link, file.name)}" class="text-primary text-sm"></ion-icon>
                </div>
                <div class="min-w-0">
                    <p class="font-medium text-sm truncate">${Util.escapeHtml(file.name)}</p>
                    <p class="text-xs text-gray-400 truncate">${Util.escapeHtml(file.link)}</p>
                </div>
            </div>
            <button 
                type="button"
                class="remove-modal-file-btn p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors ml-2"
                data-file-index="${index}"
                title="Remove file"
            >
                <ion-icon name="close-outline" class="text-lg"></ion-icon>
            </button>
        </div>
    `).join('');
    
    // Add remove handlers
    document.querySelectorAll('.remove-modal-file-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const fileIndex = parseInt(btn.dataset.fileIndex);
            removeModalFile(fileIndex);
        });
    });
}

/**
 * Show file input in project modal
 */
function showModalFileInput() {
    DOM.projectFormFileInput.classList.remove('hidden');
    DOM.projectFormFileName.focus();
}

/**
 * Hide file input in project modal
 */
function hideModalFileInput() {
    DOM.projectFormFileInput.classList.add('hidden');
    DOM.projectFormFileName.value = '';
    DOM.projectFormFileLink.value = '';
}

/**
 * Add file in project modal
 */
function addModalFile() {
    const fileName = DOM.projectFormFileName.value.trim();
    const fileLink = DOM.projectFormFileLink.value.trim();
    
    if (!fileName || !fileLink) {
        showToast('Please enter both file name and URL', 'error');
        return;
    }
    
    STATE.modalFiles.push({ name: fileName, link: Util.sanitizeUrl(fileLink) });
    
    const filesData = Util.mapArrayToFiles(STATE.modalFiles);
    DOM.projectFormFileLinks.value = filesData.links;
    DOM.projectFormFileNames.value = filesData.names;
    
    renderModalFiles();
    hideModalFileInput();
}

/**
 * Remove file from modal
 * @param {number} index
 */
function removeModalFile(index) {
    if (index >= 0 && index < STATE.modalFiles.length) {
        STATE.modalFiles.splice(index, 1);
        
        const filesData = Util.mapArrayToFiles(STATE.modalFiles);
        DOM.projectFormFileLinks.value = filesData.links;
        DOM.projectFormFileNames.value = filesData.names;
        
        renderModalFiles();
    }
}

// ============================================================
// =================== 👤 MEMBER MODAL ========================
// ============================================================

/**
 * Open member modal for create
 */
function openMemberModal() {
    DOM.memberModalTitle.textContent = 'Add Team Member';
    DOM.memberFormSubmitText.textContent = 'Add Member';
    
    // Reset form
    DOM.memberForm.reset();
    DOM.memberFormId.value = '';
    
    // Show modal
    DOM.memberModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => DOM.memberFormName.focus(), 100);
}

/**
 * Close member modal
 */
function closeMemberModal() {
    DOM.memberModal.classList.add('hidden');
    document.body.style.overflow = '';
    DOM.memberForm.reset();
}

/**
 * Submit member form
 * @param {Event} e
 */
async function submitMemberForm(e) {
    e.preventDefault();
    
    const name = DOM.memberFormName.value.trim();
    
    if (!name) {
        showToast('Member name is required', 'error');
        DOM.memberFormName.focus();
        return;
    }
    
    const memberData = {
        member_id: Util.generateId('m'),
        name: name,
        role: DOM.memberFormRole.value.trim(),
        status: DOM.memberFormStatus.value,
        avatar_url: DOM.memberFormAvatar.value.trim()
    };
    
    // Show loading
    setMemberFormLoading(true);
    
    // Save via API
    const result = await API.saveMember(memberData);
    
    if (result.success) {
        STATE.members.unshift(memberData);
        
        showToast('Member added!', 'success');
        closeMemberModal();
        
        if (STATE.currentPage === 'members') {
            renderMembers();
        }
    } else {
        showToast(result.error || 'Failed to add member', 'error');
    }
    
    setMemberFormLoading(false);
}

/**
 * Set member form loading state
 * @param {boolean} loading
 */
function setMemberFormLoading(loading) {
    DOM.memberFormSubmit.disabled = loading;
    DOM.memberFormSpinner.classList.toggle('hidden', !loading);
    DOM.memberFormSubmitText.textContent = loading ? 'Saving...' : 'Add Member';
}

// ============================================================
// =================== 🗑️ DELETE MODAL ========================
// ============================================================

/**
 * Open delete confirmation modal
 * @param {string} type - 'project' or 'member'
 * @param {string} id - Item ID
 * @param {string} name - Item name for display
 */
function openDeleteModal(type, id, name) {
    STATE.deleteContext = { type, id, name };
    DOM.deleteModalText.textContent = `Are you sure you want to delete "${name || 'this item'}"? This action cannot be undone.`;
    DOM.deleteModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/**
 * Close delete modal
 */
function closeDeleteModal() {
    DOM.deleteModal.classList.add('hidden');
    document.body.style.overflow = '';
    STATE.deleteContext = null;
}

/**
 * Confirm and execute delete
 */
async function confirmDelete() {
    if (!STATE.deleteContext) return;
    
    const { type, id } = STATE.deleteContext;
    
    DOM.confirmDeleteBtn.disabled = true;
    DOM.deleteSpinner.classList.remove('hidden');
    
    let result;
    
    if (type === 'project') {
        result = await API.deleteProject(id);
        if (result.success) {
            STATE.projects = STATE.projects.filter(p => p.id !== id);
            STATE.filteredProjects = STATE.filteredProjects.filter(p => p.id !== id);
            
            if (STATE.currentPage === 'projectDetail' && STATE.currentProjectId === id) {
                navigateTo('dashboard');
            } else if (STATE.currentPage === 'dashboard') {
                renderDashboard();
            }
        }
    } else if (type === 'member') {
        result = await API.deleteMember(id);
        if (result.success) {
            STATE.members = STATE.members.filter(m => m.member_id !== id);
            
            // Close member popup if open
            if (STATE.currentMemberId === id) {
                closeMemberDetailPopup();
            }
            
            if (STATE.currentPage === 'members') {
                renderMembers();
            }
        }
    }
    
    if (result?.success) {
        showToast(`${type === 'project' ? 'Project' : 'Member'} deleted successfully!`, 'success');
    } else {
        showToast(`Failed to delete ${type}`, 'error');
    }
    
    DOM.confirmDeleteBtn.disabled = false;
    DOM.deleteSpinner.classList.add('hidden');
    closeDeleteModal();
}

// ============================================================
// =================== ⚠️ DISCARD MODAL =======================
// ============================================================

/**
 * Open discard changes modal
 */
function openDiscardModal() {
    DOM.discardModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/**
 * Close discard modal
 */
function closeDiscardModal() {
    DOM.discardModal.classList.add('hidden');
    document.body.style.overflow = '';
}

/**
 * Confirm discard changes
 */
function confirmDiscard() {
    closeDiscardModal();
    
    if (STATE.discardCallback) {
        STATE.discardCallback();
        STATE.discardCallback = null;
    }
}

/**
 * Cancel discard - keep editing
 */
function cancelDiscard() {
    closeDiscardModal();
    STATE.discardCallback = null;
}

// ============================================================
// =================== 🔔 TOAST NOTIFICATIONS =================
// ============================================================

let toastTimeout;

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - 'success' | 'error' | 'warning' | 'info'
 */
function showToast(message, type = 'success') {
    clearTimeout(toastTimeout);
    
    DOM.toastMessage.textContent = message;
    
    // Set icon and colors
    const iconMap = {
        success: 'checkmark-circle-outline',
        error: 'alert-circle-outline',
        warning: 'warning-outline',
        info: 'information-circle-outline'
    };
    
    DOM.toastIcon.setAttribute('name', iconMap[type] || iconMap.success);
    
    // Reset classes
    DOM.toast.classList.remove('toast-success', 'toast-error', 'toast-warning', 'toast-info');
    DOM.toast.classList.add(`toast-${type}`);
    
    // Show toast
    DOM.toast.classList.add('show');
    
    toastTimeout = setTimeout(() => {
        DOM.toast.classList.remove('show');
    }, 4000);
}

// Make showToast globally available
window.showToast = showToast;

// ============================================================
// =================== 🎭 DEMO DATA ===========================
// ============================================================

/**
 * Get demo projects
 * @returns {Array}
 */
function getDemoProjects() {
    const today = new Date();
    
    const addDays = (date, days) => {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return Util.formatDateForInput(result);
    };
    
    return [
        {
            id: 'demo_p1',
            name: 'E-commerce Website Redesign',
            description: '<p>Complete overhaul of the client\'s online store with <strong>modern UI/UX</strong>.</p><ul><li>Mobile-first design</li><li>Improved checkout flow</li><li>New product pages</li></ul>',
            team_ids: 'demo_m1,demo_m2',
            file_links: 'https://figma.com/example,https://docs.google.com/example',
            file_names: 'Design Mockups,Project Brief',
            status: 'Active',
            start_date: addDays(today, -14),
            deadline: addDays(today, 21),
            status_changed_at: '',
            client_mood: 'Happy',
            urgency: 'High'
        },
        {
            id: 'demo_p2',
            name: 'Mobile App Development',
            description: '<p>Native iOS and Android app for fitness tracking.</p>',
            team_ids: 'demo_m1,demo_m3',
            file_links: '',
            file_names: '',
            status: 'Active',
            start_date: addDays(today, -30),
            deadline: addDays(today, 60),
            status_changed_at: '',
            client_mood: 'Curious',
            urgency: 'Medium'
        },
        {
            id: 'demo_p3',
            name: 'Brand Identity Package',
            description: '<p>Logo, colors, and brand guidelines.</p>',
            team_ids: 'demo_m2',
            file_links: '',
            file_names: '',
            status: 'On Hold',
            start_date: addDays(today, -45),
            deadline: addDays(today, -5),
            status_changed_at: addDays(today, -10) + 'T12:00:00.000Z',
            client_mood: 'Concerned',
            urgency: 'Low'
        },
        {
            id: 'demo_p4',
            name: 'Marketing Campaign Q1',
            description: '<p>End of quarter marketing push.</p>',
            team_ids: 'demo_m1,demo_m2,demo_m3',
            file_links: '',
            file_names: '',
            status: 'Completed',
            start_date: addDays(today, -90),
            deadline: addDays(today, -30),
            status_changed_at: addDays(today, -25) + 'T15:30:00.000Z',
            client_mood: 'Happy',
            urgency: 'Medium'
        },
        {
            id: 'demo_p5',
            name: 'Social Media Strategy',
            description: '<p>Content calendar and engagement strategy.</p>',
            team_ids: 'demo_m3',
            file_links: '',
            file_names: '',
            status: 'Active',
            start_date: addDays(today, -10),
            deadline: addDays(today, -3),
            status_changed_at: '',
            client_mood: 'Upset',
            urgency: 'Urgent'
        }
    ];
}

/**
 * Get demo members
 * @returns {Array}
 */
function getDemoMembers() {
    return [
        {
            member_id: 'demo_m1',
            name: 'Alex Johnson',
            role: 'Lead Developer',
            avatar_url: 'https://i.pravatar.cc/150?u=alex',
            status: 'Available'
        },
        {
            member_id: 'demo_m2',
            name: 'Sarah Chen',
            role: 'UI/UX Designer',
            avatar_url: 'https://i.pravatar.cc/150?u=sarah',
            status: 'Busy'
        },
        {
            member_id: 'demo_m3',
            name: 'Mike Williams',
            role: 'Project Manager',
            avatar_url: 'https://i.pravatar.cc/150?u=mike',
            status: 'Available'
        },
        {
            member_id: 'demo_m4',
            name: 'Emma Davis',
            role: 'Backend Developer',
            avatar_url: 'https://i.pravatar.cc/150?u=emma',
            status: 'On Leave'
        }
    ];
}

// ============================================================
// =================== 🎧 EVENT LISTENERS =====================
// ============================================================

/**
 * Initialize all event listeners
 */
function initEventListeners() {
    // =================== AUTH ===================
    DOM.authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const key = DOM.authKeyInput.value.trim();
        if (!login(key)) {
            DOM.authError.classList.remove('hidden');
            DOM.authKeyInput.classList.add('border-red-500');
            DOM.authKeyInput.classList.add('animate-shake');
            setTimeout(() => {
                DOM.authError.classList.add('hidden');
                DOM.authKeyInput.classList.remove('border-red-500', 'animate-shake');
            }, 3000);
        }
    });
    
    DOM.logoutBtn.addEventListener('click', logout);
    
    // =================== NAVIGATION ===================
    DOM.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(link.dataset.nav);
        });
    });
    
    // =================== REFRESH ===================
    DOM.refreshBtn.addEventListener('click', async () => {
        const icon = DOM.refreshBtn.querySelector('ion-icon');
        icon.classList.add('animate-spin');
        
        await loadAllData();
        
        if (STATE.currentPage === 'dashboard') {
            renderDashboard();
        } else if (STATE.currentPage === 'members') {
            renderMembers();
        } else if (STATE.currentPage === 'projectDetail') {
            renderProjectDetail(STATE.currentProjectId);
        }
        
        icon.classList.remove('animate-spin');
        showToast('Data refreshed!', 'success');
    });
    
    // =================== DASHBOARD ===================
    DOM.searchInput.addEventListener('input', Util.debounce(applyFilters, 300));
    DOM.statusFilter.addEventListener('change', applyFilters);
    DOM.urgencyFilter.addEventListener('change', applyFilters);
    
    DOM.addProjectBtn.addEventListener('click', () => openProjectModal());
    
    document.querySelectorAll('.add-project-trigger').forEach(btn => {
        btn.addEventListener('click', () => openProjectModal());
    });
    
    // =================== MEMBERS ===================
    DOM.addMemberBtn.addEventListener('click', openMemberModal);
    
    document.querySelectorAll('.add-member-trigger').forEach(btn => {
        btn.addEventListener('click', openMemberModal);
    });
    
    // =================== PROJECT DETAIL ===================
    DOM.backToDashboardBtn.addEventListener('click', () => {
        if (STATE.hasUnsavedChanges) {
            STATE.discardCallback = () => {
                STATE.hasUnsavedChanges = false;
                navigateTo('dashboard');
            };
            openDiscardModal();
        } else {
            navigateTo('dashboard');
        }
    });
    
    DOM.editProjectBtn.addEventListener('click', () => setProjectDetailEditMode());
    DOM.cancelEditBtn.addEventListener('click', cancelEdit);
    DOM.saveProjectBtn.addEventListener('click', saveProjectChanges);
    
    DOM.deleteProjectBtn.addEventListener('click', () => {
        const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
        if (project) {
            openDeleteModal('project', project.id, project.name);
        }
    });
    
    // Description expand
    DOM.descriptionDisplay.addEventListener('click', openDescriptionModal);
    DOM.expandDescriptionBtn?.addEventListener('click', openDescriptionModal);
    
    // Track changes for unsaved changes warning
    const trackChange = () => {
        if (STATE.isEditMode) {
            STATE.hasUnsavedChanges = checkForChanges();
        }
    };
    
    DOM.projectNameInput.addEventListener('input', trackChange);
    DOM.projectStatusSelect.addEventListener('change', trackChange);
    DOM.projectMoodSelect.addEventListener('change', trackChange);
    DOM.projectStartDateInput.addEventListener('change', trackChange);
    DOM.projectDeadlineInput.addEventListener('change', trackChange);
    DOM.projectUrgencySelect.addEventListener('change', trackChange);
    
    // =================== TEAM MEMBERS (Project Detail) ===================
    DOM.addTeamMemberBtn.addEventListener('click', showTeamMemberSelector);
    DOM.confirmAddMember.addEventListener('click', addTeamMember);
    DOM.cancelAddMember.addEventListener('click', hideTeamMemberSelector);
    
    // =================== FILES (Project Detail) ===================
    DOM.addFileBtn.addEventListener('click', showFileInput);
    DOM.confirmAddFile.addEventListener('click', addFile);
    DOM.cancelAddFile.addEventListener('click', hideFileInput);
    
    // =================== PROJECT MODAL ===================
    DOM.closeProjectModal.addEventListener('click', closeProjectModal);
    DOM.projectModalOverlay.addEventListener('click', closeProjectModal);
    DOM.projectForm.addEventListener('submit', submitProjectForm);
    
    // Date validation on change
    DOM.projectFormStartDate.addEventListener('change', () => {
        const start = DOM.projectFormStartDate.value;
        const end = DOM.projectFormDeadline.value;
        if (start && end && !Util.validateDateRange(start, end)) {
            DOM.dateValidationError.classList.remove('hidden');
        } else {
            DOM.dateValidationError.classList.add('hidden');
        }
    });
    
    DOM.projectFormDeadline.addEventListener('change', () => {
        const start = DOM.projectFormStartDate.value;
        const end = DOM.projectFormDeadline.value;
        if (start && end && !Util.validateDateRange(start, end)) {
            DOM.dateValidationError.classList.remove('hidden');
        } else {
            DOM.dateValidationError.classList.add('hidden');
        }
    });
    
    // =================== PROJECT MODAL - TEAM MEMBERS ===================
    DOM.projectFormAddMemberBtn.addEventListener('click', showModalMemberSelector);
    DOM.projectFormConfirmAddMember.addEventListener('click', addModalTeamMember);
    DOM.projectFormCancelAddMember.addEventListener('click', hideModalMemberSelector);

    // =================== PROJECT MODAL - FILES ===================
    DOM.projectFormAddFileBtn.addEventListener('click', showModalFileInput);
    DOM.projectFormConfirmAddFile.addEventListener('click', addModalFile);
    DOM.projectFormCancelAddFile.addEventListener('click', hideModalFileInput);
    
    // =================== MEMBER MODAL ===================
    DOM.closeMemberModal.addEventListener('click', closeMemberModal);
    DOM.memberModalOverlay.addEventListener('click', closeMemberModal);
    DOM.memberForm.addEventListener('submit', submitMemberForm);
    
    // =================== MEMBER DETAIL POPUP ===================
    DOM.closeMemberDetailPopup.addEventListener('click', closeMemberDetailPopup);
    DOM.memberDetailOverlay.addEventListener('click', closeMemberDetailPopup);
    DOM.editMemberInPopupBtn.addEventListener('click', enterMemberPopupEditMode);
    DOM.saveMemberPopupBtn.addEventListener('click', saveMemberFromPopup);
    DOM.cancelMemberPopupEditBtn.addEventListener('click', exitMemberPopupEditMode);
    
    DOM.deleteMemberInPopupBtn.addEventListener('click', () => {
        const member = Util.getMemberById(STATE.currentMemberId, STATE.members);
        if (member) {
            openDeleteModal('member', member.member_id, member.name);
        }
    });
    
    // =================== DESCRIPTION MODAL ===================
    DOM.closeDescriptionModal.addEventListener('click', closeDescriptionModal);
    DOM.descriptionModalOverlay.addEventListener('click', closeDescriptionModal);
    
    // =================== DISCARD MODAL ===================
    DOM.cancelDiscardBtn.addEventListener('click', cancelDiscard);
    DOM.confirmDiscardBtn.addEventListener('click', confirmDiscard);
    DOM.discardModalOverlay.addEventListener('click', cancelDiscard);
    
    // =================== DELETE MODAL ===================
    DOM.cancelDeleteBtn.addEventListener('click', closeDeleteModal);
    DOM.confirmDeleteBtn.addEventListener('click', confirmDelete);
    DOM.deleteModalOverlay.addEventListener('click', closeDeleteModal);
    
    // =================== KEYBOARD SHORTCUTS ===================
    document.addEventListener('keydown', (e) => {
        // Escape key
        if (e.key === 'Escape') {
            if (!DOM.projectModal.classList.contains('hidden')) {
                closeProjectModal();
            } else if (!DOM.memberModal.classList.contains('hidden')) {
                closeMemberModal();
            } else if (!DOM.memberDetailPopup.classList.contains('hidden')) {
                closeMemberDetailPopup();
            } else if (!DOM.descriptionModal.classList.contains('hidden')) {
                closeDescriptionModal();
            } else if (!DOM.discardModal.classList.contains('hidden')) {
                cancelDiscard();
            } else if (!DOM.deleteModal.classList.contains('hidden')) {
                closeDeleteModal();
            } else if (STATE.isEditMode && STATE.currentPage === 'projectDetail') {
                cancelEdit();
            }
        }
        
        // Ctrl+S to save
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            if (STATE.isEditMode && STATE.currentPage === 'projectDetail') {
                saveProjectChanges();
            }
        }
    });
    
    // =================== BEFORE UNLOAD ===================
    window.addEventListener('beforeunload', (e) => {
        if (STATE.hasUnsavedChanges) {
            e.preventDefault();
            e.returnValue = '';
        }
    });
}

// ============================================================
// =================== 🏁 STARTUP =============================
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    initDOMReferences();
    initEventListeners();
    checkAuth();
});