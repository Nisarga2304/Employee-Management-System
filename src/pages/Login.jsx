import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";

const schema = yup.object({

  email: yup
    .string()
    .email("Enter valid email")
    .required("Email is required"),

  password: yup
    .string()
    .min(6, "Minimum 6 characters")
    .required("Password is required"),

});

function Login() {

  const navigate = useNavigate();

  const {

    register,

    handleSubmit,

    formState: { errors },

  } = useForm({

    resolver: yupResolver(schema),

  });

  const onSubmit = () => {

    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");

  };

  return (

    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      bgcolor="#f4f4f4"
    >

      <Paper
        elevation={5}
        sx={{
          width: 400,
          p: 4,
        }}
      >

        <Typography
          variant="h4"
          align="center"
          mb={3}
        >

          EMS Login

        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>

          <TextField
            fullWidth
            label="Email"
            margin="normal"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 3 }}
            type="submit"
          >

            Login

          </Button>

        </form>

      </Paper>

    </Box>

  );

}

export default Login;