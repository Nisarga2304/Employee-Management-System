import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
} from "@mui/material";

import { Link } from "react-router-dom";
import { useContext, useState } from "react";

import { EmployeeContext } from "../../context/EmployeeContext";
import DeleteDialog from "../common/DeleteDialog";

function EmployeeCard({ employee }) {

  const { deleteEmployee } = useContext(EmployeeContext);

  const [open, setOpen] = useState(false);

  const handleDelete = () => {

    deleteEmployee(employee.id);

    setOpen(false);

  };

  return (

    <>

      <Card>

        <CardContent>

          <Typography variant="h5">

            {employee.name}

          </Typography>

          <Typography>

            Department : {employee.department}

          </Typography>

          <Typography>

            Email : {employee.email}

          </Typography>

          <Typography>

            Salary : ₹ {employee.salary}

          </Typography>

          <Stack
            direction="row"
            spacing={2}
            mt={2}
          >

            <Link
              to={`/employees/${employee.id}`}
            >

              <Button variant="contained">

                View

              </Button>

            </Link>

            <Link
              to={`/edit-employee/${employee.id}`}
            >

              <Button variant="outlined">

                Edit

              </Button>

            </Link>

            <Button
              color="error"
              variant="contained"
              onClick={() => setOpen(true)}
            >

              Delete

            </Button>

          </Stack>

        </CardContent>

      </Card>

      <DeleteDialog
        open={open}
        handleClose={() => setOpen(false)}
        handleDelete={handleDelete}
        title={employee.name}
      />

    </>

  );

}

export default EmployeeCard;