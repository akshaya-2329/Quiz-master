
let student = localStorage.getItem("qm_student") || "";
let completed = Number(localStorage.getItem("qm_completed")) || 0;
let points = Number(localStorage.getItem("qm_points")) || 0;

let questions = [];
let current = 0;
let score = 0;
let answered = false;
let timer;
let seconds = 300;

const quizData = {
  computer: [
    {q:"What does HTML stand for?",o:["Hyper Text Markup Language","High Text Machine Language","Home Tool Markup Language","Hyper Transfer Mode"],a:0},
    {q:"Which language is used for styling websites?",o:["Python","CSS","Java","C"],a:1},
    {q:"Which is a programming language?",o:["HTML","CSS","JavaScript","HTTP"],a:2},
    {q:"What does CPU stand for?",o:["Central Processing Unit","Computer Personal Unit","Central Program Utility","Control Power Unit"],a:0},
    {q:"Which stores data in a browser?",o:["Keyboard","Local Storage","Monitor","Mouse"],a:1}
  ],
  math: [
    {q:"What is 12 × 5?",o:["50","60","65","55"],a:1},
    {q:"What is the square of 9?",o:["18","72","81","90"],a:2},
    {q:"What is 100 ÷ 4?",o:["20","25","30","40"],a:1},
    {q:"What is 15 + 27?",o:["40","41","42","43"],a:2},
    {q:"What is 2³?",o:["4","6","8","10"],a:2}
  ],
  science: [
    {q:"Which planet is known as the Red Planet?",o:["Earth","Mars","Venus","Jupiter"],a:1},
    {q:"What is the chemical symbol for water?",o:["CO2","O2","H2O","NaCl"],a:2},
    {q:"Which gas do plants absorb?",o:["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],a:1},
    {q:"What is the centre of an atom called?",o:["Nucleus","Cell","Electron","Molecule"],a:0},
    {q:"Which organ pumps blood?",o:["Lungs","Brain","Heart","Kidney"],a:2}
  ],
  gk: [
    {q:"What is the capital of India?",o:["Mumbai","New Delhi","Chennai","Hyderabad"],a:1},
    {q:"Which is the largest ocean?",o:["Indian","Atlantic","Pacific","Arctic"],a:2},
    {q:"How many days are in a leap year?",o:["364","365","366","367"],a:2},
    {q:"Which is the national animal of India?",o:["Lion","Tiger","Elephant","Peacock"],a:1},
    {q:"Which planet is closest to the Sun?",o:["Earth","Venus","Mars","Mercury"],a:3}
  ]
};

function login() {
  const name = document.getElementById("username").value.trim();
  if (!name) {
    alert("Please enter your name!");
    return;
  }
  student = name;
  localStorage.setItem("qm_student", name);
  showApp();
}

function showApp() {
  if (!student) return;
  document.getElementById("loginSection").hidden = true;
  document.getElementById("app").hidden = false;
  document.getElementById("studentName").textContent = student;
  updateStats();
  loadNotes();
}

if (student) showApp();

function startQuiz(subject) {
  questions = quizData[subject];
  current = 0;
  score = 0;
  seconds = 300;

  document.getElementById("quizTitle").textContent =
    subject.charAt(0).toUpperCase() + subject.slice(1) + " Quiz";

  document.getElementById("quizSection").hidden = false;
  document.getElementById("resultSection").hidden = true;
  document.getElementById("quizSection").scrollIntoView({behavior:"smooth"});

  clearInterval(timer);
  showQuestion();
  timer = setInterval(() => {
    seconds--;
    document.getElementById("timer").textContent =
      Math.floor(seconds/60) + ":" + String(seconds%60).padStart(2,"0");
    if (seconds <= 0) finishQuiz();
  },1000);
}

function showQuestion() {
  answered = false;
  const q = questions[current];

  document.getElementById("questionNumber").textContent =
    `Question ${current+1} of ${questions.length}`;

  document.getElementById("question").textContent = q.q;
  document.getElementById("feedback").textContent = "";
  document.getElementById("nextBtn").disabled = true;

  const container = document.getElementById("options");
  container.innerHTML = "";

  q.o.forEach((option,index) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = option;
    btn.onclick = () => chooseAnswer(index,btn);
    container.appendChild(btn);
  });
}

function chooseAnswer(index,button) {
  if (answered) return;
  answered = true;

  const correct = questions[current].a;
  const buttons = document.querySelectorAll(".option");

  buttons.forEach((btn,i) => {
    btn.disabled = true;
    if (i === correct) btn.classList.add("correct");
  });

  if (index === correct) {
    score++;
    document.getElementById("feedback").textContent = "✓ Correct answer!";
  } else {
    button.classList.add("wrong");
    document.getElementById("feedback").textContent = "Incorrect. See the correct answer highlighted above.";
  }

  document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {
  if (!answered) return;

  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  clearInterval(timer);

  completed++;
  points += score;

  localStorage.setItem("qm_completed",completed);
  localStorage.setItem("qm_points",points);

  document.getElementById("quizSection").hidden = true;
  document.getElementById("resultSection").hidden = false;
  document.getElementById("resultScore").textContent =
    `${score}/${questions.length}`;

  document.getElementById("resultMessage").textContent =
    score >= 4 ? "Excellent work! Keep learning! 🌟" :
    score >= 2 ? "Good effort! Keep practising! 📚" :
    "Keep practising. You can improve! 💪";

  updateStats();
  document.getElementById("resultSection").scrollIntoView({behavior:"smooth"});
}

function closeResult() {
  document.getElementById("resultSection").hidden = true;
  document.getElementById("subjects").scrollIntoView({behavior:"smooth"});
}

function updateStats() {
  document.getElementById("quizCount").textContent = completed;
  document.getElementById("totalScore").textContent = points;

  const average = completed ?
    Math.round(points/(completed*5)*100) : 0;

  document.getElementById("averageScore").textContent = average + "%";
  document.getElementById("progressFill").style.width = average + "%";
  document.getElementById("progressText").textContent = average + "%";

  document.getElementById("achievement").textContent =
    completed >= 10 ? "🏆 Quiz Champion" :
    completed >= 5 ? "⭐ Active Learner" :
    completed >= 1 ? "📚 Rising Learner" : "🌱 Beginner Learner";
}

function saveNote() {
  const title = document.getElementById("noteTitle").value.trim();
  const content = document.getElementById("noteContent").value.trim();

  if (!title || !content) {
    alert("Enter both title and notes!");
    return;
  }

  const notes = JSON.parse(localStorage.getItem("qm_notes") || "[]");
  notes.push({title,content});
  localStorage.setItem("qm_notes",JSON.stringify(notes));

  document.getElementById("noteTitle").value = "";
  document.getElementById("noteContent").value = "";
  loadNotes();
}

function loadNotes() {
  const notes = JSON.parse(localStorage.getItem("qm_notes") || "[]");
  const container = document.getElementById("savedNotes");
  container.innerHTML = "";

  notes.forEach((note,index) => {
    const div = document.createElement("div");
    const heading = document.createElement("h3");
    const paragraph = document.createElement("p");
    const del = document.createElement("button");

    heading.textContent = note.title;
    paragraph.textContent = note.content;
    del.textContent = "Delete";
    del.onclick = () => {
      notes.splice(index,1);
      localStorage.setItem("qm_notes",JSON.stringify(notes));
      loadNotes();
    };

    div.append(heading,paragraph,del);
    container.appendChild(div);
  });
}

document.getElementById("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
};

document.getElementById("logoutBtn").onclick = () => {
  clearInterval(timer);
  localStorage.removeItem("qm_student");
  student = "";
  document.getElementById("app").hidden = true;
  document.getElementById("loginSection").hidden = false;
};
