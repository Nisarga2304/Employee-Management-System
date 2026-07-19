import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import { Pagination } from "@mui/material";

import DashboardLayout from "../layouts/DashboardLayout";
import EmployeeCard from "../components/employee/EmployeeCard";
import { EmployeeContext } from "../context/EmployeeContext";

function Employees() {

  const { employees } = useContext(EmployeeContext);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const employeesPerPage = 4;

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );

  const indexOfLastEmployee = page * employeesPerPage;

  const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;

  const currentEmployees = filteredEmployees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee
  );

  return (
    <DashboardLayout>

      <div className="employee-header">

        <h1>Employees</h1>

        <Link to="/add-employee">

          <button className="add-btn">

            Add Employee

          </button>

        </Link>

      </div>

      <input
        type="text"
        placeholder="Search Employee..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      <div className="employee-list">

        {currentEmployees.map((employee) => (

          <EmployeeCard
            key={employee.id}
            employee={employee}
          />

        ))}

      </div>

      <Pagination
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 4,
        }}
        page={page}
        count={Math.ceil(filteredEmployees.length / employeesPerPage)}
        onChange={(event, value) => setPage(value)}
        color="primary"
      />

    </DashboardLayout>
  );
}

export default Employees;