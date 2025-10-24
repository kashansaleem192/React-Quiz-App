import { useState, useEffect } from "react";
import "../Quiz/Quiz.css"
function Quiz() {
  const questions = [
    {
      id: 1,
      question: "Which keyword is used to declare a variable in JavaScript?",
      options: ["var", "int", "letvar", "constvar"],
      answer: "var",
    },
    {
      id: 2,
      question: "Which company developed JavaScript?",
      options: ["Microsoft", "Netscape", "Google", "Apple"],
      answer: "Netscape",
    },
    {
      id: 3,
      question: "What is the correct file extension for JavaScript files?",
      options: [".js", ".java", ".py", ".txt"],
      answer: ".js",
    },
    {
      id: 4,
      question: "Which symbol is used for comments in JavaScript?",
      options: ["//", "/* */", "#", "<!-- -->"],
      answer: "//",
    },
    {
      id: 5,
      question: "Which method is used to print something in the console?",
      options: ["print()", "display()", "console.log()", "write()"],
      answer: "console.log()",
    },
    {
      id: 6,
      question: "Which of the following is NOT a JavaScript data type?",
      options: ["Number", "String", "Boolean", "Float"],
      answer: "Float",
    },
    {
      id: 7,
      question: "How do you create a function in JavaScript?",
      options: [
        "function myFunc()",
        "def myFunc()",
        "func myFunc()",
        "create function myFunc()",
      ],
      answer: "function myFunc()",
    },
    {
      id: 8,
      question: "Which operator is used to assign a value to a variable?",
      options: ["=", "==", "===", ":"],
      answer: "=",
    },
    {
      id: 9,
      question: "Which event occurs when the user clicks on an HTML element?",
      options: ["onmouseclick", "onchange", "onclick", "onmouseover"],
      answer: "onclick",
    },
    {
      id: 10,
      question: "How do you call a function named ‘myFunction’?",
      options: [
        "call myFunction",
        "myFunction()",
        "call function myFunction",
        "execute myFunction",
      ],
      answer: "myFunction()",
    },
  ];

  const [ques, setQues] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);

  useEffect(() => {
    if (timeLeft === 0) {
      handleAnswer(null);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleAnswer = (option) => {
    const newAnswers = [...userAnswers];
    newAnswers[ques] = option ? option : "Time Over"
    setUserAnswers(newAnswers);
    setTimeLeft(20);


    if (option === questions[ques].answer) {
      setScore(score + 1);
    }

    const nextQues = ques + 1;
    if (nextQues < questions.length) {
      setQues(nextQues);
    } else {
      setShowScore(true);
    }
  };


  const restartQuiz = () => {
    setQues(0);
    setScore(0);
    setShowScore(false);
    setUserAnswers([]);
    setShowAllAnswers(false);
  };

  return (
    <div className="main-container">
      <div className="container  box">
        <div className="quiz-content text-center" ><h1> 🧠JavaScript Quiz</h1>

          {showScore ? (
            <>
              <h3>
                Your score: {score} / {questions.length}
              </h3>

              {!showAllAnswers ? (
                <button
                  onClick={() => setShowAllAnswers(true)}
                >
                  Show Answers
                </button>
              ) : (
                <>
                  <div className="result-box">
                    <h3>Selected vs Correct Answers:</h3>
                    {questions.map((q, index) => (
                      <div key={q.id} >
                        <strong>Q{index + 1}:</strong> {q.question}
                        <p>
                          ✅ <b>Right Answer:</b> {q.answer}
                        </p>
                        <p>
                          🧠 <b>Your Answer:</b>{" "}
                          {userAnswers[index] ? userAnswers[index] : "Not Answered"}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <button
                onClick={restartQuiz} >
                Restart
              </button>
            </>
          ) : (
            <>
              <div className="time-box">
                <h3>
                  Question {ques + 1} of {questions.length}
                </h3>
                <h4>⏱️ Time Left: <span>{timeLeft} </span> seconds</h4>
              </div>

              <p>{questions[ques].question}</p>
              {questions[ques].options.map((option, index) => (
                <div key={index}>
                  <button onClick={() => handleAnswer(option)}>
                    {option}
                  </button>
                </div>
              ))}
            </>
          )}</div>
      </div>
    </div>
  );
}

export default Quiz;
