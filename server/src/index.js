import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

if (!process.env.JWT_SECRET || !process.env.MONGO_URI) {
  console.error('Set JWT_SECRET and MONGO_URI in server/.env');
  process.exit(1);
}

await connectDB();
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on port ${port}`));
