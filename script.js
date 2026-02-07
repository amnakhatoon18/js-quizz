 // Quiz Questions
const quiz = [
  {
    question: "What type of language is JavaScript?",
    options: ["1) Programming", "2) Markup", "3) Styling", "4) Database"],
    correctAnswer: 1
  },
  {
    question: "Who created JavaScript?",
    options: ["1) Bill Gates", "2) Mark Zuckerberg", "3) Brendan Eich", "4) Elon Musk"],
    correctAnswer: 3
  },
  {
    question: "Which method is used to print output in the console?",
    options: ["1) print()", "2) echo()", "3) console.log()", "4) write()"],
    correctAnswer: 3
  },
  {
    question: "What is the file extension of JavaScript?",
    options: ["1) .java", "2) .js", "3) .html", "4) .css"],
    correctAnswer: 2
  }
];

let score = 0;

console.log("📝 JavaScript Quiz Started!");
console.log("---------------------------");

for (let i = 0; i < quiz.length; i++) {
  console.log(`\nQ${i + 1}: ${quiz[i].question}`);
  
  for (let j = 0; j < quiz[i].options.length; j++) {
    console.log(quiz[i].options[j]);
  }

  let userAnswer = prompt("Enter your answer number (1-4):");
  userAnswer = Number(userAnswer);

  if (userAnswer === quiz[i].correctAnswer) {
    console.log("✅ Correct Answer!");
    score++;
  } else {
    console.log("❌ Wrong Answer!");
  }
}

console.log("\n---------------------------");
console.log("🎯 Quiz Completed!");
console.log(`📊 Your Score: ${score} / ${quiz.length}`);

if (score === quiz.length) {
  console.log("🔥 Excellent! Perfect Score!");
} else if (score >= quiz.length / 2) {
  console.log("👍 Good Job! Keep practicing.");
} else {
  console.log("📘 Keep learning! Try again.");
}

