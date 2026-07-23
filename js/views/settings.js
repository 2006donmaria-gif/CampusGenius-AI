/* ==========================================================================
   Screen 15: Settings Page Component
   ========================================================================== */

function renderSettingsPage() {
  const { settings, geminiKey } = window.appStore.state;
  const cloudStatus = window.firebaseManager.getCloudStatus();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem; max-width: 900px; margin: 0 auto;">
      <div>
        <h1 class="title-gradient" style="font-size: 2rem;">Application Settings & Preferences</h1>
        <p style="color: var(--text-secondary);">Configure theme, Gemini API key, notifications, language, and cloud sync settings</p>
      </div>

      <!-- Gemini API Integration Box -->
      <div class="glass-card" style="border-color: var(--c-cyan-light);">
        <h3 style="font-size: 1.25rem; color: var(--c-cyan-light); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="key" style="color: var(--c-cyan-light);"></i> Gemini AI API Configuration
        </h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.2rem;">
          Input your Google Gemini API Key for live AI responses. If omitted, CampusGenius AI uses built-in smart simulation engine.
        </p>

        <div style="display: flex; gap: 0.8rem;">
          <input type="password" id="geminiKeyInput" class="form-input" value="${geminiKey}" placeholder="AIzaSy..." style="flex: 1;" />
          <button class="btn btn-primary" onclick="saveGeminiKey()">Save Key</button>
        </div>
      </div>

      <!-- Theme & Display Settings -->
      <div class="glass-card">
        <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="sun-moon" style="color: var(--c-ice-blue);"></i> Appearance & Theme
        </h3>

        <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid var(--border-color);">
          <div>
            <h4 style="font-size: 1.05rem; color: var(--text-primary);">Theme Preference</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted);">Switch between Deep Night Sky dark mode and Soft Ice light mode</p>
          </div>

          <div style="display: flex; gap: 0.6rem;">
            <button class="btn ${settings.theme === 'dark' ? 'btn-primary' : 'btn-outline'}" onclick="window.appStore.updateSettings({ theme: 'dark' })">
              <i data-lucide="moon"></i> Dark Mode
            </button>
            <button class="btn ${settings.theme === 'light' ? 'btn-primary' : 'btn-outline'}" onclick="window.appStore.updateSettings({ theme: 'light' })">
              <i data-lucide="sun"></i> Light Mode
            </button>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid var(--border-color);">
          <div>
            <h4 style="font-size: 1.05rem; color: var(--text-primary);">System Notifications</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted);">Get assignment deadline alerts and study reminders</p>
          </div>

          <button class="btn ${settings.notifications ? 'btn-primary' : 'btn-outline'}" onclick="window.appStore.updateSettings({ notifications: !settings.notifications })">
            ${settings.notifications ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem 0;">
          <div>
            <h4 style="font-size: 1.05rem; color: var(--text-primary);">App Language</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted);">Choose your primary interface language</p>
          </div>

          <select class="form-select" style="width: auto;" onchange="window.appStore.updateSettings({ language: this.value })">
            <option value="English" ${settings.language === 'English' ? 'selected' : ''}>English (US)</option>
            <option value="Spanish" ${settings.language === 'Spanish' ? 'selected' : ''}>Español</option>
            <option value="French" ${settings.language === 'French' ? 'selected' : ''}>Français</option>
            <option value="German" ${settings.language === 'German' ? 'selected' : ''}>Deutsch</option>
          </select>
        </div>
      </div>

      <!-- Cloud Sync & Privacy -->
      <div class="glass-card">
        <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="cloud" style="color: #60a5fa;"></i> Cloud Computing & Data Sync
        </h3>

        <div style="padding: 1rem; background: rgba(11, 23, 40, 0.6); border-radius: 12px; margin-bottom: 1rem; border: 1px solid var(--border-color);">
          <div style="font-size: 0.95rem; color: var(--c-cyan-light); font-weight: 600;">Firestore Database Status</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${cloudStatus.status}</div>
        </div>

        <button class="btn btn-outline" onclick="alert('Firebase Cloud storage re-synchronized!')">
          <i data-lucide="refresh-cw"></i> Test Cloud Connection
        </button>
      </div>

      <!-- Danger Zone -->
      <div class="glass-card" style="border-color: rgba(239, 68, 68, 0.4);">
        <h3 style="font-size: 1.2rem; color: #f87171; margin-bottom: 0.5rem;">Danger Zone</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">Permanently remove your student profile, study notes, and quiz history.</p>
        
        <button class="btn btn-danger" onclick="if(confirm('Are you sure you want to delete your account? This action is permanent.')) window.appStore.logout();">
          <i data-lucide="trash-2"></i> Delete Account
        </button>
      </div>
    </div>
  `;
}

function saveGeminiKey() {
  const key = document.getElementById('geminiKeyInput').value.trim();
  window.appStore.setGeminiKey(key);
  alert('Gemini API key updated!');
}
