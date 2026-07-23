/* ==========================================================================
   Screens 3, 4, 5: Auth Suite (Login, Signup, Forgot Password)
   ========================================================================== */

function renderLoginPage() {
  return `
    <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at top right, #1b3554 0%, #000f22 100%); padding: 2rem;">
      <div class="glass-card" style="width: 100%; max-width: 440px; padding: 2.5rem;">
        <div style="text-align: center; margin-bottom: 2rem;">
          <div class="brand-container" onclick="window.appStore.setView('landing')" style="justify-content: center; margin-bottom: 1rem;">
            <svg class="brand-logo-svg" viewBox="0 0 100 100" fill="none">
              <path d="M50 15L85 32L50 50L15 32L50 15Z" fill="#5b86b6" stroke="#c0e6fd" stroke-width="3"/>
              <path d="M30 42V65C30 72 70 72 70 65V42" stroke="#80aad3" stroke-width="4"/>
            </svg>
            <span class="brand-name title-gradient" style="font-size: 1.6rem;">CampusGenius AI</span>
          </div>
          <h2 style="font-size: 1.5rem; color: var(--text-primary);">Student Login</h2>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Welcome back! Access your smart AI workspace</p>
        </div>

        <form id="loginForm" onsubmit="handleLoginSubmit(event)">
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" id="loginEmail" class="form-input" placeholder="student@university.edu" required />
            <span class="error-text" id="loginEmailErr"></span>
          </div>

          <div class="form-group">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <label class="form-label">Password</label>
              <a href="#" onclick="window.appStore.setView('forgot-password'); return false;" style="font-size: 0.8rem; color: var(--c-cyan-light); text-decoration: none;">Forgot password?</a>
            </div>
            <input type="password" id="loginPassword" class="form-input" placeholder="••••••••" required />
            <span class="error-text" id="loginPasswordErr"></span>
          </div>

          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 0.5rem; padding: 0.85rem;">
            Sign In to Dashboard <i data-lucide="arrow-right"></i>
          </button>
        </form>

        <div style="display: flex; align-items: center; margin: 1.5rem 0; color: var(--text-muted); font-size: 0.85rem;">
          <div style="flex: 1; height: 1px; background: var(--border-color);"></div>
          <span style="padding: 0 0.75rem;">OR</span>
          <div style="flex: 1; height: 1px; background: var(--border-color);"></div>
        </div>

        <button class="btn btn-google" onclick="window.appStore.login('google.student@university.edu', 'googlepass')" style="width: 100%;">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
          Continue with Google
        </button>

        <p style="text-align: center; margin-top: 1.75rem; font-size: 0.9rem; color: var(--text-secondary);">
          Don't have an account? 
          <a href="#" onclick="window.appStore.setView('signup'); return false;" style="color: var(--c-cyan-light); font-weight: 700; text-decoration: none;">Create account</a>
        </p>
      </div>
    </div>
  `;
}

function renderSignupPage() {
  return `
    <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at top left, #1b3554 0%, #000f22 100%); padding: 2rem;">
      <div class="glass-card" style="width: 100%; max-width: 480px; padding: 2.5rem;">
        <div style="text-align: center; margin-bottom: 1.5rem;">
          <h2 class="title-gradient" style="font-size: 1.8rem;">Create Student Account</h2>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Join thousands of students learning smarter with AI</p>
        </div>

        <form id="signupForm" onsubmit="handleSignupSubmit(event)">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" id="signupName" class="form-input" placeholder="Alex Johnson" required />
          </div>

          <div class="form-group">
            <label class="form-label">College / University Name</label>
            <input type="text" id="signupCollege" class="form-input" placeholder="Stanford University" required />
          </div>

          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" id="signupEmail" class="form-input" placeholder="alex@stanford.edu" required />
          </div>

          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" id="signupPassword" class="form-input" placeholder="At least 6 characters" required />
          </div>

          <div class="form-group">
            <label class="form-label">Confirm Password</label>
            <input type="password" id="signupConfirm" class="form-input" placeholder="Repeat password" required />
            <span class="error-text" id="signupPassErr"></span>
          </div>

          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 0.5rem; padding: 0.85rem;">
            Sign Up & Sync to Firebase <i data-lucide="cloud"></i>
          </button>
        </form>

        <p style="text-align: center; margin-top: 1.5rem; font-size: 0.9rem; color: var(--text-secondary);">
          Already have an account? 
          <a href="#" onclick="window.appStore.setView('login'); return false;" style="color: var(--c-cyan-light); font-weight: 700; text-decoration: none;">Login here</a>
        </p>
      </div>
    </div>
  `;
}

function renderForgotPasswordPage() {
  return `
    <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at center, #1b3554 0%, #000f22 100%); padding: 2rem;">
      <div class="glass-card" style="width: 100%; max-width: 420px; padding: 2.5rem;">
        <div style="text-align: center; margin-bottom: 1.5rem;">
          <h2 style="font-size: 1.6rem; color: var(--text-primary);">Reset Your Password</h2>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Enter your email to receive a password reset link</p>
        </div>

        <form id="forgotForm" onsubmit="handleForgotSubmit(event)">
          <div class="form-group">
            <label class="form-label">Registered Email Address</label>
            <input type="email" id="forgotEmail" class="form-input" placeholder="student@university.edu" required />
          </div>

          <div id="forgotAlert" style="display: none; padding: 0.8rem; border-radius: 8px; background: rgba(16, 185, 129, 0.2); border: 1px solid #10b981; color: #6ee7b7; font-size: 0.85rem; margin-bottom: 1rem;">
            Reset link has been sent to your email address! Check your inbox.
          </div>

          <button type="submit" class="btn btn-primary" style="width: 100%; padding: 0.85rem;">
            Send Reset Link <i data-lucide="mail"></i>
          </button>
        </form>

        <p style="text-align: center; margin-top: 1.5rem; font-size: 0.9rem;">
          <a href="#" onclick="window.appStore.setView('login'); return false;" style="color: var(--c-cyan-light); text-decoration: none;">← Back to Login</a>
        </p>
      </div>
    </div>
  `;
}

// Handlers
function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPassword').value;
  const emailErr = document.getElementById('loginEmailErr');
  const passErr = document.getElementById('loginPasswordErr');

  emailErr.innerText = '';
  passErr.innerText = '';

  if (!email.includes('@')) {
    emailErr.innerText = 'Please enter a valid student email address.';
    return;
  }
  if (pass.length < 4) {
    passErr.innerText = 'Password must be at least 4 characters long.';
    return;
  }

  window.appStore.login(email, pass);
}

function handleSignupSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('signupName').value;
  const college = document.getElementById('signupCollege').value;
  const email = document.getElementById('signupEmail').value;
  const pass = document.getElementById('signupPassword').value;
  const confirm = document.getElementById('signupConfirm').value;
  const passErr = document.getElementById('signupPassErr');

  if (pass !== confirm) {
    passErr.innerText = 'Passwords do not match!';
    return;
  }

  window.appStore.signup({ name, college, email, pass });
}

function handleForgotSubmit(e) {
  e.preventDefault();
  document.getElementById('forgotAlert').style.display = 'block';
}
