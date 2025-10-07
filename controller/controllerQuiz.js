const Quiz = require('../models/quiz');
const mongoose = require('mongoose');

// Create a new quiz question
const createQuiz = async (req, res) => {
    try {
        const { questionText, type, options, answer }  = req.body;
        // Normalize answer to an array so storage is consistent
        const normalizedAnswer = Array.isArray(answer) ? answer : [answer];
        const newQuiz = new Quiz({ questionText, type, options, answer: normalizedAnswer });
        const savedQuiz = await newQuiz.save();
        res.status(201).json(savedQuiz);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all quiz questions
const getAllQuizzes = async (req, res) => {
    try {
        const quizzes = await Quiz.find();
        res.status(200).json(quizzes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a single quiz question by ID
const getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }
        res.status(200).json(quiz);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Submit quiz
const submitQuiz = async (req, res) => {
    try {
        console.log("req body = "+req.body)
        const { answers } = req.body; // Expecting an array of { questionId, answer }
        let score = 0;

        if (!Array.isArray( )) {
            return res.status(400).json({ message: 'answers must be an array' });
        }

        // Helper: compare two arrays for equality ignoring order
        const arraysEqualIgnoreOrder = (a, b) => {
            if (!Array.isArray(a) || !Array.isArray(b)) return false;
            if (a.length !== b.length) return false;
            const sortedA = [...a].map(String).sort();
            const sortedB = [...b].map(String).sort();
            return sortedA.every((v, i) => v === sortedB[i]);
        };

        for (const { questionId, answer } of answers) {
            const quiz = await Quiz.findById(questionId);
            if (quiz) {
                // Normalize submitted answer to array to support single or multiple selections
                const submitted = Array.isArray(answer) ? answer : [answer];
                // quiz.answer is stored as an array now
                if (arraysEqualIgnoreOrder(quiz.answer, submitted)) {
                    score++;
                }
            }
        }

        res.status(200).json({ score });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createQuiz, getAllQuizzes, getQuizById, submitQuiz };