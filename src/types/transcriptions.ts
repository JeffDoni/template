/** Tipos usados por `api/transcriptions.ts` — mantidos flexíveis para compatível com o backend. */

export type ListTranscriptionsQuery = {
  page?: number;
  limit?: number;
  search?: string;
  tag?: string;
};

export type PagedResponse<T> = {
  data: T[];
  pagination?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
};

export type Transcription = {
  id: string;
  title?: string;
  folderId?: string | null;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
};

export type CreateTranscriptionPayload = {
  file: File;
  diarizationEnabled: boolean;
  folderId?: string | null;
};

export type GenerateSummaryPayload = { transcriptionId: string; prompt?: string };
export type SummaryResponse = { markdown?: string; [key: string]: unknown };

export type MediaMetaResponse = Record<string, unknown>;

export type UpsertTagsPayload = { tags: string[] };

export type Comment = {
  id: string;
  body?: string;
  createdAt?: string;
  [key: string]: unknown;
};

export type CreateCommentPayload = { body: string };
export type UpdateCommentPayload = Partial<{ body: string }>;

export type ChatThread = { id: string; [key: string]: unknown };
export type ChatMessage = { id: string; role?: string; content?: string; [key: string]: unknown };
export type ChatMessagePayload = { threadId?: string; content: string; [key: string]: unknown };
export type ChatSendResponse = { ok?: boolean; [key: string]: unknown };

export type Insight = { id: string; [key: string]: unknown };
export type CreateInsightsPayload = Record<string, unknown>;

export type ShareLink = { token: string; [key: string]: unknown };
export type CreateShareLinkPayload = Record<string, unknown>;

export type UpdateSegmentPayload = Record<string, unknown>;
export type UpdateSegmentsPayload = { segments: Array<{ id: string; [key: string]: unknown }> };
export type UpdateSpeakerLabelsPayload = Record<string, unknown>;
export type UpdateSpeakerLabelsResponse = { ok?: boolean; [key: string]: unknown };

export type IceBreaker = { id: string; text?: string; [key: string]: unknown };

export type TranscriptionSharedWithItem = {
  userId: string;
  name?: string;
  email?: string;
  [key: string]: unknown;
};

export type ShareTranscriptionPayload = { userId: string; [key: string]: unknown };

export type TranscriptionFolder = {
  id: string;
  name: string;
  parentId?: string | null;
  [key: string]: unknown;
};

export type TranscriptionsExplorerResponse = {
  folders?: TranscriptionFolder[];
  items?: Transcription[];
  [key: string]: unknown;
};

export type SharedWithMeUser = {
  userId: string;
  name?: string;
  [key: string]: unknown;
};
