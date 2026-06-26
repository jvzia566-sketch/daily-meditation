const questionElement = document.getElementById("question");
const answerInput = document.getElementById("answerInput");
const saveButton = document.getElementById("saveButton");
const messageElement = document.getElementById("message");
const answerList = document.getElementById("answerList");

async function loadQuestion() {
  const response = await fetch("/api/question");
  const data = await response.json();

  questionElement.textContent = data.question;
}

async function saveAnswer() {
  const answer = answerInput.value;

  const response = await fetch("/api/answer", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ answer })
  });

  const data = await response.json();

  if (!response.ok) {
    messageElement.textContent = data.message || "保存失败。";
    return;
  }

  messageElement.textContent = "你的回答已经被保存。";
  answerInput.value = "";

  loadAnswers();
}

async function loadAnswers() {
  const response = await fetch("/api/answers");
  const answers = await response.json();

  answerList.innerHTML = "";

  const latestAnswers = answers.slice().reverse();

  latestAnswers.forEach((item) => {
    const div = document.createElement("div");
    div.className = "answer-item";

    const date = new Date(item.date).toLocaleString("zh-CN");

    div.innerHTML = `
      <div class="answer-date">${date}</div>
      <div class="answer-question">${item.question}</div>
      <p class="answer-text">${item.answer}</p>
    `;

    answerList.appendChild(div);
  });
}

saveButton.addEventListener("click", saveAnswer);

loadQuestion();
loadAnswers();
