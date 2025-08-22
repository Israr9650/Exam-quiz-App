
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const examRoutes = require('./routes/examRoutes');

dotenv.config();
const app = express();

// Middlewares
app.use(cors({ origin: ['http://localhost:5173'], credentials: false }));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/exam', examRoutes);

app.get('/', (req, res) => res.send('Exam API running'));

const PORT = process.env.PORT || 5000;

// DB + server start
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch((err) => {
  console.error('Failed to connect DB', err);
  process.exit(1);
});
