import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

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

function EditEmployee() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { employees, updateEmployee } = useContext(EmployeeContext);

  const [open, setOpen] = useState(false);

  const employee = employees.find(

    (emp) => emp.id === Number(id)

  );

  const {

    register,

    handleSubmit,

    reset,

    formState: { errors },

  } = useForm({

    resolver: yupResolver(schema),

  });

  useEffect(() => {

    if (employee) {

      reset(employee);

    }

  }, [employee, reset]);

  const onSubmit = (data) => {

    updateEmployee({

      ...data,

      id: employee.id,

    });

    setOpen(true);

    setTimeout(() => {

      navigate("/employees");

    }, 1200);

  };

  if (!employee) {

    return (

      <DashboardLayout>

        <Typography variant="h4">

          Employee Not Found

        </Typography>

      </DashboardLayout>

    );

  }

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

          Edit Employee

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

            Update Employee

          </Button>

        </form>

      </Paper>

      <CustomSnackbar
        open={open}
        setOpen={setOpen}
        message="Employee Updated Successfully"
        severity="success"
      />

    </DashboardLayout>

  );

}

export default EditEmployee;