import React from 'react';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';

// material-ui
import Button from '@mui/material/Button';
import FormHelperText from '@mui/material/FormHelperText';
import Link from '@mui/material/Link';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { alpha } from '@mui/material/styles';

// third-party
import * as Yup from 'yup';
import { Formik } from 'formik';
import { motion } from 'framer-motion';

// project imports
import IconButton from 'components/@extended/IconButton';
import AnimateButton from 'components/@extended/AnimateButton';
import useAuth from 'hooks/useAuth';
import faviconLogo from 'assets/images/logo/simple-swift-soft.svg';

// assets
import EyeOutlined from '@ant-design/icons/EyeOutlined';
import EyeInvisibleOutlined from '@ant-design/icons/EyeInvisibleOutlined';
import UserOutlined from '@ant-design/icons/UserOutlined';
import SafetyOutlined from '@ant-design/icons/SafetyOutlined';
import MailOutlined from '@ant-design/icons/MailOutlined';
import LockOutlined from '@ant-design/icons/LockOutlined';

// ============================|| JWT - LOGIN ||============================ //

const BLUE = '#01427A';
const INPUT_BG = '#F8FAFF';
const PILL_BG = '#EEF3FF';
const PILL_ACTIVE_BG = '#DCE8FF';
const ERROR_RED = '#9C0A0D';
const MUTED = 'rgba(35,49,66,0.65)';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { y: 12, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 140 }
  }
};

export interface AuthLoginProps {
  isDemo?: boolean;
  registerPath?: string;
}

