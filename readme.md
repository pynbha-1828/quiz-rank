QuizRank - README

📌 Project Overview

QuizRank is a frontend-based quiz application that allows users to register, log in, take quizzes, view their results, track their performance, and compete on a leaderboard.

The application is built using HTML, CSS, and JavaScript, with browser Local Storage used for data persistence.

---

🚀 Features

User Authentication

- User Registration
- User Login
- Duplicate email prevention
- Logout functionality

Quiz System

- 10 multiple-choice questions
- Questions loaded from a JSON file
- Previous and Next navigation
- Answer validation before submission
- Automatic score calculation

Timer

- 5-minute countdown timer
- Quiz submission after completion

Results

- Displays obtained score
- Shows total marks
- Calculates percentage
- Displays performance messages

Leaderboard

- Displays users ranked by score
- Prevents duplicate entries for the same user
- Updates only when a user achieves a higher score

Profile

- Displays user name
- Displays joined date
- Shows highest score
- Shows average score

Dashboard

- Welcome message
- Total quizzes statistics
- Highest score statistics
- Average score statistics
- Quick navigation buttons

---

🛠 Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Browser Local Storage

---

📂 Project Structure

public/

├── home.html

├── register.html

├── login.html

├── dashboard.html

├── instruction.html

├── quiz.html

├── result.html

├── leaderboard.html

├── profile.html

├── style.css

├── script.js

├── quiz.js

├── timer.js

└── question.json

---

⚙️ How to Run the Project

1. Download or clone the project.

2. Open the project folder in Visual Studio Code.

3. Install the Live Server extension.

4. Right-click on "home.html".

5. Select Open with Live Server.

6. Register a new account.

7. Log in and start taking quizzes.

---

💾 Data Storage

The application stores data using Local Storage.

Stored Keys:

- "users" – Registered users
- "currentUser" – Logged-in user's name
- "userId" – Logged-in user's email
- "leaderboard" – Leaderboard records
- "score" – Latest quiz score
- "total" – Total quiz questions

---

🧪 Testing Scenarios

Registration

- Register with a new email.
- Verify duplicate emails are rejected.

Login

- Login with valid credentials.
- Verify invalid credentials show an error.

Quiz

- Attempt all questions.
- Verify unanswered submissions are prevented.

Result

- Check score and percentage calculations.

Leaderboard

- Verify users are sorted by highest score.
- Verify the same user is not added multiple times.

Profile

- Verify joined date is displayed.
- Verify highest score is correct.
- Verify average score is calculated correctly.

---

🔮 Future Enhancements

- Backend integration using Node.js and MongoDB
- Password encryption
- Admin panel
- Category-based quizzes
- Difficulty levels
- User avatars
- Responsive mobile design improvements
- Certificate generation

---

👨‍💻 Author

Developed as a Quiz Management System project using HTML, CSS, and JavaScript.

Project Name: QuizRank