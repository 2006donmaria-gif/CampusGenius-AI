/* ==========================================================================
   CampusGenius AI - Application State Store & Local Persistence Manager
   ========================================================================== */

const STORAGE_KEYS = {
  USER: 'campusgenius_user',
  NOTES: 'campusgenius_notes',
  ASSIGNMENTS: 'campusgenius_assignments',
  QUIZZES: 'campusgenius_quizzes',
  PLANNER: 'campusgenius_planner',
  SETTINGS: 'campusgenius_settings',
  GEMINI_KEY: 'campusgenius_gemini_key'
};

// Initial Mock Seed Data
const MOCK_USER = {
  name: 'Alex Johnson',
  college: 'Stanford University - Computer Science',
  email: 'alex.johnson@stanford.edu',
  joinedDate: 'September 2024',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  isLoggedIn: false
};

const MOCK_NOTES = [
  {
    id: 'note-1',
    name: 'Cloud_Computing_Architecture.pdf',
    size: '2.4 MB',
    date: '2026-07-20',
    type: 'pdf',
    pages: 14,
    content: `Cloud computing is the on-demand availability of computer system resources, especially data storage and computing power, without direct active management by the user. Large clouds often have functions distributed over multiple locations, each of which is a data center.

Key Concepts:
1. IaaS (Infrastructure as a Service): Provides virtualized computing resources over the internet e.g., AWS EC2, Google Compute Engine.
2. PaaS (Platform as a Service): Hardware and software tools over the internet e.g., Firebase, Heroku.
3. SaaS (Software as a Service): End-user applications e.g., Google Workspace, Office 365.

Important Dates:
- 2006: AWS launched S3 and EC2.
- 2010: OpenStack open source project initialized.

Key Formula/Metric:
Availability SLA = ((Total Time - Downtime) / Total Time) * 100%
MTBF (Mean Time Between Failures) = Total Operational Time / Number of Failures`
  },
  {
    id: 'note-2',
    name: 'Artificial_Intelligence_Algorithms.docx',
    size: '1.8 MB',
    date: '2026-07-22',
    type: 'docx',
    pages: 9,
    content: `Generative Artificial Intelligence refers to deep-learning models that can generate high-quality text, images, and other content based on the data they were trained on.

Key Terms:
- Transformer Architecture: Attention mechanism introduced by Vaswani et al. in 2017.
- LLM (Large Language Model): Models trained on vast text corpora for next-token prediction.
- Fine-Tuning: Adapting pre-trained models to specific domains like medical or legal Q&A.`
  }
];

const MOCK_ASSIGNMENTS = [
  {
    id: 'asg-1',
    subject: 'Cloud Computing',
    title: 'AWS S3 & Cloud Architecture Report',
    dueDate: '2026-07-28',
    priority: 'High',
    completed: false
  },
  {
    id: 'asg-2',
    subject: 'Artificial Intelligence',
    title: 'Implement Transformer Attention Matrix',
    dueDate: '2026-07-30',
    priority: 'High',
    completed: false
  },
  {
    id: 'asg-3',
    subject: 'Database Systems',
    title: 'Firestore NoSQL Schema Design',
    dueDate: '2026-08-02',
    priority: 'Medium',
    completed: true
  }
];

class StoreManager {
  constructor() {
    this.listeners = [];
    this.state = {
      currentView: 'splash', // splash, landing, login, signup, forgot-password, dashboard, upload, summary, qa, quiz, planner, assignments, progress, profile, settings
      user: this.load(STORAGE_KEYS.USER, MOCK_USER),
      notes: this.load(STORAGE_KEYS.NOTES, MOCK_NOTES),
      assignments: this.load(STORAGE_KEYS.ASSIGNMENTS, MOCK_ASSIGNMENTS),
      quizzes: this.load(STORAGE_KEYS.QUIZZES, []),
      planner: this.load(STORAGE_KEYS.PLANNER, null),
      settings: this.load(STORAGE_KEYS.SETTINGS, { theme: 'dark', notifications: true, language: 'English', privacy: 'High' }),
      geminiKey: localStorage.getItem(STORAGE_KEYS.GEMINI_KEY) || '',
      selectedNoteId: MOCK_NOTES[0].id,
      showLogoutModal: false
    };

    // Apply theme on init
    document.documentElement.setAttribute('data-theme', this.state.settings.theme);
  }

  load(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(listener => listener(this.state));
  }

  setView(view) {
    this.state.currentView = view;
    window.scrollTo(0, 0);
    this.notify();
  }

  setSelectedNote(noteId) {
    this.state.selectedNoteId = noteId;
    this.notify();
  }

  login(email, password) {
    this.state.user = {
      ...this.state.user,
      email: email,
      isLoggedIn: true
    };
    this.save(STORAGE_KEYS.USER, this.state.user);
    this.setView('dashboard');
  }

  signup(userData) {
    this.state.user = {
      name: userData.name,
      college: userData.college,
      email: userData.email,
      joinedDate: 'July 2026',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      isLoggedIn: true
    };
    this.save(STORAGE_KEYS.USER, this.state.user);
    this.setView('dashboard');
  }

  logout() {
    this.state.user.isLoggedIn = false;
    this.save(STORAGE_KEYS.USER, this.state.user);
    this.state.showLogoutModal = false;
    this.setView('landing');
  }

  toggleLogoutModal(show) {
    this.state.showLogoutModal = show;
    this.notify();
  }

  addNote(note) {
    this.state.notes = [note, ...this.state.notes];
    this.state.selectedNoteId = note.id;
    this.save(STORAGE_KEYS.NOTES, this.state.notes);
    this.notify();
  }

  deleteNote(noteId) {
    this.state.notes = this.state.notes.filter(n => n.id !== noteId);
    if (this.state.selectedNoteId === noteId && this.state.notes.length > 0) {
      this.state.selectedNoteId = this.state.notes[0].id;
    }
    this.save(STORAGE_KEYS.NOTES, this.state.notes);
    this.notify();
  }

  addAssignment(asg) {
    this.state.assignments = [asg, ...this.state.assignments];
    this.save(STORAGE_KEYS.ASSIGNMENTS, this.state.assignments);
    this.notify();
  }

  toggleAssignment(asgId) {
    this.state.assignments = this.state.assignments.map(a => 
      a.id === asgId ? { ...a, completed: !a.completed } : a
    );
    this.save(STORAGE_KEYS.ASSIGNMENTS, this.state.assignments);
    this.notify();
  }

  saveQuizResult(quizResult) {
    this.state.quizzes = [quizResult, ...this.state.quizzes];
    this.save(STORAGE_KEYS.QUIZZES, this.state.quizzes);
    this.notify();
  }

  saveStudyPlanner(plan) {
    this.state.planner = plan;
    this.save(STORAGE_KEYS.PLANNER, plan);
    this.notify();
  }

  updateSettings(newSettings) {
    this.state.settings = { ...this.state.settings, ...newSettings };
    document.documentElement.setAttribute('data-theme', this.state.settings.theme);
    this.save(STORAGE_KEYS.SETTINGS, this.state.settings);
    this.notify();
  }

  setGeminiKey(key) {
    this.state.geminiKey = key;
    localStorage.setItem(STORAGE_KEYS.GEMINI_KEY, key);
    this.notify();
  }
}

window.appStore = new StoreManager();
