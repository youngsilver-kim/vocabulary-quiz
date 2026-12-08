import { makeQuestions, readQuiz } from "./quiz.js";
import { resultImage } from "./result-image.js";

const title = document.querySelector("#title");
const intro = document.querySelector("#intro");
const introMessage = document.querySelector("#intro-message");
const start = document.querySelector("#start");
const quiz = document.querySelector("#quiz");
const form = document.querySelector("#question-form");
const questionText = document.querySelector("#question");
const partOfSpeech = document.querySelector("#part-of-speech");
const progressBar = document.querySelector("#progress-bar");
const progressText = document.querySelector("#progress-text");
const choices = document.querySelector("#choices");
const submit = document.querySelector("#submit");
const results = document.querySelector("#results");
const resultTitle = document.querySelector("#result-title");
const score = document.querySelector("#score");
const resultMessage = document.querySelector("#result-message");
const review = document.querySelector("#review");
const mistakeRows = document.querySelector("#mistakes");
const save = document.querySelector("#save");
const saveMessage = document.querySelector("#save-message");
const restart = document.querySelector("#restart");

let entries = [];
let questions = [];
let position = 0;
let mistakes = [];

async function loadQuiz() {
  let markdown;
  try {
    const response = await fetch("./quiz.md", { cache: "no-cache" });
    if (!response.ok) throw new Error(String(response.status));
    markdown = await response.text();
  } catch {
    introMessage.textContent = "단어장을 불러오지 못했습니다. 시험 링크를 다시 열어 주세요.";
    return;
  }

  try {
    const weekly = readQuiz(markdown);
    entries = weekly.entries;
    title.textContent = weekly.title;
    document.title = weekly.title;
    introMessage.textContent = `총 ${entries.length}문제입니다. 영어 단어의 한국어 뜻을 보기 5개 중에서 고르세요.`;
    start.hidden = false;
  } catch (error) {
    introMessage.textContent = error.message;
  }
}

function begin() {
  questions = makeQuestions(entries);
  position = 0;
  mistakes = [];
  intro.hidden = true;
  results.hidden = true;
  quiz.hidden = false;
  showQuestion();
}

function showQuestion() {
  const { entry, options } = questions[position];
  progressBar.max = questions.length;
  progressBar.value = position;
  progressText.textContent = `${position + 1} / ${questions.length}`;
  questionText.textContent = entry.word;
  partOfSpeech.textContent = entry.pos;
  partOfSpeech.hidden = !entry.pos;
  choices.replaceChildren(...options.map((meaning, index) => {
    const label = document.createElement("label");
    label.className = "choice";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "meaning";
    radio.value = index;
    radio.required = true;
    const text = document.createElement("span");
    text.textContent = meaning;
    label.append(radio, text);
    return label;
  }));
  submit.disabled = true;
  submit.textContent = position === questions.length - 1 ? "제출하기" : "다음 문제";
  window.scrollTo(0, 0);
  questionText.focus({ preventScroll: true });
}

function showResults() {
  mistakes.sort((first, second) => first.number - second.number);
  const total = questions.length;
  score.textContent = `${total - mistakes.length} / ${total} 정답`;
  resultMessage.textContent = mistakes.length ? `틀린 단어 ${mistakes.length}개` : "모두 맞혔어요!";
  mistakeRows.replaceChildren(...mistakes.map(({ number, word, pos, meaning }) => {
    const row = document.createElement("tr");
    for (const value of [String(number).padStart(2, "0"), word, pos, meaning]) {
      row.insertCell().textContent = value;
    }
    row.cells[1].lang = "en";
    return row;
  }));
  review.hidden = mistakes.length === 0;
  saveMessage.hidden = true;
  quiz.hidden = true;
  results.hidden = false;
  window.scrollTo(0, 0);
  resultTitle.focus({ preventScroll: true });
}

async function saveResults() {
  save.disabled = true;
  saveMessage.hidden = true;
  try {
    const canvas = resultImage(title.textContent, score.textContent, resultMessage.textContent, mistakes);
    const image = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!image) throw new Error("Image export failed");
    const url = URL.createObjectURL(image);
    const link = document.createElement("a");
    link.href = url;
    link.download = "단어시험-결과.png";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
  } catch {
    saveMessage.textContent = "이미지를 저장하지 못했습니다. 결과 화면을 캡처해 주세요.";
    saveMessage.hidden = false;
  } finally {
    save.disabled = false;
  }
}

start.addEventListener("click", begin);
restart.addEventListener("click", begin);
choices.addEventListener("change", () => { submit.disabled = false; });
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const selected = choices.querySelector("input:checked");
  if (!selected) return;

  const { entry, options } = questions[position];
  if (options[Number(selected.value)] !== entry.meaning) mistakes.push(entry);
  position += 1;
  if (position === questions.length) showResults();
  else showQuestion();
});
save.addEventListener("click", saveResults);

loadQuiz();
