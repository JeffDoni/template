import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';

import SendOutlined from '@ant-design/icons/SendOutlined';

import type { Agent } from 'types/agents';
import { mockAgentReply } from './mockAgentReply';

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: number;
};

function id() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export interface AgentChatProps {
  agent: Agent;
}

export default function AgentChat({ agent }: AgentChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const starters = agent.conversationStarters.map((s) => s.trim()).filter(Boolean);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, busy]);

  const sendText = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const userMsg: ChatMessage = { id: id(), role: 'user', content: trimmed, createdAt: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setBusy(true);
    const delay = 450 + Math.random() * 700;
    await new Promise((r) => setTimeout(r, delay));
    const reply = mockAgentReply(agent, trimmed);
    const asstMsg: ChatMessage = { id: id(), role: 'assistant', content: reply, createdAt: Date.now() };
    setMessages((m) => [...m, asstMsg]);
    setBusy(false);
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 2,
        overflow: 'hidden',
        minHeight: { xs: 'calc(100dvh - 220px)', md: 520 },
        maxHeight: { xs: 'calc(100dvh - 180px)', md: 680 }
      }}
    >
      <Box sx={{ px: 2, py: 1.5, borderBottom: 1, borderColor: 'divider', bgcolor: 'grey.50' }}>
        <Typography variant="caption" color="text.secondary">
          Conversa simulada — sem API real; as respostas usam o perfil e as instruções do agente.
        </Typography>
        {starters.length > 0 && (
          <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 1 }}>
            {starters.map((s) => (
              <Chip key={s} size="small" label={s} onClick={() => sendText(s)} disabled={busy} variant="outlined" />
            ))}
          </Stack>
        )}
      </Box>

      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          p: 2,
          bgcolor: 'background.default'
        }}
      >
        {messages.length === 0 && !busy && (
          <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
            Envie uma mensagem ou toque em uma sugestão acima.
          </Typography>
        )}
        <Stack spacing={1.5}>
          {messages.map((msg) => (
            <Box
              key={msg.id}
              sx={{
                display: 'flex',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start'
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  maxWidth: 'min(92%, 640px)',
                  px: 1.75,
                  py: 1.25,
                  borderRadius: 2,
                  bgcolor: msg.role === 'user' ? 'primary.main' : 'common.white',
                  color: msg.role === 'user' ? 'primary.contrastText' : 'text.primary',
                  border: msg.role === 'assistant' ? 1 : 0,
                  borderColor: 'divider'
                }}
              >
                {msg.role === 'assistant' ? (
                  <Box
                    className="agent-md"
                    sx={{
                      fontSize: '0.9375rem',
                      lineHeight: 1.55,
                      '& p': { m: 0 },
                      '& p + p': { mt: 1 },
                      '& strong': { fontWeight: 600 }
                    }}
                  >
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </Box>
                ) : (
                  <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                    {msg.content}
                  </Typography>
                )}
              </Paper>
            </Box>
          ))}
        </Stack>
        {busy && (
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, pl: 0.5 }}>
            <CircularProgress size={18} />
            <Typography variant="caption" color="text.secondary">
              Agente está “pensando”…
            </Typography>
          </Stack>
        )}
        <div ref={bottomRef} />
      </Box>

      <Divider />
      <Stack direction="row" spacing={1} alignItems="flex-end" sx={{ p: 1.5, bgcolor: 'grey.50' }}>
        <TextField
          fullWidth
          multiline
          maxRows={4}
          size="small"
          placeholder="Mensagem…"
          value={input}
          disabled={busy}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendText(input);
            }
          }}
        />
        <IconButton color="primary" onClick={() => sendText(input)} disabled={busy || !input.trim()} aria-label="Enviar">
          {busy ? <CircularProgress size={22} /> : <SendOutlined />}
        </IconButton>
      </Stack>
    </Paper>
  );
}
