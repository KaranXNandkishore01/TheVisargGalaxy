import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ROOT_DIR = process.cwd();
const DEBOUNCE_MS = 3000;

const IGNORED_SEGMENTS = new Set(['.git', 'node_modules', 'dist']);

let timer = null;
let isCommitting = false;
let pendingAfterCommit = false;

function shouldIgnore(filename) {
  if (!filename) return true;
  const parts = filename.split(path.sep);
  return parts.some((part) => IGNORED_SEGMENTS.has(part));
}

async function runGit(args) {
  return execFileAsync('git', args, { cwd: ROOT_DIR });
}

async function commitChanges() {
  if (isCommitting) {
    pendingAfterCommit = true;
    return;
  }

  isCommitting = true;
  try {
    const { stdout: statusOut } = await runGit(['status', '--porcelain']);
    const lines = statusOut
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) {
      return;
    }

    await runGit(['add', '-A']);

    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const summary =
      lines.length === 1
        ? `chore: auto-commit ${lines[0].slice(2).trim()}`
        : `chore: auto-commit ${lines.length} changed files (${timestamp})`;

    await runGit(['commit', '-m', summary]);
    console.info(`[auto-commit] Committed: ${summary}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[auto-commit] Error: ${message}`);
  } finally {
    isCommitting = false;
    if (pendingAfterCommit) {
      pendingAfterCommit = false;
      scheduleCommit();
    }
  }
}

function scheduleCommit() {
  if (timer) {
    clearTimeout(timer);
  }
  timer = setTimeout(() => {
    timer = null;
    void commitChanges();
  }, DEBOUNCE_MS);
}

console.info(`[auto-commit] Watching ${ROOT_DIR} for changes...`);
void commitChanges();

fs.watch(ROOT_DIR, { recursive: true }, (_eventType, filename) => {
  if (shouldIgnore(filename)) return;
  scheduleCommit();
});
