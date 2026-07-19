import { createContext, useContext } from "react";

import { EmployeeContext } from "./EmployeeContext";
import { DepartmentContext } from "./DepartmentContext";
import { AttendanceContext } from "./AttendanceContext";
import { LeaveContext } from "./LeaveContext";

export const ReportContext = createContext();

function ReportProvider({ children }) {

  const { employees } = useContext(EmployeeContext);

  const { departments } = useContext(DepartmentContext);

  const { attendance } = useContext(AttendanceContext);

  const { leaves } = useContext(LeaveContext);

  const presentEmployees = attendance.filter(
    (record) => record.status === "Present"
  ).length;

  const attendancePercentage =
    attendance.length === 0
      ? 0
      : Math.round((presentEmployees / attendance.length) * 100);

  const reports = [

    {
      id: 1,
      title: "Employee Report",
      value: employees.length,
    },

    {
      id: 2,
      title: "Department Report",
      value: departments.length,
    },

    {
      id: 3,
      title: "Attendance Report",
      value: `${attendancePercentage}%`,
    },

    {
      id: 4,
      title: "Leave Report",
      value: leaves.length,
    },

  ];

  return (

    <ReportContext.Provider value={{ reports }}>

      {children}

    </ReportContext.Provider>

  );

}

export default ReportProvider;