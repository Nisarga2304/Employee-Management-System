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
import { EmployeeContext } from "../context/EmployeeContext";
import CustomSnackbar from "../components/common/CustomSnackbar";

const schema = yup.object({

  name: yup.string().required("Name is required"),

  department: yup.string().required("Department is required"),

  email: yup
    .string()
    .email("Invalid Email")
    .required("Email is required"),

  salary: yup
    .number()
    .typeError("Salary must be a number")
    .required("Salary is required"),

});

function AddEmployee() {

  const navigate = useNavigate();

  const { addEmployee } = useContext(EmployeeContext);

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

    addEmployee(data);

    setOpen(true);

    reset();

    setTimeout(() => {

      navigate("/employees");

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

          Add Employee

        </Typography>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="form"
        >

          <TextField
            label="Employee Name"
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />

          <TextField
            label="Department"
            {...register("department")}
            error={!!errors.department}
            helperText={errors.department?.message}
          />

          <TextField
            label="Email"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Salary"
            {...register("salary")}
            error={!!errors.salary}
            helperText={errors.salary?.message}
          />

          <Button
            type="submit"
            variant="contained"
          >

            Add Employee

          </Button>

        </form>

      </Paper>

      <CustomSnackbar
        open={open}
        setOpen={setOpen}
        message="Employee Added Successfully"
        severity="success"
      />

    </DashboardLayout>

  );

}

export default AddEmployee;