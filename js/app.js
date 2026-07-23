/* ==========================================================================
   CampusGenius AI - Main Application Controller & Shell
   ========================================================================== */

function renderAppShell() {
  const { currentView, user } = window.appStore.state;

  // Views that don't need app sidebar/navbar header shell
  if (['splash', 'landing', 'login', 'signup', 'forgot-password'].includes(currentView)) {
    switch (currentView) {
      case 'splash': return renderSplashScreen();
      case 'landing': return renderLandingPage();
      case 'login': return renderLoginPage();
      case 'signup': return renderSignupPage();
      case 'forgot-password': return renderForgotPasswordPage();
      default: return renderLandingPage();
    }
  }

  // Dashboard & Authenticated Views Shell
  return `
    <div class="app-container">
      <!-- Top Navigation Bar -->
      <nav class="top-navbar">
        <div class="brand-container" onclick="window.appStore.setView('dashboard')">
          <svg class="brand-logo-svg" viewBox="0 0 100 100" fill="none">
            <path d="M50 15L85 32L50 50L15 32L50 15Z" fill="#5b86b6" stroke="#c0e6fd" stroke-width="3"/>
            <path d="M30 42V65C30 72 70 72 70 65V42" stroke="#80aad3" stroke-width="4"/>
          </svg>
          <span class="brand-name title-gradient">CampusGenius AI</span>
        </div>

        <div class="nav-actions">
          <button class="btn btn-outline btn-icon" title="Toggle Theme" onclick="toggleQuickTheme()">
            <i data-lucide="${window.appStore.state.settings.theme === 'dark' ? 'sun' : 'moon'}"></i>
          </button>

          <div style="display: flex; align-items: center; gap: 0.75rem; cursor: pointer; padding: 0.3rem 0.6rem; border-radius: 30px; background: rgba(91, 134, 182, 0.2);" onclick="window.appStore.setView('profile')">
            <img src="${user.avatar}" alt="${user.name}" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;" />
            <span style="font-size: 0.9rem; font-weight: 600; color: var(--text-primary);">${user.name.split(' ')[0]}</span>
          </div>
        </div>
      </nav>

      <!-- Main Layout with Sidebar -->
      <div class="main-layout">
        <aside class="app-sidebar">
          <ul class="sidebar-menu">
            <li class="sidebar-item ${currentView === 'dashboard' ? 'active' : ''}" onclick="window.appStore.setView('dashboard')">
              <i data-lucide="layout-dashboard" class="icon"></i> Dashboard
            </li>
            <li class="sidebar-item ${currentView === 'upload' ? 'active' : ''}" onclick="window.appStore.setView('upload')">
              <i data-lucide="upload-cloud" class="icon"></i> Upload Notes
            </li>
            <li class="sidebar-item ${currentView === 'summary' ? 'active' : ''}" onclick="window.appStore.setView('summary')">
              <i data-lucide="sparkles" class="icon"></i> AI Summarizer
            </li>
            <li class="sidebar-item ${currentView === 'qa' ? 'active' : ''}" onclick="window.appStore.setView('qa')">
              <i data-lucide="message-square-code" class="icon"></i> Document Q&A
            </li>
            <li class="sidebar-item ${currentView === 'quiz' ? 'active' : ''}" onclick="window.appStore.setView('quiz')">
              <i data-lucide="brain-circuit" class="icon"></i> Quiz Generator
            </li>
            <li class="sidebar-item ${currentView === 'planner' ? 'active' : ''}" onclick="window.appStore.setView('planner')">
              <i data-lucide="calendar-range" class="icon"></i> Study Planner
            </li>
            <li class="sidebar-item ${currentView === 'assignments' ? 'active' : ''}" onclick="window.appStore.setView('assignments')">
              <i data-lucide="check-square" class="icon"></i> Assignments
            </li>
            <li class="sidebar-item ${currentView === 'progress' ? 'active' : ''}" onclick="window.appStore.setView('progress')">
              <i data-lucide="bar-chart-3" class="icon"></i> Progress Analytics
            </li>

            <div style="height: 1px; background: var(--border-color); margin: 0.8rem 0;"></div>

            <li class="sidebar-item ${currentView === 'profile' ? 'active' : ''}" onclick="window.appStore.setView('profile')">
              <i data-lucide="user" class="icon"></i> Profile
            </li>
            <li class="sidebar-item ${currentView === 'settings' ? 'active' : ''}" onclick="window.appStore.setView('settings')">
              <i data-lucide="settings" class="icon"></i> Settings
            </li>
            <li class="sidebar-item" style="color: #f87171;" onclick="window.appStore.toggleLogoutModal(true)">
              <i data-lucide="log-out" class="icon"></i> Logout
            </li>
          </ul>
        </aside>

        <!-- Main Content Area -->
        <main class="content-area">
          ${renderCurrentView(currentView)}
        </main>
      </div>

      <!-- Logout Modal -->
      ${renderLogoutModal()}
    </div>
  `;
}

function renderCurrentView(view) {
  switch (view) {
    case 'dashboard': return renderDashboardPage();
    case 'upload': return renderUploadNotesPage();
    case 'summary': return renderAISummaryPage();
    case 'qa': return renderAIQAPage();
    case 'quiz': return renderQuizGeneratorPage();
    case 'planner': return renderStudyPlannerPage();
    case 'assignments': return renderAssignmentReminderPage();
    case 'progress': return renderProgressTrackerPage();
    case 'profile': return renderUserProfilePage();
    case 'settings': return renderSettingsPage();
    default: return renderDashboardPage();
  }
}

function toggleQuickTheme() {
  const current = window.appStore.state.settings.theme;
  const next = current === 'dark' ? 'light' : 'dark';
  window.appStore.updateSettings({ theme: next });
}

// App Initialization & Reactive Render Cycle
function initApp() {
  const root = document.getElementById('root');

  function render() {
    root.innerHTML = renderAppShell();
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  window.appStore.subscribe(render);
  render();
}

document.addEventListener('DOMContentLoaded', initApp);
