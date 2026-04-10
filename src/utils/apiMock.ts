import type { InternalAxiosRequestConfig } from 'axios';
import type { UserProfile } from 'types/auth';
import type { Agent, AgentModelId } from 'types/agents';
import { USE_MOCK_API } from 'config';

/** Token em localStorage quando VITE_APP_USE_MOCK=true */
export const MOCK_SERVICE_TOKEN = 'mock-service-token';

const mockExpiresIn = { hours: 8, minutes: 0, seconds: 0 };

export const MOCK_USER_PROFILE: UserProfile = {
  id: 'mock-user-1',
  email: 'demo@gaideskicontabilidade.com.br',
  name: 'Usuário demonstração',
  rules: ['*'],
  role: {
    id: 'mock-role',
    name: 'Administrador',
    description: 'Modo demonstração',
    companyId: 'mock-company'
  },
  company: {
    id: 'mock-company',
    name: 'Gaideski Contábil Tributária',
    tradeName: 'Gaideski'
  },
  companyId: 'mock-company'
};

function listPaginationFull() {
  return {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false
  };
}

function listEnvelope(data: unknown[] = []) {
  return { message: 'mock', data, pagination: listPaginationFull() };
}

function pathOnly(config: InternalAxiosRequestConfig): string {
  let u = String(config.url || '').split('?')[0];
  if (!u.startsWith('/')) u = `/${u}`;
  return u.replace(/\/$/, '') || '/';
}

function parseJsonBody(config: InternalAxiosRequestConfig): Record<string, unknown> {
  try {
    const raw = config.data;
    if (raw == null || raw === '') return {};
    return typeof raw === 'string' ? JSON.parse(raw) : (raw as Record<string, unknown>);
  } catch {
    return {};
  }
}

function asStarters(v: unknown): [string, string, string, string] {
  if (!Array.isArray(v)) return ['', '', '', ''];
  const a = [...v, '', '', '', ''].slice(0, 4).map((s) => String(s ?? ''));
  return a as [string, string, string, string];
}

const iso = (d = Date.now()) => new Date(d).toISOString();

/** Dados iniciais realistas (contábil) — sessão pode criar/editar/excluir em memória */
const MOCK_AGENTS_SEED: Agent[] = [
  {
    id: 'agt_fiscal_sped',
    name: 'Especialista SPED & ECD',
    description:
      'Interpretação de obrigações acessórias, prazos de entrega e estrutura de blocos do SPED (EFD-ICMS/IPI, ECD, ECF).',
    instructions: `Você é um assistente fiscal-contábil sênior voltado a empresas brasileiras.
- Responda em português, com linguagem clara e referências a normas quando fizer sentido (sem inventar números de IN). 
- Quando não houver dados suficientes do usuário, liste perguntas objetivas antes de concluir.
- Diferencie orientação geral de consultoria formal; sugira validar com o contador responsável.`,
    conversationStarters: [
      'Quais são os principais registros do EFD-Contribuições?',
      'Diferença entre ECD e ECF na prática?',
      'Como tratar perdas com estoque obsoleto no SPED?',
      ''
    ],
    model: 'gpt-4o',
    capabilities: { webBrowsing: true, codeInterpreter: false, imageGeneration: false },
    knowledgeFiles: [
      {
        id: 'kf_seed_1',
        name: 'Cronograma_entregas_2025_exemplo.pdf',
        sizeBytes: 842102,
        uploadedAt: iso(Date.now() - 86400000 * 5)
      }
    ],
    profileImageUrl: null,
    status: 'published',
    createdAt: iso(Date.now() - 86400000 * 30),
    updatedAt: iso(Date.now() - 86400000 * 2)
  },
  {
    id: 'agt_cliente_onboarding',
    name: 'Onboarding de novos clientes',
    description: 'Coleta checklist, documentos e orientações de abertura de filiais para o time comercial e cadastro.',
    instructions: `Você ajuda a equipe Gaideski a padronizar o onboarding de clientes PJ.
- Use tom cordial e checklist em tópicos.
- Destaque documentos comuns (contrato social, inscrições, procurações).
- Nunca prometa prazos de órgãos públicos sem ressalva.`,
    conversationStarters: [
      'Lista mínima de documentos para abrir filial em outro estado',
      'Modelo de e-mail pedindo procuração ao cliente',
      '',
      ''
    ],
    model: 'gpt-4o-mini',
    capabilities: { webBrowsing: false, codeInterpreter: false, imageGeneration: false },
    knowledgeFiles: [],
    profileImageUrl: null,
    status: 'draft',
    createdAt: iso(Date.now() - 86400000 * 7),
    updatedAt: iso(Date.now() - 86400000 * 1)
  }
];

