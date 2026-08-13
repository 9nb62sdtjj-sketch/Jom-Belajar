import fs from 'fs';
import path from 'path';
import {
  UserProfile,
  ChildProfile,
  Exercise,
  ExerciseSubmission,
  StarTransaction,
  MasteryRecord,
  WeakAreaInsight
} from '../types';

interface DBData {
  users: UserProfile[];
  children: ChildProfile[];
  exercises: Exercise[];
  submissions: ExerciseSubmission[];
  starTransactions: StarTransaction[];
  masteryRecords: MasteryRecord[];
  weakAreaInsights: WeakAreaInsight[];
}

const DB_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DB_DIR, 'db.json');

const INITIAL_USERS: UserProfile[] = [
  {
    id: 'parent-syafiq',
    name: 'Syafiq',
    role: 'PARENT',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    pin: '1234'
  },
  {
    id: 'parent-farihah',
    name: 'Farihah',
    role: 'PARENT',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    pin: '1234'
  }
];

const INITIAL_CHILDREN: ChildProfile[] = [
  {
    id: 'child-syifa',
    name: 'Syifa Afiyah',
    avatarUrl: 'https://images.unsplash.com/photo-1595454223600-91fb27223019?w=150&auto=format&fit=crop&q=80',
    starBalance: 850,
    parentId: 'parent-syafiq'
  }
];

