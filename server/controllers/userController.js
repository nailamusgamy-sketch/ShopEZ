import { User } from '../models/Schema.js';

export const users = async (req, res) => res.json(await User.find().select('-password'));
