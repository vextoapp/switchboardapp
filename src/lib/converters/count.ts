export interface CountStats {
  chars: number;
  charsNoSpaces: number;
  words: number;
  lines: number;
  sentences: number;
  paragraphs: number;
  readingMinutes: number;
  speakingMinutes: number;
}

export function countText(input: string): CountStats {
  const chars = input.length;
  const charsNoSpaces = input.replace(/\s/g, "").length;
  const words = (input.trim().match(/\S+/g) || []).length;
  const lines = input.length ? input.split(/\r\n|\r|\n/).length : 0;
  const sentences = (input.match(/[^.!?\n]+[.!?]+(\s|$)/g) || []).length;
  const paragraphs = input.split(/\n\s*\n/).filter((p) => p.trim().length).length;
  return {
    chars,
    charsNoSpaces,
    words,
    lines,
    sentences,
    paragraphs,
    readingMinutes: words / 238,
    speakingMinutes: words / 150,
  };
}