const INITIAL_EXERCISES: Exercise[] = [
  {
    id: 'ex-001',
    title: '🧮 Cabaran Kombinasi Nombor & Tambah',
    subject: 'Matematik',
    year: 1,
    topic: 'NOMBOR BULAT HINGGA 100',
    sk: '1.4 Kombinasi nombor',
    sp: '1.4.1',
    templateId: 'tmpl-count-objects',
    difficulty: 'easy',
    questionCount: 5,
    status: 'assigned',
    assignedToChildId: 'child-syifa',
    assignedByParentId: 'parent-syafiq',
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    approvedAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    assignedAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    questions: [
      {
        id: 'q-101',
        subject: 'Matematik',
        year: 1,
        topic: 'NOMBOR BULAT HINGGA 100',
        sk: '1.4 Kombinasi nombor',
        sp: '1.4.1',
        difficulty: 'easy',
        questionType: 'multiple_choice',
        stimulusType: 'objects_count',
        stimulusData: { objectType: 'apple', countA: 4, countB: 3, labelA: 'Epal Merah', labelB: 'Epal Hijau' },
        stimulus: '',
        question: 'Ali ada 4 biji epal merah dan 3 biji epal hijau. Berapakah jumlah semua epal Ali?',
        options: ['5', '6', '7', '8'],
        correctAnswer: '7',
        explanation: '4 + 3 = 7. Jumlah keseluruhan epal ialah 7 biji.',
        marks: 1,
        validationStatus: {
          valid: true,
          issues: [],
          mathematicalCorrect: true,
          curriculumAligned: true,
          singleCorrectAnswer: true,
          languageCorrect: true,
          difficultyAppropriate: true
        }
      },
      {
        id: 'q-102',
        subject: 'Matematik',
        year: 1,
        topic: 'NOMBOR BULAT HINGGA 100',
        sk: '1.4 Kombinasi nombor',
        sp: '1.4.1',
        difficulty: 'easy',
        questionType: 'multiple_choice',
        stimulusType: 'blocks',
        stimulusData: { number: 8, parts: [5, 3] },
        stimulus: 'Pola kombinasi nombor: 8 dipecahkan kepada 5 dan ___',
        question: 'Apakah nombor yang melengkapkan kombinasi nombor 8 di atas?',
        options: ['2', '3', '4', '5'],
        correctAnswer: '3',
        explanation: '5 dan 3 membina kombinasi nombor 8.',
        marks: 1,
        validationStatus: {
          valid: true,
          issues: [],
          mathematicalCorrect: true,
          curriculumAligned: true,
          singleCorrectAnswer: true,
          languageCorrect: true,
          difficultyAppropriate: true
        }
      },
      {
        id: 'q-103',
        subject: 'Matematik',
        year: 1,
        topic: 'NOMBOR BULAT HINGGA 100',
        sk: '1.5 Rangkaian nombor',
        sp: '1.5.2',
        difficulty: 'easy',
        questionType: 'multiple_choice',
        stimulusType: 'number_line',
        stimulusData: { numbers: [12, 14, 16, '?', 20] },
        stimulus: 'Rangkaian nombor membilang dua-dua: 12, 14, 16, ___, 20',
        question: 'Apakah nombor yang hilang dalam urutan tertib menaik ini?',
        options: ['17', '18', '19', '21'],
        correctAnswer: '18',
        explanation: 'Membilang dua-dua: 16 + 2 = 18.',
        marks: 1,
        validationStatus: {
          valid: true,
          issues: [],
          mathematicalCorrect: true,
          curriculumAligned: true,
          singleCorrectAnswer: true,
          languageCorrect: true,
          difficultyAppropriate: true
        }
      },
      {
        id: 'q-104',
        subject: 'Matematik',
        year: 1,
        topic: 'NOMBOR BULAT HINGGA 100',
        sk: '1.6 Nilai tempat',
        sp: '1.6.1',
        difficulty: 'easy',
        questionType: 'multiple_choice',
        stimulusType: 'text',
        stimulus: 'Nombor 45',
        question: 'Apakah nilai tempat bagi digit 4 dalam nombor 45?',
        options: ['Sa', 'Puluh', 'Ratus', 'Ribu'],
        correctAnswer: 'Puluh',
        explanation: 'Dalam nombor 45, digit 4 berada di nilai tempat Puluh (nilainya 40).',
        marks: 1,
        validationStatus: {
          valid: true,
          issues: [],
          mathematicalCorrect: true,
          curriculumAligned: true,
          singleCorrectAnswer: true,
          languageCorrect: true,
          difficultyAppropriate: true
        }
      },
      {
        id: 'q-105',
        subject: 'Matematik',
        year: 1,
        topic: 'NOMBOR BULAT HINGGA 100',
        sk: '1.2 Nilai Nombor',
        sp: '1.2.2',
        difficulty: 'easy',
        questionType: 'multiple_choice',
        stimulusType: 'text',
        stimulus: 'Bandingkan 38 dan 52.',
        question: 'Manakah ayat perbandingan yang betul?',
        options: ['38 lebih besar daripada 52', '38 lebih kecil daripada 52', '38 sama dengan 52', '52 lebih kecil daripada 38'],
        correctAnswer: '38 lebih kecil daripada 52',
        explanation: 'Nombor 38 adalah kurang / lebih kecil daripada 52.',
        marks: 1,
        validationStatus: {
          valid: true,
          issues: [],
          mathematicalCorrect: true,
          curriculumAligned: true,
          singleCorrectAnswer: true,
          languageCorrect: true,
          difficultyAppropriate: true
        }
      }
    ]
  },
  {
    id: 'ex-002',
    title: '⏰ Pengembaraan Masa & Waktu Hari Ini',
    subject: 'Matematik',
    year: 1,
    topic: 'MASA DAN WAKTU',
    sk: '5.2 Muka jam',
    sp: '5.2.3',
    templateId: 'tmpl-clock-reading',
    difficulty: 'medium',
    questionCount: 5,
    status: 'assigned',
    assignedToChildId: 'child-syifa',
    assignedByParentId: 'parent-syafiq',
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    approvedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    assignedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    questions: [
      {
        id: 'q-201',
        subject: 'Matematik',
        year: 1,
        topic: 'MASA DAN WAKTU',
        sk: '5.2 Muka jam',
        sp: '5.2.3',
        difficulty: 'medium',
        questionType: 'multiple_choice',
        stimulusType: 'clock',
        stimulusData: { hour: 4, minute: 0 },
        stimulus: '',
        question: 'Pukul berapakah yang ditunjukkan oleh muka jam di atas?',
        options: ['Pukul 12:00', 'Pukul 4:00', 'Pukul 4:30', 'Pukul 3:00'],
        correctAnswer: 'Pukul 4:00',
        explanation: 'Apabila jarum panjang menunjuk tepat ke nombor 12 dan jarum pendek ke nombor 4, ia menunjukkan Pukul 4:00.',
        marks: 1,
        validationStatus: {
          valid: true,
          issues: [],
          mathematicalCorrect: true,
          curriculumAligned: true,
          singleCorrectAnswer: true,
          languageCorrect: true,
          difficultyAppropriate: true
        }
      },
      {
        id: 'q-202',
        subject: 'Matematik',
        year: 1,
        topic: 'MASA DAN WAKTU',
        sk: '5.2 Muka jam',
        sp: '5.2.2',
        difficulty: 'medium',
        questionType: 'multiple_choice',
        stimulusType: 'clock',
        stimulusData: { hour: 7, minute: 30 },
        stimulus: 'Muka jam menunjukkan jarum panjang berada pada nombor 6.',
        question: 'Kedudukan jarum panjang pada nombor 6 mewakili waktu:',
        options: ['Suku jam', 'Setengah jam', 'Satu jam', 'Tiga suku jam'],
        correctAnswer: 'Setengah jam',
        explanation: 'Jarum panjang pada nombor 6 bermaksud setengah jam (30 minit).',
        marks: 1,
        validationStatus: {
          valid: true,
          issues: [],
          mathematicalCorrect: true,
          curriculumAligned: true,
          singleCorrectAnswer: true,
          languageCorrect: true,
          difficultyAppropriate: true
        }
      },
      {
        id: 'q-203',
        subject: 'Matematik',
        year: 1,
        topic: 'MASA DAN WAKTU',
        sk: '5.1 Hari dan bulan',
        sp: '5.1.3',
        difficulty: 'easy',
        questionType: 'multiple_choice',
        stimulusType: 'text',
        stimulus: 'Hari ini ialah hari Selasa.',
        question: 'Apakah hari selepas hari Selasa?',
        options: ['Isnin', 'Rabu', 'Khamis', 'Jumaat'],
        correctAnswer: 'Rabu',
        explanation: 'Urutan hari: Isnin -> Selasa -> Rabu.',
        marks: 1,
        validationStatus: {
          valid: true,
          issues: [],
          mathematicalCorrect: true,
          curriculumAligned: true,
          singleCorrectAnswer: true,
          languageCorrect: true,
          difficultyAppropriate: true
        }
      },
      {
        id: 'q-204',
        subject: 'Matematik',
        year: 1,
        topic: 'MASA DAN WAKTU',
        sk: '5.1 Hari dan bulan',
        sp: '5.1.4',
        difficulty: 'easy',
        questionType: 'multiple_choice',
        stimulusType: 'text',
        stimulus: 'Bulan pertama dalam setahun.',
        question: 'Apakah nama bulan pertama dalam kalendar setahun?',
        options: ['Disember', 'Mac', 'Januari', 'Ogos'],
        correctAnswer: 'Januari',
        explanation: 'Januari ialah bulan pertama dalam setahun.',
        marks: 1,
        validationStatus: {
          valid: true,
          issues: [],
          mathematicalCorrect: true,
          curriculumAligned: true,
          singleCorrectAnswer: true,
          languageCorrect: true,
          difficultyAppropriate: true
        }
      },
      {
        id: 'q-205',
        subject: 'Matematik',
        year: 1,
        topic: 'MASA DAN WAKTU',
        sk: '5.2 Muka jam',
        sp: '5.2.1',
        difficulty: 'easy',
        questionType: 'multiple_choice',
        stimulusType: 'text',
        stimulus: 'Anatomi muka jam analog.',
        question: 'Jarum pendek pada muka jam menunjukkan:',
        options: ['Minit', 'Jam', 'Saat', 'Hari'],
        correctAnswer: 'Jam',
        explanation: 'Jarum pendek menunjukkan nilai jam, manakala jarum panjang menunjukkan minit.',
        marks: 1,
        validationStatus: {
          valid: true,
          issues: [],
          mathematicalCorrect: true,
          curriculumAligned: true,
          singleCorrectAnswer: true,
          languageCorrect: true,
          difficultyAppropriate: true
        }
      }
    ]
  }
];

