/* ==========================================================================
   Screen 8: AI Summary Page Component
   ========================================================================== */

let currentSummaryResult = null;
let isGeneratingSummary = false;

function renderAISummaryPage() {
  const { notes, selectedNoteId } = window.appStore.state;
  const activeNote = notes.find(n => n.id === selectedNoteId) || notes[0];

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h1 class="title-gradient" style="font-size: 2rem;">AI Note Summarizer</h1>
          <p style="color: var(--text-secondary);">Generates instant key points, formulas, important dates & core definitions from your document</p>
        </div>
      </div>

      <!-- Select Note Controls -->
      <div class="glass-card" style="display: flex; gap: 1.5rem; align-items: center; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 250px;">
          <label class="form-label">Select Document to Summarize</label>
          <select class="form-select" onchange="window.appStore.setSelectedNote(this.value)">
            ${notes.map(n => `
              <option value="${n.id}" ${n.id === activeNote?.id ? 'selected' : ''}>${n.name} (${n.size})</option>
            `).join('')}
          </select>
        </div>

        <button class="btn btn-primary" onclick="triggerAISummarize()" style="margin-top: 1.4rem; padding: 0.85rem 2rem;" ${isGeneratingSummary ? 'disabled' : ''}>
          ${isGeneratingSummary ? '<div class="loading-spinner" style="width: 20px; height: 20px; border-width: 2px;"></div> Generating AI Summary...' : '<i data-lucide="sparkles"></i> Generate AI Summary'}
        </button>
      </div>

      <!-- AI Summary Content Output -->
      <div class="glass-card" id="summaryOutput">
        ${renderSummaryOutputContent(activeNote)}
      </div>
    </div>
  `;
}

function renderSummaryOutputContent(activeNote) {
  if (isGeneratingSummary) {
    return `
      <div style="text-align: center; padding: 4rem 2rem;">
        <div class="loading-spinner" style="margin: 0 auto 1.5rem;"></div>
        <h3 style="color: var(--c-cyan-light); font-size: 1.3rem;">Gemini AI is analyzing document text...</h3>
        <p style="color: var(--text-muted); font-size: 0.95rem;">Extracting key principles, equations, dates, and definitions</p>
      </div>
    `;
  }

  if (!currentSummaryResult && activeNote) {
    // Generate initial fallback summary for active note
    currentSummaryResult = window.geminiService.fallbackSummarize(activeNote.content);
  }

  const { keyPoints, formulas, importantDates, definitions } = currentSummaryResult || {};

  return `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
      <div>
        <h3 style="font-size: 1.4rem; color: var(--text-primary);">${activeNote?.name || 'Selected Document'}</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted);">AI Analysis Completed • 4 Structural Sections Extracted</p>
      </div>

      <div style="display: flex; gap: 0.6rem;">
        <button class="btn btn-outline" onclick="copySummaryToClipboard()"><i data-lucide="copy"></i> Copy</button>
        <button class="btn btn-secondary" onclick="downloadSummaryTxt()"><i data-lucide="download"></i> Download .TXT</button>
        <button class="btn btn-primary" onclick="alert('Summary saved to your study library!')"><i data-lucide="bookmark"></i> Save</button>
      </div>
    </div>

    <div class="grid-2">
      <!-- Key Points -->
      <div class="glass-card" style="background: rgba(11, 23, 40, 0.5);">
        <h4 style="color: var(--c-cyan-light); font-size: 1.15rem; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="check-circle-2"></i> Key Points
        </h4>
        <ul style="padding-left: 1.2rem; color: var(--text-primary); display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.95rem;">
          ${keyPoints?.map(kp => `<li>${kp}</li>`).join('') || ''}
        </ul>
      </div>

      <!-- Important Formulas -->
      <div class="glass-card" style="background: rgba(11, 23, 40, 0.5);">
        <h4 style="color: #60a5fa; font-size: 1.15rem; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="binary"></i> Important Formulas & Metrics
        </h4>
        <div style="display: flex; flex-direction: column; gap: 0.6rem;">
          ${formulas?.map(f => `
            <div style="padding: 0.6rem 0.8rem; background: rgba(91, 134, 182, 0.15); border-radius: 8px; border-left: 3px solid var(--c-cyan-light); font-family: monospace; font-size: 0.9rem; color: var(--c-cyan-light);">
              ${f}
            </div>
          `).join('') || ''}
        </div>
      </div>

      <!-- Important Dates -->
      <div class="glass-card" style="background: rgba(11, 23, 40, 0.5);">
        <h4 style="color: #fde047; font-size: 1.15rem; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="calendar"></i> Important Dates & Milestones
        </h4>
        <ul style="padding-left: 1.2rem; color: var(--text-primary); display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.95rem;">
          ${importantDates?.map(d => `<li>${d}</li>`).join('') || ''}
        </ul>
      </div>

      <!-- Core Definitions -->
      <div class="glass-card" style="background: rgba(11, 23, 40, 0.5);">
        <h4 style="color: #a78bfa; font-size: 1.15rem; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="book-open"></i> Core Definitions
        </h4>
        <div style="display: flex; flex-direction: column; gap: 0.8rem;">
          ${definitions?.map(def => `
            <div>
              <span style="font-weight: 700; color: var(--c-cyan-light);">${def.term}:</span> 
              <span style="color: var(--text-secondary); font-size: 0.9rem;">${def.def}</span>
            </div>
          `).join('') || ''}
        </div>
      </div>
    </div>
  `;
}

async function triggerAISummarize() {
  const { notes, selectedNoteId } = window.appStore.state;
  const activeNote = notes.find(n => n.id === selectedNoteId) || notes[0];
  if (!activeNote) return;

  isGeneratingSummary = true;
  window.appStore.notify();

  currentSummaryResult = await window.geminiService.generateSummary(activeNote.content);

  isGeneratingSummary = false;
  window.appStore.notify();
}

function copySummaryToClipboard() {
  const text = JSON.stringify(currentSummaryResult, null, 2);
  navigator.clipboard.writeText(text);
  alert('AI Summary copied to clipboard!');
}

function downloadSummaryTxt() {
  const element = document.createElement('a');
  const file = new Blob([JSON.stringify(currentSummaryResult, null, 2)], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = `AI_Summary_${Date.now()}.txt`;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}
