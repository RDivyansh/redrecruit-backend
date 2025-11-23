import fs from 'fs';
import path from 'path';
export function ensureUploadsDir(){
  const dir = path.join(process.cwd(), process.env.UPLOADS_DIR || 'uploads');
  if(!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}
