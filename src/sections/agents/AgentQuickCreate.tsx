import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

import ArrowLeftOutlined from '@ant-design/icons/ArrowLeftOutlined';

import { createAgent } from 'api/agents';
import type { AgentModelId, CreateAgentPayload } from 'types/agents';
import { openSnackbar } from 'api/snackbar';

const emptyPayload = (name: string, description: string, instructions: string): CreateAgentPayload => ({
  name,
  description,
  instructions,
  conversationStarters: ['', '', '', ''],
  model: 'gpt-4o',
  capabilities: { webBrowsing: false, codeInterpreter: false, imageGeneration: false },
  knowledgeFiles: [],
  profileImageUrl: null,
  status: 'draft'
});

export default function AgentQuickCreate() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState('');
  const [saving, setSaving] = useState(false);

  const submit = async () => {
    const n = name.trim();
    if (!n) {
      openSnackbar({
        open: true,
        message: 'Informe um nome para o agente.',
        variant: 'alert',
        alert: { color: 'warning' }
      } as any);
      return;
    }
    try {
      setSaving(true);
      const created = await createAgent(emptyPayload(n, description.trim(), instructions.trim()));
      openSnackbar({ open: true, message: 'Agente criado — abrindo o chat…', variant: 'alert', alert: { color: 'success' } } as any);
      navigate(`/ai-agents/${created.id}`, { replace: true });
    } catch (e: any) {
      openSnackbar({
        open: true,
        message: e?.message || 'Não foi possível criar.',
        variant: 'alert',
        alert: { color: 'error' }
      } as any);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack spacing={3} sx={{ maxWidth: 560, mx: 'auto', py: 1 }}>
      <Button startIcon={<ArrowLeftOutlined />} onClick={() => navigate('/ai-agents')} sx={{ alignSelf: 'flex-start' }}>
        Voltar
      </Button>
      <Typography variant="body2" color="text.secondary">
        Apenas o essencial. Em seguida abrimos o chat; você pode editar nome e instruções pelo ícone de configuração.
      </Typography>
      <TextField label="Nome" required fullWidth value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Assistente fiscal" />
      <TextField
        label="Descrição curta (opcional)"
        fullWidth
        multiline
        minRows={2}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <TextField
        label="Instruções (opcional)"
        fullWidth
        multiline
        minRows={4}
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
        helperText="Usadas pelo simulador de chat para dar tom e contexto às respostas."
      />
      <Button variant="contained" size="large" onClick={submit} disabled={saving}>
        Criar e conversar
      </Button>
    </Stack>
  );
}
