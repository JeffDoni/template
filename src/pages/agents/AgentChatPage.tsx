import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import Tooltip from '@mui/material/Tooltip';

import ArrowLeftOutlined from '@ant-design/icons/ArrowLeftOutlined';
import SettingOutlined from '@ant-design/icons/SettingOutlined';

import AgentChat from 'sections/agents/AgentChat';
import AgentSettingsDrawer from 'sections/agents/AgentSettingsDrawer';
import { getAgent } from 'api/agents';
import type { Agent } from 'types/agents';
import { openSnackbar } from 'api/snackbar';

export default function AgentChatPage() {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [loading, setLoading] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (!agentId) return;
    let cancelled = false;
    setLoading(true);
    getAgent(agentId)
      .then((data) => {
        if (!cancelled) setAgent(data);
      })
      .catch(() => {
        if (!cancelled) {
          openSnackbar({
            open: true,
            message: 'Agente não encontrado.',
            variant: 'alert',
            alert: { color: 'error' }
          } as any);
          navigate('/ai-agents', { replace: true });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [agentId, navigate]);

  if (loading || !agent) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <IconButton onClick={() => navigate('/ai-agents')} aria-label="Voltar">
          <ArrowLeftOutlined />
        </IconButton>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="h4" sx={{ fontWeight: 600 }} noWrap title={agent.name}>
            {agent.name}
          </Typography>
          {agent.description ? (
            <Typography variant="body2" color="text.secondary" noWrap title={agent.description}>
              {agent.description}
            </Typography>
          ) : null}
        </Box>
        <Tooltip title="Configuração">
          <IconButton color="primary" onClick={() => setSettingsOpen(true)} aria-label="Configuração">
            <SettingOutlined />
          </IconButton>
        </Tooltip>
      </Stack>

      <AgentChat agent={agent} />

      <AgentSettingsDrawer
        open={settingsOpen}
        agent={agent}
        onClose={() => setSettingsOpen(false)}
        onSaved={(next) => setAgent(next)}
      />
    </>
  );
}
