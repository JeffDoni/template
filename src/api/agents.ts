import axios from 'utils/axios';
import type { Agent, CreateAgentPayload, UpdateAgentPayload } from 'types/agents';

type ListResponse = {
  message: string;
  data: Agent[];
  pagination: { page: number; limit: number; total: number; totalPages?: number };
};

export async function listAgents(params?: { search?: string; page?: number; limit?: number }) {
  const { data } = await axios.get<ListResponse>('/ai-agents', { params });
  return data;
}

export async function getAgent(id: string) {
  const { data } = await axios.get<{ message: string; data: Agent | null }>(`/ai-agents/${id}`);
  if (!data.data) {
    throw new Error('Agente não encontrado');
  }
  return data.data;
}

export async function createAgent(payload: CreateAgentPayload) {
  const { data } = await axios.post<{ message: string; data: Agent }>('/ai-agents', payload);
  return data.data;
}

export async function updateAgent(id: string, payload: UpdateAgentPayload) {
  const { data } = await axios.put<{ message: string; data: Agent }>(`/ai-agents/${id}`, payload);
  return data.data;
}

export async function deleteAgent(id: string) {
  await axios.delete<{ message: string }>(`/ai-agents/${id}`);
}
