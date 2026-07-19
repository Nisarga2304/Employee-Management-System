import { NavLink } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import ApartmentIcon from "@mui/icons-material/Apartment";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import BeachAccessIcon from "@mui/icons-material/BeachAccess";
import BarChartIcon from "@mui/icons-material/BarChart";
import PersonIcon from "@mui/icons-material/Person";

function Sidebar() {

  return (

    <div className="sidebar">

      <NavLink to="/dashboard">

        <DashboardIcon /> Dashboard

      </NavLink>

      <NavLink to="/employees">

        <PeopleIcon /> Employees

      </NavLink>

      <NavLink to="/departments">

        <ApartmentIcon /> Departments

      </NavLink>

      <NavLink to="/attendance">

        <EventAvailableIcon /> Attendance

      </NavLink>

      <NavLink to="/leave">

        <BeachAccessIcon /> Leave

      </NavLink>

      <NavLink to="/reports">

        <BarChartIcon /> Reports

      </NavLink>

      <NavLink to="/profile">

        <PersonIcon /> Profile

      </NavLink>

    </div>

  );

}

export default Sidebar;