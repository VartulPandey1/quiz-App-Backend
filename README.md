Backend README
===============

Overview
--------
This is a small Express + Mongoose backend for managing quiz questions.
It exposes endpoints to create quizzes, list quizzes, fetch a quiz by id and submit answers for scoring.

Project structure
-----------------
- `server.js` - Application entry point. Registers middleware and routes, connects to MongoDB.
- `routes/quiz.js` - Express router that defines the quiz endpoints.
- `controller/controllerQuiz.js` - Handler implementations for create/get/submit operations.
- `model/quiz.js` - Mongoose schema for quiz documents.
- `frontend/` - Minimal static frontend that demonstrates how to use the API (separate folder).

Requirements
------------
- Node.js (tested with Node 18+ / 20+)
- MongoDB running locally on `mongodb://localhost:27017` (or change the connection string in `server.js`)

Install
-------
From the `backend` directory:

1. Install dependencies:

   npm install

2. Start MongoDB (if not running already). On many systems you can run `mongod` or use your OS's MongoDB service.

Run
---
Start the server:

   node server.js

By default the server listens on port `3000`.

CORS
----
The server includes CORS support for common development origins (localhost ports). If your frontend runs on a different origin, update the `allowedOrigins` array in `server.js` or set `origin: true` in the CORS config for permissive behavior.

API Endpoints
-------------
All endpoints are prefixed with `/quiz`.

1) POST /quiz
   - Create a new quiz document.
   - Content-Type: application/json
   - Body shape (recommended):

     {
       "questionText": "What is 2 + 2?",
       "type": ["MCQ"],
       "options": ["1","2","3","4"],
       "answer": ["4"]
     }

   Notes:
   - `type` in the schema is an array (enum: `MCQ`, `True/False`, `text`). Use `["MCQ"]` or similar.
   - `answer` is stored as an array to support multi-select answers. If you send a single value it will be normalized into an array by the server.

2) GET /quiz
   - Returns an array of quiz documents.

3) GET /quiz/:id
   - Returns the quiz with the given id (404 if not found).

4) POST /quiz/submit
   - Submit answers for scoring.
   - Body shape:

     {
       "answers": [
         { "questionId": "<id>", "answer": ["A"] },
         { "questionId": "<id>", "answer": ["True"] }
       ]
     }

   Notes:
   - The controller normalizes single answers into arrays, and compares stored answers to submitted answers ignoring order. Response is `{ "score": <number> }`.

Front-end
---------
A minimal frontend is included in the `frontend` folder. It is a static HTML/JS/CSS app that:
- lists quizzes
- provides a form to create quizzes
- allows answering quizzes and submitting to `/quiz/submit`

To serve the frontend locally you can use a static server like `http-server` (npm package) or `serve`:

   npx http-server frontend -p 5000

or

   npx serve frontend

Then open the printed URL in your browser.

Notes & Troubleshooting
-----------------------
- If you get `TypeError: argument handler must be a function` when starting the server, ensure `routes/quiz.js` exports an Express `router` (it should `module.exports = router;`) and that `controller/controllerQuiz.js` exports handler functions as `module.exports = { createQuiz, ... }`.
- If you get CORS errors from the frontend, add the frontend's origin to `allowedOrigins` in `server.js` or start the frontend from one of the allowed ports (3000/5173/4200 by default in the server config).
- If POST bodies are not being parsed, ensure `app.use(express.json())` exists in `server.js` (it does by default in this project).

Next improvements (ideas)
------------------------
- Add input validation using `express-validator` or `Joi`.
- Add unit tests for controllers using Jest and in-memory MongoDB.
- Add authentication if you want protected endpoints.

Contact
-------
If you want, I can:
- Update README to include example curl/PowerShell commands.
- Add automated scripts to populate sample data.
- Create a nicer React frontend that uses your endpoints.

