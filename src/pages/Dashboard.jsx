import DashboardLayout from "../layouts/DashboardLayout";
import DashboardCard from "../components/dashboard/DashboardCard";
import DashboardCharts from "../components/dashboard/DashboardCharts";
import RecentEmployees from "../components/dashboard/RecentEmployees";
import Statistics from "../components/dashboard/Statistics";

import { useContext } from "react";

import { EmployeeContext } from "../context/EmployeeContext";
import { DepartmentContext } from "../context/DepartmentContext";
import { AttendanceContext } from "../context/AttendanceContext";
import { LeaveContext } from "../context/LeaveContext";

function Dashboard() {

  const { employees } = useContext(EmployeeContext);

  const { departments } = useContext(DepartmentContext);

  const { attendance } = useContext(AttendanceContext);

  const { leaves } = useContext(LeaveContext);

  const presentCount = attendance.filter(
    (record) => record.status === "Present"
  ).length;

  const attendancePercentage =
    attendance.length === 0
      ? 0
      : Math.round((presentCount / attendance.length) * 100);

  return (

    <DashboardLayout>

      <h1>Dashboard</h1>

      <div className="dashboard-grid">

        <DashboardCard
          title="Total Employees"
          value={employees.length}
        />

        <DashboardCard
          title="Departments"
          value={departments.length}
        />

        <DashboardCard
          title="Attendance"
          value={`${attendancePercentage}%`}
        />

        <DashboardCard
          title="Leaves"
          value={leaves.length}
        />

      </div>

      <DashboardCharts />

      <RecentEmployees />

      <Statistics />

    </DashboardLayout>

  );

}

export default Dashboard;