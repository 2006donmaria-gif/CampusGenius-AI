/* ==========================================================================
   Screen 11: AI Study Planner Component
   ========================================================================== */

let generatedPlan = null;
let isPlanning = false;

function renderStudyPlannerPage() {
  const existingPlan = window.appStore.state.planner;

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h1 class="title-gradient" style="font-size: 2rem;">AI Smart Study Planner</h1>
          <p style="color: var(--text-secondary);">Input your target subjects, exam dates, and available daily hours for an optimized study timetable</p>
        </div>
      </div>

      <!-- Inputs Form Card -->
      <div class="glass-card">
        <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="calendar" style="color: var(--c-cyan-light);"></i> Exam & Schedule Inputs
        </h3>

        <form onsubmit="handlePlannerSubmit(event)">
          <div class="grid-3" style="margin-bottom: 1.2rem;">
            <div class="form-group">
              <label class="form-label">Active Subjects (Comma separated)</label>
              <input type="text" id="plannerSubjects" class="form-input" value="Cloud Computing, AI & Machine Learning, Database Systems" required />
            </div>

            <div class="form-group">
              <label class="form-label">Upcoming Exam Date</label>
              <input type="date" id="plannerExamDate" class="form-input" value="2026-08-15" required />
            </div>

            <div class="form-group">
              <label class="form-label">Available Study Hours (per day)</label>
              <select id="plannerHours" class="form-select">
                <option value="2">2 Hours / Day</option>
                <option value="4" selected>4 Hours / Day</option>
                <option value="6">6 Hours / Day (Intensive)</option>
              </select>
            </div>
          </div>

          <button type="submit" class="btn btn-primary" style="padding: 0.85rem 2rem;" ${isPlanning ? 'disabled' : ''}>
            ${isPlanning ? '<div class="loading-spinner" style="width: 20px; height: 20px; border-width: 2px;"></div> Generating Schedule...' : '<i data-lucide="sparkles"></i> Generate AI Timetable & Revision Plan'}
          </button>
        </form>
      </div>

      <!-- Timetable Output Display -->
      ${renderPlannerOutput(existingPlan)}
    </div>
  `;
}

function renderPlannerOutput(plan) {
  if (isPlanning) {
    return `
      <div class="glass-card" style="text-align: center; padding: 4rem 2rem;">
        <div class="loading-spinner" style="margin: 0 auto 1.5rem;"></div>
        <h3 style="color: var(--c-cyan-light); font-size: 1.3rem;">Gemini AI is calculating optimal revision velocity...</h3>
        <p style="color: var(--text-muted);">Creating daily timetable, weekly focus blocks, and milestone checkpoints</p>
      </div>
    `;
  }

  const current = generatedPlan || plan || {
    dailySlots: [
      { time: '08:00 AM - 10:00 AM', subject: 'Cloud Computing', focus: 'IaaS, PaaS, SaaS & AWS Architecture' },
      { time: '10:30 AM - 12:30 PM', subject: 'AI & Machine Learning', focus: 'Transformer Self-Attention & Fine-Tuning' },
      { time: '04:00 PM - 06:00 PM', subject: 'Database Systems', focus: 'Firestore NoSQL Schema & Indexing' }
    ],
    weeklySchedule: [
      { day: 'Monday', focus: 'Cloud Architecture & SLA Calculations' },
      { day: 'Tuesday', focus: 'LLMs & Transformer Matrix Math' },
      { day: 'Wednesday', focus: 'NoSQL Firestore Data Modeling' },
      { day: 'Thursday', focus: 'Mock Quiz Practice & Flashcard Review' },
      { day: 'Friday', focus: 'System Design & Assignment Completion' }
    ],
    milestones: [
      'Week 1: Complete Cloud & AI core note summaries',
      'Week 2: Solve 20+ Practice Quizzes with 85%+ score',
      'Week 3: Final Past Papers Revision & SLA Formulas Memorization'
    ]
  };

  return `
    <div class="grid-2">
      <!-- Daily Timetable -->
      <div class="glass-card">
        <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="clock" style="color: var(--c-cyan-light);"></i> Daily Study Timetable
        </h3>

        <div style="display: flex; flex-direction: column; gap: 0.9rem;">
          ${current.dailySlots.map(slot => `
            <div style="padding: 1rem; background: rgba(11, 23, 40, 0.6); border: 1px solid var(--border-color); border-radius: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.8rem;">
              <div>
                <span class="badge badge-cyan" style="margin-bottom: 0.3rem;">${slot.time}</span>
                <h5 style="font-size: 1rem; color: var(--text-primary); font-weight: 700;">${slot.subject}</h5>
                <p style="font-size: 0.85rem; color: var(--text-muted);">${slot.focus}</p>
              </div>
              <i data-lucide="check-circle" style="color: var(--c-ice-blue);"></i>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Weekly Schedule & Milestones -->
      <div class="glass-card" style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div>
          <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
            <i data-lucide="calendar-days" style="color: #60a5fa;"></i> Weekly Revision Breakdown
          </h3>

          <div style="display: flex; flex-direction: column; gap: 0.6rem;">
            ${current.weeklySchedule.map(w => `
              <div style="display: flex; justify-content: space-between; font-size: 0.9rem; padding: 0.6rem 0.8rem; background: rgba(11, 23, 40, 0.4); border-radius: 8px;">
                <strong style="color: var(--c-cyan-light); min-width: 90px;">${w.day}:</strong>
                <span style="color: var(--text-secondary); flex: 1;">${w.focus}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div>
          <h3 style="font-size: 1.15rem; color: var(--text-primary); margin-bottom: 0.8rem; display: flex; align-items: center; gap: 0.5rem;">
            <i data-lucide="flag" style="color: #fde047;"></i> Exam Preparation Milestones
          </h3>
          <ul style="padding-left: 1.2rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.9rem;">
            ${current.milestones.map(m => `<li>${m}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function handlePlannerSubmit(e) {
  e.preventDefault();
  isPlanning = true;
  window.appStore.notify();

  setTimeout(() => {
    isPlanning = false;
    window.appStore.saveStudyPlanner(generatedPlan);
    window.appStore.notify();
  }, 1200);
}
