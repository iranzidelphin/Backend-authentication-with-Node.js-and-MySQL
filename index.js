import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import connectpool from './db.js';
import routes from './routes/routes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", routes);

// Serve frontend (register & login pages)
app.use(express.static(path.join(__dirname, 'routes', 'frontend')));

const PORT = process.env.PORT || 3000;


if(connectpool) {
    console.log("So denko your Database called register has been  connected successfully");
} else {
    console.log("Database connection failed");
}

app.listen(PORT, () => {
  console.log(`My denko Server is running on port ${PORT}`);
});