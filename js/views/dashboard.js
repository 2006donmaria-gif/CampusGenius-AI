/* ==========================================================================
   Screen 6: Main Dashboard Component
   ========================================================================== */

function renderDashboardPage() {
  const { user, notes, assignments } = window.appStore.state;
  const cloudStatus = window.firebaseManager.getCloudStatus();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <!-- Welcome Header Banner -->
      <div class="glass-card" style="background: linear-gradient(135deg, rgba(27, 53, 84, 0.9) 0%, rgba(15, 29, 48, 0.95) 100%); border-color: rgba(192, 230, 253, 0.3); padding: 2rem; position: relative; overflow: hidden;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem; position: relative; z-index: 2;">
          <div>
            <span class="badge badge-cyan" style="margin-bottom: 0.6rem;">Cloud Sync Active • Firebase & AWS S3</span>
            <h1 style="font-size: 2.2rem; color: var(--text-primary); margin-bottom: 0.3rem;">Welcome back, ${user.name}! 👋</h1>
            <p style="color: var(--c-ice-blue); font-size: 1rem;">${user.college} • Ready to supercharge your study session?</p>
          </div>

          <div style="display: flex; gap: 0.75rem;">
            <button class="btn btn-primary" onclick="window.appStore.setView('upload')">
              <i data-lucide="upload-cloud"></i> Upload New Note
            </button>
            <button class="btn btn-secondary" onclick="window.appStore.setView('qa')">
              <i data-lucide="bot"></i> Ask AI Assistant
            </button>
          </div>
        </div>
      </div>

      <!-- Quick Action Feature Cards -->
      <div>
        <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="sparkles" style="color: var(--c-cyan-light);"></i> AI Study Suite Quick Tools
        </h3>
        
        <div class="grid-4">
          <div class="glass-card glass-card-interactive" onclick="window.appStore.setView('upload')">
            <div style="color: var(--c-cyan-light); margin-bottom: 0.75rem;"><i data-lucide="file-up" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-size: 1.1rem; color: var(--text-primary);">Upload Notes</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">PDF, DOCX, TXT cloud storage</p>
          </div>

          <div class="glass-card glass-card-interactive" onclick="window.appStore.setView('summary')">
            <div style="color: var(--c-ice-blue); margin-bottom: 0.75rem;"><i data-lucide="wand2" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-size: 1.1rem; color: var(--text-primary);">AI Summarize</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">Key points, formulas, dates</p>
          </div>

          <div class="glass-card glass-card-interactive" onclick="window.appStore.setView('qa')">
            <div style="color: #60a5fa; margin-bottom: 0.75rem;"><i data-lucide="message-square-code" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-size: 1.1rem; color: var(--text-primary);">Ask AI</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">Document context search Q&A</p>
          </div>

          <div class="glass-card glass-card-interactive" onclick="window.appStore.setView('quiz')">
            <div style="color: #38bdf8; margin-bottom: 0.75rem;"><i data-lucide="brain-circuit" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-size: 1.1rem; color: var(--text-primary);">Quiz Generator</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">MCQs, Fill-blanks, T/F tests</p>
          </div>

          <div class="glass-card glass-card-interactive" onclick="window.appStore.setView('planner')">
            <div style="color: #818cf8; margin-bottom: 0.75rem;"><i data-lucide="calendar-range" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-size: 1.1rem; color: var(--text-primary);">Study Planner</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">Timetable & revision plan</p>
          </div>

          <div class="glass-card glass-card-interactive" onclick="window.appStore.setView('assignments')">
            <div style="color: #a78bfa; margin-bottom: 0.75rem;"><i data-lucide="check-square" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-size: 1.1rem; color: var(--text-primary);">Assignments</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">Deadline reminders & tags</p>
          </div>

          <div class="glass-card glass-card-interactive" onclick="window.appStore.setView('progress')">
            <div style="color: #c084fc; margin-bottom: 0.75rem;"><i data-lucide="bar-chart-3" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-size: 1.1rem; color: var(--text-primary);">Progress</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">Study analytics & scores</p>
          </div>

          <div class="glass-card glass-card-interactive" onclick="window.appStore.setView('settings')">
            <div style="color: var(--c-cyan-light); margin-bottom: 0.75rem;"><i data-lucide="sliders" style="width: 28px; height: 28px;"></i></div>
            <h4 style="font-size: 1.1rem; color: var(--text-primary);">Settings & API</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;">Gemini key & cloud config</p>
          </div>
        </div>
      </div>

      <!-- Overview Stats & Recent Notes -->
      <div class="grid-3" style="grid-template-columns: 2fr 1fr;">
        <!-- Recent Uploaded Notes -->
        <div class="glass-card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
            <h3 style="font-size: 1.2rem; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem;">
              <i data-lucide="folder-open" style="color: var(--c-ice-blue);"></i> Recent Study Documents
            </h3>
            <button class="btn btn-outline" style="padding: 0.35rem 0.8rem; font-size: 0.85rem;" onclick="window.appStore.setView('upload')">
              View All (${notes.length})
            </button>
          </div>

          <div style="display: flex; flex-direction: column; gap: 0.8rem;">
            ${notes.map(note => `
              <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.9rem; background: rgba(11, 23, 40, 0.6); border: 1px solid var(--border-color); border-radius: 12px;">
                <div style="display: flex; align-items: center; gap: 0.85rem;">
                  <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(91, 134, 182, 0.25); display: flex; align-items: center; justify-content: center; color: var(--c-cyan-light);">
                    <i data-lucide="file-text"></i>
                  </div>
                  <div>
                    <h5 style="font-size: 0.95rem; color: var(--text-primary); font-weight: 600;">${note.name}</h5>
                    <p style="font-size: 0.8rem; color: var(--text-muted);">${note.size} • Uploaded ${note.date} • ${note.pages} Pages</p>
                  </div>
                </div>

                <div style="display: flex; gap: 0.4rem;">
                  <button class="btn btn-secondary" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;" onclick="window.appStore.setSelectedNote('${note.id}'); window.appStore.setView('summary');">
                    <i data-lucide="sparkles"></i> Summarize
                  </button>
                  <button class="btn btn-outline" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;" onclick="window.appStore.setSelectedNote('${note.id}'); window.appStore.setView('qa');">
                    <i data-lucide="bot"></i> Ask AI
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Progress Summary Widget -->
        <div class="glass-card" style="display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <h3 style="font-size: 1.2rem; color: var(--text-primary); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
              <i data-lucide="trophy" style="color: var(--c-cyan-light);"></i> Study Progress
            </h3>

            <div style="margin-bottom: 1.5rem;">
              <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.4rem;">
                <span style="color: var(--text-secondary);">Weekly Goal (18/25 hrs)</span>
                <span style="color: var(--c-cyan-light); font-weight: 700;">72%</span>
              </div>
              <div style="width: 100%; height: 8px; background: rgba(11, 23, 40, 0.8); border-radius: 10px; overflow: hidden; border: 1px solid var(--border-color);">
                <div style="width: 72%; height: 100%; background: linear-gradient(90deg, var(--c-steel-blue), var(--c-cyan-light));"></div>
              </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.8rem;">
              <div style="display: flex; justify-content: space-between; padding: 0.6rem 0; border-bottom: 1px dashed var(--border-color); font-size: 0.9rem;">
                <span style="color: var(--text-muted);">Quiz Average Score</span>
                <span style="color: #6ee7b7; font-weight: 700;">88% Accuracy</span>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 0.6rem 0; border-bottom: 1px dashed var(--border-color); font-size: 0.9rem;">
                <span style="color: var(--text-muted);">Upcoming Assignments</span>
                <span style="color: #fde047; font-weight: 700;">${assignments.filter(a => !a.completed).length} Pending</span>
              </div>
              <div style="display: flex; justify-content: space-between; padding: 0.6rem 0; font-size: 0.9rem;">
                <span style="color: var(--text-muted);">Firebase Storage</span>
                <span style="color: var(--c-cyan-light); font-weight: 600;">${cloudStatus.storageUsed} / ${cloudStatus.storageMax}</span>
              </div>
            </div>
          </div>

          <button class="btn btn-outline" style="width: 100%; margin-top: 1.5rem;" onclick="window.appStore.setView('progress')">
            Open Full Analytics <i data-lucide="arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}
