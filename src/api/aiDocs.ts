import axios from 'utils/axios';

export type AiDraft = {
  id: string;
  caseId?: string;
  title?: string;
  content?: string;
  [key: string]: unknown;
};

type GenerateDraftOpts = {
  templateId?: string;
  templateIds?: string[];
  categoryId?: string | null;
};

/** Gera rascunho de documento para o caso (backend real; mock pode estender apiMock). */
export async function generateDraft(caseId: string, opts: GenerateDraftOpts = {}): Promise<AiDraft> {
  const { data } = await axios.post<AiDraft>(`/ai-docs/cases/${encodeURIComponent(caseId)}/drafts`, opts);
  return data;
}
