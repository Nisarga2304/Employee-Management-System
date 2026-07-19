import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { useContext } from "react";
import { EmployeeContext } from "../../context/EmployeeContext";

function RecentEmployees() {

  const { employees } = useContext(EmployeeContext);

  return (

    <TableContainer
      component={Paper}
      sx={{ mt: 4 }}
    >

      <Typography
        variant="h5"
        p={2}
      >

        Recent Employees

      </Typography>

      <Table>

        <TableHead>

          <TableRow>

            <TableCell>Name</TableCell>

            <TableCell>Department</TableCell>

            <TableCell>Email</TableCell>

            <TableCell>Salary</TableCell>

          </TableRow>

        </TableHead>

        <TableBody>

          {

            employees.map((employee) => (

              <TableRow
                key={employee.id}
              >

                <TableCell>

                  {employee.name}

                </TableCell>

                <TableCell>

                  {employee.department}

                </TableCell>

                <TableCell>

                  {employee.email}

                </TableCell>

                <TableCell>

                  ₹ {employee.salary}

                </TableCell>

              </TableRow>

            ))

          }

        </TableBody>

      </Table>

    </TableContainer>

  );

}

export default RecentEmployees;