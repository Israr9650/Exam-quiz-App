
const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('./config/db');
const Question = require('./models/Question');

const sampleQuestions = [
  { question: 'What is the capital of India?', options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'], correctAnswer: 1 },
  { question: 'Which company developed React?', options: ['Google', 'Facebook', 'Microsoft', 'Apple'], correctAnswer: 1 },
  { question: 'Which HTTP method is idempotent?', options: ['POST', 'PUT', 'PATCH', 'DELETE'], correctAnswer: 1 },
  { question: 'What does CSS stand for?', options: ['Colorful Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets', 'Creative Style Sheets'], correctAnswer: 1 },
  { question: 'MongoDB stores data as?', options: ['Tables', 'Rows', 'Documents', 'Arrays'], correctAnswer: 2 },
  { question: 'Which is NOT a JavaScript data type?', options: ['Number', 'String', 'Character', 'Boolean'], correctAnswer: 2 },
  { question: 'Node.js is built on?', options: ['V8 engine', 'SpiderMonkey', 'Java VM', 'Chakra'], correctAnswer: 0 },
  { question: 'Which hook manages state in React?', options: ['useFetch', 'useEffect', 'useState', 'useMemo'], correctAnswer: 2 },
  { question: 'Express is a ____ for Node.js', options: ['Database', 'Framework', 'Library', 'Language'], correctAnswer: 1 },
  { question: 'Which command initializes a new npm project?', options: ['npm start', 'npm init', 'npm install', 'npm build'], correctAnswer: 1 },
  { question: 'What does REST stand for?', options: ['Representational State Transfer', 'Remote Execution Standard', 'Reliable State Transfer', 'ReSTyle'], correctAnswer: 0 },
  { question: 'Which status code means Unauthorized?', options: ['200', '201', '401', '404'], correctAnswer: 2 }
];

(async () => {
  try {
    await connectDB();
    await Question.deleteMany({});
    await Question.insertMany(sampleQuestions);
    console.log('Sample questions seeded');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
