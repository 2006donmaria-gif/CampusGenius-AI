/* ==========================================================================
   Screen 16: Logout Confirmation Modal Component
   ========================================================================== */

function renderLogoutModal() {
  const { showLogoutModal } = window.appStore.state;
  if (!showLogoutModal) return '';

  return `
    <div class="modal-overlay" onclick="window.appStore.toggleLogoutModal(false)">
      <div class="modal-content" onclick="event.stopPropagation()">
        <div style="text-align: center; margin-bottom: 1.5rem;">
          <div style="width: 60px; height: 60px; border-radius: 50%; background: rgba(239, 68, 68, 0.2); display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; color: #f87171; border: 1px solid rgba(239, 68, 68, 0.4);">
            <i data-lucide="log-out" style="width: 30px; height: 30px;"></i>
          </div>
          <h3 style="font-size: 1.5rem; color: var(--text-primary); margin-bottom: 0.5rem;">Logout Confirmation</h3>
          <p style="color: var(--text-muted); font-size: 0.95rem;">Are you sure you want to logout from CampusGenius AI?</p>
        </div>

        <div style="display: flex; gap: 1rem; justify-content: center;">
          <button class="btn btn-outline" style="flex: 1; padding: 0.8rem;" onclick="window.appStore.toggleLogoutModal(false)">
            No, Cancel
          </button>
          <button class="btn btn-danger" style="flex: 1; padding: 0.8rem;" onclick="window.appStore.logout()">
            Yes, Logout
          </button>
        </div>
      </div>
    </div>
  `;
}
