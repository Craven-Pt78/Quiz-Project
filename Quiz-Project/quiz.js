(function() {
  
  const quizQuestions = [
    { question: "What is the smallest Prime Number?", answer: "2" },
    { question: "Which planet is known as the Red Plant?", answer: "Mars" },
    { question: "What is the chemical symbol for gold?", answer: "Au" },
    { question: "Who wrote the famous play Romeo and Juliet?", answer: "William Shakespeare" },
    { question: "Solve this: 25% of 200=?", answer: "50" }
  ];

  
  function runQuiz() {
    let score = 0;
    for (let i = 0; i < quizQuestions.length; i++) {
      let userAnswer = prompt(quizQuestions[i].question);
      if (userAnswer === null) {
        alert("Quiz cancelled.");
        return;
      }
      userAnswer = userAnswer.toLowerCase().trim();
      if (userAnswer === quizQuestions[i].answer) {
        alert("Correct!");
        score++;
      } else {
        alert("Wrong! The correct answer is " + quizQuestions[i].answer + ".");
      }
    }
    alert("Quiz finished! Your final score is " + score + " out of " + quizQuestions.length + ".");
  }

  runQuiz();
})();