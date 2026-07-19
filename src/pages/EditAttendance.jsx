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

function EditAttendance() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { attendance, updateAttendance } = useContext(AttendanceContext);

  const [open, setOpen] = useState(false);

  const record = attendance.find(

    (item) => item.id === Number(id)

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

    if (record) {

      reset(record);

    }

  }, [record, reset]);

  const onSubmit = (data) => {

    updateAttendance({

      ...data,

      id: record.id,

    });

    setOpen(true);

    setTimeout(() => {

      navigate("/attendance");

    }, 1200);

  };

  if (!record) {

    return (

      <DashboardLayout>

        <Typography variant="h4">

          Attendance Record Not Found

        </Typography>

      </DashboardLayout>

    );

  }

  return (

    <DashboardLayout>

      <Paper className="form" elevation={4}>

        <Typography variant="h4" mb={2}>

          Edit Attendance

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

            Update Attendance

          </Button>

        </form>

      </Paper>

      <CustomSnackbar
        open={open}
        setOpen={setOpen}
        message="Attendance Updated Successfully"
        severity="success"
      />

    </DashboardLayout>

  );

}

export default EditAttendance;