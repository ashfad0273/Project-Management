// ============================================================
// =================== ⚙️ CONFIGURATION =======================
// ============================================================

const CONFIG = {
    /**
<<<<<<< HEAD
=======
     * 🔑 Agency Key for authentication
     * Change this to your preferred password
     */
    AGENCY_KEY: 'squidx2024',
    
    /**
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
     * Timer update interval in milliseconds
     */
    TIMER_INTERVAL: 1000,
    
    /**
     * Auto-save delay for project changes (ms)
     */
    AUTO_SAVE_DELAY: 2000,
    
    /**
<<<<<<< HEAD
     * Session check interval (every 5 minutes)
     */
    SESSION_CHECK_INTERVAL: 5 * 60 * 1000,
    
    /**
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    // =================== AUTH STATE ===================
    isAuthenticated: false,
    user: null,           // { user_id, email, role, linked_project_id, status }
    member: null,         // { member_id, name, email, role, ... } - for member role
    role: null,           // 'admin' | 'member' | 'client'
    sessionCheckInterval: null,
    
    // =================== DATA STATE ===================
=======
    // Project Modal - Temporary data for team members and files
    modalTeamIds: [],      // Array of member IDs selected in modal
    modalFiles: [],        // Array of {name, link} objects for files

    // Data
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    projects: [],
    members: [],
    filteredProjects: [],
    
<<<<<<< HEAD
    // =================== NAVIGATION STATE ===================
=======
    // Navigation
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    currentPage: 'dashboard',
    currentProjectId: null,
    currentMemberId: null,
    
<<<<<<< HEAD
    // =================== UI STATE ===================
    isLoading: false,
    isEditMode: false,
    hasUnsavedChanges: false,
    
    // =================== PROJECT MODAL STATE ===================
    modalTeamIds: [],
    modalFiles: [],
    
    // =================== ORIGINAL DATA (for cancel/revert) ===================
    originalProjectData: null,
    originalMemberData: null,
    
    // =================== TIMERS ===================
    timerIntervals: {},
    dashboardTimerInterval: null,
    
    // =================== QUILL EDITORS ===================
    quillEditor: null,
    quillDetailEditor: null,
    
    // =================== MODAL CONTEXTS ===================
    deleteContext: null,
    discardCallback: null
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
};

// ============================================================
// =================== 🎯 DOM REFERENCES ======================
// ============================================================

const DOM = {};

/**
 * Initialize DOM references after DOMContentLoaded
 */
function initDOMReferences() {
<<<<<<< HEAD
    // =================== AUTH ===================
    DOM.authOverlay = document.getElementById('authOverlay');
    DOM.authForm = document.getElementById('authForm');
    DOM.authEmailInput = document.getElementById('authEmailInput');
    DOM.authPasswordInput = document.getElementById('authPasswordInput');
    DOM.togglePasswordBtn = document.getElementById('togglePasswordBtn');
    DOM.passwordToggleIcon = document.getElementById('passwordToggleIcon');
    DOM.authError = document.getElementById('authError');
    DOM.authErrorText = document.getElementById('authErrorText');
    DOM.authSubmitBtn = document.getElementById('authSubmitBtn');
    DOM.authSubmitText = document.getElementById('authSubmitText');
    DOM.authSpinner = document.getElementById('authSpinner');
    
    // =================== MAIN APP ===================
=======
    // Auth
    DOM.authOverlay = document.getElementById('authOverlay');
    DOM.authForm = document.getElementById('authForm');
    DOM.authKeyInput = document.getElementById('authKeyInput');
    DOM.authError = document.getElementById('authError');
    
    // Main App
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.mainApp = document.getElementById('mainApp');
    DOM.pageContainer = document.getElementById('pageContainer');
    DOM.loadingState = document.getElementById('loadingState');
    
<<<<<<< HEAD
    // =================== NAVIGATION ===================
    DOM.navLinks = document.getElementById('navLinks');
    DOM.refreshBtn = document.getElementById('refreshBtn');
    DOM.logoutBtn = document.getElementById('logoutBtn');
    DOM.userInfoBadge = document.getElementById('userInfoBadge');
    DOM.userDisplayName = document.getElementById('userDisplayName');
    DOM.userDisplayRole = document.getElementById('userDisplayRole');
    
    // =================== PAGES ===================
=======
    // Navigation
    DOM.navLinks = document.querySelectorAll('.nav-link');
    DOM.refreshBtn = document.getElementById('refreshBtn');
    DOM.logoutBtn = document.getElementById('logoutBtn');
    
    // Pages
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.pageDashboard = document.getElementById('pageDashboard');
    DOM.pageMembers = document.getElementById('pageMembers');
    DOM.pageProjectDetail = document.getElementById('pageProjectDetail');
    
<<<<<<< HEAD
    // =================== DASHBOARD ===================
    DOM.dashboardTitle = document.getElementById('dashboardTitle');
    DOM.dashboardSubtitle = document.getElementById('dashboardSubtitle');
    DOM.searchInput = document.getElementById('searchInput');
    DOM.statusFilter = document.getElementById('statusFilter');
    DOM.urgencyFilter = document.getElementById('urgencyFilter');
    DOM.filterBar = document.getElementById('filterBar');
=======
    // Dashboard
    DOM.searchInput = document.getElementById('searchInput');
    DOM.statusFilter = document.getElementById('statusFilter');
    DOM.urgencyFilter = document.getElementById('urgencyFilter');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.statsBar = document.getElementById('statsBar');
    DOM.statTotal = document.getElementById('statTotal');
    DOM.statActive = document.getElementById('statActive');
    DOM.statOnHold = document.getElementById('statOnHold');
    DOM.statOverdue = document.getElementById('statOverdue');
    DOM.statUrgent = document.getElementById('statUrgent');
    DOM.projectsGrid = document.getElementById('projectsGrid');
    DOM.emptyProjectsState = document.getElementById('emptyProjectsState');
<<<<<<< HEAD
    DOM.emptyProjectsText = document.getElementById('emptyProjectsText');
    DOM.noResultsState = document.getElementById('noResultsState');
    DOM.addProjectBtn = document.getElementById('addProjectBtn');
    
    // =================== MEMBERS PAGE ===================
=======
    DOM.noResultsState = document.getElementById('noResultsState');
    DOM.addProjectBtn = document.getElementById('addProjectBtn');
    
    // Members Page
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.membersGrid = document.getElementById('membersGrid');
    DOM.emptyMembersState = document.getElementById('emptyMembersState');
    DOM.memberStatTotal = document.getElementById('memberStatTotal');
    DOM.memberStatAvailable = document.getElementById('memberStatAvailable');
    DOM.memberStatBusy = document.getElementById('memberStatBusy');
    DOM.memberStatOnLeave = document.getElementById('memberStatOnLeave');
    DOM.addMemberBtn = document.getElementById('addMemberBtn');
    
<<<<<<< HEAD
    // =================== PROJECT DETAIL - HEADER ===================
    DOM.backToDashboardBtn = document.getElementById('backToDashboardBtn');
    DOM.clientProjectHeader = document.getElementById('clientProjectHeader');
    DOM.projectActions = document.getElementById('projectActions');
    DOM.readOnlyBadge = document.getElementById('readOnlyBadge');
=======
    // Project Detail - Header
    DOM.backToDashboardBtn = document.getElementById('backToDashboardBtn');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.editProjectBtn = document.getElementById('editProjectBtn');
    DOM.cancelEditBtn = document.getElementById('cancelEditBtn');
    DOM.saveProjectBtn = document.getElementById('saveProjectBtn');
    DOM.deleteProjectBtn = document.getElementById('deleteProjectBtn');
    
<<<<<<< HEAD
    // =================== PROJECT DETAIL - CONTENT ===================
=======
    // Project Detail - Content
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.projectNameDisplay = document.getElementById('projectNameDisplay');
    DOM.projectNameInput = document.getElementById('projectNameInput');
    DOM.projectStatusBadge = document.getElementById('projectStatusBadge');
    DOM.projectUrgencyBadge = document.getElementById('projectUrgencyBadge');
    DOM.projectMoodBadge = document.getElementById('projectMoodBadge');
    
<<<<<<< HEAD
    // =================== PROJECT DETAIL - DESCRIPTION ===================
=======
    // Project Detail - Description
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.expandDescriptionBtn = document.getElementById('expandDescriptionBtn');
    DOM.descriptionDisplay = document.getElementById('descriptionDisplay');
    DOM.descriptionContent = document.getElementById('descriptionContent');
    DOM.descriptionExpandOverlay = document.getElementById('descriptionExpandOverlay');
    DOM.descriptionEditorWrapper = document.getElementById('descriptionEditorWrapper');
    DOM.descriptionEditor = document.getElementById('descriptionEditor');
    
<<<<<<< HEAD
    // =================== PROJECT DETAIL - META FIELDS (DISPLAY) ===================
=======
    // Project Detail - Meta Fields (Display)
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.projectStatusDisplay = document.getElementById('projectStatusDisplay');
    DOM.projectMoodDisplay = document.getElementById('projectMoodDisplay');
    DOM.projectStartDateDisplay = document.getElementById('projectStartDateDisplay');
    DOM.projectDeadlineDisplay = document.getElementById('projectDeadlineDisplay');
    DOM.projectUrgencyDisplay = document.getElementById('projectUrgencyDisplay');
    
<<<<<<< HEAD
    // =================== PROJECT DETAIL - META FIELDS (EDIT) ===================
=======
    // Project Detail - Meta Fields (Edit)
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.projectStatusEditWrapper = document.getElementById('projectStatusEditWrapper');
    DOM.projectStatusSelect = document.getElementById('projectStatusSelect');
    DOM.projectMoodEditWrapper = document.getElementById('projectMoodEditWrapper');
    DOM.projectMoodSelect = document.getElementById('projectMoodSelect');
    DOM.projectStartDateInput = document.getElementById('projectStartDateInput');
    DOM.projectDeadlineInput = document.getElementById('projectDeadlineInput');
    DOM.projectUrgencyEditWrapper = document.getElementById('projectUrgencyEditWrapper');
    DOM.projectUrgencySelect = document.getElementById('projectUrgencySelect');
    
<<<<<<< HEAD
    // =================== PROJECT DETAIL - TIMER ===================
    DOM.timerIconWrapper = document.getElementById('timerIconWrapper');
    DOM.timerLabel = document.getElementById('timerLabel');
    DOM.timerStateLabel = document.getElementById('timerStateLabel');
    DOM.pausedBadge = document.getElementById('pausedBadge');
    DOM.overdueBadge = document.getElementById('overdueBadge');
    DOM.completedBadge = document.getElementById('completedBadge');
    DOM.cancelledBadge = document.getElementById('cancelledBadge');
=======
    // Project Detail - Timer
    DOM.timerLabel = document.getElementById('timerLabel');
    DOM.timerStateLabel = document.getElementById('timerStateLabel');
    DOM.pausedBadge = document.getElementById('pausedBadge');
    DOM.completedBadge = document.getElementById('completedBadge');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.timerCountdown = document.getElementById('timerCountdown');
    DOM.timerDays = document.getElementById('timerDays');
    DOM.timerHours = document.getElementById('timerHours');
    DOM.timerMinutes = document.getElementById('timerMinutes');
    DOM.timerSeconds = document.getElementById('timerSeconds');
<<<<<<< HEAD
    DOM.pauseInfoSection = document.getElementById('pauseInfoSection');
    DOM.pauseDurationDisplay = document.getElementById('pauseDurationDisplay');
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.timelineStartLabel = document.getElementById('timelineStartLabel');
    DOM.timelineEndLabel = document.getElementById('timelineEndLabel');
    DOM.timelineProgress = document.getElementById('timelineProgress');
    DOM.timelinePercentage = document.getElementById('timelinePercentage');
    
<<<<<<< HEAD
    // =================== PROJECT DETAIL - TEAM ===================
=======
    // Project Detail - Team
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.addTeamMemberBtn = document.getElementById('addTeamMemberBtn');
    DOM.teamMemberSelector = document.getElementById('teamMemberSelector');
    DOM.teamMemberSelect = document.getElementById('teamMemberSelect');
    DOM.confirmAddMember = document.getElementById('confirmAddMember');
    DOM.cancelAddMember = document.getElementById('cancelAddMember');
    DOM.emptyTeamState = document.getElementById('emptyTeamState');
    DOM.teamMembersList = document.getElementById('teamMembersList');
    
<<<<<<< HEAD
    // =================== PROJECT DETAIL - FILES ===================
=======
    // Project Detail - Files
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.addFileBtn = document.getElementById('addFileBtn');
    DOM.fileInputSection = document.getElementById('fileInputSection');
    DOM.fileNameInput = document.getElementById('fileNameInput');
    DOM.fileLinkInput = document.getElementById('fileLinkInput');
    DOM.confirmAddFile = document.getElementById('confirmAddFile');
    DOM.cancelAddFile = document.getElementById('cancelAddFile');
    DOM.emptyFilesState = document.getElementById('emptyFilesState');
    DOM.filesList = document.getElementById('filesList');
    
<<<<<<< HEAD
    // =================== PROJECT MODAL ===================
=======
    // Project Modal
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    // =================== PROJECT MODAL - TEAM ===================
=======
    // Project Modal - Team Members
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.projectFormAddMemberBtn = document.getElementById('projectFormAddMemberBtn');
    DOM.projectFormMemberSelector = document.getElementById('projectFormMemberSelector');
    DOM.projectFormMemberSelect = document.getElementById('projectFormMemberSelect');
    DOM.projectFormConfirmAddMember = document.getElementById('projectFormConfirmAddMember');
    DOM.projectFormCancelAddMember = document.getElementById('projectFormCancelAddMember');
    DOM.projectFormMembersList = document.getElementById('projectFormMembersList');
    DOM.projectFormNoMembers = document.getElementById('projectFormNoMembers');
    DOM.projectFormTeamIds = document.getElementById('projectFormTeamIds');
<<<<<<< HEAD
    
    // =================== PROJECT MODAL - FILES ===================
=======

    // Project Modal - Files
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    // =================== MEMBER MODAL ===================
=======
    // Member Modal
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.memberModal = document.getElementById('memberModal');
    DOM.memberModalOverlay = document.getElementById('memberModalOverlay');
    DOM.memberModalTitle = document.getElementById('memberModalTitle');
    DOM.closeMemberModal = document.getElementById('closeMemberModal');
    DOM.memberForm = document.getElementById('memberForm');
    DOM.memberFormId = document.getElementById('memberFormId');
    DOM.memberFormName = document.getElementById('memberFormName');
<<<<<<< HEAD
    DOM.memberFormEmail = document.getElementById('memberFormEmail');
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.memberFormRole = document.getElementById('memberFormRole');
    DOM.memberFormStatus = document.getElementById('memberFormStatus');
    DOM.memberFormAvatar = document.getElementById('memberFormAvatar');
    DOM.memberFormSubmit = document.getElementById('memberFormSubmit');
    DOM.memberFormSubmitText = document.getElementById('memberFormSubmitText');
    DOM.memberFormSpinner = document.getElementById('memberFormSpinner');
    
<<<<<<< HEAD
    // =================== MEMBER DETAIL POPUP ===================
=======
    // Member Detail Popup
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.memberDetailPopup = document.getElementById('memberDetailPopup');
    DOM.memberDetailOverlay = document.getElementById('memberDetailOverlay');
    DOM.closeMemberDetailPopup = document.getElementById('closeMemberDetailPopup');
    DOM.editMemberInPopupBtn = document.getElementById('editMemberInPopupBtn');
    DOM.deleteMemberInPopupBtn = document.getElementById('deleteMemberInPopupBtn');
    DOM.memberPopupAvatar = document.getElementById('memberPopupAvatar');
    DOM.memberPopupDisplayMode = document.getElementById('memberPopupDisplayMode');
    DOM.memberPopupName = document.getElementById('memberPopupName');
    DOM.memberPopupRole = document.getElementById('memberPopupRole');
<<<<<<< HEAD
    DOM.memberPopupEmail = document.getElementById('memberPopupEmail');
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.memberPopupStatusBadge = document.getElementById('memberPopupStatusBadge');
    DOM.memberPopupEditMode = document.getElementById('memberPopupEditMode');
    DOM.memberPopupNameInput = document.getElementById('memberPopupNameInput');
    DOM.memberPopupRoleInput = document.getElementById('memberPopupRoleInput');
<<<<<<< HEAD
    DOM.memberPopupEmailInput = document.getElementById('memberPopupEmailInput');
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.memberPopupStatusSelect = document.getElementById('memberPopupStatusSelect');
    DOM.memberPopupAvatarInput = document.getElementById('memberPopupAvatarInput');
    DOM.memberPopupEditActions = document.getElementById('memberPopupEditActions');
    DOM.saveMemberPopupBtn = document.getElementById('saveMemberPopupBtn');
    DOM.cancelMemberPopupEditBtn = document.getElementById('cancelMemberPopupEditBtn');
    DOM.memberPopupWorkload = document.getElementById('memberPopupWorkload');
    DOM.memberPopupNoProjects = document.getElementById('memberPopupNoProjects');
    DOM.memberPopupProjectsList = document.getElementById('memberPopupProjectsList');
    
<<<<<<< HEAD
    // =================== DESCRIPTION MODAL ===================
=======
    // Description Modal
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.descriptionModal = document.getElementById('descriptionModal');
    DOM.descriptionModalOverlay = document.getElementById('descriptionModalOverlay');
    DOM.closeDescriptionModal = document.getElementById('closeDescriptionModal');
    DOM.descriptionModalContent = document.getElementById('descriptionModalContent');
    
<<<<<<< HEAD
    // =================== DISCARD MODAL ===================
=======
    // Discard Modal
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.discardModal = document.getElementById('discardModal');
    DOM.discardModalOverlay = document.getElementById('discardModalOverlay');
    DOM.cancelDiscardBtn = document.getElementById('cancelDiscardBtn');
    DOM.confirmDiscardBtn = document.getElementById('confirmDiscardBtn');
    
<<<<<<< HEAD
    // =================== DELETE MODAL ===================
=======
    // Delete Modal
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.deleteModal = document.getElementById('deleteModal');
    DOM.deleteModalOverlay = document.getElementById('deleteModalOverlay');
    DOM.deleteModalText = document.getElementById('deleteModalText');
    DOM.cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    DOM.confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    DOM.deleteSpinner = document.getElementById('deleteSpinner');
    
<<<<<<< HEAD
    // =================== SESSION EXPIRED MODAL ===================
    DOM.sessionExpiredModal = document.getElementById('sessionExpiredModal');
    DOM.sessionExpiredLoginBtn = document.getElementById('sessionExpiredLoginBtn');
    
    // =================== TOAST ===================
=======
    // Toast
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.toast = document.getElementById('toast');
    DOM.toastIconWrapper = document.getElementById('toastIconWrapper');
    DOM.toastIcon = document.getElementById('toastIcon');
    DOM.toastMessage = document.getElementById('toastMessage');
}

// ============================================================
// =================== 🔐 AUTHENTICATION ======================
// ============================================================

/**
<<<<<<< HEAD
 * Check if user is authenticated on page load
 */
async function checkAuth() {
    showLoading(true);
    
    const authResult = await API.checkAuth();
    
    if (authResult.isLoggedIn) {
        STATE.isAuthenticated = true;
        STATE.user = authResult.user;
        STATE.member = authResult.member;
        STATE.role = authResult.user.role;
        
        showMainApp();
        await initApp();
    } else {
        STATE.isAuthenticated = false;
        STATE.user = null;
        STATE.member = null;
        STATE.role = null;
        
        showLoading(false);
        showAuthScreen();
        
        if (authResult.needsReauth) {
            showSessionExpiredModal();
        }
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    }
}

/**
<<<<<<< HEAD
 * Handle login form submission
 * @param {Event} e - Submit event
 */
async function handleLogin(e) {
    e.preventDefault();
    
    const email = DOM.authEmailInput.value.trim();
    const password = DOM.authPasswordInput.value;
    
    if (!email || !password) {
        showAuthError('Please enter email and password');
        return;
    }
    
    // Show loading state
    setAuthLoading(true);
    hideAuthError();
    
    const result = await API.login(email, password);
    
    if (result.success) {
        STATE.isAuthenticated = true;
        STATE.user = result.user;
        STATE.member = result.member;
        STATE.role = result.user.role;
        
        showMainApp();
        await initApp();
    } else {
        showAuthError(result.error || 'Invalid email or password');
        setAuthLoading(false);
    }
}

/**
 * Handle logout
 */
function handleLogout() {
    API.logout();
    
    STATE.isAuthenticated = false;
    STATE.user = null;
    STATE.member = null;
    STATE.role = null;
    STATE.projects = [];
    STATE.members = [];
    
    stopAllTimers();
    stopSessionCheck();
    
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    window.location.reload();
}

/**
<<<<<<< HEAD
 * Show auth screen
 */
function showAuthScreen() {
    DOM.authOverlay.classList.remove('hidden');
    DOM.mainApp.classList.add('hidden');
    setTimeout(() => DOM.authEmailInput.focus(), 100);
}

/**
 * Show main app
=======
 * Show main application after authentication
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
 */
function showMainApp() {
    DOM.authOverlay.classList.add('hidden');
    DOM.mainApp.classList.remove('hidden');
<<<<<<< HEAD
    
    // Update user info in nav
    updateUserInfoDisplay();
    
    // Apply role-based visibility
    applyRoleBasedVisibility();
    
    // Start session check
    startSessionCheck();
}

/**
 * Update user info display in navigation
 */
function updateUserInfoDisplay() {
    if (!STATE.user) return;
    
    // Get display name
    let displayName = STATE.user.email.split('@')[0];
    if (STATE.member && STATE.member.name) {
        displayName = STATE.member.name.split(' ')[0];
    }
    
    DOM.userDisplayName.textContent = displayName;
    DOM.userDisplayRole.textContent = Util.getRoleDisplayName(STATE.role);
}

/**
 * Apply role-based visibility to UI elements
 */
function applyRoleBasedVisibility() {
    const role = STATE.role;
    
    // Elements requiring admin role
    document.querySelectorAll('[data-require-role="admin"]').forEach(el => {
        if (role !== 'admin') {
            el.classList.add('hidden');
            el.style.display = 'none';
        } else {
            el.style.display = '';
        }
    });
    
    // Elements hidden for specific roles
    document.querySelectorAll('[data-hide-role]').forEach(el => {
        const hideRoles = el.dataset.hideRole.split(',').map(r => r.trim());
        if (hideRoles.includes(role)) {
            el.classList.add('hidden');
            el.style.display = 'none';
        } else {
            el.style.display = '';
        }
    });
    
    // Elements shown only for specific roles
    document.querySelectorAll('[data-show-role]').forEach(el => {
        const showRoles = el.dataset.showRole.split(',').map(r => r.trim());
        if (showRoles.includes(role)) {
            el.classList.remove('hidden');
            el.style.display = '';
        } else {
            el.classList.add('hidden');
            el.style.display = 'none';
        }
    });
    
    // Elements allowed for multiple roles
    document.querySelectorAll('[data-allow-role]').forEach(el => {
        const allowedRoles = el.dataset.allowRole.split(',').map(r => r.trim());
        if (!allowedRoles.includes(role)) {
            el.classList.add('hidden');
            el.style.display = 'none';
        }
    });
}

/**
 * Set auth form loading state
 * @param {boolean} loading
 */
function setAuthLoading(loading) {
    DOM.authSubmitBtn.disabled = loading;
    DOM.authSubmitText.textContent = loading ? 'Signing in...' : 'Sign In';
    DOM.authSpinner.classList.toggle('hidden', !loading);
    DOM.authEmailInput.disabled = loading;
    DOM.authPasswordInput.disabled = loading;
}

/**
 * Show auth error message
 * @param {string} message
 */
function showAuthError(message) {
    DOM.authErrorText.textContent = message;
    DOM.authError.classList.remove('hidden');
    DOM.authEmailInput.classList.add('border-red-500');
    DOM.authPasswordInput.classList.add('border-red-500');
}

/**
 * Hide auth error message
 */
function hideAuthError() {
    DOM.authError.classList.add('hidden');
    DOM.authEmailInput.classList.remove('border-red-500');
    DOM.authPasswordInput.classList.remove('border-red-500');
}

/**
 * Toggle password visibility
 */
function togglePasswordVisibility() {
    const isPassword = DOM.authPasswordInput.type === 'password';
    DOM.authPasswordInput.type = isPassword ? 'text' : 'password';
    DOM.passwordToggleIcon.setAttribute('name', isPassword ? 'eye-off-outline' : 'eye-outline');
}

/**
 * Start session check interval
 */
function startSessionCheck() {
    stopSessionCheck();
    
    STATE.sessionCheckInterval = setInterval(async () => {
        const result = await API.validateSession();
        
        if (!result.valid) {
            handleSessionExpired();
        }
    }, CONFIG.SESSION_CHECK_INTERVAL);
}

/**
 * Stop session check interval
 */
function stopSessionCheck() {
    if (STATE.sessionCheckInterval) {
        clearInterval(STATE.sessionCheckInterval);
        STATE.sessionCheckInterval = null;
    }
}

/**
 * Handle session expired
 */
function handleSessionExpired() {
    stopAllTimers();
    stopSessionCheck();
    showSessionExpiredModal();
}

/**
 * Show session expired modal
 */
function showSessionExpiredModal() {
    DOM.sessionExpiredModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/**
 * Handle session expired login button
 */
function handleSessionExpiredLogin() {
    DOM.sessionExpiredModal.classList.add('hidden');
    document.body.style.overflow = '';
    API.logout();
    window.location.reload();
}

// Make handleSessionExpired available globally for API
window.handleSessionExpired = handleSessionExpired;

=======
    initApp();
}

>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
// ============================================================
// =================== 🚀 INITIALIZATION ======================
// ============================================================

/**
 * Initialize the application
 */
async function initApp() {
    showLoading(true);
    
<<<<<<< HEAD
    // Initialize Quill editor
    initQuillEditor();
    
    // Load data based on role
=======
    // Initialize Quill editor for project modal
    initQuillEditor();
    
    // Load data
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    await loadAllData();
    
    showLoading(false);
    
<<<<<<< HEAD
    // Navigate based on role
    if (STATE.role === 'client') {
        // Client goes directly to their linked project
        const projectId = STATE.user.linked_project_id;
        if (projectId) {
            navigateTo('projectDetail', { id: projectId });
        } else {
            showToast('No project linked to your account', 'error');
        }
    } else {
        // Admin and member go to dashboard
        navigateTo('dashboard');
    }
=======
    // Navigate to dashboard
    navigateTo('dashboard');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
        
<<<<<<< HEAD
=======
        // Sync content to hidden input
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
 * Load all data from API based on role
=======
 * Load all data from API
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
 */
async function loadAllData() {
    try {
        const result = await API.getAllData();
        
        if (result.success) {
            STATE.projects = result.projects || [];
            STATE.members = result.members || [];
        } else {
<<<<<<< HEAD
            console.error('Failed to load data:', result.error);
            STATE.projects = [];
            STATE.members = [];
            showToast(result.error || 'Failed to load data', 'error');
=======
            // Use demo data if API fails
            console.warn('API failed, using demo data:', result.error);
            STATE.projects = getDemoProjects();
            STATE.members = getDemoMembers();
            showToast('Using demo data. API connection failed.', 'warning');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        }
        
        STATE.filteredProjects = [...STATE.projects];
        
    } catch (error) {
        console.error('Failed to load data:', error);
<<<<<<< HEAD
        STATE.projects = [];
        STATE.members = [];
        STATE.filteredProjects = [];
        showToast('Failed to load data. Please refresh.', 'error');
=======
        STATE.projects = getDemoProjects();
        STATE.members = getDemoMembers();
        STATE.filteredProjects = [...STATE.projects];
        showToast('Failed to load data. Using demo mode.', 'error');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
 * @param {string} page - Page name
=======
 * @param {string} page - Page name ('dashboard', 'members', 'projectDetail')
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    // Update nav link states (skip for clients)
    if (STATE.role !== 'client' && DOM.navLinks) {
        document.querySelectorAll('.nav-link').forEach(link => {
            const linkPage = link.dataset.nav;
            const isActive = linkPage === page || (page === 'projectDetail' && linkPage === 'dashboard');
            link.classList.toggle('text-white', isActive);
            link.classList.toggle('bg-dark-700', isActive);
            link.classList.toggle('text-gray-400', !isActive);
        });
    }
=======
    // Update nav link states
    DOM.navLinks.forEach(link => {
        const linkPage = link.dataset.nav;
        const isActive = linkPage === page || (page === 'projectDetail' && linkPage === 'dashboard');
        link.classList.toggle('text-white', isActive);
        link.classList.toggle('bg-dark-700', isActive);
        link.classList.toggle('text-gray-400', !isActive);
    });
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    
    // Show selected page and render content
    switch (page) {
        case 'dashboard':
            DOM.pageDashboard.classList.remove('hidden');
            renderDashboard();
            break;
            
        case 'members':
<<<<<<< HEAD
            if (STATE.role === 'client') {
                // Clients can't access members page
                navigateTo('projectDetail', { id: STATE.user.linked_project_id });
                return;
            }
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    // Update dashboard title based on role
    if (STATE.role === 'member') {
        DOM.dashboardTitle.textContent = 'My Projects';
        DOM.dashboardSubtitle.textContent = 'Projects assigned to you';
        DOM.emptyProjectsText.textContent = 'No projects assigned to you yet';
    } else {
        DOM.dashboardTitle.textContent = 'Projects';
        DOM.dashboardSubtitle.textContent = 'Manage and track your agency projects';
        DOM.emptyProjectsText.textContent = 'Get started by creating your first project';
    }
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    updateStats();
    applyFilters();
    startDashboardTimers();
}

/**
 * Update dashboard statistics
 */
function updateStats() {
<<<<<<< HEAD
    const stats = Util.calculateProjectStats(STATE.projects);
    
    DOM.statTotal.textContent = stats.total;
    DOM.statActive.textContent = stats.active;
    DOM.statOnHold.textContent = stats.onHold;
    DOM.statOverdue.textContent = stats.overdue;
    DOM.statUrgent.textContent = stats.urgent;
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
}

/**
 * Apply search and filter to projects
 */
function applyFilters() {
<<<<<<< HEAD
    const searchTerm = DOM.searchInput?.value.toLowerCase().trim() || '';
    const statusFilter = DOM.statusFilter?.value || 'all';
    const urgencyFilter = DOM.urgencyFilter?.value || 'all';
=======
    const searchTerm = DOM.searchInput.value.toLowerCase().trim();
    const statusFilter = DOM.statusFilter.value;
    const urgencyFilter = DOM.urgencyFilter.value;
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    
    STATE.filteredProjects = STATE.projects.filter(project => {
        const matchesSearch = !searchTerm || 
            project.name.toLowerCase().includes(searchTerm) ||
            (project.description && Util.stripHtml(project.description).toLowerCase().includes(searchTerm));
        const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
        const matchesUrgency = urgencyFilter === 'all' || project.urgency === urgencyFilter;
        
        return matchesSearch && matchesStatus && matchesUrgency;
    });
    
<<<<<<< HEAD
    // Sort by priority
    STATE.filteredProjects = Util.sortProjectsByPriority(STATE.filteredProjects);
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
        const timeRemaining = Util.getEffectiveTimeRemaining(project);
=======
        const timeRemaining = Util.calculateTimeRemaining(project.deadline);
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        const countdown = Util.formatCountdown(timeRemaining);
        
        // Card classes based on state
        let cardStateClass = '';
        if (timerState === 'overdue') cardStateClass = 'overdue';
        else if (timerState === 'paused') cardStateClass = 'paused';
        else if (timerState === 'completed') cardStateClass = 'completed';
        
        // Timer display classes
        let timerClass = 'timer-active';
<<<<<<< HEAD
        let timerIcon = '';
        if (timerState === 'overdue') {
            timerClass = 'timer-overdue';
        } else if (timerState === 'paused') {
            timerClass = 'timer-paused';
            timerIcon = '<ion-icon name="pause-outline" class="text-sm"></ion-icon>';
        } else if (timerState === 'completed') {
            timerClass = 'timer-completed';
            timerIcon = '<ion-icon name="checkmark-circle-outline" class="text-sm"></ion-icon>';
        } else if (timerState === 'cancelled') {
            timerClass = 'timer-completed';
            timerIcon = '<ion-icon name="close-circle-outline" class="text-sm"></ion-icon>';
        }
        
        // Format timer display
        let timerDisplay = `${countdown.days}:${countdown.hours}:${countdown.minutes}:${countdown.seconds}`;
        if (countdown.isNegative) {
            timerDisplay = `-${timerDisplay}`;
        }
        
        return `
            <div 
                class="project-card relative bg-dark-700 rounded-2xl p-5 border border-dark-600 ${cardStateClass}"
=======
        if (timerState === 'overdue') timerClass = 'timer-overdue';
        else if (timerState === 'paused') timerClass = 'timer-paused';
        else if (timerState === 'completed') timerClass = 'timer-completed';
        
        return `
            <div 
                class="project-card relative bg-dark-700 rounded-2xl p-5 border overflow-hidden border-dark-600 ${cardStateClass}"
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
                    ${timerIcon}
                    <span class="timer-display" data-timer-display="${project.id}">
                        ${timerDisplay}
=======
                    ${timerState === 'paused' ? '<ion-icon name="pause-outline" class="text-sm"></ion-icon>' : ''}
                    ${timerState === 'completed' ? '<ion-icon name="checkmark-circle-outline" class="text-sm"></ion-icon>' : ''}
                    <span class="timer-display" data-timer-display="${project.id}">
                        ${countdown.isNegative ? '-' : ''}${countdown.days}:${countdown.hours}:${countdown.minutes}:${countdown.seconds}
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
        
<<<<<<< HEAD
        const timeRemaining = Util.getEffectiveTimeRemaining(project);
        const countdown = Util.formatCountdown(timeRemaining);
        
        let display = `${countdown.days}:${countdown.hours}:${countdown.minutes}:${countdown.seconds}`;
        if (countdown.isNegative) {
            display = `-${display}`;
        }
        
        timerDisplay.textContent = display;
=======
        const timeRemaining = Util.calculateTimeRemaining(project.deadline);
        const countdown = Util.formatCountdown(timeRemaining);
        
        timerDisplay.textContent = `${countdown.isNegative ? '-' : ''}${countdown.days}:${countdown.hours}:${countdown.minutes}:${countdown.seconds}`;
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    const stats = Util.calculateMemberStats(STATE.members);
    
    DOM.memberStatTotal.textContent = stats.total;
    DOM.memberStatAvailable.textContent = stats.available;
    DOM.memberStatBusy.textContent = stats.busy;
    DOM.memberStatOnLeave.textContent = stats.onLeave;
=======
    const total = STATE.members.length;
    const available = STATE.members.filter(m => m.status === 'Available').length;
    const busy = STATE.members.filter(m => m.status === 'Busy').length;
    const onLeave = STATE.members.filter(m => m.status === 'On Leave').length;
    
    DOM.memberStatTotal.textContent = total;
    DOM.memberStatAvailable.textContent = available;
    DOM.memberStatBusy.textContent = busy;
    DOM.memberStatOnLeave.textContent = onLeave;
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    // Add click handlers
=======
    // Add click handlers - opens popup, not edit
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    DOM.memberPopupEmail.textContent = member.email || '';
    DOM.memberPopupEmail.parentElement.style.display = member.email ? '' : 'none';
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.memberPopupStatusBadge.textContent = member.status || 'Available';
    DOM.memberPopupStatusBadge.className = Util.getMemberStatusClasses(member.status);
    
    // Edit mode fields
    DOM.memberPopupNameInput.value = member.name;
    DOM.memberPopupRoleInput.value = member.role || '';
<<<<<<< HEAD
    DOM.memberPopupEmailInput.value = member.email || '';
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.memberPopupStatusSelect.value = member.status || 'Available';
    DOM.memberPopupAvatarInput.value = member.avatar_url || '';
    
    // Workload
    const workload = Util.getMemberWorkload(memberId, STATE.projects);
    DOM.memberPopupWorkload.textContent = workload;
    
    // Assigned projects
    renderMemberPopupProjects(memberId);
    
    // Reset to display mode
    exitMemberPopupEditMode();
    
<<<<<<< HEAD
    // Re-apply role visibility for popup buttons
    applyRoleBasedVisibility();
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    // Add click handlers
=======
    // Add click handlers to navigate to project
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    if (!API.isAdmin()) {
        showToast('Only admins can edit members', 'error');
        return;
    }
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
        DOM.memberPopupEmailInput.value = STATE.originalMemberData.email || '';
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        DOM.memberPopupStatusSelect.value = STATE.originalMemberData.status || 'Available';
        DOM.memberPopupAvatarInput.value = STATE.originalMemberData.avatar_url || '';
    }
}

/**
 * Save member from popup
 */
async function saveMemberFromPopup() {
<<<<<<< HEAD
    if (!API.isAdmin()) {
        showToast('Only admins can edit members', 'error');
        return;
    }
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
        email: DOM.memberPopupEmailInput.value.trim(),
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
        DOM.memberPopupEmail.textContent = memberData.email || '';
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        DOM.memberPopupStatusBadge.textContent = memberData.status;
        DOM.memberPopupStatusBadge.className = Util.getMemberStatusClasses(memberData.status);
        DOM.memberPopupAvatar.src = memberData.avatar_url || Util.getDefaultAvatar(memberData.name);
        
        STATE.originalMemberData = Util.deepClone(memberData);
        
        exitMemberPopupEditMode();
        showToast('Member updated successfully!', 'success');
        
<<<<<<< HEAD
        // Re-render members grid
=======
        // Re-render members grid if on members page
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
        if (STATE.role !== 'client') {
            navigateTo('dashboard');
        }
=======
        navigateTo('dashboard');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        return;
    }
    
    STATE.currentProjectId = projectId;
    STATE.originalProjectData = Util.deepClone(project);
    
<<<<<<< HEAD
    // Initialize detail Quill editor
=======
    // Initialize detail Quill editor if not done
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    initDetailQuillEditor();
    
    // Set to read mode
    setProjectDetailReadMode();
    
    // Populate all fields
    populateProjectDetail(project);
    
    // Start timer
    startProjectDetailTimer(project);
<<<<<<< HEAD
    
    // Update UI based on role
    updateProjectDetailForRole(project);
}

/**
 * Update project detail UI based on user role
 * @param {Object} project
 */
function updateProjectDetailForRole(project) {
    const canEdit = API.canEditProject(project);
    const canEditAll = API.canEditAllFields();
    const isClient = API.isClient();
    
    // Update read-only badge visibility
    if (isClient) {
        DOM.readOnlyBadge.classList.remove('hidden');
        DOM.readOnlyBadge.innerHTML = '<ion-icon name="eye-outline" class="align-middle mr-1"></ion-icon> View Only';
    } else if (!STATE.isEditMode) {
        DOM.readOnlyBadge.classList.remove('hidden');
    }
    
    // Hide/show edit button based on permissions
    if (!canEdit) {
        DOM.editProjectBtn.classList.add('hidden');
    }
    
    // Re-apply role-based visibility
    applyRoleBasedVisibility();
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    // Pause info
    updatePauseInfoDisplay(project);
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    // Team & Files
    renderProjectTeamMembers(project);
    renderProjectFiles(project);
    populateTeamMemberSelector(project);
}

/**
<<<<<<< HEAD
 * Update pause info display
 * @param {Object} project
 */
function updatePauseInfoDisplay(project) {
    const totalPaused = Util.getTotalPausedDuration(project);
    
    if (totalPaused > 0) {
        DOM.pauseInfoSection.classList.remove('hidden');
        DOM.pauseDurationDisplay.textContent = Util.formatPausedDurationLong(totalPaused);
    } else {
        DOM.pauseInfoSection.classList.add('hidden');
    }
}

/**
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
 * Start project detail timer
 * @param {Object} project
 */
function startProjectDetailTimer(project) {
    stopProjectDetailTimer();
    
    // Initial update
    updateProjectDetailTimer(project);
    
    // Set interval
    STATE.timerIntervals[project.id] = setInterval(() => {
<<<<<<< HEAD
=======
        // Get fresh project data
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    // Reset all badges
    DOM.pausedBadge.classList.add('hidden');
    DOM.overdueBadge.classList.add('hidden');
    DOM.completedBadge.classList.add('hidden');
    DOM.cancelledBadge.classList.add('hidden');
    
    // Reset timer styling
    DOM.timerCountdown.classList.remove('text-red-400', 'text-yellow-400', 'text-green-400', 'text-gray-400');
    DOM.timerLabel.classList.remove('text-red-400');
    DOM.timerIconWrapper.classList.remove('bg-red-500/20', 'bg-yellow-500/20', 'bg-green-500/20', 'bg-gray-500/20');
    DOM.timerIconWrapper.classList.add('bg-primary/20');
=======
    // Reset classes
    timerContainer.className = timerContainer.className.replace(/timer-\w+/g, '');
    DOM.timerLabel.classList.remove('overdue-label');
    
    // Hide state badges
    DOM.pausedBadge.classList.add('hidden');
    DOM.completedBadge.classList.add('hidden');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    
    let timeValue;
    
    switch (timerState) {
        case 'paused':
<<<<<<< HEAD
            DOM.pausedBadge.classList.remove('hidden');
            DOM.timerLabel.textContent = 'Time Remaining (Paused)';
            DOM.timerCountdown.classList.add('text-yellow-400');
            DOM.timerIconWrapper.classList.remove('bg-primary/20');
            DOM.timerIconWrapper.classList.add('bg-yellow-500/20');
            timeValue = Util.getEffectiveTimeRemaining(project);
            break;
            
        case 'completed':
            DOM.completedBadge.classList.remove('hidden');
            DOM.timerLabel.textContent = 'Total Time Taken';
            DOM.timerCountdown.classList.add('text-green-400');
            DOM.timerIconWrapper.classList.remove('bg-primary/20');
            DOM.timerIconWrapper.classList.add('bg-green-500/20');
            timeValue = Util.calculateTotalTimeTaken(project);
            break;
            
        case 'cancelled':
            DOM.cancelledBadge.classList.remove('hidden');
            DOM.timerLabel.textContent = 'Total Time Taken';
            DOM.timerCountdown.classList.add('text-gray-400');
            DOM.timerIconWrapper.classList.remove('bg-primary/20');
            DOM.timerIconWrapper.classList.add('bg-gray-500/20');
            timeValue = Util.calculateTotalTimeTaken(project);
            break;
            
        case 'overdue':
            DOM.overdueBadge.classList.remove('hidden');
            DOM.timerLabel.textContent = 'Overdue By';
            DOM.timerLabel.classList.add('text-red-400');
            DOM.timerCountdown.classList.add('text-red-400');
            DOM.timerIconWrapper.classList.remove('bg-primary/20');
            DOM.timerIconWrapper.classList.add('bg-red-500/20');
            timeValue = Util.getEffectiveTimeRemaining(project);
            break;
            
        default: // active
            DOM.timerLabel.textContent = 'Time Remaining';
            timeValue = Util.getEffectiveTimeRemaining(project);
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    }
    
    // Update countdown display
    const countdown = Util.formatCountdown(timeValue);
    
<<<<<<< HEAD
    DOM.timerDays.textContent = countdown.isNegative && timerState === 'overdue' 
        ? countdown.days 
        : countdown.days;
=======
    DOM.timerDays.textContent = countdown.days;
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.timerHours.textContent = countdown.hours;
    DOM.timerMinutes.textContent = countdown.minutes;
    DOM.timerSeconds.textContent = countdown.seconds;
    
<<<<<<< HEAD
=======
    // Add negative indicator
    if (countdown.isNegative && timerState === 'overdue') {
        DOM.timerDays.textContent = '-' + countdown.days;
    }
    
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
        DOM.timelineProgress.classList.add('!bg-gradient-to-r', '!from-red-500', '!to-red-600');
        DOM.timelinePercentage.textContent = `${Math.round(progress)}% of time elapsed (overdue)`;
        DOM.timelinePercentage.classList.add('text-red-400');
    } else {
        DOM.timelineProgress.classList.remove('!bg-gradient-to-r', '!from-red-500', '!to-red-600');
=======
        DOM.timelineProgress.classList.add('overdue');
        DOM.timelinePercentage.textContent = `${Math.round(progress)}% of time elapsed (overdue)`;
        DOM.timelinePercentage.classList.add('text-red-400');
    } else {
        DOM.timelineProgress.classList.remove('overdue');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    DOM.readOnlyBadge.classList.remove('hidden');
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    
    // Show display fields, hide edit fields
    DOM.projectNameDisplay.classList.remove('hidden');
    DOM.projectNameInput.classList.add('hidden');
    
<<<<<<< HEAD
    DOM.projectStatusDisplay.classList.remove('hidden');
=======
    DOM.projectStatusDisplay.parentElement.querySelector('p').classList.remove('hidden');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    
    // Re-apply role visibility
    applyRoleBasedVisibility();
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
}

/**
 * Set project detail to edit mode
 */
function setProjectDetailEditMode() {
<<<<<<< HEAD
    const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
    if (!project) return;
    
    // Check permissions
    if (!API.canEditProject(project)) {
        showToast('You do not have permission to edit this project', 'error');
        return;
    }
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    STATE.isEditMode = true;
    
    // Toggle buttons
    DOM.editProjectBtn.classList.add('hidden');
    DOM.cancelEditBtn.classList.remove('hidden');
    DOM.saveProjectBtn.classList.remove('hidden');
<<<<<<< HEAD
    DOM.readOnlyBadge.classList.add('hidden');
    
    // Determine what fields this user can edit
    const canEditAll = API.canEditAllFields();
    const canChangeStatus = API.canChangeStatus(project);
    const canAddFiles = API.canAddFiles(project);
    
    if (canEditAll) {
        // Admin can edit everything
        DOM.projectNameDisplay.classList.add('hidden');
        DOM.projectNameInput.classList.remove('hidden');
        
        DOM.projectMoodDisplay.classList.add('hidden');
        DOM.projectMoodEditWrapper.classList.remove('hidden');
        
        DOM.projectStartDateDisplay.classList.add('hidden');
        DOM.projectStartDateInput.classList.remove('hidden');
        
        DOM.projectDeadlineDisplay.classList.add('hidden');
        DOM.projectDeadlineInput.classList.remove('hidden');
        
        DOM.projectUrgencyDisplay.classList.add('hidden');
        DOM.projectUrgencyEditWrapper.classList.remove('hidden');
        
        DOM.descriptionDisplay.classList.add('hidden');
        DOM.descriptionEditorWrapper.classList.remove('hidden');
        
        DOM.addTeamMemberBtn.classList.remove('hidden');
        
        // Show remove buttons
        document.querySelectorAll('.remove-team-member-btn, .remove-file-btn').forEach(btn => {
            btn.classList.remove('hidden');
        });
    }
    
    if (canChangeStatus) {
        DOM.projectStatusDisplay.classList.add('hidden');
        DOM.projectStatusEditWrapper.classList.remove('hidden');
    }
    
    if (canAddFiles) {
        DOM.addFileBtn.classList.remove('hidden');
    }
    
    // Focus appropriate field
    if (canEditAll) {
        DOM.projectNameInput.focus();
=======
    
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
        // Revert local project data
        const index = STATE.projects.findIndex(p => p.id === STATE.currentProjectId);
        if (index > -1) {
            STATE.projects[index] = Util.deepClone(STATE.originalProjectData);
        }
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    // Check each editable field based on role
    if (API.canEditAllFields()) {
        if (DOM.projectNameInput.value !== original.name) return true;
        if (DOM.projectMoodSelect.value !== (original.client_mood || 'Curious')) return true;
        if (DOM.projectStartDateInput.value !== (original.start_date || '')) return true;
        if (DOM.projectDeadlineInput.value !== (original.deadline || '')) return true;
        if (DOM.projectUrgencySelect.value !== (original.urgency || 'Medium')) return true;
        
        if (STATE.quillDetailEditor) {
            const currentDesc = STATE.quillDetailEditor.root.innerHTML;
            const originalDesc = original.description || '';
            if (currentDesc !== originalDesc) return true;
        }
    }
    
    if (API.canChangeStatus(STATE.originalProjectData)) {
        if (DOM.projectStatusSelect.value !== original.status) return true;
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    }
    
    return false;
}

/**
 * Save project changes
 */
async function saveProjectChanges() {
    const projectId = STATE.currentProjectId;
    if (!projectId) return;
    
<<<<<<< HEAD
    const project = STATE.projects.find(p => p.id === projectId);
    if (!project) return;
    
    // Build updates based on role permissions
    const updates = {};
    const canEditAll = API.canEditAllFields();
    const canChangeStatus = API.canChangeStatus(project);
    
    if (canEditAll) {
        const name = DOM.projectNameInput.value.trim();
        if (!name) {
            showToast('Project name is required', 'error');
            DOM.projectNameInput.focus();
            return;
        }
        
        const startDate = DOM.projectStartDateInput.value;
        const deadline = DOM.projectDeadlineInput.value;
        
        if (startDate && deadline && !Util.validateDateRange(startDate, deadline)) {
            showToast('Start date cannot be after deadline', 'error');
            return;
        }
        
        updates.name = name;
        updates.description = STATE.quillDetailEditor ? STATE.quillDetailEditor.root.innerHTML : '';
        updates.client_mood = DOM.projectMoodSelect.value;
        updates.start_date = startDate;
        updates.deadline = deadline;
        updates.urgency = DOM.projectUrgencySelect.value;
        updates.team_ids = project.team_ids;
        updates.file_links = project.file_links;
        updates.file_names = project.file_names;
    }
    
    if (canChangeStatus) {
        const newStatus = DOM.projectStatusSelect.value;
        const oldStatus = STATE.originalProjectData.status;
        
        // Handle status change with pause logic
        if (newStatus !== oldStatus) {
            updates.status = newStatus;
            updates.status_changed_at = new Date().toISOString();
            
            // Handle resuming from pause
            if (oldStatus === 'On Hold' && newStatus === 'Active') {
                const pauseExtension = Util.calculatePauseExtension(STATE.originalProjectData);
                updates.total_paused_ms = pauseExtension.newTotalPausedMs;
                
                if (pauseExtension.extendedDeadline) {
                    updates.deadline = pauseExtension.extendedDeadline;
                    showToast(`Deadline extended by ${Util.formatPausedDuration(pauseExtension.currentPauseDuration)}`, 'info');
                }
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
            }
        }
    }
    
    // Show loading state
    DOM.saveProjectBtn.disabled = true;
    DOM.saveProjectBtn.innerHTML = '<ion-icon name="sync-outline" class="text-lg animate-spin"></ion-icon> Saving...';
    
    // Save via API
    const result = await API.updateProject(projectId, updates);
    
    if (result.success) {
<<<<<<< HEAD
        // Update local state
        const index = STATE.projects.findIndex(p => p.id === projectId);
        if (index > -1) {
            STATE.projects[index] = { ...STATE.projects[index], ...updates };
            if (result.data) {
                STATE.projects[index] = result.data;
            }
        }
        
        // Update original data
=======
        // Update local state with all the updates
        const index = STATE.projects.findIndex(p => p.id === projectId);
        if (index > -1) {
            STATE.projects[index] = { ...STATE.projects[index], ...updates };
        }
        
        // Update original data to the new saved state
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
// =================== 👥 TEAM MEMBERS (Project Detail) =======
=======
// =================== 👥 TEAM MEMBERS ========================
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    const canRemove = STATE.isEditMode && API.isAdmin();
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
                class="remove-team-member-btn p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors ${canRemove ? '' : 'hidden'}"
=======
                class="remove-team-member-btn p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors ${STATE.isEditMode ? '' : 'hidden'}"
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    if (!API.isAdmin()) {
        showToast('Only admins can add team members', 'error');
        return;
    }
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
        
<<<<<<< HEAD
=======
        // Update display
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    if (!API.isAdmin()) {
        showToast('Only admins can remove team members', 'error');
        return;
    }
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
    if (!project) return;
    
    const teamIds = Util.splitIds(project.team_ids);
    const index = teamIds.indexOf(memberId);
    
    if (index > -1) {
        teamIds.splice(index, 1);
        project.team_ids = Util.joinIds(teamIds);
        
<<<<<<< HEAD
=======
        // Update display
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        renderProjectTeamMembers(project);
        populateTeamMemberSelector(project);
        
        STATE.hasUnsavedChanges = true;
    }
}

// ============================================================
<<<<<<< HEAD
// =================== 📁 FILES (Project Detail) ==============
=======
// =================== 📁 FILES ===============================
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    const canRemove = STATE.isEditMode && API.isAdmin();
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
                class="remove-file-btn p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors ml-2 ${canRemove ? '' : 'hidden'}"
=======
                class="remove-file-btn p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors ml-2 ${STATE.isEditMode ? '' : 'hidden'}"
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
async function addFile() {
    if (!API.canAddFiles(STATE.originalProjectData)) {
        showToast('You do not have permission to add files', 'error');
        return;
    }
    
=======
function addFile() {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    const fileName = DOM.fileNameInput.value.trim();
    const fileLink = DOM.fileLinkInput.value.trim();
    
    if (!fileName || !fileLink) {
        showToast('Please enter both file name and URL', 'error');
        return;
    }
    
    const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
    if (!project) return;
    
<<<<<<< HEAD
    // Add file locally
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    if (!API.isAdmin()) {
        showToast('Only admins can remove files', 'error');
        return;
    }
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
    if (!project) return;
    
    const files = Util.mapFilesToArray(project.file_links, project.file_names);
    
    if (index >= 0 && index < files.length) {
        files.splice(index, 1);
        
        const { links, names } = Util.mapArrayToFiles(files);
        project.file_links = links;
        project.file_names = names;
        
<<<<<<< HEAD
=======
        // Update display
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
 * Open project modal for create
 */
function openProjectModal() {
    if (!API.isAdmin()) {
        showToast('Only admins can create projects', 'error');
        return;
    }
    
    DOM.projectModalTitle.textContent = 'Create New Project';
    DOM.projectFormSubmitText.textContent = 'Create Project';
=======
 * Open project modal for create/edit
 * @param {string|null} projectId - Project ID for edit, null for create
 */
function openProjectModal(projectId = null) {
    const isEdit = !!projectId;
    const project = isEdit ? STATE.projects.find(p => p.id === projectId) : null;
    
    // Update modal title and button
    DOM.projectModalTitle.textContent = isEdit ? 'Edit Project' : 'Create New Project';
    DOM.projectFormSubmitText.textContent = isEdit ? 'Save Changes' : 'Create Project';
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    
    // Reset form
    DOM.projectForm.reset();
    DOM.dateValidationError.classList.add('hidden');
    
    // Reset modal state
    STATE.modalTeamIds = [];
    STATE.modalFiles = [];
    
<<<<<<< HEAD
    // Set defaults
    DOM.projectFormId.value = '';
    DOM.projectFormStartDate.value = Util.getToday();
    
    // Reset Quill
    if (STATE.quillEditor) {
        STATE.quillEditor.root.innerHTML = '';
    }
    
    // Reset hidden inputs
    DOM.projectFormTeamIds.value = '';
    DOM.projectFormFileLinks.value = '';
    DOM.projectFormFileNames.value = '';
    
    // Render empty lists
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    STATE.modalTeamIds = [];
    STATE.modalFiles = [];
    
    if (STATE.quillEditor) {
        STATE.quillEditor.root.innerHTML = '';
    }
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
}

/**
 * Submit project form
 * @param {Event} e
 */
async function submitProjectForm(e) {
    e.preventDefault();
    
<<<<<<< HEAD
    if (!API.isAdmin()) {
        showToast('Only admins can create projects', 'error');
        return;
    }
    
=======
    const isEdit = !!DOM.projectFormId.value;
    
    // Get values
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    const name = DOM.projectFormName.value.trim();
    const startDate = DOM.projectFormStartDate.value;
    const deadline = DOM.projectFormDeadline.value;
    
<<<<<<< HEAD
=======
    // Validate name
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    if (!name) {
        showToast('Project name is required', 'error');
        DOM.projectFormName.focus();
        return;
    }
    
<<<<<<< HEAD
=======
    // Validate dates
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    if (startDate && deadline && !Util.validateDateRange(startDate, deadline)) {
        DOM.dateValidationError.classList.remove('hidden');
        return;
    }
    DOM.dateValidationError.classList.add('hidden');
    
<<<<<<< HEAD
    // Build project data
    const teamIds = Util.joinIds(STATE.modalTeamIds);
    const filesData = Util.mapArrayToFiles(STATE.modalFiles);
    
    const projectData = {
=======
    // Get team members and files from modal state
    const teamIds = Util.joinIds(STATE.modalTeamIds);
    const filesData = Util.mapArrayToFiles(STATE.modalFiles);
    
    // Build project data
    const projectData = {
        id: isEdit ? DOM.projectFormId.value : Util.generateId('p'),
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        name: name,
        description: STATE.quillEditor ? STATE.quillEditor.root.innerHTML : '',
        team_ids: teamIds,
        file_links: filesData.links,
        file_names: filesData.names,
        status: DOM.projectFormStatus.value,
        start_date: startDate || Util.getToday(),
        deadline: deadline || '',
<<<<<<< HEAD
=======
        status_changed_at: '',
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        client_mood: DOM.projectFormMood.value,
        urgency: DOM.projectFormUrgency.value
    };
    
<<<<<<< HEAD
    // Show loading
    setProjectFormLoading(true);
    
    const result = await API.createProject(projectData);
    
    if (result.success) {
        // Add to local state
        const newProject = {
            id: result.id,
            ...projectData,
            status_changed_at: '',
            total_paused_ms: 0
        };
        STATE.projects.unshift(newProject);
        STATE.filteredProjects = [...STATE.projects];
        
        showToast('Project created!', 'success');
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        closeProjectModal();
        
        if (STATE.currentPage === 'dashboard') {
            renderDashboard();
        }
    } else {
<<<<<<< HEAD
        showToast(result.error || 'Failed to create project', 'error');
=======
        showToast(result.error || 'Failed to save project', 'error');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    DOM.projectFormSubmitText.textContent = loading ? 'Creating...' : 'Create Project';
=======
    DOM.projectFormSubmitText.textContent = loading 
        ? 'Saving...' 
        : (DOM.projectFormId.value ? 'Save Changes' : 'Create Project');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
        DOM.projectFormMembersList.innerHTML = '';
=======
        DOM.projectFormMembersList.classList.add('hidden');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        DOM.projectFormNoMembers.classList.remove('hidden');
        return;
    }
    
    DOM.projectFormNoMembers.classList.add('hidden');
<<<<<<< HEAD
    
    DOM.projectFormMembersList.innerHTML = teamMembers.map(member => `
        <div class="flex items-center justify-between p-2 bg-dark-800 rounded-lg border border-dark-600">
=======
    DOM.projectFormMembersList.classList.remove('hidden');
    
    DOM.projectFormMembersList.innerHTML = teamMembers.map(member => `
        <div class="flex items-center justify-between p-2 bg-dark-700 rounded-lg border border-dark-600">
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
        DOM.projectFormFilesList.innerHTML = '';
=======
        DOM.projectFormFilesList.classList.add('hidden');
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        DOM.projectFormNoFiles.classList.remove('hidden');
        return;
    }
    
    DOM.projectFormNoFiles.classList.add('hidden');
<<<<<<< HEAD
    
    DOM.projectFormFilesList.innerHTML = STATE.modalFiles.map((file, index) => `
        <div class="flex items-center justify-between p-2 bg-dark-800 rounded-lg border border-dark-600">
=======
    DOM.projectFormFilesList.classList.remove('hidden');
    
    DOM.projectFormFilesList.innerHTML = STATE.modalFiles.map((file, index) => `
        <div class="flex items-center justify-between p-2 bg-dark-700 rounded-lg border border-dark-600">
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    if (!API.isAdmin()) {
        showToast('Only admins can add members', 'error');
        return;
    }
    
    DOM.memberModalTitle.textContent = 'Add Team Member';
    DOM.memberFormSubmitText.textContent = 'Add Member';
    
    DOM.memberForm.reset();
    DOM.memberFormId.value = '';
    
=======
    DOM.memberModalTitle.textContent = 'Add Team Member';
    DOM.memberFormSubmitText.textContent = 'Add Member';
    
    // Reset form
    DOM.memberForm.reset();
    DOM.memberFormId.value = '';
    
    // Show modal
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    if (!API.isAdmin()) {
        showToast('Only admins can add members', 'error');
        return;
    }
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    const name = DOM.memberFormName.value.trim();
    
    if (!name) {
        showToast('Member name is required', 'error');
        DOM.memberFormName.focus();
        return;
    }
    
    const memberData = {
<<<<<<< HEAD
        name: name,
        email: DOM.memberFormEmail.value.trim(),
=======
        member_id: Util.generateId('m'),
        name: name,
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        role: DOM.memberFormRole.value.trim(),
        status: DOM.memberFormStatus.value,
        avatar_url: DOM.memberFormAvatar.value.trim()
    };
    
<<<<<<< HEAD
    setMemberFormLoading(true);
    
    const result = await API.createMember(memberData);
    
    if (result.success) {
        const newMember = {
            member_id: result.member_id,
            ...memberData
        };
        STATE.members.unshift(newMember);
=======
    // Show loading
    setMemberFormLoading(true);
    
    // Save via API
    const result = await API.saveMember(memberData);
    
    if (result.success) {
        STATE.members.unshift(memberData);
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        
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
<<<<<<< HEAD
    DOM.memberFormSubmitText.textContent = loading ? 'Adding...' : 'Add Member';
=======
    DOM.memberFormSubmitText.textContent = loading ? 'Saving...' : 'Add Member';
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    if (!API.isAdmin()) {
        showToast('Only admins can delete items', 'error');
        return;
    }
    
=======
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
            
<<<<<<< HEAD
=======
            // Close member popup if open
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
 * Cancel discard
=======
 * Cancel discard - keep editing
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
=======
    // Set icon and colors
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    const iconMap = {
        success: 'checkmark-circle-outline',
        error: 'alert-circle-outline',
        warning: 'warning-outline',
        info: 'information-circle-outline'
    };
    
    DOM.toastIcon.setAttribute('name', iconMap[type] || iconMap.success);
    
<<<<<<< HEAD
    DOM.toast.classList.remove('toast-success', 'toast-error', 'toast-warning', 'toast-info');
    DOM.toast.classList.add(`toast-${type}`);
    
=======
    // Reset classes
    DOM.toast.classList.remove('toast-success', 'toast-error', 'toast-warning', 'toast-info');
    DOM.toast.classList.add(`toast-${type}`);
    
    // Show toast
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    DOM.toast.classList.add('show');
    
    toastTimeout = setTimeout(() => {
        DOM.toast.classList.remove('show');
    }, 4000);
}

<<<<<<< HEAD
window.showToast = showToast;

// ============================================================
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
// =================== 🎧 EVENT LISTENERS =====================
// ============================================================

/**
 * Initialize all event listeners
 */
function initEventListeners() {
    // =================== AUTH ===================
<<<<<<< HEAD
    DOM.authForm.addEventListener('submit', handleLogin);
    
    DOM.togglePasswordBtn?.addEventListener('click', togglePasswordVisibility);
    
    DOM.authEmailInput.addEventListener('input', hideAuthError);
    DOM.authPasswordInput.addEventListener('input', hideAuthError);
    
    DOM.logoutBtn.addEventListener('click', handleLogout);
    
    DOM.sessionExpiredLoginBtn?.addEventListener('click', handleSessionExpiredLogin);
    
    // =================== NAVIGATION ===================
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (STATE.role !== 'client') {
                navigateTo(link.dataset.nav);
            }
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        });
    });
    
    // =================== REFRESH ===================
<<<<<<< HEAD
    DOM.refreshBtn?.addEventListener('click', async () => {
=======
    DOM.refreshBtn.addEventListener('click', async () => {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    DOM.searchInput?.addEventListener('input', Util.debounce(applyFilters, 300));
    DOM.statusFilter?.addEventListener('change', applyFilters);
    DOM.urgencyFilter?.addEventListener('change', applyFilters);
    
    DOM.addProjectBtn?.addEventListener('click', () => openProjectModal());
=======
    DOM.searchInput.addEventListener('input', Util.debounce(applyFilters, 300));
    DOM.statusFilter.addEventListener('change', applyFilters);
    DOM.urgencyFilter.addEventListener('change', applyFilters);
    
    DOM.addProjectBtn.addEventListener('click', () => openProjectModal());
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    
    document.querySelectorAll('.add-project-trigger').forEach(btn => {
        btn.addEventListener('click', () => openProjectModal());
    });
    
    // =================== MEMBERS ===================
<<<<<<< HEAD
    DOM.addMemberBtn?.addEventListener('click', openMemberModal);
=======
    DOM.addMemberBtn.addEventListener('click', openMemberModal);
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    
    document.querySelectorAll('.add-member-trigger').forEach(btn => {
        btn.addEventListener('click', openMemberModal);
    });
    
    // =================== PROJECT DETAIL ===================
<<<<<<< HEAD
    DOM.backToDashboardBtn?.addEventListener('click', () => {
=======
    DOM.backToDashboardBtn.addEventListener('click', () => {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
    
<<<<<<< HEAD
    DOM.editProjectBtn?.addEventListener('click', () => setProjectDetailEditMode());
    DOM.cancelEditBtn?.addEventListener('click', cancelEdit);
    DOM.saveProjectBtn?.addEventListener('click', saveProjectChanges);
    
    DOM.deleteProjectBtn?.addEventListener('click', () => {
=======
    DOM.editProjectBtn.addEventListener('click', () => setProjectDetailEditMode());
    DOM.cancelEditBtn.addEventListener('click', cancelEdit);
    DOM.saveProjectBtn.addEventListener('click', saveProjectChanges);
    
    DOM.deleteProjectBtn.addEventListener('click', () => {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        const project = STATE.projects.find(p => p.id === STATE.currentProjectId);
        if (project) {
            openDeleteModal('project', project.id, project.name);
        }
    });
    
    // Description expand
<<<<<<< HEAD
    DOM.descriptionDisplay?.addEventListener('click', openDescriptionModal);
    DOM.expandDescriptionBtn?.addEventListener('click', openDescriptionModal);
    
    // Track changes
=======
    DOM.descriptionDisplay.addEventListener('click', openDescriptionModal);
    DOM.expandDescriptionBtn?.addEventListener('click', openDescriptionModal);
    
    // Track changes for unsaved changes warning
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
    const trackChange = () => {
        if (STATE.isEditMode) {
            STATE.hasUnsavedChanges = checkForChanges();
        }
    };
    
<<<<<<< HEAD
    DOM.projectNameInput?.addEventListener('input', trackChange);
    DOM.projectStatusSelect?.addEventListener('change', trackChange);
    DOM.projectMoodSelect?.addEventListener('change', trackChange);
    DOM.projectStartDateInput?.addEventListener('change', trackChange);
    DOM.projectDeadlineInput?.addEventListener('change', trackChange);
    DOM.projectUrgencySelect?.addEventListener('change', trackChange);
    
    // =================== TEAM MEMBERS (Project Detail) ===================
    DOM.addTeamMemberBtn?.addEventListener('click', showTeamMemberSelector);
    DOM.confirmAddMember?.addEventListener('click', addTeamMember);
    DOM.cancelAddMember?.addEventListener('click', hideTeamMemberSelector);
    
    // =================== FILES (Project Detail) ===================
    DOM.addFileBtn?.addEventListener('click', showFileInput);
    DOM.confirmAddFile?.addEventListener('click', addFile);
    DOM.cancelAddFile?.addEventListener('click', hideFileInput);
    
    // =================== PROJECT MODAL ===================
    DOM.closeProjectModal?.addEventListener('click', closeProjectModal);
    DOM.projectModalOverlay?.addEventListener('click', closeProjectModal);
    DOM.projectForm?.addEventListener('submit', submitProjectForm);
    
    // Date validation
    DOM.projectFormStartDate?.addEventListener('change', () => {
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        const start = DOM.projectFormStartDate.value;
        const end = DOM.projectFormDeadline.value;
        if (start && end && !Util.validateDateRange(start, end)) {
            DOM.dateValidationError.classList.remove('hidden');
        } else {
            DOM.dateValidationError.classList.add('hidden');
        }
    });
    
<<<<<<< HEAD
    DOM.projectFormDeadline?.addEventListener('change', () => {
=======
    DOM.projectFormDeadline.addEventListener('change', () => {
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        const start = DOM.projectFormStartDate.value;
        const end = DOM.projectFormDeadline.value;
        if (start && end && !Util.validateDateRange(start, end)) {
            DOM.dateValidationError.classList.remove('hidden');
        } else {
            DOM.dateValidationError.classList.add('hidden');
        }
    });
    
<<<<<<< HEAD
    // =================== PROJECT MODAL - TEAM ===================
    DOM.projectFormAddMemberBtn?.addEventListener('click', showModalMemberSelector);
    DOM.projectFormConfirmAddMember?.addEventListener('click', addModalTeamMember);
    DOM.projectFormCancelAddMember?.addEventListener('click', hideModalMemberSelector);
    
    // =================== PROJECT MODAL - FILES ===================
    DOM.projectFormAddFileBtn?.addEventListener('click', showModalFileInput);
    DOM.projectFormConfirmAddFile?.addEventListener('click', addModalFile);
    DOM.projectFormCancelAddFile?.addEventListener('click', hideModalFileInput);
    
    // =================== MEMBER MODAL ===================
    DOM.closeMemberModal?.addEventListener('click', closeMemberModal);
    DOM.memberModalOverlay?.addEventListener('click', closeMemberModal);
    DOM.memberForm?.addEventListener('submit', submitMemberForm);
    
    // =================== MEMBER DETAIL POPUP ===================
    DOM.closeMemberDetailPopup?.addEventListener('click', closeMemberDetailPopup);
    DOM.memberDetailOverlay?.addEventListener('click', closeMemberDetailPopup);
    DOM.editMemberInPopupBtn?.addEventListener('click', enterMemberPopupEditMode);
    DOM.saveMemberPopupBtn?.addEventListener('click', saveMemberFromPopup);
    DOM.cancelMemberPopupEditBtn?.addEventListener('click', exitMemberPopupEditMode);
    
    DOM.deleteMemberInPopupBtn?.addEventListener('click', () => {
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
        const member = Util.getMemberById(STATE.currentMemberId, STATE.members);
        if (member) {
            openDeleteModal('member', member.member_id, member.name);
        }
    });
    
    // =================== DESCRIPTION MODAL ===================
<<<<<<< HEAD
    DOM.closeDescriptionModal?.addEventListener('click', closeDescriptionModal);
    DOM.descriptionModalOverlay?.addEventListener('click', closeDescriptionModal);
    
    // =================== DISCARD MODAL ===================
    DOM.cancelDiscardBtn?.addEventListener('click', cancelDiscard);
    DOM.confirmDiscardBtn?.addEventListener('click', confirmDiscard);
    DOM.discardModalOverlay?.addEventListener('click', cancelDiscard);
    
    // =================== DELETE MODAL ===================
    DOM.cancelDeleteBtn?.addEventListener('click', closeDeleteModal);
    DOM.confirmDeleteBtn?.addEventListener('click', confirmDelete);
    DOM.deleteModalOverlay?.addEventListener('click', closeDeleteModal);
    
    // =================== KEYBOARD SHORTCUTS ===================
    document.addEventListener('keydown', (e) => {
=======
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
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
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
<<<<<<< HEAD
    
    // =================== VISIBILITY CHANGE ===============
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            // Check session when tab becomes visible again
            checkSessionOnVisibility();
        }
    });
}

/**
 * Check session validity when tab becomes visible
 */
async function checkSessionOnVisibility() {
    if (!STATE.isAuthenticated) return;
    
    const authResult = await API.checkAuth();
    
    if (!authResult.isLoggedIn) {
        if (authResult.needsReauth) {
            showSessionExpiredModal();
        }
    }
}

// ============================================================
// =================== 🔐 SESSION MANAGEMENT ==================
// ============================================================

/**
 * Show session expired modal
 */
function showSessionExpiredModal() {
    DOM.sessionExpiredModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/**
 * Handle session expired - redirect to login
 */
function handleSessionExpired() {
    showSessionExpiredModal();
}

// Make handleSessionExpired globally available for API module
window.handleSessionExpired = handleSessionExpired;

/**
 * Session expired login button handler
 */
function initSessionExpiredHandler() {
    const sessionExpiredLoginBtn = document.getElementById('sessionExpiredLoginBtn');
    if (sessionExpiredLoginBtn) {
        sessionExpiredLoginBtn.addEventListener('click', () => {
            DOM.sessionExpiredModal.classList.add('hidden');
            document.body.style.overflow = '';
            logout();
        });
    }
}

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
            total_paused_ms: 0,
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
            total_paused_ms: 0,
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
            total_paused_ms: 172800000, // 2 days in ms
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
            total_paused_ms: 0,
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
            total_paused_ms: 0,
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
            email: 'alex@squidx.com',
            role: 'Lead Developer',
            avatar_url: 'https://i.pravatar.cc/150?u=alex',
            status: 'Available'
        },
        {
            member_id: 'demo_m2',
            name: 'Sarah Chen',
            email: 'sarah@squidx.com',
            role: 'UI/UX Designer',
            avatar_url: 'https://i.pravatar.cc/150?u=sarah',
            status: 'Busy'
        },
        {
            member_id: 'demo_m3',
            name: 'Mike Williams',
            email: 'mike@squidx.com',
            role: 'Project Manager',
            avatar_url: 'https://i.pravatar.cc/150?u=mike',
            status: 'Available'
        },
        {
            member_id: 'demo_m4',
            name: 'Emma Davis',
            email: '',
            role: 'Backend Developer',
            avatar_url: 'https://i.pravatar.cc/150?u=emma',
            status: 'On Leave'
        }
    ];
}

/**
 * Get demo user for testing
 * @returns {Object}
 */
function getDemoUser() {
    return {
        user_id: 'demo_admin',
        email: 'admin@demo.com',
        role: 'admin',
        linked_project_id: null,
        status: 'active'
    };
}

// ============================================================
// =================== 🧪 DEVELOPMENT HELPERS =================
// ============================================================

/**
 * Enable demo mode for testing without API
 */
function enableDemoMode() {
    console.log('[Demo] Enabling demo mode...');
    
    STATE.isDemoMode = true;
    STATE.projects = getDemoProjects();
    STATE.members = getDemoMembers();
    STATE.currentUser = getDemoUser();
    STATE.userRole = 'admin';
    STATE.isAuthenticated = true;
    
    STATE.filteredProjects = [...STATE.projects];
    
    showToast('Demo mode enabled', 'info');
    
    showMainApp();
}

/**
 * Log current state for debugging
 */
function debugState() {
    console.log('='.repeat(50));
    console.log('Current STATE:');
    console.log('='.repeat(50));
    console.log('isAuthenticated:', STATE.isAuthenticated);
    console.log('currentUser:', STATE.currentUser);
    console.log('userRole:', STATE.userRole);
    console.log('currentMember:', STATE.currentMember);
    console.log('currentPage:', STATE.currentPage);
    console.log('currentProjectId:', STATE.currentProjectId);
    console.log('isEditMode:', STATE.isEditMode);
    console.log('hasUnsavedChanges:', STATE.hasUnsavedChanges);
    console.log('projects:', STATE.projects.length);
    console.log('members:', STATE.members.length);
    console.log('filteredProjects:', STATE.filteredProjects.length);
    console.log('='.repeat(50));
    return STATE;
}

/**
 * Switch role for testing (development only)
 * @param {string} role - 'admin', 'member', or 'client'
 * @param {string} projectId - Project ID for client role
 */
function switchRole(role, projectId = null) {
    if (!['admin', 'member', 'client'].includes(role)) {
        console.error('Invalid role. Use: admin, member, or client');
        return;
    }
    
    STATE.userRole = role;
    STATE.currentUser = {
        ...STATE.currentUser,
        role: role,
        linked_project_id: role === 'client' ? (projectId || STATE.projects[0]?.id) : null
    };
    
    if (role === 'member' && STATE.members.length > 0) {
        STATE.currentMember = STATE.members[0];
    } else {
        STATE.currentMember = null;
    }
    
    console.log(`Switched to ${role} role`);
    
    // Apply role-based UI
    applyRoleBasedUI();
    
    // Reload data for role
    if (role === 'member' && STATE.currentMember) {
        STATE.filteredProjects = Util.getMemberProjects(STATE.currentMember.member_id, STATE.projects);
    } else if (role === 'client' && STATE.currentUser.linked_project_id) {
        STATE.filteredProjects = STATE.projects.filter(p => p.id === STATE.currentUser.linked_project_id);
    } else {
        STATE.filteredProjects = [...STATE.projects];
    }
    
    // Re-render current page
    if (STATE.currentPage === 'dashboard') {
        renderDashboard();
    } else if (STATE.currentPage === 'members') {
        renderMembers();
    } else if (STATE.currentPage === 'projectDetail') {
        renderProjectDetail(STATE.currentProjectId);
    }
    
    showToast(`Switched to ${Util.getRoleDisplayName(role)} view`, 'info');
}

/**
 * Run diagnostics
 */
async function runDiagnostics() {
    console.log('Running diagnostics...');
    const results = await API.runDiagnostics();
    console.log('Diagnostics results:', results);
    return results;
}

// Make debug functions globally available
window.debugState = debugState;
window.switchRole = switchRole;
window.enableDemoMode = enableDemoMode;
window.runDiagnostics = runDiagnostics;

=======
}

>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
// ============================================================
// =================== 🏁 STARTUP =============================
// ============================================================

<<<<<<< HEAD
/**
 * Initialize the application on DOM ready
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('[SquidX] Initializing application...');
    console.log('[SquidX] Version: 4.0 (RBAC)');
    
    // Initialize DOM references
    initDOMReferences();
    
    // Initialize session expired handler
    initSessionExpiredHandler();
    
    // Initialize event listeners
    initEventListeners();
    
    // Check authentication status
    checkAuth();
});

/**
 * Handle errors globally
 */
window.addEventListener('error', (e) => {
    console.error('[SquidX] Uncaught error:', e.error);
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', (e) => {
    console.error('[SquidX] Unhandled promise rejection:', e.reason);
});

// ============================================================
// =================== 📤 EXPORTS =============================
// ============================================================

// Export functions that might be needed globally
window.SquidX = {
    // State
    getState: () => STATE,
    
    // Navigation
    navigateTo,
    
    // Modals
    openProjectModal,
    closeProjectModal,
    openMemberModal,
    closeMemberModal,
    openMemberDetailPopup,
    closeMemberDetailPopup,
    
    // Toast
    showToast,
    
    // Data
    loadAllData,
    refreshData: async () => {
        await loadAllData();
        if (STATE.currentPage === 'dashboard') {
            renderDashboard();
        } else if (STATE.currentPage === 'members') {
            renderMembers();
        } else if (STATE.currentPage === 'projectDetail') {
            renderProjectDetail(STATE.currentProjectId);
        }
        showToast('Data refreshed!', 'success');
    },
    
    // Auth
    logout,
    getCurrentUser: () => STATE.currentUser,
    getCurrentRole: () => STATE.userRole,
    isAdmin: () => STATE.userRole === 'admin',
    isMember: () => STATE.userRole === 'member',
    isClient: () => STATE.userRole === 'client',
    
    // Debug
    debug: debugState,
    switchRole,
    enableDemoMode,
    runDiagnostics,
    
    // Version
    version: '4.0.0'
};

console.log('[SquidX] Application module loaded. Access via window.SquidX');
=======
document.addEventListener('DOMContentLoaded', () => {
    initDOMReferences();
    initEventListeners();
    checkAuth();
});
>>>>>>> 8d3928d04fbc12b9829bc58a80ea3e11c782bfcd
