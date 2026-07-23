/* ==========================================================================
   Screen 2: Welcome / Landing Page Component
   ========================================================================== */

function renderLandingPage() {
  const features = [
    { icon: 'file-text', title: 'AI Note Summarizer', desc: 'Instantly condense 50-page PDFs into key points, formulas, dates, and definitions.' },
    { icon: 'message-square', title: 'AI Document Q&A', desc: 'Chat directly with your study materials. Ask questions and get instant precise answers.' },
    { icon: 'help-circle', title: 'Quiz Generator', desc: 'Auto-generate MCQs, Fill-in-the-blanks, and True/False tests to master any topic.' },
    { icon: 'calendar', title: 'AI Study Planner', desc: 'Smart timetable generation tailored to your exam dates and weekly study hours.' },
    { icon: 'bell', title: 'Assignment Reminders', desc: 'Keep track of deadlines, priority tags, and get automated reminder alerts.' },
    { icon: 'cloud', title: 'Cloud Sync', desc: 'Seamlessly store your notes and progress in Firebase Firestore & AWS S3 cloud storage.' }
  ];

  return `
    <div style="min-height: 100vh; background: var(--bg-primary);">
      <!-- Header Bar -->
      <nav class="top-navbar">
        <div class="brand-container" onclick="window.appStore.setView('splash')">
          <svg class="brand-logo-svg" viewBox="0 0 100 100" fill="none">
            <path d="M50 15L85 32L50 50L15 32L50 15Z" fill="#5b86b6" stroke="#c0e6fd" stroke-width="3"/>
            <path d="M30 42V65C30 72 70 72 70 65V42" stroke="#80aad3" stroke-width="4"/>
          </svg>
          <span class="brand-name title-gradient">CampusGenius AI</span>
        </div>
        <div class="nav-actions">
          <button class="btn btn-outline" onclick="window.appStore.setView('login')">Login</button>
          <button class="btn btn-primary" onclick="window.appStore.setView('signup')">Sign Up Free</button>
        </div>
      </nav>

      <!-- Hero Section -->
      <section style="padding: 8rem 2rem 4rem; text-align: center; max-width: 1100px; margin: 0 auto;">
        <span class="badge badge-cyan" style="margin-bottom: 1rem; padding: 0.4rem 1.2rem; font-size: 0.9rem;">
          ⭐ Rated #1 Smart Student AI Assistant
        </span>
        <h1 class="title-gradient" style="font-size: 3.5rem; line-height: 1.15; margin-bottom: 1.5rem;">
          Transform Your Notes Into High Scores With Generative AI
        </h1>
        <p style="font-size: 1.2rem; color: var(--text-secondary); max-width: 800px; margin: 0 auto 2.5rem;">
          CampusGenius AI combines Google Gemini LLMs and cloud infrastructure to summarize notes, answer document questions, generate quizzes, and build custom study timetables in seconds.
        </p>

        <div style="display: flex; gap: 1.2rem; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary" onclick="window.appStore.setView('signup')" style="font-size: 1.1rem; padding: 0.9rem 2rem;">
            Create Free Account <i data-lucide="sparkles"></i>
          </button>
          <button class="btn btn-secondary" onclick="window.appStore.setView('login')" style="font-size: 1.1rem; padding: 0.9rem 2rem;">
            Student Login <i data-lucide="log-in"></i>
          </button>
        </div>
      </section>

      <!-- Feature Grid -->
      <section style="padding: 4rem 2rem 6rem; max-width: 1200px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 3rem;">
          <h2 style="font-size: 2.2rem; color: var(--text-primary);">Everything You Need To Excel Academically</h2>
          <p style="color: var(--text-muted); font-size: 1.05rem;">Engineered specifically for university and college students</p>
        </div>

        <div class="grid-3">
          ${features.map(f => `
            <div class="glass-card glass-card-interactive" onclick="window.appStore.setView('login')">
              <div style="width: 50px; height: 50px; border-radius: 12px; background: rgba(91, 134, 182, 0.25); display: flex; align-items: center; justify-content: center; color: var(--c-cyan-light); margin-bottom: 1.2rem; border: 1px solid var(--border-color);">
                <i data-lucide="${f.icon}" style="width: 26px; height: 26px;"></i>
              </div>
              <h3 style="font-size: 1.3rem; color: var(--text-primary); margin-bottom: 0.6rem;">${f.title}</h3>
              <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.5;">${f.desc}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Footer Banner -->
      <footer style="padding: 2rem; border-top: 1px solid var(--border-color); text-align: center; color: var(--text-muted); font-size: 0.9rem;">
        CampusGenius AI © 2026 • Powered by Gemini AI & Firebase Cloud Storage • Learn Smarter, Achieve More
      </footer>
    </div>
  `;
}
