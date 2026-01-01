const questions = [
    {
        question: "When was Chhatrapati Shivaji Maharaj born?",
        answers: [
            { text: "19 jan 1640", correct: false },
            { text: "19 Feb 1630", correct: true },
            { text: "25 Dec 1634", correct: false },
            { text: "19 Apr 1560", correct: false },
        ]
    },
    {
        question: "Where was Shivaji Maharaj born?",
        answers: [
            { text: " Gingee Fort", correct: false },
            { text: "Pratapgad Fort", correct: false },
            { text: "Torna Fort", correct: false },
            { text: "Shivneri Fort", correct: true },
        ]
    },
    {
         question: "Which fort was first captured by Shivaji Maharaj?",
        answers: [
            { text: "Torna Fort", correct: true },
            { text: " Gingee Fort", correct: false },
            { text: "Pratapgad Fort", correct: false },
            { text: "Raigad Fort", correct: false },
        ]
    },
    {
        question: "When was Shivaji Maharaj crowned?",
        answers: [
            { text: " In 1765", correct: false },
            { text: "In 1670", correct: false },
            { text: "In 1674", correct: true },
            { text: "In 1675", correct: false },
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resatState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });

}


    function resatState(){
        nextButton.style.display = ("none");
        while(answerButtons.firstChild){
            answerButtons.removeChild(answerButtons.firstChild);
        }
    }


    function selectAnswer(e){
        const selectedBtn = e.target;
        const isCorrect = selectedBtn.dataset.correct === "true";
        if(isCorrect){
            selectedBtn.classList.add("correct");
            score++ ;
        }else{
            selectedBtn.classList.add("incorrect");
        }
        Array.from(answerButtons.children).forEach(button => {
            if(button.dataset.correct === "true"){
                button.classList.add("correct");
            }
            button.disabled = true;
        });
        nextButton.style.display = "block";
    }

    function showScore(){
        resatState();
        questionElement.innerHTML = `You Scored ${score} out of ${questions.length}!`;
        nextButton.innerHTML = "Play Again";
        nextButton.style.display = "block";
    }


    function handleNextButton(){
        currentQuestionIndex++;
        if(currentQuestionIndex < questions.length){
            showQuestion();
        }else{
            showScore();
        }
    }

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});


startQuiz();