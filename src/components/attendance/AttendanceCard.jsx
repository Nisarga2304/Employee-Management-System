import { Link } from "react-router-dom";
import { useContext } from "react";
import { AttendanceContext } from "../../context/AttendanceContext";

function AttendanceCard({ record }) {

  const { attendance, setAttendance } = useContext(AttendanceContext);

  const deleteAttendance = (id) => {

    const updatedAttendance = attendance.filter(
      (item) => item.id !== id
    );

    setAttendance(updatedAttendance);

  };

  return (

    <div className="attendance-card">

      <h2>{record.employee}</h2>

      <p>Date : {record.date}</p>

      <p>Status : {record.status}</p>

      <div className="employee-buttons">

        <Link to={`/edit-attendance/${record.id}`}>

          <button>Edit</button>

        </Link>

        <button onClick={() => deleteAttendance(record.id)}>

          Delete

        </button>

      </div>

    </div>

  );

}

export default AttendanceCard;