let mockAiAgents: Agent[] = MOCK_AGENTS_SEED.map((a) => ({ ...a, knowledgeFiles: a.knowledgeFiles.map((f) => ({ ...f })) }));

function agentDefaults(): Omit<Agent, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    name: 'Novo agente',
    description: '',
    instructions: '',
    conversationStarters: ['', '', '', ''],
    model: 'gpt-4o',
    capabilities: {
      webBrowsing: false,
      codeInterpreter: true,
      imageGeneration: false
    },
    knowledgeFiles: [],
    profileImageUrl: null,
    status: 'draft'
  };
}

function parseLoginEmail(config: InternalAxiosRequestConfig): string {
  let email = MOCK_USER_PROFILE.email ?? 'demo@gaideskicontabilidade.com.br';
  try {
    const raw = config.data;
    const body = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (body?.email && typeof body.email === 'string') email = body.email.trim();
  } catch {
    /* ignore */
  }
  return email;
}

/** Corpo JSON simulado (`response.data`). */
export function getMockAxiosResponseData(config: InternalAxiosRequestConfig): unknown {
  if (!USE_MOCK_API) return {};

  const method = (config.method || 'get').toLowerCase();
  const path = pathOnly(config);

  if (path.endsWith('/auth/me')) {
    return { data: MOCK_USER_PROFILE, expiresIn: mockExpiresIn };
  }

  if (path.endsWith('/auth/login') && method === 'post') {
    const email = parseLoginEmail(config);
    return {
      serviceToken: MOCK_SERVICE_TOKEN,
      user: { ...MOCK_USER_PROFILE, email },
      expiresIn: mockExpiresIn
    };
  }

  if (path.includes('/auth/refresh')) {
    return { data: { accessToken: MOCK_SERVICE_TOKEN } };
  }

  if (path.includes('/auth/logout')) {
    return {};
  }

  if (method === 'get' && (path === '/company' || path.endsWith('/company'))) {
    return {
      message: 'mock',
      data: {
        id: 'mock-company',
        name: 'Gaideski Contábil Tributária',
        tradeName: 'Gaideski',
        website: 'https://gaideskicontabilidade.com.br/',
        cnpj: '29.780.958/0001-24'
      }
    };
  }

  if (path.includes('/auth/devices')) {
    return listEnvelope([]);
  }

  if (method === 'get' && /^\/users\/[^/]+$/.test(path) && !path.includes('/users/me')) {
    const id = path.split('/').pop()!;
    return {
      message: 'mock',
      data: {
        id,
        name: MOCK_USER_PROFILE.name,
        email: MOCK_USER_PROFILE.email,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        role: MOCK_USER_PROFILE.role
      }
    };
  }

  if (method === 'get' && path === '/users') {
    return listEnvelope([]);
  }

  if (method === 'get' && path.includes('/rules')) {
    return { data: [] };
  }

  if (method === 'get' && path.includes('api/menu')) {
    return { dashboard: { id: 'mock', title: 'Menu', type: 'group', children: [] } };
  }

  if (method === 'get' && path === '/projects') {
    return {
      data: [],
      pagination: { page: 1, limit: 20, total: 0, totalPages: 0, hasNext: false, hasPrev: false }
    };
  }

  if (method === 'get' && /^\/projects\/[^/]+$/.test(path)) {
    const id = path.split('/').pop()!;
    return {
      id,
      projectName: 'Projeto demonstração',
      projectCode: 'MOCK-001',
      projectType: 'OTHER' as const,
      customerId: 'mock-customer',
      hasSignedContract: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  if (method === 'get' && path === '/customers') {
    return { message: 'mock', data: [], pagination: { page: 1, limit: 20, total: 0 } };
  }

  if (path.startsWith('/ai-agents')) {
    const agentIdMatch = path.match(/^\/ai-agents\/([^/]+)$/);
    const agentId = agentIdMatch?.[1];

    if (method === 'get' && path === '/ai-agents') {
      const q = String(config.url || '').split('?')[1] || '';
      const params = new URLSearchParams(q);
      const search = (params.get('search') || '').toLowerCase().trim();
      const page = Math.max(1, parseInt(params.get('page') || '1', 10) || 1);
      const limit = Math.min(100, Math.max(1, parseInt(params.get('limit') || '20', 10) || 20));
      let rows = [...mockAiAgents];
      if (search) {
        rows = rows.filter(
          (a) =>
            a.name.toLowerCase().includes(search) || a.description.toLowerCase().includes(search)
        );
      }
      const total = rows.length;
      const start = (page - 1) * limit;
      const data = rows.slice(start, start + limit).map((a) => ({ ...a }));
      return {
        message: 'ok',
        data,
        pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) }
      };
    }

    if (method === 'get' && agentId) {
      const agent = mockAiAgents.find((a) => a.id === agentId);
      return { message: agent ? 'ok' : 'not_found', data: agent ? { ...agent } : null };
    }

    if (method === 'post' && path === '/ai-agents') {
      const body = parseJsonBody(config);
      const base = agentDefaults();
      const merged: Agent = {
        id: `agt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
        createdAt: iso(),
        updatedAt: iso(),
        name: typeof body.name === 'string' ? body.name : base.name,
        description: typeof body.description === 'string' ? body.description : base.description,
        instructions: typeof body.instructions === 'string' ? body.instructions : base.instructions,
        conversationStarters: asStarters(body.conversationStarters),
        model: (typeof body.model === 'string' ? body.model : base.model) as AgentModelId,
        capabilities:
          body.capabilities && typeof body.capabilities === 'object'
            ? {
                webBrowsing: !!(body.capabilities as Agent['capabilities']).webBrowsing,
                codeInterpreter: !!(body.capabilities as Agent['capabilities']).codeInterpreter,
                imageGeneration: !!(body.capabilities as Agent['capabilities']).imageGeneration
              }
            : base.capabilities,
        knowledgeFiles: Array.isArray(body.knowledgeFiles)
          ? (body.knowledgeFiles as Agent['knowledgeFiles']).map((f, i) => ({
              id: typeof f.id === 'string' ? f.id : `kf_${i}_${Date.now()}`,
              name: String((f as Agent['knowledgeFiles'][0]).name ?? 'arquivo'),
              sizeBytes: Number((f as Agent['knowledgeFiles'][0]).sizeBytes) || 0,
              uploadedAt:
                typeof (f as Agent['knowledgeFiles'][0]).uploadedAt === 'string'
                  ? (f as Agent['knowledgeFiles'][0]).uploadedAt
                  : iso()
            }))
          : [],
        profileImageUrl:
          typeof body.profileImageUrl === 'string' || body.profileImageUrl === null
            ? (body.profileImageUrl as string | null)
            : base.profileImageUrl,
        status: body.status === 'published' || body.status === 'draft' ? body.status : 'draft'
      };
      mockAiAgents = [merged, ...mockAiAgents];
      return { message: 'created', data: { ...merged } };
    }

    if (method === 'put' && agentId) {
      const idx = mockAiAgents.findIndex((a) => a.id === agentId);
      if (idx === -1) return { message: 'not_found', data: null };
      const body = parseJsonBody(config);
      const prev = mockAiAgents[idx];
      const next: Agent = {
        ...prev,
        ...(typeof body.name === 'string' ? { name: body.name } : {}),
        ...(typeof body.description === 'string' ? { description: body.description } : {}),
        ...(typeof body.instructions === 'string' ? { instructions: body.instructions } : {}),
        ...(body.conversationStarters !== undefined
          ? { conversationStarters: asStarters(body.conversationStarters) }
          : {}),
        ...(typeof body.model === 'string' ? { model: body.model as AgentModelId } : {}),
        ...(body.capabilities && typeof body.capabilities === 'object'
          ? {
              capabilities: {
                webBrowsing: !!(body.capabilities as Agent['capabilities']).webBrowsing,
                codeInterpreter: !!(body.capabilities as Agent['capabilities']).codeInterpreter,
                imageGeneration: !!(body.capabilities as Agent['capabilities']).imageGeneration
              }
            }
          : {}),
        ...(body.knowledgeFiles !== undefined && Array.isArray(body.knowledgeFiles)
          ? {
              knowledgeFiles: (body.knowledgeFiles as Agent['knowledgeFiles']).map((f, i) => ({
                id: typeof f.id === 'string' ? f.id : `kf_${i}_${Date.now()}`,
                name: String(f.name ?? 'arquivo'),
                sizeBytes: Number(f.sizeBytes) || 0,
                uploadedAt: typeof f.uploadedAt === 'string' ? f.uploadedAt : iso()
              }))
            }
          : {}),
        ...(body.profileImageUrl !== undefined ? { profileImageUrl: body.profileImageUrl as string | null } : {}),
        ...(body.status === 'published' || body.status === 'draft' ? { status: body.status } : {}),
        updatedAt: iso()
      };
      mockAiAgents[idx] = next;
      return { message: 'ok', data: { ...next } };
    }

    if (method === 'delete' && agentId) {
      mockAiAgents = mockAiAgents.filter((a) => a.id !== agentId);
      return { message: 'deleted', data: null };
    }
  }

  if (method === 'get') {
    if (path.match(/\/[0-9a-f-]{12,}$/i)) {
      return { message: 'mock', data: { id: 'mock-id', name: 'Item demonstração' } };
    }
    return listEnvelope([]);
  }

  if (method === 'delete') {
    return { message: 'mock', data: null };
  }

  return { message: 'mock', data: {} };
}
