import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const articlePath = resolve(projectRoot, 'article.txt');

try {
  const article = await readFile(articlePath, 'utf8');
  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'exaone3.5:2.4b',
      stream: false,
      prompt: '다음 기사를 원문에 있는 내용만으로 3줄 요약해줘. 원문에 없는 이름이나 숫자는 쓰지 마:' + article,
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama 요청 실패: HTTP ${response.status} ${response.statusText}`);
  }

  const result = await response.json();
  if (typeof result.response !== 'string') {
    throw new Error('Ollama 응답에 요약 내용이 없습니다.');
  }

  console.log(result.response);
} catch (error) {
  console.error(`요약 실패: ${error.message}`);
  process.exitCode = 1;
}
