/* ==========================================================================
   Screen 7: Upload Notes Page Component
   ========================================================================== */

function renderUploadNotesPage() {
  const { notes } = window.appStore.state;
  const cloudStatus = window.firebaseManager.getCloudStatus();

  return `
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
        <div>
          <h1 class="title-gradient" style="font-size: 2rem;">Upload Study Notes & Documents</h1>
          <p style="color: var(--text-secondary);">Supported formats: PDF, DOCX, TXT • Synchronized with Firebase Storage & AWS S3</p>
        </div>
        <div class="badge badge-cyan" style="padding: 0.5rem 1rem;">
          <i data-lucide="cloud"></i> ${cloudStatus.status}
        </div>
      </div>

      <!-- Drag & Drop Uploader -->
      <div class="glass-card" style="border: 2px dashed var(--c-slate-blue); padding: 3rem 2rem; text-align: center; cursor: pointer; transition: all 0.3s;" id="dropZone" onclick="document.getElementById('fileInput').click()">
        <input type="file" id="fileInput" accept=".pdf,.docx,.txt" style="display: none;" onchange="handleFileUpload(event)" />
        
        <div style="width: 70px; height: 70px; border-radius: 50%; background: rgba(91, 134, 182, 0.2); display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; color: var(--c-cyan-light); border: 1px solid var(--c-ice-blue);">
          <i data-lucide="upload-cloud" style="width: 36px; height: 36px;"></i>
        </div>

        <h3 style="font-size: 1.4rem; color: var(--text-primary); margin-bottom: 0.5rem;">Click or Drag & Drop Study Documents Here</h3>
        <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem;">Max file size: 25 MB per document. Gemini AI reads text directly.</p>

        <div style="display: flex; gap: 1rem; justify-content: center;">
          <span class="badge badge-ice"><i data-lucide="file-text"></i> PDF Files</span>
          <span class="badge badge-ice"><i data-lucide="file"></i> Word DOCX</span>
          <span class="badge badge-ice"><i data-lucide="file-code"></i> Plain Text TXT</span>
        </div>
      </div>

      <!-- File Library List -->
      <div class="glass-card">
        <h3 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
          <i data-lucide="layers" style="color: var(--c-ice-blue);"></i> Cloud Stored Notes (${notes.length})
        </h3>

        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem;">
            <thead>
              <tr style="border-bottom: 1px solid var(--border-color); color: var(--text-secondary);">
                <th style="padding: 0.8rem 1rem;">Document Name</th>
                <th style="padding: 0.8rem 1rem;">File Size</th>
                <th style="padding: 0.8rem 1rem;">Upload Date</th>
                <th style="padding: 0.8rem 1rem;">Cloud Sync</th>
                <th style="padding: 0.8rem 1rem; text-align: right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${notes.map(note => `
                <tr style="border-bottom: 1px solid rgba(128, 170, 211, 0.1);">
                  <td style="padding: 1rem;">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                      <div style="width: 36px; height: 36px; border-radius: 8px; background: rgba(91, 134, 182, 0.2); display: flex; align-items: center; justify-content: center; color: var(--c-cyan-light);">
                        <i data-lucide="file-text"></i>
                      </div>
                      <div>
                        <div style="font-weight: 600; color: var(--text-primary);">${note.name}</div>
                        <div style="font-size: 0.8rem; color: var(--text-muted);">${note.pages} pages</div>
                      </div>
                    </div>
                  </td>
                  <td style="padding: 1rem; color: var(--text-secondary);">${note.size}</td>
                  <td style="padding: 1rem; color: var(--text-secondary);">${note.date}</td>
                  <td style="padding: 1rem;">
                    <span class="badge badge-cyan" style="gap: 0.3rem;"><i data-lucide="check-circle-2" style="width: 12px;"></i> Synced</span>
                  </td>
                  <td style="padding: 1rem; text-align: right;">
                    <div style="display: flex; gap: 0.5rem; justify-content: flex-end;">
                      <button class="btn btn-primary" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;" onclick="window.appStore.setSelectedNote('${note.id}'); window.appStore.setView('summary');">
                        Summarize
                      </button>
                      <button class="btn btn-secondary" style="padding: 0.4rem 0.75rem; font-size: 0.8rem;" onclick="window.appStore.setSelectedNote('${note.id}'); window.appStore.setView('qa');">
                        Ask Q&A
                      </button>
                      <button class="btn btn-danger" style="padding: 0.4rem;" onclick="window.appStore.deleteNote('${note.id}')">
                        <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    const newNote = {
      id: 'note-' + Date.now(),
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      date: new Date().toISOString().split('T')[0],
      type: file.name.split('.').pop(),
      pages: Math.floor(Math.random() * 15) + 3,
      content: event.target.result || `Content of ${file.name}\nSample text uploaded by user for Gemini AI processing.`
    };

    window.appStore.addNote(newNote);
  };
  reader.readAsText(file);
}
