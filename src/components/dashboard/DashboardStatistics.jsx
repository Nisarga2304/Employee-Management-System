import { useContext } from "react";
import { EmployeeContext } from "../../context/EmployeeContext";
import { DepartmentContext } from "../../context/DepartmentContext";
import { AttendanceContext } from "../../context/AttendanceContext";
import { LeaveContext } from "../../context/LeaveContext";

function DashboardStatistics() {

  const { employees } = useContext(EmployeeContext);
  const { departments } = useContext(DepartmentContext);
  const { attendance } = useContext(AttendanceContext);
  const { leaves } = useContext(LeaveContext);

  const presentEmployees = attendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absentEmployees = attendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const approvedLeaves = leaves.filter(
    (leave) => leave.status === "Approved"
  ).length;

  const pendingLeaves = leaves.filter(
    (leave) => leave.status === "Pending"
  ).length;

  return (

    <div className="statistics">

      <h2>Company Statistics</h2>

      <div className="statistics-grid">

        <div className="statistics-card">
          <h3>Total Employees</h3>
          <h1>{employees.length}</h1>
        </div>

        <div className="statistics-card">
          <h3>Total Departments</h3>
          <h1>{departments.length}</h1>
        </div>

        <div className="statistics-card">
          <h3>Present Today</h3>
          <h1>{presentEmployees}</h1>
        </div>

        <div className="statistics-card">
          <h3>Absent Today</h3>
          <h1>{absentEmployees}</h1>
        </div>

        <div className="statistics-card">
          <h3>Approved Leaves</h3>
          <h1>{approvedLeaves}</h1>
        </div>

        <div className="statistics-card">
          <h3>Pending Leaves</h3>
          <h1>{pendingLeaves}</h1>
        </div>

      </div>

    </div>

  );

}

export default DashboardStatistics;