import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { Pagination } from "@mui/material";

import DashboardLayout from "../layouts/DashboardLayout";
import DepartmentCard from "../components/department/DepartmentCard";
import { DepartmentContext } from "../context/DepartmentContext";

function Departments() {

  const { departments } = useContext(DepartmentContext);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const departmentsPerPage = 4;

  const filteredDepartments = departments.filter((department) =>
    department.name.toLowerCase().includes(search.toLowerCase())
  );

  const indexOfLastDepartment = page * departmentsPerPage;

  const indexOfFirstDepartment =
    indexOfLastDepartment - departmentsPerPage;

  const currentDepartments = filteredDepartments.slice(
    indexOfFirstDepartment,
    indexOfLastDepartment
  );

  return (

    <DashboardLayout>

      <div className="employee-header">

        <h1>Departments</h1>

        <Link to="/add-department">

          <button className="add-btn">

            Add Department

          </button>

        </Link>

      </div>

      <input
        type="text"
        placeholder="Search Department..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      <div className="department-list">

        {currentDepartments.map((department) => (

          <DepartmentCard
            key={department.id}
            department={department}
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
        count={Math.ceil(filteredDepartments.length / departmentsPerPage)}
        onChange={(event, value) => setPage(value)}
        color="primary"
      />

    </DashboardLayout>

  );

}

export default Departments;