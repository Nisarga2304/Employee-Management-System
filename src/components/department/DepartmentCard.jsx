import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
} from "@mui/material";

import { Link } from "react-router-dom";
import { useContext, useState } from "react";

import { DepartmentContext } from "../../context/DepartmentContext";
import DeleteDialog from "../common/DeleteDialog";

function DepartmentCard({ department }) {

  const { deleteDepartment } = useContext(DepartmentContext);

  const [open, setOpen] = useState(false);

  const handleDelete = () => {

    deleteDepartment(department.id);

    setOpen(false);

  };

  return (

    <>

      <Card>

        <CardContent>

          <Typography variant="h5">

            {department.name}

          </Typography>

          <Typography sx={{ mt: 1 }}>

            Manager : {department.manager}

          </Typography>

          <Stack
            direction="row"
            spacing={2}
            mt={3}
          >

            <Link to={`/department/${department.id}`}>

              <Button variant="contained">

                View

              </Button>

            </Link>

            <Link to={`/edit-department/${department.id}`}>

              <Button variant="outlined">

                Edit

              </Button>

            </Link>

            <Button
              variant="contained"
              color="error"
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
        title={department.name}
      />

    </>

  );

}

export default DepartmentCard;