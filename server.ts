import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/storage';
import { YEAR1_MATHEMATICS_CURRICULUM } from './src/data/curriculumData';
import { EXERCISE_TEMPLATES } from './src/data/templatesData';
import { generateQuestionsAI, validateQuestionDeterministicAndAI } from './server/aiService';
import { Exercise } from './src/types';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Auth & Profiles
  app.get('/api/auth/users', (req, res) => {
    const users = db.getUsers();
    const children = db.getChildren();
    res.json({ users, children });
  });

  app.post('/api/auth/parent-verify', (req, res) => {
    const { userId, pin } = req.body;
    const user = db.getUserById(userId);
    if (!user || user.role !== 'PARENT') {
      return res.status(400).json({ error: 'User is not a parent' });
    }
    const validPin = user.pin || '1234';
    if (pin === validPin) {
      return res.json({ success: true, user });
    } else {
      return res.status(401).json({ error: 'Incorrect PIN' });
    }
  });

  app.put('/api/users/:id', (req, res) => {
    const updated = db.updateUserProfile(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'User not found' });
    res.json(updated);
  });

  app.put('/api/children/:id', (req, res) => {
    const updated = db.updateChildProfile(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Child not found' });
    res.json(updated);
  });

  // Curriculum & Templates
  app.get('/api/curriculum', (req, res) => {
    res.json(YEAR1_MATHEMATICS_CURRICULUM);
  });

  app.get('/api/templates', (req, res) => {
    res.json(EXERCISE_TEMPLATES);
  });

  // Exercise AI Generation & Validation
  app.post('/api/exercises/generate', async (req, res) => {
    try {
      const {
        subject,
        year,
        topic,
        sk,
        sp,
        templateId,
        difficulty,
        questionCount,
        includeStimulus,
        mixQuestionTypes
      } = req.body;

      const questions = await generateQuestionsAI({
        subject: subject || 'Matematik',
        year: year || 1,
        topic,
        sk,
        sp,
        templateId,
        difficulty: difficulty || 'easy',
        questionCount: parseInt(questionCount, 10) || 5,
        includeStimulus,
        mixQuestionTypes
      });

      const exercise: Exercise = {
        id: `ex-${Date.now()}`,
        title: `Latihan ${topic} (${sk.split(' ')[0]})`,
        subject: subject || 'Matematik',
        year: year || 1,
        topic,
        sk,
        sp,
        templateId,
        difficulty: difficulty || 'easy',
        questionCount: questions.length,
        questions,
        status: 'needs_review',
        createdAt: new Date().toISOString()
      };

      db.saveExercise(exercise);
      res.json(exercise);
    } catch (err: any) {
      console.error('Error generating exercise:', err);
      res.status(500).json({ error: err.message || 'Failed to generate exercise' });
    }
  });

  app.post('/api/exercises/validate', (req, res) => {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: 'Question object is required' });
    const result = validateQuestionDeterministicAndAI(question);
    res.json(result);
  });

  // Exercise Management
  app.get('/api/exercises', (req, res) => {
    const status = req.query.status as string;
    const childId = req.query.childId as string;
    const list = db.getExercises({ status, childId });
    res.json(list);
  });

  app.get('/api/exercises/:id', (req, res) => {
    const ex = db.getExerciseById(req.params.id);
    if (!ex) return res.status(404).json({ error: 'Exercise not found' });
    res.json(ex);
  });

  app.post('/api/exercises/save', (req, res) => {
    const exercise = req.body;
    if (!exercise || !exercise.id) return res.status(400).json({ error: 'Invalid exercise payload' });
    const saved = db.saveExercise(exercise);
    res.json(saved);
  });

  app.post('/api/exercises/:id/approve', (req, res) => {
    const ex = db.getExerciseById(req.params.id);
    if (!ex) return res.status(404).json({ error: 'Exercise not found' });
    ex.status = 'approved';
    ex.approvedAt = new Date().toISOString();
    const saved = db.saveExercise(ex);
    res.json(saved);
  });

  app.post('/api/exercises/:id/assign', (req, res) => {
    const { childId, parentId, dueDate } = req.body;
    const ex = db.getExerciseById(req.params.id);
    if (!ex) return res.status(404).json({ error: 'Exercise not found' });

    ex.status = 'assigned';
    ex.assignedToChildId = childId;
    ex.assignedByParentId = parentId;
    ex.dueDate = dueDate || undefined;
    ex.assignedAt = new Date().toISOString();

    const saved = db.saveExercise(ex);
    res.json(saved);
  });

  app.delete('/api/exercises/:id', (req, res) => {
    const ok = db.deleteExercise(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Exercise not found' });
    res.json({ success: true });
  });

  // Submissions & Child Interactions
  app.post('/api/exercises/:id/submit', (req, res) => {
    const exerciseId = req.params.id;
    const { childId, answers } = req.body;
    const ex = db.getExerciseById(exerciseId);

    const score = answers.filter((a: any) => a.isCorrect).length;
    const totalQuestions = answers.length || (ex ? ex.questions.length : 0);
    const starsAwarded = score;

    const submission = db.saveSubmission({
      id: `sub-${Date.now()}`,
      exerciseId,
      exerciseTitle: ex ? ex.title : 'Latihan Matematik',
      childId,
      answers,
      score,
      totalQuestions,
      starsAwarded,
      completedAt: new Date().toISOString()
    });

    res.json(submission);
  });

  app.post('/api/submissions', (req, res) => {
    const { exerciseId, exerciseTitle, childId, answers, score, totalQuestions, starsAwarded } = req.body;
    if (!exerciseId || !childId) return res.status(400).json({ error: 'Missing required submission fields' });

    const submission = db.saveSubmission({
      id: `sub-${Date.now()}`,
      exerciseId,
      exerciseTitle: exerciseTitle || 'Latihan Matematik',
      childId,
      answers,
      score,
      totalQuestions,
      starsAwarded,
      completedAt: new Date().toISOString()
    });

    res.json(submission);
  });

  app.get('/api/submissions', (req, res) => {
    const childId = req.query.childId as string;
    const list = db.getSubmissions(childId);
    res.json(list);
  });

  // Mastery & Weak Areas
  app.get('/api/child/:childId/mastery', (req, res) => {
    const childId = req.params.childId;
    const records = db.getMasteryRecords(childId);
    const weakAreas = db.getWeakAreaInsights(childId);
    res.json({ records, weakAreas });
  });

  // Rewards & Stars
  app.get('/api/child/:childId/rewards', (req, res) => {
    const childId = req.params.childId;
    const child = db.getChildById(childId);
    if (!child) return res.status(404).json({ error: 'Child not found' });
    const transactions = db.getStarTransactions(childId);
    res.json({ starBalance: child.starBalance, transactions });
  });

  app.post('/api/child/:childId/rewards/deduct', (req, res) => {
    const childId = req.params.childId;
    const { amount, parentNote } = req.body;
    const result = db.deductStars(childId, parseInt(amount, 10), parentNote || 'Ganjaran Ibu Bapa');
    if (!result.success) {
      return res.status(400).json(result);
    }
    res.json(result);
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Jom Belajar server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
