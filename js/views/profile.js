/* ==========================================================================
   Screen 14: User Profile Page Component
   ========================================================================== */

let isEditingProfile = false;

function renderUserProfilePage() {
  const { user } = window.appStore.state;

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem; max-width: 900px; margin: 0 auto;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h1 class="title-gradient" style="font-size: 2rem;">Student Profile</h1>
          <p style="color: var(--text-secondary);">Manage your personal academic identity and credentials</p>
        </div>

        <button class="btn btn-danger" onclick="window.appStore.toggleLogoutModal(true)">
          <i data-lucide="log-out"></i> Logout
        </button>
      </div>

      <!-- Profile Header Card -->
      <div class="glass-card" style="display: flex; align-items: center; gap: 2rem; flex-wrap: wrap; padding: 2.5rem;">
        <div style="position: relative;">
          <img src="${user.avatar}" alt="${user.name}" style="width: 110px; height: 110px; border-radius: 50%; object-fit: cover; border: 3px solid var(--c-cyan-light); box-shadow: 0 0 20px rgba(192, 230, 253, 0.4);" />
          <div style="position: absolute; bottom: 0; right: 0; width: 32px; height: 32px; border-radius: 50%; background: var(--c-steel-blue); display: flex; align-items: center; justify-content: center; color: #fff; cursor: pointer; border: 2px solid var(--c-navy-dark);" onclick="alert('Avatar upload option!')">
            <i data-lucide="camera" style="width: 16px;"></i>
          </div>
        </div>

        <div style="flex: 1;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
              <h2 style="font-size: 1.8rem; color: var(--text-primary); margin-bottom: 0.2rem;">${user.name}</h2>
              <p style="color: var(--c-cyan-light); font-size: 1.05rem; font-weight: 500;">${user.college}</p>
            </div>
            <span class="badge badge-cyan">Active Student</span>
          </div>

          <div style="display: flex; gap: 1.5rem; margin-top: 1.2rem; font-size: 0.9rem; color: var(--text-muted); flex-wrap: wrap;">
            <span><i data-lucide="mail" style="width: 14px; display: inline;"></i> ${user.email}</span>
            <span><i data-lucide="calendar" style="width: 14px; display: inline;"></i> Member since ${user.joinedDate}</span>
          </div>
        </div>
      </div>

      <!-- Profile Details Form / View -->
      <div class="glass-card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
          <h3 style="font-size: 1.25rem; color: var(--text-primary);">Account Information</h3>
          <button class="btn btn-secondary" onclick="isEditingProfile = !isEditingProfile; window.appStore.notify();">
            <i data-lucide="${isEditingProfile ? 'check' : 'edit'}"></i> ${isEditingProfile ? 'Done Editing' : 'Edit Profile'}
          </button>
        </div>

        <form onsubmit="handleSaveProfile(event)">
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" id="profName" class="form-input" value="${user.name}" ${!isEditingProfile ? 'disabled' : ''} />
            </div>

            <div class="form-group">
              <label class="form-label">College / University</label>
              <input type="text" id="profCollege" class="form-input" value="${user.college}" ${!isEditingProfile ? 'disabled' : ''} />
            </div>

            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" id="profEmail" class="form-input" value="${user.email}" ${!isEditingProfile ? 'disabled' : ''} />
            </div>

            <div class="form-group">
              <label class="form-label">Academic Track</label>
              <input type="text" class="form-input" value="Computer Science & Engineering" ${!isEditingProfile ? 'disabled' : ''} />
            </div>
          </div>

          ${isEditingProfile ? `
            <button type="submit" class="btn btn-primary" style="margin-top: 1rem;">
              Save Profile Changes <i data-lucide="save"></i>
            </button>
          ` : ''}
        </form>
      </div>

      <!-- Password Change Section -->
      <div class="glass-card">
        <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.2rem;">Security & Password</h3>

        <form onsubmit="alert('Password updated successfully!'); event.preventDefault();">
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Current Password</label>
              <input type="password" class="form-input" placeholder="••••••••" required />
            </div>
            <div class="form-group">
              <label class="form-label">New Password</label>
              <input type="password" class="form-input" placeholder="At least 6 characters" required />
            </div>
          </div>

          <button type="submit" class="btn btn-outline" style="margin-top: 0.5rem;">
            Update Password <i data-lucide="key"></i>
          </button>
        </form>
      </div>
    </div>
  `;
}

function handleSaveProfile(e) {
  e.preventDefault();
  const name = document.getElementById('profName').value;
  const college = document.getElementById('profCollege').value;
  const email = document.getElementById('profEmail').value;

  window.appStore.state.user.name = name;
  window.appStore.state.user.college = college;
  window.appStore.state.user.email = email;
  window.appStore.save(STORAGE_KEYS.USER, window.appStore.state.user);

  isEditingProfile = false;
  window.appStore.notify();
  alert('Profile updated!');
}