const INITIAL_SUBMISSIONS: ExerciseSubmission[] = [
  {
    id: 'sub-001',
    exerciseId: 'ex-hist-01',
    exerciseTitle: 'Membilang & Nilai Nombor Hingga 100',
    childId: 'child-syifa',
    score: 9,
    totalQuestions: 10,
    starsAwarded: 9,
    completedAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
    answers: [
      { questionId: 'hq-1', childAnswer: '25', correctAnswer: '25', isCorrect: true, timeSpentSeconds: 12, sk: '1.2', sp: '1.2.1', topic: 'NOMBOR BULAT HINGGA 100' },
      { questionId: 'hq-2', childAnswer: '40', correctAnswer: '40', isCorrect: true, timeSpentSeconds: 15, sk: '1.3', sp: '1.3.1', topic: 'NOMBOR BULAT HINGGA 100' },
      { questionId: 'hq-3', childAnswer: '7', correctAnswer: '7', isCorrect: true, timeSpentSeconds: 10, sk: '1.4', sp: '1.4.1', topic: 'NOMBOR BULAT HINGGA 100' },
      { questionId: 'hq-4', childAnswer: '50', correctAnswer: '50', isCorrect: true, timeSpentSeconds: 18, sk: '1.8', sp: '1.8.1', topic: 'NOMBOR BULAT HINGGA 100' },
      { questionId: 'hq-5', childAnswer: 'Puluh', correctAnswer: 'Puluh', isCorrect: true, timeSpentSeconds: 14, sk: '1.6', sp: '1.6.1', topic: 'NOMBOR BULAT HINGGA 100' }
    ]
  },
  {
    id: 'sub-002',
    exerciseId: 'ex-hist-02',
    exerciseTitle: 'Tolak Dalam Lingkungan 100',
    childId: 'child-syifa',
    score: 4,
    totalQuestions: 10,
    starsAwarded: 4,
    completedAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
    answers: [
      { questionId: 'hq-6', childAnswer: '12', correctAnswer: '15', isCorrect: false, timeSpentSeconds: 25, sk: '2.3', sp: '2.3.2', topic: 'OPERASI ASAS' },
      { questionId: 'hq-7', childAnswer: '32', correctAnswer: '28', isCorrect: false, timeSpentSeconds: 30, sk: '2.3', sp: '2.3.2', topic: 'OPERASI ASAS' },
      { questionId: 'hq-8', childAnswer: '5', correctAnswer: '5', isCorrect: true, timeSpentSeconds: 14, sk: '2.3', sp: '2.3.1', topic: 'OPERASI ASAS' }
    ]
  }
];

