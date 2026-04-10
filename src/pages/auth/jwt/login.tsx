// material-ui
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// project imports
import useAuth from 'hooks/useAuth';
import AuthWrapper from 'sections/auth/AuthWrapper';
import AuthLogin from 'sections/auth/jwt/AuthLogin';

// ================================|| JWT - ENTRAR ||================================ //

/** Navy do mock do login (meia tela esquerda) — próximo ao #0D2141 / #0a1d37 da referência */
const LOGIN_PANEL_NAVY = '#0D2141';

/** Logo oficial (PNG azul); no painel navy usamos filtro para exibir em branco sem fundo extra */
const BRAND_LOGO_URL =
  'https://gaideskicontabilidade.com.br/wp-content/uploads/2023/11/Gaideski-logo-azul-2.png';

export default function Login() {
  const { isLoggedIn } = useAuth();

  return (
    <AuthWrapper>
      <Box
        sx={{
          minHeight: '100dvh',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
          gridTemplateRows: { xs: 'auto 1fr', md: 'minmax(0, 1fr)' },
          fontFamily: "'Public Sans', 'Roboto', sans-serif"
        }}
      >
        {/* Painel esquerdo — navy, blobs, logo oficial centralizada (sem card: filtro inverte o azul → branco) */}
        <Box
          sx={{
            position: 'relative',
            bgcolor: LOGIN_PANEL_NAVY,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: { xs: 'min(42vh, 340px)', md: '100dvh' },
            p: { xs: 4, md: 6 }
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              width: { xs: 260, md: 'min(52vmin, 440px)' },
              height: { xs: 260, md: 'min(52vmin, 440px)' },
              borderRadius: '50%',
              bgcolor: 'rgba(255,255,255,0.06)',
              top: { xs: '-12%', md: '-8%' },
              right: { xs: '-18%', md: '-12%' },
              pointerEvents: 'none'
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              width: { xs: 220, md: 'min(44vmin, 360px)' },
              height: { xs: 220, md: 'min(44vmin, 360px)' },
              borderRadius: '50%',
              bgcolor: 'rgba(255,255,255,0.05)',
              bottom: { xs: '-10%', md: '-6%' },
              left: { xs: '-14%', md: '-10%' },
              pointerEvents: 'none'
            }}
          />
          <Box
            component="img"
            src={BRAND_LOGO_URL}
            alt="Gaideski Contábil Tributária"
            sx={{
              position: 'relative',
              zIndex: 1,
              display: 'block',
              width: { xs: '78%', md: '62%' },
              maxWidth: 420,
              height: 'auto',
              mx: 'auto',
              objectFit: 'contain',
              objectPosition: 'center',
              // Mesmo arquivo azul: fundo transparente legível no navy como marca branca (mock)
              filter: 'brightness(0) invert(1)',
              WebkitFilter: 'brightness(0) invert(1)'
            }}
          />
        </Box>

        {/* Painel direito — formulário */}
        <Box
          sx={{
            bgcolor: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            py: { xs: 4, md: 6 },
            px: { xs: 2.5, sm: 4, md: 6 },
            minHeight: { xs: 'auto', md: '100dvh' },
            boxSizing: 'border-box'
          }}
        >
          <Box sx={{ width: { xs: '100%', sm: '90%' }, maxWidth: 480 }}>
            <AuthLogin isDemo={isLoggedIn} registerPath={undefined} />
          </Box>
          <Typography
            variant="caption"
            sx={{
              mt: 4,
              textAlign: 'center',
              color: 'text.secondary',
              fontSize: '0.8125rem'
            }}
          >
            © 2026 Gaideski Contábil Tributária
          </Typography>
        </Box>
      </Box>
    </AuthWrapper>
  );
}
