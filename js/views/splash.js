/* ==========================================================================
   Screen 1: Splash Screen Component
   ========================================================================== */

function renderSplashScreen() {
  return `
    <div style="min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; background: radial-gradient(circle at center, #1b3554 0%, #000f22 100%); text-align: center; padding: 2rem;">
      <div style="position: relative; margin-bottom: 2rem; animation: pulseGlow 3s infinite ease-in-out;">
        <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="45" stroke="#3f6593" stroke-width="2" stroke-dasharray="6 6"/>
          <path d="M50 15L85 32L50 50L15 32L50 15Z" fill="url(#grad1)" stroke="#c0e6fd" stroke-width="2"/>
          <path d="M30 42V65C30 72 70 72 70 65V42" stroke="#80aad3" stroke-width="3" stroke-linecap="round"/>
          <circle cx="50" cy="50" r="10" fill="#c0e6fd"/>
          <defs>
            <linearGradient id="grad1" x1="15" y1="15" x2="85" y2="50" gradientUnits="userSpaceOnUse">
              <stop stop-color="#5b86b6"/>
              <stop offset="1" stop-color="#1b3554"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      <h1 class="title-gradient" style="font-size: 3.2rem; margin-bottom: 0.5rem; letter-spacing: -1px;">CampusGenius AI</h1>
      <p style="color: var(--c-cyan-light); font-size: 1.25rem; font-weight: 500; margin-bottom: 2rem; opacity: 0.9;">
        Learn Smarter, Achieve More
      </p>

      <!-- Animated Progress Loader -->
      <div style="width: 280px; height: 6px; background: rgba(63, 101, 147, 0.4); border-radius: 10px; overflow: hidden; margin-bottom: 2.5rem; border: 1px solid rgba(128, 170, 211, 0.3);">
        <div style="width: 100%; height: 100%; background: linear-gradient(90deg, #5b86b6, #c0e6fd); animation: splashLoad 2.2s ease-in-out infinite;"></div>
      </div>

      <button class="btn btn-primary" onclick="window.appStore.setView('landing')" style="font-size: 1.1rem; padding: 0.9rem 2.5rem; border-radius: 50px;">
        Get Started <i data-lucide="arrow-right"></i>
      </button>

      <style>
        @keyframes splashLoad {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
      </style>
    </div>
  `;
}
