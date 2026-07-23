/* ==========================================================================
   Screen 10: Quiz Generator Component
   ========================================================================== */

let activeQuiz = null; // Generated quiz questions
let quizAnswers = {}; // User's selected answers
let quizSubmitted = false;
let isGeneratingQuiz = false;

function renderQuizGeneratorPage() {
  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h1 class="title-gradient" style="font-size: 2rem;">AI Quiz Generator & Evaluator</h1>
          <p style="color: var(--text-secondary);">Test your knowledge with auto-generated MCQs, Fill-in-blanks & True/False questions</p>
        </div>
      </div>

      <!-- Quiz Generation Config Box -->
      <div class="glass-card">
        <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="sliders" style="color: var(--c-cyan-light);"></i> Customize Test Parameters
        </h3>

        <div class="grid-3" style="margin-bottom: 1.5rem;">
          <div class="form-group">
            <label class="form-label">Subject Topic</label>
            <select id="quizSubject" class="form-select">
              <option value="Cloud Computing Architecture">Cloud Computing Architecture</option>
              <option value="Artificial Intelligence & LLMs">Artificial Intelligence & LLMs</option>
              <option value="Database Systems & Firestore">Database Systems & Firestore</option>
              <option value="Data Structures & Algorithms">Data Structures & Algorithms</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Difficulty Level</label>
            <select id="quizDifficulty" class="form-select">
              <option value="Easy">Easy (Fundamentals)</option>
              <option value="Medium" selected>Medium (Standard Exam Level)</option>
              <option value="Hard">Hard (Advanced Challenge)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Number of Questions</label>
            <select id="quizNum" class="form-select">
              <option value="3">3 Questions (Quick Quiz)</option>
              <option value="5" selected>5 Questions (Standard)</option>
              <option value="10">10 Questions (Full Test)</option>
            </select>
          </div>
        </div>

        <button class="btn btn-primary" onclick="triggerGenerateQuiz()" style="padding: 0.85rem 2rem;" ${isGeneratingQuiz ? 'disabled' : ''}>
          ${isGeneratingQuiz ? '<div class="loading-spinner" style="width: 20px; height: 20px; border-width: 2px;"></div> Generating AI Quiz...' : '<i data-lucide="brain-circuit"></i> Generate AI Quiz'}
        </button>
      </div>

      <!-- Active Quiz Runner Container -->
      ${renderQuizRunnerSection()}
    </div>
  `;
}

function renderQuizRunnerSection() {
  if (isGeneratingQuiz) {
    return `
      <div class="glass-card" style="text-align: center; padding: 4rem 2rem;">
        <div class="loading-spinner" style="margin: 0 auto 1.5rem;"></div>
        <h3 style="color: var(--c-cyan-light); font-size: 1.3rem;">Gemini AI is generating custom questions...</h3>
        <p style="color: var(--text-muted);">Formulating MCQs, Fill-in-blanks, and True/False items based on curriculum</p>
      </div>
    `;
  }

  if (!activeQuiz) {
    return `
      <div class="glass-card" style="text-align: center; padding: 3rem 2rem;">
        <i data-lucide="help-circle" style="width: 48px; height: 48px; color: var(--c-slate-blue); margin-bottom: 1rem;"></i>
        <h3 style="color: var(--text-primary); font-size: 1.2rem;">No Active Quiz</h3>
        <p style="color: var(--text-muted); font-size: 0.95rem;">Select your desired topic parameters above and click "Generate AI Quiz" to start testing!</p>
      </div>
    `;
  }

  if (quizSubmitted) {
    // Score Calculation
    let score = 0;
    activeQuiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correct) score++;
    });
    const percentage = Math.round((score / activeQuiz.length) * 100);

    return `
      <div class="glass-card">
        <div style="text-align: center; margin-bottom: 2rem; padding: 1.5rem; background: rgba(11, 23, 40, 0.6); border-radius: 16px; border: 1px solid var(--border-color);">
          <span class="badge ${percentage >= 80 ? 'badge-cyan' : percentage >= 60 ? 'badge-ice' : 'badge-high'}" style="font-size: 1rem; padding: 0.4rem 1.2rem; margin-bottom: 0.8rem;">
            Quiz Result: ${score} / ${activeQuiz.length} Correct (${percentage}%)
          </span>
          <h2 style="font-size: 2.2rem; color: var(--text-primary); margin-top: 0.4rem;">
            ${percentage >= 80 ? '🎉 Excellent Performance!' : percentage >= 60 ? '👍 Good Job!' : '📚 Keep Reviewing!'}
          </h2>
          <p style="color: var(--text-muted); font-size: 0.95rem;">Score added to your Progress Tracker</p>
        </div>

        <h3 style="font-size: 1.3rem; color: var(--text-primary); margin-bottom: 1.2rem;">Detailed Answer Breakdown</h3>
        
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          ${activeQuiz.map((q, idx) => {
            const isCorrect = quizAnswers[idx] === q.correct;
            return `
              <div style="padding: 1.25rem; background: rgba(11, 23, 40, 0.5); border: 1px solid ${isCorrect ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}; border-radius: 14px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
                  <h4 style="font-size: 1.05rem; color: var(--text-primary);">Q${idx + 1}: ${q.question}</h4>
                  <span class="badge ${isCorrect ? 'badge-low' : 'badge-high'}">
                    ${isCorrect ? '✓ Correct' : '✕ Incorrect'}
                  </span>
                </div>

                <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.6rem;">
                  Your answer: <strong>${q.options[quizAnswers[idx]] || 'Not Answered'}</strong>
                </div>
                <div style="font-size: 0.9rem; color: #6ee7b7; margin-bottom: 0.6rem;">
                  Correct answer: <strong>${q.options[q.correct]}</strong>
                </div>
                <div style="font-size: 0.85rem; color: var(--text-muted); background: rgba(91, 134, 182, 0.15); padding: 0.6rem 0.8rem; border-radius: 8px;">
                  💡 <strong>Explanation:</strong> ${q.explanation}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <button class="btn btn-primary" onclick="activeQuiz = null; quizSubmitted = false; quizAnswers = {}; window.appStore.notify();" style="margin-top: 1.5rem;">
          Take Another Quiz <i data-lucide="rotate-ccw"></i>
        </button>
      </div>
    `;
  }

  return `
    <div class="glass-card">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
        <h3 style="font-size: 1.3rem; color: var(--text-primary);">Active Quiz (${activeQuiz.length} Questions)</h3>
        <span class="badge badge-cyan"><i data-lucide="clock" style="width: 14px;"></i> Time Limit: 10 mins</span>
      </div>

      <div style="display: flex; flex-direction: column; gap: 2rem;">
        ${activeQuiz.map((q, qIdx) => `
          <div style="padding: 1.5rem; background: rgba(11, 23, 40, 0.5); border: 1px solid var(--border-color); border-radius: 14px;">
            <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.8rem;">
              <span class="badge badge-ice">${q.type.toUpperCase().replace('_', ' ')}</span>
              <h4 style="font-size: 1.1rem; color: var(--text-primary);">Question ${qIdx + 1}: ${q.question}</h4>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.6rem; margin-top: 1rem;">
              ${q.options.map((opt, optIdx) => `
                <label style="display: flex; align-items: center; gap: 0.8rem; padding: 0.8rem 1rem; background: ${quizAnswers[qIdx] === optIdx ? 'rgba(91, 134, 182, 0.35)' : 'rgba(11, 23, 40, 0.8)'}; border: 1px solid ${quizAnswers[qIdx] === optIdx ? 'var(--c-ice-blue)' : 'var(--border-color)'}; border-radius: 10px; cursor: pointer; transition: all 0.2s;">
                  <input type="radio" name="question_${qIdx}" value="${optIdx}" ${quizAnswers[qIdx] === optIdx ? 'checked' : ''} onchange="quizAnswers[${qIdx}] = ${optIdx}; window.appStore.notify();" style="accent-color: var(--c-cyan-light);" />
                  <span style="font-size: 0.95rem; color: var(--text-primary);">${opt}</span>
                </label>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <button class="btn btn-primary" onclick="submitQuizTest()" style="margin-top: 2rem; padding: 0.9rem 2.5rem; width: 100%; font-size: 1.1rem;">
        Submit Quiz & View Score <i data-lucide="check-circle"></i>
      </button>
    </div>
  `;
}

async function triggerGenerateQuiz() {
  const subj = document.getElementById('quizSubject')?.value || 'Cloud Computing';
  const diff = document.getElementById('quizDifficulty')?.value || 'Medium';
  const num = parseInt(document.getElementById('quizNum')?.value || '5');

  isGeneratingQuiz = true;
  quizSubmitted = false;
  quizAnswers = {};
  window.appStore.notify();

  activeQuiz = await window.geminiService.generateQuiz(subj, diff, num);

  isGeneratingQuiz = false;
  window.appStore.notify();
}

function submitQuizTest() {
  quizSubmitted = true;
  let score = 0;
  activeQuiz.forEach((q, idx) => {
    if (quizAnswers[idx] === q.correct) score++;
  });

  window.appStore.saveQuizResult({
    id: 'quiz-' + Date.now(),
    date: new Date().toISOString().split('T')[0],
    score: `${score}/${activeQuiz.length}`,
    percentage: Math.round((score / activeQuiz.length) * 100)
  });

  window.appStore.notify();
}
