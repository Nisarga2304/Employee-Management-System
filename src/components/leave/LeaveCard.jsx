import { Link } from "react-router-dom";
import { useContext } from "react";
import { LeaveContext } from "../../context/LeaveContext";

function LeaveCard({ leave }) {

  const { deleteLeave } = useContext(LeaveContext);

  return (

    <div className="leave-card">

      <h2>{leave.employee}</h2>

      <p>Reason : {leave.reason}</p>

      <p>From : {leave.from}</p>

      <p>To : {leave.to}</p>

      <p>Status : {leave.status}</p>

      <div className="employee-buttons">

        <Link to={`/edit-leave/${leave.id}`}>

          <button>Edit</button>

        </Link>

        <button onClick={() => deleteLeave(leave.id)}>

          Delete

        </button>

      </div>

    </div>

  );

}

export default LeaveCard;