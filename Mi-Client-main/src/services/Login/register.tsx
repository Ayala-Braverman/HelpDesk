import React from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import axios from "axios";
import Swal from 'sweetalert2';
import { Container, Box, Card, CardHeader, CardContent, TextField, Button, Stack, Typography, Divider, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface RegisterFormInputs {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormInputs>();

  const onSubmit: SubmitHandler<RegisterFormInputs> = async (data) => {
    try {
      const { confirmPassword, ...dataToSend } = data;
      const res = await axios.post(
        import.meta.env.VITE_API_URL + "/auth/register",
        dataToSend
      );
      console.log("Registration successful:", res.data);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Registration successful. You can now log in.",
      }).then(() => {
        navigate("/login");
      });
    } 
    catch (error) {
      console.error("Registration failed", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error instanceof Error ? error.message : "Registration failed! Please try again.",
      });
    }
  };

  const password = watch("password");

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
                Register
              </Typography>
            } 
          />
          <Divider />
          <CardContent sx={{ p: 3 }}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Full Name"
                  placeholder="Enter your full name"
                  {...register("name", {
                    required: "Full name is required",
                  })}
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  disabled={isSubmitting}
                />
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
                  placeholder="Choose a password (at least 6 characters)"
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
                <TextField
                  fullWidth
                  type="password"
                  label="Confirm Password"
                  placeholder="Repeat your password"
                  {...register("confirmPassword", {
                    required: "Password confirmation is required",
                    validate: (value) =>
                      value === password || "Passwords do not match",
                  })}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message}
                  disabled={isSubmitting}
                />
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isSubmitting}
                  sx={{ mt: 2, py: 1.5, bgcolor: '#2563eb', '&:hover': { bgcolor: '#1e40af' }, fontWeight: 600 }}
                >
                  {isSubmitting ? "Registering..." : "Register"}
                </Button>
                <Box sx={{ textAlign: 'center', mt: 2 }}>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    Already have an account? {' '}
                    <Link href="/login" sx={{ color: '#2563eb', cursor: 'pointer', textDecoration: 'none', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}>
                      Login here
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

export default RegisterForm;
