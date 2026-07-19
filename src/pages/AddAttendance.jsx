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
  MenuItem,
} from "@mui/material";

import DashboardLayout from "../layouts/DashboardLayout";
import { AttendanceContext } from "../context/AttendanceContext";
import CustomSnackbar from "../components/common/CustomSnackbar";

const schema = yup.object({

  employee: yup.string().required("Employee name is required"),

  date: yup.string().required("Date is required"),

  status: yup.string().required("Status is required"),

});

function AddAttendance() {

  const navigate = useNavigate();

  const { addAttendance } = useContext(AttendanceContext);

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

    addAttendance(data);

    setOpen(true);

    reset();

    setTimeout(() => {

      navigate("/attendance");

    }, 1200);

  };

  return (

    <DashboardLayout>

      <Paper className="form" elevation={4}>

        <Typography variant="h4" mb={2}>

          Add Attendance

        </Typography>

        <form
          className="form"
          onSubmit={handleSubmit(onSubmit)}
        >

          <TextField
            label="Employee Name"
            {...register("employee")}
            error={!!errors.employee}
            helperText={errors.employee?.message}
          />

          <TextField
            type="date"
            InputLabelProps={{ shrink: true }}
            {...register("date")}
            error={!!errors.date}
            helperText={errors.date?.message}
          />

          <TextField
            select
            label="Status"
            defaultValue=""
            {...register("status")}
            error={!!errors.status}
            helperText={errors.status?.message}
          >
            <MenuItem value="Present">Present</MenuItem>
            <MenuItem value="Absent">Absent</MenuItem>
            <MenuItem value="Leave">Leave</MenuItem>
          </TextField>

          <Button
            variant="contained"
            type="submit"
          >

            Add Attendance

          </Button>

        </form>

      </Paper>

      <CustomSnackbar
        open={open}
        setOpen={setOpen}
        message="Attendance Added Successfully"
        severity="success"
      />

    </DashboardLayout>

  );

}

export default AddAttendance;