function LogoMarkSmall() {
  return (
    <Box
      sx={{
        width: 36,
        height: 36,
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Box component="img" src={faviconLogo} alt="Gaideski" sx={{ width: 36, height: 36, display: 'block', objectFit: 'contain', borderRadius: 1 }} />
    </Box>
  );
}

export default function AuthLogin({ isDemo = false, registerPath }: AuthLoginProps) {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = React.useState(false);
  const handleClickShowPassword = () => setShowPassword((p) => !p);
  const handleMouseDownPassword = (e: React.SyntheticEvent) => e.preventDefault();

  const [searchParams] = useSearchParams();
  const auth = searchParams.get('auth');
  const forgotPasswordUrl = isDemo ? '/auth/forgot-password' : auth ? `/${auth}/forgot-password?auth=jwt` : '/forgot-password';

  const inputFieldSx = {
    border: 'none !important',
    outline: 'none',
    bgcolor: 'transparent',
    boxShadow: 'none !important',
    color: '#233142',
    '&::placeholder': { color: MUTED, opacity: 1 },
    '&:hover': { border: 'none !important', boxShadow: 'none !important' },
    '&.Mui-focused': { border: 'none !important', boxShadow: 'none !important', outline: 'none' },
    '&.Mui-error': { border: 'none !important', boxShadow: 'none !important' },
    '& .MuiOutlinedInput-notchedOutline': { border: 'none !important', borderWidth: 0 },
    '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none !important', borderWidth: 0 },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { border: 'none !important', borderWidth: 0 },
    '&.Mui-error .MuiOutlinedInput-notchedOutline': { border: 'none !important', borderWidth: 0 },
    '& fieldset': { border: 'none !important', borderWidth: 0 },
    '& .MuiOutlinedInput-input': { outline: 'none' },
    '& .MuiOutlinedInput-input:focus': { outline: 'none' }
  };

  const wrapInput = (hasError: boolean, focusedExtra?: boolean) => ({
    borderRadius: 2,
    border: '1px solid',
    borderColor: hasError ? ERROR_RED : 'rgba(11,79,168,0.24)',
    bgcolor: INPUT_BG,
    transition: 'border-color 0.2s',
    '&:focus-within': {
      borderColor: hasError ? ERROR_RED : BLUE,
      boxShadow: focusedExtra || hasError ? `0 0 0 1px ${alpha(BLUE, 0.28)}` : undefined
    }
  });

  return (
    <Formik
      initialValues={{
        email: '',
        password: '',
        rememberMe: false,
        submit: null
      }}
      validationSchema={Yup.object().shape({
        email: Yup.string().email('E-mail inválido').max(255).required('Obrigatório'),
        password: Yup.string()
          .required('Obrigatório')
          .test('no-leading-trailing-whitespace', 'A senha não pode começar ou terminar com espaços', (value) => value === value?.trim())
          .max(32, 'Máximo 32 caracteres')
      })}
      onSubmit={async (values, { setErrors, setStatus, setSubmitting }) => {
        try {
          await login(values.email.trim(), values.password);
          setStatus({ success: true });
          setSubmitting(false);
        } catch (err: any) {
          console.error(err);
          setStatus({ success: false });
          setErrors({ submit: err?.message ?? 'Erro ao entrar.' });
          setSubmitting(false);
        }
      }}
    >
      {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, submitCount, touched, values }) => (
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <form noValidate onSubmit={handleSubmit}>
            <Stack spacing={2.75}>
              <motion.div variants={itemVariants as any}>
                <Stack alignItems="center" spacing={1.5} sx={{ mb: 0.5 }}>
                  <Stack direction="row" alignItems="center" spacing={1.25}>
                    <LogoMarkSmall />
                    <Box>
                      <Typography sx={{ color: BLUE, fontWeight: 700, fontSize: '1.125rem', lineHeight: 1.2 }}>Gaideski</Typography>
                      <Typography sx={{ color: BLUE, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.14em', lineHeight: 1.2 }}>
                        CONTABIL
                      </Typography>
                    </Box>
                  </Stack>
                  <Typography variant="h5" sx={{ color: '#233142', fontWeight: 700, fontSize: '1.35rem', textAlign: 'center' }}>
                    Bem-vindo
                  </Typography>
                  <Typography sx={{ color: MUTED, fontSize: '0.8125rem', textAlign: 'center', maxWidth: 320 }}>
                    Acesse sua conta
                  </Typography>
                </Stack>
              </motion.div>

              <motion.div variants={itemVariants as any}>
                <Typography
                  component="label"
                  htmlFor="email-login"
                  variant="body2"
                  sx={{ display: 'block', mb: 0.75, color: BLUE, fontWeight: 600, fontSize: '0.75rem' }}
                >
                  Email
                </Typography>
                <Box sx={wrapInput(Boolean(submitCount > 0 && errors.email))}>
                  <OutlinedInput
                    id="email-login"
                    type="email"
                    name="email"
                    value={values.email}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    fullWidth
                    error={Boolean(submitCount > 0 && errors.email)}
                    sx={inputFieldSx}
                    startAdornment={
                      <InputAdornment position="start" sx={{ mr: 1 }}>
                        <MailOutlined style={{ color: MUTED, fontSize: 18 }} />
                      </InputAdornment>
                    }
                    slotProps={{ input: { sx: { py: 1.35, px: 0.5 } } }}
                  />
                </Box>
                {submitCount > 0 && errors.email && (
                  <FormHelperText error sx={{ mt: 0.5, color: `${ERROR_RED} !important` }}>
                    {errors.email}
                  </FormHelperText>
                )}
              </motion.div>

              <motion.div variants={itemVariants as any}>
                <Typography
                  component="label"
                  htmlFor="password-login"
                  variant="body2"
                  sx={{ display: 'block', mb: 0.75, color: BLUE, fontWeight: 600, fontSize: '0.75rem' }}
                >
                  Senha
                </Typography>
                <Box sx={wrapInput(Boolean(submitCount > 0 && errors.password))}>
                  <OutlinedInput
                    id="password-login"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={values.password}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="••••••••"
                    fullWidth
                    error={Boolean(submitCount > 0 && errors.password)}
                    sx={inputFieldSx}
                    startAdornment={
                      <InputAdornment position="start" sx={{ mr: 1 }}>
                        <LockOutlined style={{ color: MUTED, fontSize: 18 }} />
                      </InputAdornment>
                    }
                    slotProps={{ input: { sx: { py: 1.35, px: 0.5, pr: 0.5 } } }}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="Alternar visibilidade da senha"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                          sx={{ color: MUTED, '&:hover': { color: BLUE } }}
                        >
                          {showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                        </IconButton>
                      </InputAdornment>
                    }
                  />
                </Box>
                {submitCount > 0 && errors.password && (
                  <FormHelperText error sx={{ mt: 0.5, color: `${ERROR_RED} !important` }}>
                    {errors.password}
                  </FormHelperText>
                )}
              </motion.div>

              {errors.submit && (
                <motion.div variants={itemVariants as any}>
                  <FormHelperText error sx={{ color: `${ERROR_RED} !important` }}>
                    {errors.submit}
                  </FormHelperText>
                </motion.div>
              )}

              <motion.div variants={itemVariants as any}>
                <AnimateButton>
                  <Button
                    disableElevation
                    disabled={isSubmitting}
                    fullWidth
                    size="large"
                    type="submit"
                    sx={{
                      py: 1.5,
                      borderRadius: 2,
                      fontSize: '0.9375rem',
                      fontWeight: 700,
                      textTransform: 'none',
                      color: '#FFFFFF',
                      background: `linear-gradient(180deg, ${alpha(BLUE, 0.96)} 0%, #0A438D 52%, #083772 100%)`,
                      boxShadow: `0 4px 16px ${alpha(BLUE, 0.28)}`,
                      '&:hover': {
                        background: `linear-gradient(180deg, #0D5EC8 0%, ${BLUE} 55%, #083772 100%)`,
                        boxShadow: `0 6px 20px ${alpha(BLUE, 0.36)}`
                      },
                      '&.Mui-disabled': {
                        background: alpha(BLUE, 0.35),
                        color: 'rgba(255,255,255,0.65)'
                      }
                    }}
                  >
                    Entrar
                  </Button>
                </AnimateButton>
              </motion.div>

              <motion.div variants={itemVariants as any}>
                <Link
                  component={RouterLink}
                  to={forgotPasswordUrl}
                  variant="body2"
                  underline="hover"
                  sx={{
                    display: 'block',
                    textAlign: 'center',
                    color: MUTED,
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    '&:hover': { color: BLUE }
                  }}
                >
                  Esqueci minha senha
                </Link>
              </motion.div>

              {registerPath && (
                <motion.div variants={itemVariants as any}>
                  <Typography variant="body2" sx={{ color: MUTED, textAlign: 'center' }}>
                    Novo por aqui?{' '}
                    <Link
                      component={RouterLink}
                      to={registerPath}
                      underline="hover"
                      sx={{ color: BLUE, fontWeight: 600, '&:hover': { color: ERROR_RED } }}
                    >
                      Criar conta
                    </Link>
                  </Typography>
                </motion.div>
              )}
            </Stack>
          </form>
        </motion.div>
      )}
    </Formik>
  );
}
