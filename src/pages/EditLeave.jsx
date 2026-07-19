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
import { LeaveContext } from "../context/LeaveContext";
import CustomSnackbar from "../components/common/CustomSnackbar";

const schema = yup.object({

  employee: yup.string().required("Employee name is required"),

  type: yup.string().required("Leave type is required"),

  from: yup.string().required("From date is required"),

  to: yup.string().required("To date is required"),

});

function EditLeave() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { leaves, updateLeave } = useContext(LeaveContext);

  const [open, setOpen] = useState(false);

  const leave = leaves.find(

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

    if (leave) {

      reset(leave);

    }

  }, [leave, reset]);

  const onSubmit = (data) => {

    updateLeave({

      ...data,

      id: leave.id,

    });

    setOpen(true);

    setTimeout(() => {

      navigate("/leave");

    }, 1200);

  };

  if (!leave) {

    return (

      <DashboardLayout>

        <Typography variant="h4">

          Leave Record Not Found

        </Typography>

      </DashboardLayout>

    );

  }

  return (

    <DashboardLayout>

      <Paper className="form" elevation={4}>

        <Typography variant="h4" mb={2}>

          Edit Leave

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

            Update Leave

          </Button>

        </form>

      </Paper>

      <CustomSnackbar
        open={open}
        setOpen={setOpen}
        message="Leave Updated Successfully"
        severity="success"
      />

    </DashboardLayout>

  );

}

export default EditLeave;