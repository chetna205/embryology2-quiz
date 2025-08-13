// Correct answers and explanations for each question
const answers = {
    q1: { correct: "B", explanation: "The fetal part of the placenta comes from the chorion frondosum (chorion with numerous villi), while the maternal part comes from the decidua basalis." },
    q2: { correct: "C", explanation: "The vitelline duct (omphalomesenteric duct) connects the yolk sac to the midgut; persistence leads to Meckel’s diverticulum." },
    q3: { correct: "B", explanation: "The cardiovascular system, blood cells, and heart develop from mesoderm (specifically, the splanchnic layer)." },
    q4: { correct: "C", explanation: "By day 28, both anterior and posterior neuropores close. Failure leads to neural tube defects like anencephaly or spina bifida." },
    q5: { correct: "B", explanation: "Endoderm forms the epithelial lining of the GI tract, respiratory tract, and glands like the liver and pancreas." },
    q6: { correct: "B", explanation: "The primitive heart starts beating by day 22–23 (week 3), enabling early circulation in the embryo." },
    q7: { correct: "B", explanation: "Failure of the urorectal septum to separate the cloaca results in a common channel for urinary, genital, and intestinal tracts (persistent cloaca)." },
    q8: { correct: "C", explanation: "The left 6th aortic arch forms the ductus arteriosus, a fetal shunt between the pulmonary artery and aorta." },
    q9: { correct: "B", explanation: "The syncytiotrophoblast secretes human chorionic gonadotropin (hCG) to maintain progesterone production from the corpus luteum during early pregnancy." },
  //  q10: { correct: "C", explanation: "" }
};

function submitQuiz() {
    let score = 0;

    // Loop through each question
    for (let key in answers) {
        const question = document.querySelector(`input[name="${key}"]:checked`);
        const labels = document.querySelectorAll(`input[name="${key}"]`);
        
        // Remove old highlights
        labels.forEach(input => {
            input.parentElement.classList.remove('correct', 'incorrect');
            input.parentElement.style.fontSize = "1rem";
        });

        if (question) {
            if (question.value === answers[key].correct) {
                // Correct answer
                question.parentElement.classList.add('correct');
                question.parentElement.style.fontSize = "1.2rem";
                score++;
            } else {
                // Wrong answer
                question.parentElement.classList.add('incorrect');
                question.parentElement.style.fontSize = "1.2rem";

                // Highlight correct answer
                const correctInput = document.querySelector(`input[name="${key}"][value="${answers[key].correct}"]`);
                correctInput.parentElement.classList.add('correct');
                correctInput.parentElement.style.fontSize = "1.2rem";

                // Show explanation
                const hintDiv = document.createElement("div");
                hintDiv.style.color = "black";
                hintDiv.style.fontSize = "1rem";
                hintDiv.style.background = "rgba(255,255,255,0.8)";
                hintDiv.style.padding = "5px";
                hintDiv.style.marginTop = "5px";
                hintDiv.innerHTML = `<strong>Explanation:</strong> ${answers[key].explanation}`;
                correctInput.parentElement.parentElement.appendChild(hintDiv);
            }
        }
    }

    // Show final score
    document.getElementById("result").textContent = `You scored ${score} / ${Object.keys(answers).length}`;
}

// Hint function
function showHint(num) {
    document.getElementById(`hint${num}`).style.display = "block";
}
