import { useContext } from "react";

import { EmployeeContext } from "../../context/EmployeeContext";
import { DepartmentContext } from "../../context/DepartmentContext";
import { AttendanceContext } from "../../context/AttendanceContext";
import { LeaveContext } from "../../context/LeaveContext";

function Statistics() {

  const { employees } = useContext(EmployeeContext);

  const { departments } = useContext(DepartmentContext);

  const { attendance } = useContext(AttendanceContext);

  const { leaves } = useContext(LeaveContext);

  return (

    <div className="statistics">

      <h2>System Statistics</h2>

      <div className="statistics-grid">

        <div className="stat-card">

          <h3>{employees.length}</h3>

          <p>Total Employees</p>

        </div>

        <div className="stat-card">

          <h3>{departments.length}</h3>

          <p>Total Departments</p>

        </div>

        <div className="stat-card">

          <h3>{attendance.length}</h3>

          <p>Attendance Records</p>

        </div>

        <div className="stat-card">

          <h3>{leaves.length}</h3>

          <p>Total Leaves</p>

        </div>

      </div>

    </div>

  );

}

export default Statistics;