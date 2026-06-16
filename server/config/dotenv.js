import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Goes from server/config/ up to server/ where .env is
dotenv.config({ path: path.join(__dirname, '../.env') });

console.log('ENV loaded, PGHOST:', process.env.PGHOST);