
const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: { type: [String], required: true, validate: v => v.length >= 2 },
  correctAnswer: { type: Number, required: true } // index of correct option
}, { timestamps: true });

module.exports = mongoose.model('Question', questionSchema);
