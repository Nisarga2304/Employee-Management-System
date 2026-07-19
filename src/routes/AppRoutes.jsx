import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import EmployeeDetails from "../pages/EmployeeDetails";
import AddEmployee from "../pages/AddEmployee";
import EditEmployee from "../pages/EditEmployee";
import Departments from "../pages/Departments";
import DepartmentDetails from "../pages/DepartmentDetails";
import AddDepartment from "../pages/AddDepartment";
import EditDepartment from "../pages/EditDepartment";
import Attendance from "../pages/Attendance";
import AddAttendance from "../pages/AddAttendance";
import EditAttendance from "../pages/EditAttendance";
import Leave from "../pages/Leave";
import AddLeave from "../pages/AddLeave";
import EditLeave from "../pages/EditLeave";
import Reports from "../pages/Reports";
import Profile from "../pages/Profile";
import PageNotFound from "../pages/PageNotFound";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employees"
        element={
          <ProtectedRoute>
            <Employees />
          </ProtectedRoute>
        }
      />

      <Route
        path="/employees/:id"
        element={
          <ProtectedRoute>
            <EmployeeDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-employee"
        element={
          <ProtectedRoute>
            <AddEmployee />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-employee/:id"
        element={
          <ProtectedRoute>
            <EditEmployee />
          </ProtectedRoute>
        }
      />

      <Route
        path="/departments"
        element={
          <ProtectedRoute>
            <Departments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/department/:id"
        element={
          <ProtectedRoute>
            <DepartmentDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-department"
        element={
          <ProtectedRoute>
            <AddDepartment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-department/:id"
        element={
          <ProtectedRoute>
            <EditDepartment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/attendance"
        element={
          <ProtectedRoute>
            <Attendance />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-attendance"
        element={
          <ProtectedRoute>
            <AddAttendance />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-attendance/:id"
        element={
          <ProtectedRoute>
            <EditAttendance />
          </ProtectedRoute>
        }
      />

      <Route
        path="/leave"
        element={
          <ProtectedRoute>
            <Leave />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-leave"
        element={
          <ProtectedRoute>
            <AddLeave />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-leave/:id"
        element={
          <ProtectedRoute>
            <EditLeave />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <Reports />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<PageNotFound />} />

    </Routes>
  );
}

export default AppRoutes;