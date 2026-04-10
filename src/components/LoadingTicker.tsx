import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

export type LoadingTickerProps = {
  running: boolean;
  messagesFeed: string[];
  size?: 'small' | 'medium' | 'large';
  showSpinner?: boolean;
  spinnerSize?: number;
  maxWidth?: string | number;
  minDuration?: number;
};

/** Lista rotativa de mensagens + spinner opcional (UX durante operações longas). */
export default function LoadingTicker({
  running,
  messagesFeed,
  showSpinner,
  spinnerSize = 20,
  maxWidth = '100%'
}: LoadingTickerProps) {
  const last = messagesFeed.length ? messagesFeed[messagesFeed.length - 1] : '';

  return (
    <Stack spacing={1.5} sx={{ maxWidth }}>
      {showSpinner && running && (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <CircularProgress size={spinnerSize} />
        </Box>
      )}
      {last ? (
        <Typography variant="body2" color="text.secondary">
          {last}
        </Typography>
      ) : null}
      {messagesFeed.length > 1 && (
        <Box component="ul" sx={{ m: 0, pl: 2, opacity: 0.75 }}>
          {messagesFeed.slice(-6, -1).map((m, i) => (
            <li key={`${i}-${m.slice(0, 24)}`}>
              <Typography variant="caption" color="text.disabled">
                {m}
              </Typography>
            </li>
          ))}
        </Box>
      )}
    </Stack>
  );
}
