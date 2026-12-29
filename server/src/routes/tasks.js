import { Router } from 'express';
import mongoose from 'mongoose';
import Task from '../models/Task.js';
import Profile from '../models/Profile.js';

const router = Router();
const categories = ['Work', 'Learning', 'Personal', 'Projects'];
const priorities = ['Low', 'Medium', 'High'];
const statuses = ['Pending', 'In Progress', 'Completed'];

function validateMission(body) {
  const title = String(body.title || '').trim();
  if (!title) return { error: 'Mission title is required.' };
  if (body.category && !categories.includes(body.category)) return { error: 'Invalid category.' };
  if (body.priority && !priorities.includes(body.priority)) return { error: 'Invalid priority.' };
  if (body.status && !statuses.includes(body.status)) return { error: 'Invalid status.' };
  return { value: { title, description: String(body.description || '').trim(), category: body.category || 'Work', priority: body.priority || 'Medium', status: body.status || 'Pending', dueDate: body.dueDate || null } };
}

router.get('/', async (_req, res, next) => {
  try { const tasks = await Task.find().sort({ createdAt: -1 }); res.json(tasks.map(task => { if (task.completed) task.status = 'Completed'; return task; })); } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try { const parsed = validateMission(req.body); if (parsed.error) return res.status(400).json({ message: parsed.error }); res.status(201).json(await Task.create(parsed.value)); } catch (error) { next(error); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid mission ID.' });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Mission not found.' });
    const parsed = validateMission({ ...task.toObject(), ...req.body });
    if (parsed.error) return res.status(400).json({ message: parsed.error });
    const wasCompleted = task.status === 'Completed';
    Object.assign(task, parsed.value); task.completed = task.status === 'Completed';
    if (!wasCompleted && task.status === 'Completed' && !task.xpAwarded) {
      task.xpAwarded = true;
      const profile = await Profile.findOneAndUpdate({ key: 'mission-control' }, {}, { upsert: true, new: true, setDefaultsOnInsert: true });
      profile.xp += 10; profile.completedMissions += 1;
      profile.achievements = ['first-mission', 'five-completed', 'ten-completed', 'twenty-five-completed'].filter((key, index) => profile.completedMissions >= [1, 5, 10, 25][index]);
      await profile.save();
    }
    await task.save(); res.json(task);
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try { if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid mission ID.' }); const task = await Task.findByIdAndDelete(req.params.id); if (!task) return res.status(404).json({ message: 'Mission not found.' }); res.json({ message: 'Mission deleted.' }); } catch (error) { next(error); }
});

export default router;