const INITIAL_STAR_TRANSACTIONS: StarTransaction[] = [
  {
    id: 'tx-001',
    childId: 'child-syifa',
    amount: 800,
    type: 'bonus',
    createdAt: new Date(Date.now() - 3600000 * 24 * 7).toISOString(),
    balanceAfter: 800,
    parentNote: 'Welcome Bonus Star Balance'
  },
  {
    id: 'tx-002',
    childId: 'child-syifa',
    amount: 9,
    type: 'exercise_completed',
    exerciseTitle: 'Membilang & Nilai Nombor Hingga 100',
    createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
    balanceAfter: 809
  },
  {
    id: 'tx-003',
    childId: 'child-syifa',
    amount: 4,
    type: 'exercise_completed',
    exerciseTitle: 'Tolak Dalam Lingkungan 100',
    createdAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
    balanceAfter: 813
  },
  {
    id: 'tx-004',
    childId: 'child-syifa',
    amount: 37,
    type: 'bonus',
    parentNote: 'Pujian Kerana Berusaha Gigih Hari Ini',
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    balanceAfter: 850
  }
];

const INITIAL_MASTERY_RECORDS: MasteryRecord[] = [
  {
    childId: 'child-syifa',
    domain: 'NOMBOR DAN OPERASI',
    topicCode: '1.0',
    topicName: 'NOMBOR BULAT HINGGA 100',
    skCode: '1.2',
    spCode: '1.2.2',
    totalAttempted: 15,
    totalCorrect: 13,
    percentage: 87,
    status: 'STRONG',
    lastUpdated: new Date().toISOString()
  },
  {
    childId: 'child-syifa',
    domain: 'NOMBOR DAN OPERASI',
    topicCode: '2.0',
    topicName: 'OPERASI ASAS',
    skCode: '2.2',
    spCode: '2.2.2',
    totalAttempted: 12,
    totalCorrect: 10,
    percentage: 83,
    status: 'STRONG',
    lastUpdated: new Date().toISOString()
  },
  {
    childId: 'child-syifa',
    domain: 'NOMBOR DAN OPERASI',
    topicCode: '2.0',
    topicName: 'OPERASI ASAS',
    skCode: '2.3',
    spCode: '2.3.2',
    totalAttempted: 14,
    totalCorrect: 6,
    percentage: 42,
    status: 'NEEDS_ATTENTION',
    lastUpdated: new Date().toISOString()
  },
  {
    childId: 'child-syifa',
    domain: 'SUKATAN DAN GEOMETRI',
    topicCode: '5.0',
    topicName: 'MASA DAN WAKTU',
    skCode: '5.2',
    spCode: '5.2.3',
    totalAttempted: 10,
    totalCorrect: 7,
    percentage: 70,
    status: 'DEVELOPING',
    lastUpdated: new Date().toISOString()
  }
];

