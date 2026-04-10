import { useEffect, useState } from 'react';
import Drawer from '@mui/material/Drawer';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';

import type { Agent } from 'types/agents';
import { updateAgent } from 'api/agents';
import { openSnackbar } from 'api/snackbar';

export interface AgentSettingsDrawerProps {
  open: boolean;
  agent: Agent | null;
  onClose: () => void;
  onSaved: (next: Agent) => void;
}

export default function AgentSettingsDrawer({ open, agent, onClose, onSaved }: AgentSettingsDrawerProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (agent && open) {
      setName(agent.name);
      setDescription(agent.description);
      setInstructions(agent.instructions);
    }
  }, [agent, open]);

  const handleSave = async () => {
    if (!agent) return;
    try {
      setSaving(true);
      const next = await updateAgent(agent.id, {
        name: name.trim() || agent.name,
        description: description.trim(),
        instructions: instructions.trim()
      });
      onSaved(next);
      openSnackbar({ open: true, message: 'Agente atualizado.', variant: 'alert', alert: { color: 'success' } } as any);
      onClose();
    } catch (e: any) {
      openSnackbar({
        open: true,
        message: e?.message || 'Falha ao salvar.',
        variant: 'alert',
        alert: { color: 'error' }
      } as any);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', sm: 400 }, p: 0 } }}>
      <Stack spacing={2} sx={{ p: 2 }}>
        <Typography variant="h6">Configuração</Typography>
        <Typography variant="caption" color="text.secondary">
          Campos básicos usados na simulação do chat.
        </Typography>
        <Divider />
        <TextField label="Nome" fullWidth value={name} onChange={(e) => setName(e.target.value)} size="small" />
        <TextField
          label="Descrição"
          fullWidth
          multiline
          minRows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          size="small"
        />
        <TextField
          label="Instruções"
          fullWidth
          multiline
          minRows={6}
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          helperText="O mock usa este texto para moldar o tom das respostas."
        />
        <Stack direction="row" spacing={1} justifyContent="flex-end">
          <Button onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button variant="contained" onClick={handleSave} disabled={saving}>
            Salvar
          </Button>
        </Stack>
      </Stack>
    </Drawer>
  );
}
