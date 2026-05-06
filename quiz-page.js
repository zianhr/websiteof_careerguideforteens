// Quiz questions. Each answer has a "type" used later to calculate the user's result.
const questions = [
  {
    text: "I enjoy activities that involve:",
    answers: [
      { label: "Analyzing data and solving problems", type: "analytical" },
      { label: "Creating and generating new ideas", type: "creative" },
      { label: "Helping and interacting with other people", type: "social" },
      { label: "Building or fixing things", type: "practical" },
      { label: "Leading and organizing tasks", type: "business" }
    ]
  },
  {
    text: "In a school project, I usually prefer to:",
    answers: [
      { label: "Design the visuals, poster, video, or presentation style", type: "creative" },
      { label: "Research facts and make sure the logic is strong", type: "analytical" },
      { label: "Coordinate the group and keep everyone moving", type: "business" },
      { label: "Build the model, prototype, or technical part", type: "practical" },
      { label: "Present, explain, or support teammates", type: "social" }
    ]
  },
  {
    text: "A future job would feel meaningful if I could:",
    answers: [
      { label: "Make useful technology or software", type: "analytical" },
      { label: "Create work that people notice and remember", type: "creative" },
      { label: "Help people feel safer, healthier, or understood", type: "social" },
      { label: "Improve tools, buildings, or systems", type: "practical" },
      { label: "Grow a business or manage money wisely", type: "business" }
    ]
  },
  {
    text: "Which subject or activity sounds most interesting?",
    answers: [
      { label: "Art, design, media, or storytelling", type: "creative" },
      { label: "Mathematics, coding, science, or data", type: "analytical" },
      { label: "Counseling, teaching, health, or community work", type: "social" },
      { label: "Workshops, engineering, construction, or machines", type: "practical" },
      { label: "Business, entrepreneurship, accounting, or marketing", type: "business" }
    ]
  },
  {
    text: "People often say I am good at:",
    answers: [
      { label: "Making things look clear, attractive, and original", type: "creative" },
      { label: "Spotting patterns and solving tricky questions", type: "analytical" },
      { label: "Listening, explaining, and encouraging others", type: "social" },
      { label: "Using tools and learning through hands-on practice", type: "practical" },
      { label: "Planning, persuading, and making decisions", type: "business" }
    ]
  }
];

// Result content for each possible quiz type.
const results = {
  creative: {
    career: "Graphic Designer",
    category: "Creative & Media",
    match: "85% Match",
    suits: [
      "You are creative and imaginative",
      "You enjoy generating new ideas",
      "You pay attention to details",
      "You like flexible work"
    ],
    pathways: [
      "SPM (Arts stream / Social Science)",
      "STPM / Diploma (Graphic / Multimedia)",
      "Bachelor's Degree (Graphic Design / Visual Communication)",
      "Career: Graphic Designer"
    ]
  },
  analytical: {
    career: "Software Engineer",
    category: "Science & Technology",
    match: "88% Match",
    suits: [
      "You enjoy solving logical problems",
      "You like working with systems and ideas",
      "You are patient when testing solutions",
      "You can learn technical skills step by step"
    ],
    pathways: [
      "SPM (Science / Mathematics stream)",
      "STPM / Diploma (Computer Science / IT)",
      "Bachelor's Degree (Software Engineering)",
      "Career: Software Engineer"
    ]
  },
  social: {
    career: "Counselor",
    category: "Helping & Community",
    match: "84% Match",
    suits: [
      "You care about people's wellbeing",
      "You communicate with empathy",
      "You enjoy understanding different situations",
      "You like work that creates positive change"
    ],
    pathways: [
      "SPM (Science / Arts stream)",
      "STPM / Diploma (Psychology / Counseling)",
      "Bachelor's Degree (Counseling / Psychology)",
      "Career: Counselor"
    ]
  },
  practical: {
    career: "Mechanical Technician",
    category: "Technical & Vocational",
    match: "86% Match",
    suits: [
      "You enjoy practical and hands-on tasks",
      "You like seeing how things work",
      "You can stay focused on safety and detail",
      "You learn well through real practice"
    ],
    pathways: [
      "SPM (Science / Technical subjects)",
      "Certificate / Diploma (Mechanical Technology)",
      "Apprenticeship or industry training",
      "Career: Mechanical Technician"
    ]
  },
  business: {
    career: "Marketing Executive",
    category: "Business & Finance",
    match: "83% Match",
    suits: [
      "You enjoy leading and organizing work",
      "You like understanding what people need",
      "You can communicate ideas clearly",
      "You are interested in business growth"
    ],
    pathways: [
      "SPM (Business / Accounting / Arts stream)",
      "STPM / Diploma (Business / Marketing)",
      "Bachelor's Degree (Marketing / Business)",
      "Career: Marketing Executive"
    ]
  }
};

