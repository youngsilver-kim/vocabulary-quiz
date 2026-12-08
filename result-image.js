const font = 'system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

function wrap(context, text, width) {
  const lines = [""];
  for (const character of text) {
    const current = lines.at(-1);
    if (current && context.measureText(current + character).width > width) {
      lines.push(character.trimStart());
    } else {
      lines[lines.length - 1] += character;
    }
  }
  return lines;
}

export function resultImage(title, score, summary, mistakes) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const width = 880;
  const margin = 32;
  const tableWidth = width - margin * 2;
  const columnWidths = [72, 235, 76, tableWidth - 383];
  const columnLefts = [margin, margin + 72, margin + 307, margin + 383];
  const lineHeight = 27;
  const titleFont = `700 34px ${font}`;
  const cellFonts = [`18px ${font}`, `700 22px ${font}`, `18px ${font}`, `22px ${font}`];

  context.font = titleFont;
  const titleLines = wrap(context, title, tableWidth);
  const scoreTop = margin + titleLines.length * 42 + 10;
  const tableTop = scoreTop + 88;
  const rows = mistakes.map(({ number, word, pos, meaning }) => {
    const cells = [String(number).padStart(2, "0"), word, pos, meaning].map((value, index) => {
      context.font = cellFonts[index];
      return wrap(context, value, columnWidths[index] - 24);
    });
    return { cells, height: Math.max(...cells.map((lines) => lines.length)) * lineHeight + 16 };
  });
  canvas.width = width;
  canvas.height = tableTop + (rows.length ? 42 : 0)
    + rows.reduce((sum, row) => sum + row.height, 0) + margin;

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.textBaseline = "top";
  context.fillStyle = "#172940";
  context.font = titleFont;
  titleLines.forEach((line, index) => context.fillText(line, margin, margin + index * 42));
  context.fillStyle = "#153b68";
  context.font = `750 38px ${font}`;
  context.fillText(score, margin, scoreTop);
  context.fillStyle = "#4d6076";
  context.font = `20px ${font}`;
  context.fillText(summary, margin, scoreTop + 50);
  if (!rows.length) return canvas;

  context.fillStyle = "#e9f0f6";
  context.fillRect(margin, tableTop, tableWidth, 42);
  context.fillStyle = "#4d6076";
  context.font = `650 19px ${font}`;
  ["번호", "단어", "품사", "뜻"].forEach((label, index) => {
    context.fillText(label, columnLefts[index] + 12, tableTop + 10);
  });
  let top = tableTop + 42;
  rows.forEach(({ cells, height }, rowIndex) => {
    if (rowIndex % 2 === 1) {
      context.fillStyle = "#f4f7fa";
      context.fillRect(margin, top, tableWidth, height);
    }
    cells.forEach((lines, column) => {
      context.fillStyle = column % 2 ? "#172940" : "#4d6076";
      context.font = cellFonts[column];
      lines.forEach((line, index) => {
        context.fillText(line, columnLefts[column] + 12, top + 8 + index * lineHeight);
      });
    });
    top += height;
    context.fillStyle = "#d6e1ec";
    context.fillRect(margin, top - 1, tableWidth, 1);
  });
  return canvas;
}
