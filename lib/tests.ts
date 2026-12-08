import type { SupabaseClient } from '@supabase/supabase-js';

export const OPTIONS = ['A', 'B', 'C', 'D'] as const;
export const BUCKET = 'sheet-images';

export function isTrialLimitError(e: unknown): boolean {
  const msg = (e as { message?: string } | null)?.message ?? '';
  return msg.includes('TRIAL_LIMIT_REACHED');
}

/** Keep only A-D letters (upper-cased); report if anything else was in the text. */
export function cleanKey(raw: string): { key: string; invalid: boolean } {
  const letters = raw.toUpperCase().replace(/[\s,;|-]+/g, '');
  return { key: letters.replace(/[^ABCD]/g, ''), invalid: /[^ABCD]/.test(letters) };
}

// Supabase blocks deleting Storage rows with SQL, so photos are removed here through the Storage API.
async function removePhotos(sb: SupabaseClient, paths: string[]) {
  for (let i = 0; i < paths.length; i += 100) {
    const { error } = await sb.storage.from(BUCKET).remove(paths.slice(i, i + 100));
    if (error) throw error;
  }
}

export async function deleteTestWithImages(sb: SupabaseClient, testId: string) {
  const { data, error } = await sb.from('submissions').select('image_path').eq('test_id', testId).not('image_path', 'is', null);
  if (error) throw error;
  await removePhotos(sb, (data ?? []).map((r) => r.image_path as string));
  const { error: delErr } = await sb.from('tests').delete().eq('id', testId);
  if (delErr) throw delErr;
}

export async function deleteSubmissionWithImage(sb: SupabaseClient, submissionId: string) {
  const { data, error } = await sb.from('submissions').select('image_path').eq('id', submissionId).single();
  if (error) throw error;
  if (data?.image_path) await removePhotos(sb, [data.image_path as string]);
  const { error: delErr } = await sb.from('submissions').delete().eq('id', submissionId);
  if (delErr) throw delErr;
}
