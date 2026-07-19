import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
} from "@mui/material";

import DashboardLayout from "../layouts/DashboardLayout";
import Error from "../components/common/Error";
import { EmployeeContext } from "../context/EmployeeContext";

function EmployeeDetails() {

  const { id } = useParams();

  const { employees } = useContext(EmployeeContext);

  const employee = employees.find(
    (emp) => emp.id === Number(id)
  );

  if (!employee) {

    return <Error />;

  }

  return (

    <DashboardLayout>

      <Card sx={{ maxWidth: 600 }}>

        <CardContent>

          <Typography variant="h4">

            {employee.name}

          </Typography>

          <Typography mt={2}>

            Department : {employee.department}

          </Typography>

          <Typography>

            Email : {employee.email}

          </Typography>

          <Typography>

            Salary : ₹ {employee.salary}

          </Typography>

          <Stack mt={3}>

            <Link to="/employees">

              <Button variant="contained">

                Back

              </Button>

            </Link>

          </Stack>

        </CardContent>

      </Card>

    </DashboardLayout>

  );

}

export default EmployeeDetails;