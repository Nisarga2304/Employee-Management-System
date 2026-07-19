import { useState } from "react";

import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";

import {
  Paper,
  Typography,
  TextField,
  Button,
  Avatar,
} from "@mui/material";

import DashboardLayout from "../layouts/DashboardLayout";

import CustomSnackbar from "../components/common/CustomSnackbar";

const schema = yup.object({

  name: yup
    .string()
    .required("Name is required"),

  email: yup
    .string()
    .email("Invalid Email")
    .required("Email is required"),

  designation: yup
    .string()
    .required("Designation is required"),

});

function Profile() {

  const [open, setOpen] = useState(false);

  const {

    register,

    handleSubmit,

    formState: { errors },

  } = useForm({

    resolver: yupResolver(schema),

    defaultValues: {

      name: "Admin",

      email: "admin@gmail.com",

      designation: "HR Manager",

    },

  });

  const onSubmit = () => {

    setOpen(true);

  };

  return (

    <DashboardLayout>

      <Paper
        elevation={4}
        sx={{
          maxWidth: 500,
          margin: "30px auto",
          padding: 4,
          textAlign: "center",
        }}
      >

        <Avatar
          sx={{
            width: 90,
            height: 90,
            margin: "auto",
            mb: 2,
          }}
        />

        <Typography
          variant="h4"
          mb={3}
        >

          My Profile

        </Typography>

        <form
          className="form"
          onSubmit={handleSubmit(onSubmit)}
        >

          <TextField
            label="Name"
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />

          <TextField
            label="Email"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Designation"
            {...register("designation")}
            error={!!errors.designation}
            helperText={errors.designation?.message}
          />

          <Button
            variant="contained"
            type="submit"
          >

            Update Profile

          </Button>

        </form>

      </Paper>

      <CustomSnackbar
        open={open}
        setOpen={setOpen}
        message="Profile Updated Successfully"
        severity="success"
      />

    </DashboardLayout>

  );

}

export default Profile;