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

function EditDepartment() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { departments, updateDepartment } = useContext(DepartmentContext);

  const [open, setOpen] = useState(false);

  const department = departments.find(

    (dept) => dept.id === Number(id)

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

    if (department) {

      reset(department);

    }

  }, [department, reset]);

  const onSubmit = (data) => {

    updateDepartment({

      ...data,

      id: department.id,

    });

    setOpen(true);

    setTimeout(() => {

      navigate("/departments");

    }, 1200);

  };

  if (!department) {

    return (

      <DashboardLayout>

        <Typography variant="h4">

          Department Not Found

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

          Edit Department

        </Typography>

        <form
          className="form"
          onSubmit={handleSubmit(onSubmit)}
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

            Update Department

          </Button>

        </form>

      </Paper>

      <CustomSnackbar
        open={open}
        setOpen={setOpen}
        message="Department Updated Successfully"
        severity="success"
      />

    </DashboardLayout>

  );

}

export default EditDepartment;