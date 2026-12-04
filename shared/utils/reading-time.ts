const WORDS_PER_MINUTE = 200;

export function readingMinutes(markdown: string) {
  const prose = markdown
    .replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^ {0,3}\1[`~]*[ \t\r]*$|(?![\s\S]))/gm, "")
    .replace(/^(?: {4}|\t).*$/gm, "")
    .replace(/`+[^`\n]*`+/g, "")
    .replace(/\]\([^\n)]*\)/g, "]")
    .replace(/<[^>\n]+>/g, " ");

  const words = prose.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu);
  return Math.max(1, Math.ceil((words?.length ?? 0) / WORDS_PER_MINUTE));
}
