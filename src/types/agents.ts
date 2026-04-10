/** Modelos exibidos no seletor (alinhado ao padrão ChatGPT / GPTs) */
export type AgentModelId = 'gpt-4o' | 'gpt-4o-mini' | 'o1-preview' | 'o1-mini';

export interface AgentCapabilities {
  webBrowsing: boolean;
  codeInterpreter: boolean;
  imageGeneration: boolean;
}

export interface AgentKnowledgeFile {
  id: string;
  name: string;
  sizeBytes: number;
  uploadedAt: string;
}

export type AgentStatus = 'draft' | 'published';

export interface Agent {
  id: string;
  name: string;
  description: string;
  instructions: string;
  /** Até 4 sugestões como no fluxo de criação de GPT */
  conversationStarters: [string, string, string, string];
  model: AgentModelId;
  capabilities: AgentCapabilities;
  knowledgeFiles: AgentKnowledgeFile[];
  profileImageUrl: string | null;
  status: AgentStatus;
  createdAt: string;
  updatedAt: string;
}

export type AgentListItem = Pick<Agent, 'id' | 'name' | 'description' | 'model' | 'status' | 'updatedAt'>;

export type CreateAgentPayload = Omit<Agent, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateAgentPayload = Partial<CreateAgentPayload>;
