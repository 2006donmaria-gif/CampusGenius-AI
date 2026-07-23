/* ==========================================================================
   Screen 13: Progress Tracker Component
   ========================================================================== */

function renderProgressTrackerPage() {
  const { quizzes } = window.appStore.state;

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h1 class="title-gradient" style="font-size: 2rem;">Student Progress & AI Analytics</h1>
          <p style="color: var(--text-secondary);">Real-time tracking of study hours, quiz accuracy, topic mastery, and Gemini AI queries</p>
        </div>
      </div>

      <!-- Top Summary Metrics Grid -->
      <div class="grid-4">
        <div class="glass-card" style="text-align: center;">
          <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.3rem;">Total Study Hours</div>
          <div style="font-size: 2.2rem; font-weight: 800; color: var(--c-cyan-light);">48.5 hrs</div>
          <span class="badge badge-cyan" style="margin-top: 0.4rem;">+12% this week</span>
        </div>

        <div class="glass-card" style="text-align: center;">
          <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.3rem;">Quiz Accuracy Avg</div>
          <div style="font-size: 2.2rem; font-weight: 800; color: #6ee7b7;">86%</div>
          <span class="badge badge-ice" style="margin-top: 0.4rem;">Top 5% student score</span>
        </div>

        <div class="glass-card" style="text-align: center;">
          <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.3rem;">Mastered Topics</div>
          <div style="font-size: 2.2rem; font-weight: 800; color: #60a5fa;">16 / 20</div>
          <span class="badge badge-cyan" style="margin-top: 0.4rem;">80% Completion</span>
        </div>

        <div class="glass-card" style="text-align: center;">
          <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.3rem;">Gemini AI Usage</div>
          <div style="font-size: 2.2rem; font-weight: 800; color: #fde047;">142 queries</div>
          <span class="badge badge-ice" style="margin-top: 0.4rem;">Cloud Synced</span>
        </div>
      </div>

      <!-- Chart Visualizations -->
      <div class="grid-2">
        <!-- Weekly Study Hours Bar Visualizer -->
        <div class="glass-card">
          <h3 style="font-size: 1.2rem; color: var(--text-primary); margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem;">
            <i data-lucide="bar-chart-3" style="color: var(--c-cyan-light);"></i> Weekly Study Hours Breakdown
          </h3>

          <div style="display: flex; align-items: flex-end; justify-content: space-between; height: 180px; padding: 0 1rem 1rem; border-bottom: 1px solid var(--border-color);">
            ${[
              { day: 'Mon', hrs: 6 },
              { day: 'Tue', hrs: 8 },
              { day: 'Wed', hrs: 5 },
              { day: 'Thu', hrs: 7 },
              { day: 'Fri', hrs: 9 },
              { day: 'Sat', hrs: 4 },
              { day: 'Sun', hrs: 6 }
            ].map(item => `
              <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; flex: 1;">
                <span style="font-size: 0.8rem; color: var(--c-cyan-light); font-weight: 600;">${item.hrs}h</span>
                <div style="width: 28px; height: ${item.hrs * 18}px; background: linear-gradient(180deg, var(--c-cyan-light), var(--c-steel-blue)); border-radius: 6px 6px 0 0;"></div>
                <span style="font-size: 0.85rem; color: var(--text-muted);">${item.day}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Recent Quiz Accuracy History -->
        <div class="glass-card">
          <h3 style="font-size: 1.2rem; color: var(--text-primary); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
            <i data-lucide="award" style="color: #6ee7b7;"></i> Recent Quiz Performance History
          </h3>

          <div style="display: flex; flex-direction: column; gap: 0.8rem;">
            ${(quizzes.length > 0 ? quizzes : [
              { date: '2026-07-22', score: '5/5', percentage: 100 },
              { date: '2026-07-20', score: '4/5', percentage: 80 },
              { date: '2026-07-18', score: '4/5', percentage: 80 }
            ]).map(q => `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.8rem 1rem; background: rgba(11, 23, 40, 0.5); border-radius: 10px; border: 1px solid var(--border-color);">
                <div>
                  <div style="font-weight: 600; color: var(--text-primary); font-size: 0.95rem;">Cloud & AI Quiz</div>
                  <div style="font-size: 0.8rem; color: var(--text-muted);">${q.date}</div>
                </div>
                <div style="display: flex; align-items: center; gap: 0.8rem;">
                  <span style="font-size: 1rem; font-weight: 700; color: var(--c-cyan-light);">${q.score}</span>
                  <span class="badge ${q.percentage >= 80 ? 'badge-cyan' : 'badge-ice'}">${q.percentage}%</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}
