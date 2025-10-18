import { Router } from 'express';
import multer from 'multer';
import fs from 'fs/promises';
import { supabase } from '../../config/supabase';
import { env } from '../../config/env';

const upload = multer({ dest: 'temp_uploads/' });
const router = Router();

router.post('/upload', upload.single('file'), async (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).json({ error: 'No file' });

  const buffer = await fs.readFile(file.path);
  const filePath = `uploads/${Date.now()}_${file.originalname}`;

  const { data, error } = await supabase.storage.from(env.SUPABASE_BUCKET)
    .upload(filePath, buffer, { contentType: 'application/pdf', upsert: true });

  await fs.unlink(file.path);

  if (error) return res.status(500).json({ error: error.message });

  const { data: publicUrl } = supabase.storage.from(env.SUPABASE_BUCKET).getPublicUrl(data.path);
  return res.json({ path: data.path, url: publicUrl.publicUrl });
});

export { router as pdfRouter };
