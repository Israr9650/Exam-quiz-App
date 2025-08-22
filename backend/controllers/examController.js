
const Question = require('../models/Question');

const startExam = async (req, res) => {
  try {
    const size = Number(req.query.size) || 10;
    const questions = await Question.aggregate([
      { $sample: { size } },
      { $project: { _id: 1, question: 1, options: 1 } } // hide correctAnswer
    ]);
    return res.json({ questions, durationSec: 1800 }); // 30 mins
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

const submitExam = async (req, res) => {
  try {
    const { answers } = req.body; // [{questionId, selectedIndex}]
    if (!Array.isArray(answers)) return res.status(400).json({ message: 'answers array required' });

    const ids = answers.map(a => a.questionId);
    const dbQuestions = await Question.find({ _id: { $in: ids } }, { _id: 1, correctAnswer: 1 }).lean();

    const correctMap = new Map(dbQuestions.map(q => [q._id.toString(), q.correctAnswer]));
    let score = 0;
    let total = answers.length;
    answers.forEach(a => {
      const correctIdx = correctMap.get(a.questionId);
      if (typeof correctIdx === 'number' && correctIdx === a.selectedIndex) score += 1;
    });

    return res.json({ score, total });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { startExam, submitExam };
