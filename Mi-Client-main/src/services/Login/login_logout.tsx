import React from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import axios from "axios";
import Swal from 'sweetalert2';
import { useUserContext } from "../../Context/userContext";
import { useNavigate } from "react-router-dom";
import { Container, Box, Card, CardHeader, CardContent, TextField, Button, Stack, Typography, Divider, Link } from "@mui/material";
import { Logout as LogoutIcon, ArrowBack as BackIcon } from "@mui/icons-material";

interface LoginFormInputs {
  email: string;
  password: string;
}

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { dispatch: userDispatch } = useUserContext();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>();

  const onSubmit: SubmitHandler<LoginFormInputs> = async (data) => {
    try {
      const res = await axios.post(
        import.meta.env.VITE_API_URL + "/auth/login",
        data
      );
      const payload = { token: res.data.token, userDetails: res.data.user };
      userDispatch({ type: "LOGIN", payload });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(payload));
      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else if (res.data.user.role === "agent") {
        navigate("/agent/dashboard");
      } else {
        navigate("/customer/dashboard");
      }
    }
    catch (error) {
      console.error("Login failed", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error instanceof Error ? error.message : "Login failed! Please check your details and try again.",
      });
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        py: 4
      }}>
        <Card sx={{
          width: '100%',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}>
          <CardHeader 
            title={
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#1e293b', textAlign: 'center' }}>
               Login Form
              </Typography>
            } 
          />
          <Divider />
          <CardContent sx={{ p: 3 }}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  type="email"
                  label="Email"
                  placeholder="your@email.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Invalid email address",
                    },
                  })}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  disabled={isSubmitting}
                />
                <TextField
                  fullWidth
                  type="password"
                  label="Password"
                  placeholder="Enter password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  disabled={isSubmitting}
                />
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isSubmitting}
                  sx={{ mt: 2, py: 1.5, bgcolor: '#2563eb', '&:hover': { bgcolor: '#1e40af' }, fontWeight: 600 }}
                >
                  {isSubmitting ? "Logging in..." : "Login"}
                </Button>
                <Box sx={{ textAlign: 'center', mt: 2 }}>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    Don't have an account? {' '}
                    <Link href="/register" sx={{ color: '#2563eb', cursor: 'pointer', textDecoration: 'none', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}>
                      Register here
                    </Link>
                  </Typography>
                </Box>
              </Stack>
            </form>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

export const Logout: React.FC = () => {
  const navigate = useNavigate();
  const { dispatch: userDispatch } = useUserContext();

  const handleLogout = () => {
    userDispatch({ type: "LOGOUT" });
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: 8, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '60vh' }}>
        {/* Card */}
        <Card
          sx={{
            background: 'linear-gradient(135deg, #fff5f5 0%, #ffe0e0 100%)',
            border: '1px solid #fecaca',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          }}
        >
          <CardContent sx={{ p: 4, textAlign: 'center' }}>
            {/* Icon */}
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  backgroundColor: '#fee2e2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <LogoutIcon sx={{ fontSize: 40, color: '#dc2626' }} />
              </Box>
            </Box>

            {/* Title */}
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#1e293b', mb: 2 }}>
              Logout
            </Typography>

            {/* Message */}
            <Typography variant="body1" sx={{ color: '#64748b', mb: 4, lineHeight: 1.6 }}>
              Are you sure you want to log out of your account?
            </Typography>

            <Divider sx={{ my: 3 }} />

            {/* Action Buttons */}
            <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
              <Button
                variant="contained"
                startIcon={<LogoutIcon />}
                onClick={handleLogout}
                sx={{
                  backgroundColor: '#dc2626',
                  '&:hover': { backgroundColor: '#b91c1c' },
                  px: 4,
                }}
              >
                Logout
              </Button>
              <Button
                variant="outlined"
                startIcon={<BackIcon />}
                onClick={() => navigate(-1)}
                sx={{
                  borderColor: '#e2e8f0',
                  color: '#1e293b',
                  '&:hover': { borderColor: '#2563eb', backgroundColor: '#f0f9ff' },
                  px: 4,
                }}
              >
                Back
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Footer Message */}
        <Typography variant="caption" sx={{ color: '#94a3b8', textAlign: 'center', mt: 4 }}>
          You can log in again at any time
        </Typography>
      </Box>
    </Container>
  );
};

export default LoginForm;
