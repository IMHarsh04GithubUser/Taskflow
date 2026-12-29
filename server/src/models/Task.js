import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 500, default: '' },
  category: { type: String, enum: ['Work', 'Learning', 'Personal', 'Projects'], default: 'Work' },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },
  completed: { type: Boolean, default: false },
  dueDate: { type: Date, default: null },
  xpAwarded: { type: Boolean, default: false }
}, { timestamps: true });

taskSchema.index({ createdAt: -1 });
export default mongoose.model('Task', taskSchema);