const INITIAL_WEAK_AREAS: WeakAreaInsight[] = [
  {
    id: 'wa-001',
    domain: 'NOMBOR DAN OPERASI',
    topicName: 'OPERASI ASAS',
    skCode: '2.3 Tolak dalam lingkungan 100',
    spCode: '2.3.2 Menolak dua nombor dalam lingkungan 100',
    message: 'Syifa mungkin memerlukan lebih banyak latihan penolakan dua nombor dalam lingkungan 100 (khususnya mengumpul semula).',
    recommendedTemplateId: 'tmpl-picture-subtraction',
    recommendedDifficulty: 'easy',
    recommendedQuestionCount: 10,
    accuracy: 42
  }
];

export class Storage {
  private data: DBData;

  constructor() {
    this.ensureDir();
    this.data = this.loadData();
  }

  private ensureDir() {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
  }

  private loadData(): DBData {
    try {
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(fileContent);
        return {
          users: parsed.users || INITIAL_USERS,
          children: parsed.children || INITIAL_CHILDREN,
          exercises: parsed.exercises || INITIAL_EXERCISES,
          submissions: parsed.submissions || INITIAL_SUBMISSIONS,
          starTransactions: parsed.starTransactions || INITIAL_STAR_TRANSACTIONS,
          masteryRecords: parsed.masteryRecords || INITIAL_MASTERY_RECORDS,
          weakAreaInsights: parsed.weakAreaInsights || INITIAL_WEAK_AREAS
        };
      }
    } catch (err) {
      console.error('Error loading DB file, re-initializing with seed data:', err);
    }

