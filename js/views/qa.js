/* ==========================================================================
   Screen 9: AI Question Answering Component
   ========================================================================== */

let qaMessages = [
  {
    sender: 'ai',
    text: 'Hello! I am your CampusGenius AI document assistant. Select any of your uploaded notes and ask me anything about the content.',
    time: 'Just now'
  }
];

let isThinkingQA = false;

function renderAIQAPage() {
  const { notes, selectedNoteId } = window.appStore.state;
  const activeNote = notes.find(n => n.id === selectedNoteId) || notes[0];

  return `
    <div style="display: flex; flex-direction: column; gap: 1.5rem; height: calc(100vh - 120px);">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h1 class="title-gradient" style="font-size: 2rem;">AI Document Q&A Assistant</h1>
          <p style="color: var(--text-secondary);">Ask any question from your uploaded notes — Powered by Gemini AI</p>
        </div>

        <div style="min-width: 250px;">
          <select class="form-select" onchange="window.appStore.setSelectedNote(this.value)">
            ${notes.map(n => `
              <option value="${n.id}" ${n.id === activeNote?.id ? 'selected' : ''}>📄 ${n.name}</option>
            `).join('')}
          </select>
        </div>
      </div>

      <!-- Chat History Box -->
      <div class="glass-card" style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 1.25rem; padding: 1.5rem;" id="chatBox">
        ${qaMessages.map(msg => `
          <div style="display: flex; justify-content: ${msg.sender === 'user' ? 'flex-end' : 'flex-start'}; gap: 0.85rem;">
            ${msg.sender === 'ai' ? `
              <div style="width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--c-steel-blue), var(--c-slate-blue)); display: flex; align-items: center; justify-content: center; color: var(--c-cyan-light); flex-shrink: 0;">
                <i data-lucide="bot" style="width: 20px;"></i>
              </div>
            ` : ''}

            <div style="max-width: 75%; background: ${msg.sender === 'user' ? 'linear-gradient(135deg, var(--c-steel-blue), var(--c-slate-blue))' : 'rgba(11, 23, 40, 0.7)'}; border: 1px solid ${msg.sender === 'user' ? 'transparent' : 'var(--border-color)'}; padding: 1rem 1.2rem; border-radius: 16px; ${msg.sender === 'user' ? 'border-bottom-right-radius: 4px;' : 'border-bottom-left-radius: 4px;'}`;>
              <div style="font-weight: 600; font-size: 0.8rem; color: ${msg.sender === 'user' ? 'rgba(255,255,255,0.8)' : 'var(--c-cyan-light)'}; margin-bottom: 0.3rem;">
                ${msg.sender === 'user' ? 'You' : 'CampusGenius AI Assistant'}
              </div>
              <div style="font-size: 0.95rem; color: #ffffff; white-space: pre-wrap; line-height: 1.5;">${msg.text}</div>
            </div>

            ${msg.sender === 'user' ? `
              <div style="width: 36px; height: 36px; border-radius: 50%; background: rgba(128, 170, 211, 0.3); display: flex; align-items: center; justify-content: center; color: #ffffff; flex-shrink: 0;">
                <i data-lucide="user" style="width: 20px;"></i>
              </div>
            ` : ''}
          </div>
        `).join('')}

        ${isThinkingQA ? `
          <div style="display: flex; gap: 0.85rem; align-items: center;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--c-navy-dark); display: flex; align-items: center; justify-content: center; color: var(--c-cyan-light);">
              <i data-lucide="bot"></i>
            </div>
            <div class="glass-card" style="padding: 0.8rem 1.2rem; display: flex; align-items: center; gap: 0.6rem; color: var(--c-cyan-light);">
              <div class="loading-spinner" style="width: 16px; height: 16px; border-width: 2px;"></div>
              Analyzing document text for exact answer...
            </div>
          </div>
        ` : ''}
      </div>

      <!-- Quick Prompt Suggestions -->
      <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
        <span style="font-size: 0.85rem; color: var(--text-muted); align-self: center;">Try asking:</span>
        <button class="btn btn-outline" style="padding: 0.3rem 0.75rem; font-size: 0.8rem;" onclick="sendQuickQuestion('What is Cloud Computing?')">"What is Cloud Computing?"</button>
        <button class="btn btn-outline" style="padding: 0.3rem 0.75rem; font-size: 0.8rem;" onclick="sendQuickQuestion('List all important formulas and metrics')">"List all important formulas"</button>
        <button class="btn btn-outline" style="padding: 0.3rem 0.75rem; font-size: 0.8rem;" onclick="sendQuickQuestion('Summarize key dates mentioned in notes')">"Summarize key dates"</button>
      </div>

      <!-- Question Input Form -->
      <form onsubmit="handleSendQuestion(event)" style="display: flex; gap: 0.8rem;">
        <input type="text" id="qaInput" class="form-input" placeholder="Type your question about ${activeNote?.name || 'uploaded notes'}..." style="flex: 1;" required />
        <button type="submit" class="btn btn-primary" style="padding: 0 1.8rem;" ${isThinkingQA ? 'disabled' : ''}>
          Send <i data-lucide="send"></i>
        </button>
      </form>
    </div>
  `;
}

async function handleSendQuestion(e) {
  e.preventDefault();
  const input = document.getElementById('qaInput');
  const question = input.value.trim();
  if (!question) return;

  qaMessages.push({ sender: 'user', text: question, time: 'Now' });
  input.value = '';
  isThinkingQA = true;
  window.appStore.notify();

  const { notes, selectedNoteId } = window.appStore.state;
  const activeNote = notes.find(n => n.id === selectedNoteId) || notes[0];

  const answer = await window.geminiService.answerQuestion(activeNote.content, question);

  qaMessages.push({ sender: 'ai', text: answer, time: 'Now' });
  isThinkingQA = false;
  window.appStore.notify();

  setTimeout(() => {
    const box = document.getElementById('chatBox');
    if (box) box.scrollTop = box.scrollHeight;
  }, 100);
}

function sendQuickQuestion(qText) {
  const input = document.getElementById('qaInput');
  if (input) {
    input.value = qText;
    handleSendQuestion({ preventDefault: () => {} });
  }
}
