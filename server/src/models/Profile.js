import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  key: { type: String, unique: true, default: 'mission-control' }, xp: { type: Number, default: 0 }, completedMissions: { type: Number, default: 0 }, achievements: { type: [String], default: [] }
}, { timestamps: true });

export default mongoose.model('Profile', profileSchema);
