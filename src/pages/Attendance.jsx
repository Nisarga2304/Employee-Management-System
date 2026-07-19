import { useContext } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { AttendanceContext } from "../context/AttendanceContext";
import AttendanceCard from "../components/attendance/AttendanceCard";

function Attendance() {

  const { attendance } = useContext(AttendanceContext);

  return (

    <DashboardLayout>

      <div className="employee-header">

        <h1>Attendance</h1>

        <Link to="/add-attendance">

          <button className="add-btn">

            Add Attendance

          </button>

        </Link>

      </div>

      <div className="attendance-list">

        {

          attendance.map((record)=>(

            <AttendanceCard

              key={record.id}

              record={record}

            />

          ))

        }

      </div>

    </DashboardLayout>

  );

}

export default Attendance;