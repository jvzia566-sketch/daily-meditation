const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const answersFile = path.join(__dirname, "answers.json");

const questions = [
  "今天你最想感谢什么？",
  "今天有什么事情让你感到平静？",
  "如果今天的你要对过去的自己说一句话，会是什么？",
  "你最近反复想到的一个问题是什么？",
  "今天有没有一个瞬间让你觉得自己还在成长？",
  "你现在最需要放下的是什么？",
  "如果不急着证明自己，你今天会怎样生活？",
  "今天你想守护内心的哪一部分？",
  "有什么事情虽然很小，但值得被记住？",
  "你希望明天的自己带着什么样的心情醒来？"
];

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function getTodayQuestion() {
  const today = new Date();
  const start = new Date(today.getFullYear(), 0, 0);
  const diff = today - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  const index = dayOfYear % questions.length;
  return questions[index];
}

app.get("/api/question", (req, res) => {
  res.json({
    question: getTodayQuestion()
  });
});

app.post("/api/answer", (req, res) => {
  const { answer } = req.body;

  if (!answer || answer.trim() === "") {
    return res.status(400).json({
      message: "答案不能为空。"
    });
  }

  let answers = [];

  if (fs.existsSync(answersFile)) {
    const data = fs.readFileSync(answersFile, "utf-8");

    if (data.trim() !== "") {
      answers = JSON.parse(data);
    }
  }

  const newAnswer = {
    id: Date.now(),
    date: new Date().toISOString(),
    question: getTodayQuestion(),
    answer: answer.trim()
  };

  answers.push(newAnswer);

  fs.writeFileSync(answersFile, JSON.stringify(answers, null, 2));

  res.json({
    message: "保存成功。",
    savedAnswer: newAnswer
  });
});

app.get("/api/answers", (req, res) => {
  let answers = [];

  if (fs.existsSync(answersFile)) {
    const data = fs.readFileSync(answersFile, "utf-8");

    if (data.trim() !== "") {
      answers = JSON.parse(data);
    }
  }

  res.json(answers);
});

app.listen(PORT, () => {
  console.log(`服务器已启动：http://localhost:${PORT}`);
});
