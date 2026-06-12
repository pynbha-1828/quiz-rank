// ================= REGISTER =================
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const fullname = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        if (users.some(user => user.email === email)) {
            alert("Email already registered");
            return;
        }

      users.push({
    fullname,
    email,
    password,
    joinedDate: new Date().toLocaleDateString()
});
        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful");
        window.location.href = "login.html";
    });
}


// ================= LOGIN =================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];
        const user = users.find(
            u => u.email === email && u.password === password
        );

        if (user) {
            localStorage.setItem("currentUser", user.fullname);
            localStorage.setItem("userId", user.email);
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Email or Password");
        }
    });
}


// ================= DASHBOARD =================
const startQuiz = document.getElementById("startQuiz");

if (startQuiz) {
    startQuiz.addEventListener("click", () => {
        window.location.href = "quiz.html";
    });
}


// ================= RESULT PAGE =================
if (window.location.pathname.includes("result.html")) {

    const score = Number(localStorage.getItem("score")) || 0;
    const total = Number(localStorage.getItem("total")) || 0;

    const percentage =
        total > 0 ? ((score / total) * 100).toFixed(0) : 0;

    document.getElementById("score").textContent = score;
    document.getElementById("total").textContent = total;
    document.getElementById("percentage").textContent = percentage;

    const message = document.getElementById("message");

    if (percentage >= 80) {
        message.textContent = "Excellent! 🎉";
    } else if (percentage >= 50) {
        message.textContent = "Good Job! 👍";
    } else {
        message.textContent = "Keep Practicing! 📚";
    }

    const leaderboardBtn =
        document.getElementById("leaderboardBtn");

    if (leaderboardBtn) {
        leaderboardBtn.addEventListener("click", () => {
            window.location.href = "leaderboard.html";
        });
    }

    const dashboardBtn =
        document.getElementById("dashboardBtn");

    if (dashboardBtn) {
        dashboardBtn.addEventListener("click", () => {
            window.location.href = "dashboard.html";
        });
    }
}