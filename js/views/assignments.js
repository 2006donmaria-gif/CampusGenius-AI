/* ==========================================================================
   Screen 12: Assignment Reminder Component
   ========================================================================== */

function renderAssignmentReminderPage() {
  const { assignments } = window.appStore.state;

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h1 class="title-gradient" style="font-size: 2rem;">Assignment Reminders & Deadlines</h1>
          <p style="color: var(--text-secondary);">Track upcoming coursework, set priority alerts, and never miss a submission deadline</p>
        </div>
      </div>

      <!-- Add New Assignment Form -->
      <div class="glass-card">
        <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="plus-circle" style="color: var(--c-cyan-light);"></i> Add New Assignment
        </h3>

        <form onsubmit="handleAddAssignment(event)">
          <div class="grid-4">
            <div class="form-group">
              <label class="form-label">Subject</label>
              <input type="text" id="asgSubject" class="form-input" placeholder="e.g. Cloud Computing" required />
            </div>

            <div class="form-group">
              <label class="form-label">Assignment Title</label>
              <input type="text" id="asgTitle" class="form-input" placeholder="e.g. AWS S3 Architecture Report" required />
            </div>

            <div class="form-group">
              <label class="form-label">Due Date</label>
              <input type="date" id="asgDueDate" class="form-input" value="2026-07-30" required />
            </div>

            <div class="form-group">
              <label class="form-label">Priority Tag</label>
              <select id="asgPriority" class="form-select">
                <option value="High">🔴 High Priority</option>
                <option value="Medium" selected>🟡 Medium Priority</option>
                <option value="Low">🟢 Low Priority</option>
              </select>
            </div>
          </div>

          <button type="submit" class="btn btn-primary" style="padding: 0.8rem 2rem;">
            <i data-lucide="bell"></i> Set Assignment Reminder
          </button>
        </form>
      </div>

      <!-- Assignments List -->
      <div class="glass-card">
        <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="check-square" style="color: var(--c-ice-blue);"></i> Upcoming Coursework (${assignments.length})
        </h3>

        <div style="display: flex; flex-direction: column; gap: 0.9rem;">
          ${assignments.map(asg => {
            const badgeClass = asg.priority === 'High' ? 'badge-high' : asg.priority === 'Medium' ? 'badge-med' : 'badge-low';
            return `
              <div style="display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.25rem; background: ${asg.completed ? 'rgba(11, 23, 40, 0.4)' : 'rgba(11, 23, 40, 0.7)'}; border: 1px solid var(--border-color); border-radius: 14px; opacity: ${asg.completed ? '0.6' : '1'};">
                <div style="display: flex; align-items: center; gap: 1rem;">
                  <input type="checkbox" ${asg.completed ? 'checked' : ''} onchange="window.appStore.toggleAssignment('${asg.id}')" style="width: 20px; height: 20px; accent-color: var(--c-cyan-light); cursor: pointer;" />
                  <div>
                    <div style="display: flex; items-center; gap: 0.6rem;">
                      <span class="badge ${badgeClass}">${asg.priority}</span>
                      <span style="font-size: 0.85rem; color: var(--c-ice-blue); font-weight: 600;">${asg.subject}</span>
                    </div>
                    <h4 style="font-size: 1.1rem; color: var(--text-primary); margin-top: 0.2rem; ${asg.completed ? 'text-decoration: line-through;' : ''}">${asg.title}</h4>
                  </div>
                </div>

                <div style="display: flex; align-items: center; gap: 1.5rem;">
                  <div style="text-align: right;">
                    <div style="font-size: 0.85rem; color: var(--text-muted);">Due Date</div>
                    <div style="font-size: 0.95rem; color: ${asg.completed ? 'var(--text-muted)' : 'var(--c-cyan-light)'}; font-weight: 700;">
                      <i data-lucide="clock" style="width: 14px; display: inline;"></i> ${asg.dueDate}
                    </div>
                  </div>

                  <span class="badge ${asg.completed ? 'badge-cyan' : 'badge-ice'}">
                    ${asg.completed ? 'Completed' : 'Upcoming'}
                  </span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function handleAddAssignment(e) {
  e.preventDefault();
  const subject = document.getElementById('asgSubject').value;
  const title = document.getElementById('asgTitle').value;
  const dueDate = document.getElementById('asgDueDate').value;
  const priority = document.getElementById('asgPriority').value;

  window.appStore.addAssignment({
    id: 'asg-' + Date.now(),
    subject,
    title,
    dueDate,
    priority,
    completed: false
  });
}
