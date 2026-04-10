import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';

import PlusOutlined from '@ant-design/icons/PlusOutlined';
import MessageOutlined from '@ant-design/icons/MessageOutlined';
import DeleteOutlined from '@ant-design/icons/DeleteOutlined';

import MainCard from 'components/MainCard';
import { listAgents, deleteAgent } from 'api/agents';
import type { Agent } from 'types/agents';
import { openSnackbar } from 'api/snackbar';
import ConfirmDeleteDialog from 'components/ConfirmDeleteDialog';

const MODEL_LABEL: Record<string, string> = {
  'gpt-4o': 'GPT-4o',
  'gpt-4o-mini': 'GPT-4o mini',
  'o1-preview': 'o1-preview',
  'o1-mini': 'o1-mini'
};

export default function AgentsListPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    try {
      setLoading(true);
      const res = await listAgents({ page: 1, limit: 50 });
      setItems(res.data);
    } catch (err: any) {
      openSnackbar({
        open: true,
        message: err?.response?.data?.message || 'Falha ao carregar agentes.',
        variant: 'alert',
        alert: { color: 'error' }
      } as any);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await deleteAgent(deleteTarget.id);
      openSnackbar({ open: true, message: 'Agente removido.', variant: 'alert', alert: { color: 'success' } } as any);
      setDeleteOpen(false);
      setDeleteTarget(null);
      load();
    } catch (e: any) {
      openSnackbar({
        open: true,
        message: e?.message || 'Não foi possível excluir.',
        variant: 'alert',
        alert: { color: 'error' }
      } as any);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <MainCard
      title="Agentes"
      contentSX={{ width: '100%', maxWidth: '100%', boxSizing: 'border-box' }}
      secondary={
        <Button variant="contained" startIcon={<PlusOutlined />} onClick={() => navigate('/ai-agents/new')}>
          Novo agente
        </Button>
      }
    >
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Abra o chat de simulação pelo botão em cada linha. Respostas geradas no navegador (mock).
      </Typography>

      {loading ? (
        <Stack alignItems="center" py={6}>
          <CircularProgress size={28} />
        </Stack>
      ) : (
        <TableContainer
          component={Paper}
          variant="outlined"
          sx={{
            width: '100%',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
            borderRadius: 2
          }}
        >
          <Table size="small" sx={{ minWidth: 720 }} stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Nome</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Descrição</TableCell>
                <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>Modelo</TableCell>
                <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>Status</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Ações
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell sx={{ fontWeight: 600, maxWidth: 200 }}>
                    <Typography variant="body2" fontWeight={600} noWrap title={row.name}>
                      {row.name}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ maxWidth: 360 }}>
                    <Typography variant="body2" color="text.secondary" noWrap title={row.description || undefined}>
                      {row.description || '—'}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{MODEL_LABEL[row.model] ?? row.model}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={row.status === 'published' ? 'Publicado' : 'Rascunho'}
                      color={row.status === 'published' ? 'success' : 'default'}
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="Conversar">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => navigate(`/ai-agents/${row.id}`)}
                        aria-label="Conversar"
                      >
                        <MessageOutlined />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Excluir">
                      <IconButton
                        size="small"
                        color="error"
                        aria-label="Excluir"
                        onClick={() => {
                          setDeleteTarget({ id: row.id, name: row.name });
                          setDeleteOpen(true);
                        }}
                      >
                        <DeleteOutlined />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
              {!items.length && (
                <TableRow>
                  <TableCell colSpan={5}>
                    <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 5 }}>
                      Nenhum agente ainda. Use &quot;Novo agente&quot; para criar e simular conversas.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <ConfirmDeleteDialog
        open={deleteOpen}
        title="Excluir agente"
        description={
          deleteTarget ? (
            <>
              Remover <strong>{deleteTarget.name}</strong>? Isto apaga o agente no mock atual.
            </>
          ) : null
        }
        loading={deleting}
        onCancel={() => !deleting && setDeleteOpen(false)}
        onConfirm={confirmDelete}
      />
    </MainCard>
  );
}
