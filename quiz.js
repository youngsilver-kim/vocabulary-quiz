function splitRow(line) {
  return line.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
}

function meaningParts(meaning) {
  return meaning
    .normalize("NFC")
    .split(/[;；]/)
    .map((part) => part.trim().replace(/\s+/g, " "))
    .filter(Boolean);
}

export function readQuiz(markdown) {
  const [heading, header, separator, ...rows] = markdown
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const title = heading?.match(/^#\s+(.+)$/)?.[1];
  if (!title) {
    throw new Error("quiz.md 첫 줄에 # 기호로 시작하는 시험 제목을 적어 주세요.");
  }
  if (
    !header || splitRow(header).join("|") !== "단어|품사|뜻" ||
    !separator || !/^:?-{3,}:?\|:?-{3,}:?\|:?-{3,}:?$/.test(splitRow(separator).join("|"))
  ) {
    throw new Error("quiz.md에 단어, 품사, 뜻 순서의 마크다운 표를 넣어 주세요.");
  }
  if (rows.length < 5) {
    throw new Error("quiz.md에 단어를 최소 다섯 개 넣어 주세요.");
  }

  const seen = new Set();
  const entries = rows.map((row, index) => {
    const cells = splitRow(row);
    const [word, pos, meaning] = cells;
    const number = index + 1;
    if (cells.length !== 3 || !word || !meaningParts(meaning).length) {
      throw new Error(`단어장 ${number}번째 항목의 단어, 품사, 뜻 칸을 확인해 주세요.`);
    }
    const wordKey = `${word.toLowerCase()}|${pos.toLowerCase()}`;
    if (seen.has(wordKey)) {
      throw new Error(`‘${word}’의 같은 품사가 여러 번 나옵니다. 뜻을 한 줄에 모아 주세요.`);
    }
    seen.add(wordKey);
    return { number, word, pos, meaning, parts: meaningParts(meaning) };
  });

  const meanings = new Map();
  for (const { parts, meaning } of entries) {
    meanings.set([...new Set(parts)].sort().join(";"), { parts, meaning });
  }
  const questions = entries.map(({ parts, ...entry }) => {
    const distractors = [...meanings.values()]
      .filter((candidate) => candidate.parts.every((part) => !parts.includes(part)))
      .map((candidate) => candidate.meaning);
    if (distractors.length < 4) {
      throw new Error(`‘${entry.word}’의 보기가 부족합니다. 뜻이 다른 단어를 더 넣어 주세요.`);
    }
    return { ...entry, distractors };
  });
  return { title, entries: questions };
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

export function makeQuestions(entries) {
  return shuffle(entries).map((entry) => ({
    entry,
    options: shuffle([entry.meaning, ...shuffle(entry.distractors).slice(0, 4)]),
  }));
}
