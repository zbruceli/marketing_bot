import { readFile, writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import type { ContentDraft } from '../generators/index.js';

const DRAFTS_DIR = 'drafts';

export async function saveDraft(draft: ContentDraft): Promise<string> {
  if (!existsSync(DRAFTS_DIR)) {
    await mkdir(DRAFTS_DIR, { recursive: true });
  }

  const filename = `${draft.id}.json`;
  const filepath = `${DRAFTS_DIR}/${filename}`;

  await writeFile(filepath, JSON.stringify(draft, null, 2));

  return filepath;
}

export async function loadDraft(id: string): Promise<ContentDraft | null> {
  const filepath = `${DRAFTS_DIR}/${id}.json`;

  try {
    const content = await readFile(filepath, 'utf-8');
    return JSON.parse(content);
  } catch {
    return null;
  }
}

export async function updateDraftStatus(
  id: string,
  status: ContentDraft['status']
): Promise<boolean> {
  const draft = await loadDraft(id);
  if (!draft) return false;

  draft.status = status;
  await saveDraft(draft);
  return true;
}

export async function listDrafts(): Promise<string[]> {
  if (!existsSync(DRAFTS_DIR)) {
    return [];
  }

  const { readdir } = await import('fs/promises');
  const files = await readdir(DRAFTS_DIR);
  return files
    .filter(f => f.endsWith('.json'))
    .map(f => f.replace('.json', ''));
}

export async function getPendingDrafts(): Promise<ContentDraft[]> {
  const ids = await listDrafts();
  const drafts = await Promise.all(ids.map(loadDraft));
  return drafts
    .filter((d): d is ContentDraft => d !== null)
    .filter(d => d.status === 'pending');
}