// Elements from quiz.html that this script updates while the user answers questions.
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const questionText = document.querySelector("#question-text");
const answerList = document.querySelector("#answer-list");
const questionCounter = document.querySelector("#question-counter");
const progressBar = document.querySelector("#progress-bar");
const backButton = document.querySelector("#back-question");
const nextButton = document.querySelector("#next-question");
const retakeButton = document.querySelector("#retake-quiz");
const matchedCareer = document.querySelector("#matched-career");
const matchedCategory = document.querySelector("#matched-category");
const matchPercent = document.querySelector("#match-percent");
const suitList = document.querySelector("#suit-list");
const pathwayList = document.querySelector("#pathway-list");

let currentQuestion = 0;
const answers = new Array(questions.length).fill(null);

// Shows the current question, answer choices, counter, and progress bar.
function renderQuestion() {
  const question = questions[currentQuestion];
  questionText.textContent = question.text;
  questionCounter.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  backButton.disabled = currentQuestion === 0;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "See Results" : "Next";

  answerList.innerHTML = question.answers
    .map((answer, index) => `
      <label class="quiz-option">
        <input type="radio" name="quiz-answer" value="${answer.type}" ${answers[currentQuestion] === answer.type ? "checked" : ""}>
        <span>${answer.label}</span>
      </label>
    `)
    .join("");
}

// Counts selected answer types and returns the strongest matching category.
function getTopType() {
  const scores = answers.reduce((total, answer) => {
    if (!answer) return total;
    total[answer] = (total[answer] || 0) + 1;
    return total;
  }, {});

  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] || "creative";
}

// Fills the result page with the best matching career and switches screens.
function showResult() {
  const result = results[getTopType()];
  matchedCareer.textContent = result.career;
  matchedCategory.textContent = result.category;
  matchPercent.textContent = result.match;
  suitList.innerHTML = result.suits.map((item) => `<li>${item}</li>`).join("");
  pathwayList.innerHTML = result.pathways.map((item) => `<li>${item}</li>`).join("");
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
}

// Store the selected answer whenever the user clicks a radio option.
answerList.addEventListener("change", (event) => {
  answers[currentQuestion] = event.target.value;
});

// Move to the previous question.
backButton.addEventListener("click", () => {
  if (currentQuestion === 0) return;
  currentQuestion -= 1;
  renderQuestion();
});

// Validate the current answer, then move forward or show the result page.
nextButton.addEventListener("click", () => {
  const selected = answerList.querySelector("input:checked");
  if (!selected) {
    answerList.classList.add("answer-list-warning");
    return;
  }

  answerList.classList.remove("answer-list-warning");
  answers[currentQuestion] = selected.value;

  if (currentQuestion === questions.length - 1) {
    showResult();
    return;
  }

  currentQuestion += 1;
  renderQuestion();
});

// Reset all answers and restart the quiz from question one.
retakeButton.addEventListener("click", () => {
  answers.fill(null);
  currentQuestion = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderQuestion();
});

// Start the quiz when the page loads.
renderQuestion();
