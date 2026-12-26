import { Admin } from '../models/Schema.js';

export const home = async (req, res) => res.json((await Admin.findOne()) || { banner: '', categories: [] });

export async function setBanner(req, res) {
  await Admin.updateOne({}, { banner: String(req.body.banner) }, { upsert: true });
  res.json({ message: 'Banner updated' });
}
