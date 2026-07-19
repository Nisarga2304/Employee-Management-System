import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import {
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";

import DashboardLayout from "../layouts/DashboardLayout";
import { DepartmentContext } from "../context/DepartmentContext";
import CustomSnackbar from "../components/common/CustomSnackbar";

const schema = yup.object({

  name: yup
    .string()
    .required("Department name is required"),

  manager: yup
    .string()
    .required("Manager name is required"),

});

function AddDepartment() {

  const navigate = useNavigate();

  const { addDepartment } = useContext(DepartmentContext);

  const [open, setOpen] = useState(false);

  const {

    register,

    handleSubmit,

    reset,

    formState: { errors },

  } = useForm({

    resolver: yupResolver(schema),

  });

  const onSubmit = (data) => {

    addDepartment(data);

    setOpen(true);

    reset();

    setTimeout(() => {

      navigate("/departments");

    }, 1200);

  };

  return (

    <DashboardLayout>

      <Paper
        className="form"
        elevation={4}
      >

        <Typography
          variant="h4"
          mb={2}
        >

          Add Department

        </Typography>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="form"
        >

          <TextField
            label="Department Name"
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />

          <TextField
            label="Manager Name"
            {...register("manager")}
            error={!!errors.manager}
            helperText={errors.manager?.message}
          />

          <Button
            type="submit"
            variant="contained"
          >

            Add Department

          </Button>

        </form>

      </Paper>

      <CustomSnackbar
        open={open}
        setOpen={setOpen}
        message="Department Added Successfully"
        severity="success"
      />

    </DashboardLayout>

  );

}

export default AddDepartment;