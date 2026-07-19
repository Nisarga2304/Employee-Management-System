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
import { LeaveContext } from "../context/LeaveContext";
import CustomSnackbar from "../components/common/CustomSnackbar";

const schema = yup.object({

  employee: yup.string().required("Employee name is required"),

  type: yup.string().required("Leave type is required"),

  from: yup.string().required("From date is required"),

  to: yup.string().required("To date is required"),

});

function AddLeave() {

  const navigate = useNavigate();

  const { addLeave } = useContext(LeaveContext);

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

    addLeave(data);

    setOpen(true);

    reset();

    setTimeout(() => {

      navigate("/leave");

    }, 1200);

  };

  return (

    <DashboardLayout>

      <Paper className="form" elevation={4}>

        <Typography variant="h4" mb={2}>

          Apply Leave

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
            select
            label="Leave Type"
            defaultValue=""
            {...register("type")}
            error={!!errors.type}
            helperText={errors.type?.message}
          >
            <MenuItem value="Sick">Sick Leave</MenuItem>
            <MenuItem value="Casual">Casual Leave</MenuItem>
            <MenuItem value="Paid">Paid Leave</MenuItem>
          </TextField>

          <TextField
            type="date"
            InputLabelProps={{ shrink: true }}
            {...register("from")}
            error={!!errors.from}
            helperText={errors.from?.message}
          />

          <TextField
            type="date"
            InputLabelProps={{ shrink: true }}
            {...register("to")}
            error={!!errors.to}
            helperText={errors.to?.message}
          />

          <Button
            variant="contained"
            type="submit"
          >

            Apply Leave

          </Button>

        </form>

      </Paper>

      <CustomSnackbar
        open={open}
        setOpen={setOpen}
        message="Leave Added Successfully"
        severity="success"
      />

    </DashboardLayout>

  );

}

export default AddLeave;