import { Router } from 'express';
import Task from '../models/Task.js';
import Profile from '../models/Profile.js';

const router = Router();
const milestones = [{ key: 'first-mission', label: 'First Mission', threshold: 1 }, { key: 'five-completed', label: '5 Missions Completed', threshold: 5 }, { key: 'ten-completed', label: '10 Missions Completed', threshold: 10 }, { key: 'twenty-five-completed', label: '25 Missions Completed', threshold: 25 }];

router.get('/', async (_req, res, next) => {
  try { const [profile, total, completed] = await Promise.all([Profile.findOneAndUpdate({ key: 'mission-control' }, {}, { upsert: true, new: true, setDefaultsOnInsert: true }), Task.countDocuments(), Task.countDocuments({ $or: [{ status: 'Completed' }, { completed: true }] })]); const pending = total - completed; const level = Math.floor(profile.xp / 100) + 1; res.json({ profile, stats: { total, completed, pending, completion: total ? Math.round(completed / total * 100) : 0 }, level, currentLevelXp: profile.xp % 100, nextLevelXp: 100 }); } catch (error) { next(error); }
});

router.post('/complete/:id', async (req, res, next) => {
  try { const task = await Task.findById(req.params.id); if (!task) return res.status(404).json({ message: 'Mission not found.' }); if (task.status === 'Completed' || task.completed) return res.json({ task, awarded: false }); task.status = 'Completed'; task.completed = true; const profile = await Profile.findOneAndUpdate({ key: 'mission-control' }, {}, { upsert: true, new: true, setDefaultsOnInsert: true }); if (!task.xpAwarded) { task.xpAwarded = true; profile.xp += 10; profile.completedMissions += 1; profile.achievements = milestones.filter(m => profile.completedMissions >= m.threshold).map(m => m.key); await profile.save(); } await task.save(); res.json({ task, awarded: true, profile }); } catch (error) { next(error); }
});

export { milestones };
export default router;