    const defaultData: DBData = {
      users: INITIAL_USERS,
      children: INITIAL_CHILDREN,
      exercises: INITIAL_EXERCISES,
      submissions: INITIAL_SUBMISSIONS,
      starTransactions: INITIAL_STAR_TRANSACTIONS,
      masteryRecords: INITIAL_MASTERY_RECORDS,
      weakAreaInsights: INITIAL_WEAK_AREAS
    };
    this.saveDataDirect(defaultData);
    return defaultData;
  }

  private saveDataDirect(dataToSave: DBData) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(dataToSave, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error writing DB file:', err);
    }
  }

  private save() {
    this.saveDataDirect(this.data);
  }

  // Users
  getUsers(): UserProfile[] {
    return this.data.users;
  }

  getUserById(id: string): UserProfile | undefined {
    return this.data.users.find(u => u.id === id);
  }

  updateUserProfile(id: string, updates: Partial<UserProfile>): UserProfile | null {
    const idx = this.data.users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    this.data.users[idx] = { ...this.data.users[idx], ...updates };
    this.save();
    return this.data.users[idx];
  }

  // Children
  getChildren(): ChildProfile[] {
    return this.data.children;
  }

  getChildById(id: string): ChildProfile | undefined {
    return this.data.children.find(c => c.id === id);
  }

  updateChildProfile(id: string, updates: Partial<ChildProfile>): ChildProfile | null {
    const idx = this.data.children.findIndex(c => c.id === id);
    if (idx === -1) return null;
    this.data.children[idx] = { ...this.data.children[idx], ...updates };
    this.save();
    return this.data.children[idx];
  }

  // Exercises
  getExercises(filter?: { status?: string; childId?: string }): Exercise[] {
    let result = this.data.exercises;
    if (filter?.status) {
      result = result.filter(e => e.status === filter.status);
    }
    if (filter?.childId) {
      result = result.filter(e => e.assignedToChildId === filter.childId);
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getExerciseById(id: string): Exercise | undefined {
    return this.data.exercises.find(e => e.id === id);
  }

  saveExercise(exercise: Exercise): Exercise {
    const idx = this.data.exercises.findIndex(e => e.id === exercise.id);
    if (idx >= 0) {
      this.data.exercises[idx] = exercise;
    } else {
      this.data.exercises.push(exercise);
    }
    this.save();
    return exercise;
  }

  deleteExercise(id: string): boolean {
    const idx = this.data.exercises.findIndex(e => e.id === id);
    if (idx >= 0) {
      this.data.exercises.splice(idx, 1);
      this.save();
      return true;
    }
    return false;
  }

  // Submissions
  getSubmissions(childId?: string): ExerciseSubmission[] {
    if (childId) {
      return this.data.submissions.filter(s => s.childId === childId);
    }
    return this.data.submissions;
  }

  saveSubmission(submission: ExerciseSubmission): ExerciseSubmission {
    this.data.submissions.push(submission);

    // Update exercise status to completed
    const ex = this.getExerciseById(submission.exerciseId);
    if (ex) {
      ex.status = 'completed';
      this.saveExercise(ex);
    }

    // Award stars (+1 per correct answer)
    const child = this.getChildById(submission.childId);
    if (child && submission.starsAwarded > 0) {
      const newBalance = child.starBalance + submission.starsAwarded;
      this.updateChildProfile(child.id, { starBalance: newBalance });

      const tx: StarTransaction = {
        id: `tx-${Date.now()}`,
        childId: child.id,
        amount: submission.starsAwarded,
        type: 'exercise_completed',
        exerciseTitle: submission.exerciseTitle,
        createdAt: new Date().toISOString(),
        balanceAfter: newBalance
      };
      this.addStarTransaction(tx);
    }

    // Recalculate mastery
    this.recalculateMastery(submission);

    this.save();
    return submission;
  }

  // Star Transactions
  getStarTransactions(childId: string): StarTransaction[] {
    return this.data.starTransactions
      .filter(t => t.childId === childId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  addStarTransaction(tx: StarTransaction): StarTransaction {
    this.data.starTransactions.push(tx);
    this.save();
    return tx;
  }

  deductStars(childId: string, amount: number, parentNote: string): { success: boolean; newBalance: number; message?: string } {
    const child = this.getChildById(childId);
    if (!child) return { success: false, newBalance: 0, message: 'Child not found' };
    if (amount <= 0) return { success: false, newBalance: child.starBalance, message: 'Invalid deduction amount' };
    if (child.starBalance < amount) {
      return { success: false, newBalance: child.starBalance, message: 'Insufficient star balance' };
    }

    const newBalance = child.starBalance - amount;
    this.updateChildProfile(childId, { starBalance: newBalance });

    const tx: StarTransaction = {
      id: `tx-${Date.now()}`,
      childId,
      amount: -amount,
      type: 'parent_deduction',
      parentNote,
      createdAt: new Date().toISOString(),
      balanceAfter: newBalance
    };
    this.addStarTransaction(tx);

    return { success: true, newBalance };
  }

  // Mastery & Weak Areas
  getMasteryRecords(childId: string): MasteryRecord[] {
    return this.data.masteryRecords.filter(m => m.childId === childId);
  }

  getWeakAreaInsights(childId: string): WeakAreaInsight[] {
    return this.data.weakAreaInsights;
  }

  private recalculateMastery(submission: ExerciseSubmission) {
    const childId = submission.childId;

    // Group submission answers by Topic / SK / SP
    const groups = new Map<string, { attempted: number; correct: number; topic: string; sk: string; sp: string }>();

    for (const ans of submission.answers) {
      const key = `${ans.topic}__${ans.sk}__${ans.sp}`;
      const existing = groups.get(key) || { attempted: 0, correct: 0, topic: ans.topic, sk: ans.sk, sp: ans.sp };
      existing.attempted += 1;
      if (ans.isCorrect) existing.correct += 1;
      groups.set(key, existing);
    }

    for (const [key, val] of groups.entries()) {
      let rec = this.data.masteryRecords.find(
        m => m.childId === childId && m.topicName === val.topic && m.skCode === val.sk && m.spCode === val.sp
      );

      if (!rec) {
        rec = {
          childId,
          domain: 'NOMBOR DAN OPERASI',
          topicCode: '1.0',
          topicName: val.topic,
          skCode: val.sk,
          spCode: val.sp,
          totalAttempted: 0,
          totalCorrect: 0,
          percentage: 0,
          status: 'DEVELOPING',
          lastUpdated: new Date().toISOString()
        };
        this.data.masteryRecords.push(rec);
      }

      rec.totalAttempted += val.attempted;
      rec.totalCorrect += val.correct;
      const pct = Math.round((rec.totalCorrect / rec.totalAttempted) * 100);
      rec.percentage = pct;
      rec.lastUpdated = new Date().toISOString();

      if (pct >= 80) rec.status = 'STRONG';
      else if (pct >= 50) rec.status = 'DEVELOPING';
      else rec.status = 'NEEDS_ATTENTION';
    }

    // Refresh weak area insights dynamically
    this.refreshWeakAreaInsights(childId);
  }

  private refreshWeakAreaInsights(childId: string) {
    const weakRecords = this.data.masteryRecords.filter(m => m.childId === childId && m.percentage < 60);
    const newWeakAreas: WeakAreaInsight[] = weakRecords.map((m, idx) => ({
      id: `wa-dynamic-${idx}-${Date.now()}`,
      domain: m.domain,
      topicName: m.topicName,
      skCode: m.skCode,
      spCode: m.spCode,
      message: `Syifa memerlukan lebih latihan bagi ${m.topicName} (${m.skCode}). Ketepatan terkini: ${m.percentage}%.`,
      recommendedTemplateId: 'tmpl-word-problems',
      recommendedDifficulty: 'easy',
      recommendedQuestionCount: 10,
      accuracy: m.percentage
    }));

    if (newWeakAreas.length > 0) {
      this.data.weakAreaInsights = newWeakAreas;
    }
  }
}

export const db = new Storage();
