import React from 'react';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';

// material-ui
import Button from '@mui/material/Button';
import FormHelperText from '@mui/material/FormHelperText';
import Link from '@mui/material/Link';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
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

// assets
import EyeOutlined from '@ant-design/icons/EyeOutlined';
import EyeInvisibleOutlined from '@ant-design/icons/EyeInvisibleOutlined';
import MailOutlined from '@ant-design/icons/MailOutlined';
import LockOutlined from '@ant-design/icons/LockOutlined';

// ============================|| JWT - LOGIN ||============================ //

/** Navy do layout de login (mock — mesma meia tela e títulos) */
const BLUE = '#0D2141';
const ACCENT_RED = '#9C0A0D';
const LINK_GREEN = '#40C266';
/** Fundo dos campos — mesmo tom do modelo (cinza bem claro) */
const INPUT_BG = '#F3F4F6';
const ERROR_RED = '#9C0A0D';
const MUTED = 'rgba(35,49,66,0.65)';
const PLACEHOLDER_GRAY = '#9CA3AF';
const ICON_GRAY = '#9CA3AF';
/** ~8–10px como no layout de referência */
const INPUT_RADIUS_PX = 10;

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
    fontSize: '0.9375rem',
    fontFamily: "'Public Sans', 'Roboto', 'Helvetica Neue', sans-serif",
    minHeight: 52,
    '&::placeholder': { color: PLACEHOLDER_GRAY, opacity: 1 },
    '&:hover': { border: 'none !important', boxShadow: 'none !important' },
    '&.Mui-focused': { border: 'none !important', boxShadow: 'none !important', outline: 'none' },
    '&.Mui-error': { border: 'none !important', boxShadow: 'none !important' },
    '& .MuiOutlinedInput-notchedOutline': { border: 'none !important', borderWidth: 0 },
    '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none !important', borderWidth: 0 },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { border: 'none !important', borderWidth: 0 },
    '&.Mui-error .MuiOutlinedInput-notchedOutline': { border: 'none !important', borderWidth: 0 },
    '& fieldset': { border: 'none !important', borderWidth: 0 },
    '& .MuiOutlinedInput-input': { outline: 'none', py: '14px' },
    '& .MuiOutlinedInput-input:focus': { outline: 'none' }
  };

  /** Contorno definido pelo bloco cinza; sem borda forte; foco só com halo suave */
  const wrapInput = (hasError: boolean) => ({
    borderRadius: `${INPUT_RADIUS_PX}px`,
    border: '1px solid',
    borderColor: hasError ? alpha(ERROR_RED, 0.85) : 'transparent',
    bgcolor: INPUT_BG,
    transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
    boxShadow: 'none',
    '&:focus-within': {
      borderColor: hasError ? alpha(ERROR_RED, 0.85) : 'transparent',
      boxShadow: hasError
        ? `0 0 0 2px ${alpha(ERROR_RED, 0.2)}`
        : `0 0 0 2px ${alpha(BLUE, 0.1)}, 0 1px 2px ${alpha('#000', 0.04)}`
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
                <Stack alignItems="flex-start" spacing={0.75} sx={{ mb: 0.5 }}>
                  <Typography variant="h5" sx={{ color: BLUE, fontWeight: 700, fontSize: '1.5rem', textAlign: 'left', width: '100%' }}>
                    Bem-vindo de volta
                  </Typography>
                  <Typography sx={{ color: MUTED, fontSize: '0.9375rem', textAlign: 'left', width: '100%', lineHeight: 1.5 }}>
                    Entre na sua conta para continuar
                  </Typography>
                </Stack>
              </motion.div>

              <motion.div variants={itemVariants as any}>
                <Typography
                  component="label"
                  htmlFor="email-login"
                  variant="body2"
                  sx={{
                    display: 'block',
                    mb: 0.875,
                    color: BLUE,
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    fontFamily: "'Public Sans', 'Roboto', sans-serif"
                  }}
                >
                  E-mail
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
                      <InputAdornment position="start" sx={{ ml: 0.5, mr: 0.25 }}>
                        <MailOutlined style={{ color: ICON_GRAY, fontSize: 18 }} />
                      </InputAdornment>
                    }
                    slotProps={{
                      input: {
                        sx: { pl: 1, pr: 1.5 }
                      }
                    }}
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
                  sx={{
                    display: 'block',
                    mb: 0.875,
                    color: BLUE,
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    fontFamily: "'Public Sans', 'Roboto', sans-serif"
                  }}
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
                      <InputAdornment position="start" sx={{ ml: 0.5, mr: 0.25 }}>
                        <LockOutlined style={{ color: ICON_GRAY, fontSize: 18 }} />
                      </InputAdornment>
                    }
                    slotProps={{
                      input: {
                        sx: { pl: 1, pr: 0.5 }
                      }
                    }}
                    endAdornment={
                      <InputAdornment position="end" sx={{ pr: 0.5 }}>
                        <IconButton
                          aria-label="Alternar visibilidade da senha"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                          size="small"
                          sx={{ color: ICON_GRAY, '&:hover': { color: BLUE } }}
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

              <motion.div variants={itemVariants as any}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="rememberMe"
                        checked={values.rememberMe}
                        onChange={handleChange}
                        size="small"
                        sx={{ color: MUTED, '&.Mui-checked': { color: BLUE } }}
                      />
                    }
                    label={<Typography sx={{ fontSize: '0.8125rem', color: MUTED }}>Lembrar de mim</Typography>}
                  />
                  <Link
                    component={RouterLink}
                    to={forgotPasswordUrl}
                    underline="hover"
                    sx={{
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      color: LINK_GREEN,
                      '&:hover': { color: '#2daf57' }
                    }}
                  >
                    Esqueceu a senha?
                  </Link>
                </Box>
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
                      borderRadius: `${INPUT_RADIUS_PX}px`,
                      fontSize: '0.9375rem',
                      fontWeight: 700,
                      textTransform: 'none',
                      color: '#FFFFFF',
                      bgcolor: ACCENT_RED,
                      boxShadow: `0 4px 14px ${alpha(ACCENT_RED, 0.35)}`,
                      '&:hover': {
                        bgcolor: '#7E080B',
                        boxShadow: `0 6px 18px ${alpha(ACCENT_RED, 0.45)}`
                      },
                      '&.Mui-disabled': {
                        background: alpha(ACCENT_RED, 0.35),
                        color: 'rgba(255,255,255,0.65)'
                      }
                    }}
                  >
                    Entrar
                  </Button>
                </AnimateButton>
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
