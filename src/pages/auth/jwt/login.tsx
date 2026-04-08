// material-ui
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

// project imports
import useAuth from 'hooks/useAuth';
import AuthWrapper from 'sections/auth/AuthWrapper';
import AuthLogin from 'sections/auth/jwt/AuthLogin';
import faviconLogo from 'assets/images/logo/simple-swift-soft.svg';

// ================================|| JWT - ENTRAR ||================================ //

const BLUE = '#01427A';
const RED = '#9C0A0D';
const BG_CARD = '#FFFFFF';

function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Box
        component="img"
        src={faviconLogo}
        alt="Gaideski"
        sx={{
          width: size,
          height: size,
          display: 'block',
          objectFit: 'contain',
          borderRadius: 1.25
        }}
      />
    </Box>
  );
}

function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <Box>
      <Typography sx={{ color: BLUE, fontWeight: 700, fontSize: '1.25rem', fontFamily: "'Inter', sans-serif" }}>{value}</Typography>
      <Typography sx={{ color: '#233142', fontSize: '0.8125rem', opacity: 0.9, fontFamily: "'Inter', sans-serif" }}>{label}</Typography>
    </Box>
  );
}

export default function Login() {
  const { isLoggedIn } = useAuth();

  return (
    <AuthWrapper>
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100dvh',
          py: { xs: 4, md: 6 },
          px: { xs: 2, sm: 4, md: 6 },
          fontFamily: "'Inter', 'Public Sans', sans-serif"
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 5, lg: 8, xl: 10 },
            width: '100%',
            maxWidth: 1120
          }}
        >
          {/* Coluna esquerda — branding */}
          <Box sx={{ flex: '1 1 0', minWidth: 0, maxWidth: { lg: 520 }, width: '100%' }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <LogoMark size={44} />
            </Stack>
            <Typography
              component="h1"
              sx={{
                color: BLUE,
                fontWeight: 700,
                fontSize: { xs: '2rem', sm: '2.5rem', md: '2.75rem' },
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                mb: 1.5
              }}
            >
              Descubra o Poder da
              <br />
              Contabilidade Estrategica!
            </Typography>
            <Typography
              sx={{
                color: '#233142',
                fontWeight: 500,
                fontSize: { xs: '1.05rem', sm: '1.125rem' },
                mb: 2.5,
                lineHeight: 1.45
              }}
            >
              Mais de 10 anos de expertise em Lucro Real resultando em mais de 1 milhao de reais economizados para nossos clientes nos ultimos 6 meses.
            </Typography>
            <Typography
              sx={{
                color: '#233142',
                fontSize: '0.9375rem',
                lineHeight: 1.65,
                mb: 4,
                maxWidth: 480
              }}
            >
              Contabilidade estrategica e descomplicada para impulsionar seu negocio! Descubra como a Gaideski Contabil Tributaria pode ajudar!
            </Typography>
          </Box>

          {/* Coluna direita — card de login */}
          <Box
            sx={{
              flex: '0 1 auto',
              width: '100%',
              maxWidth: 440
            }}
          >
            <Box
              sx={{
                bgcolor: BG_CARD,
                borderRadius: 3,
                px: { xs: 2.5, sm: 3.5 },
                py: { xs: 3, sm: 4 },
                boxShadow: '0 24px 64px rgba(11,79,168,0.16)',
                border: '1px solid rgba(11,79,168,0.18)'
              }}
            >
              <AuthLogin isDemo={isLoggedIn} registerPath={undefined} />
            </Box>
            <Stack direction="column" alignItems="center" spacing={1} sx={{ mt: 3, textAlign: 'center' }}>
              <Link
                href="https://swiftsoft.com.br/terms/"
                target="_blank"
                variant="caption"
                underline="hover"
                sx={{ color: 'rgba(11,79,168,0.7)', fontWeight: 500, '&:hover': { color: BLUE } }}
              >
                Termos e Condições
              </Link>
              <Link
                href="https://swiftsoft.com.br/privacy/"
                target="_blank"
                variant="caption"
                underline="hover"
                sx={{ color: 'rgba(11,79,168,0.7)', fontWeight: 500, '&:hover': { color: BLUE } }}
              >
                Política de Privacidade
              </Link>
              <Typography variant="caption" sx={{ color: 'rgba(35,49,66,0.7)' }}>
                © Todos os direitos reservados{' '}
                <Link
                  href="https://swiftsoft.com.br/"
                  target="_blank"
                  underline="hover"
                  sx={{ color: BLUE, fontWeight: 600, '&:hover': { color: RED } }}
                >
                  Gaideski
                </Link>
              </Typography>
            </Stack>
          </Box>
        </Box>
      </Box>
    </AuthWrapper>
  );
}
