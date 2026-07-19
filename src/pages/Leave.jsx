import { useContext } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { LeaveContext } from "../context/LeaveContext";
import LeaveCard from "../components/leave/LeaveCard";

function Leave() {

  const { leaves } = useContext(LeaveContext);

  return (

    <DashboardLayout>

      <div className="employee-header">

        <h1>Leave Management</h1>

        <Link to="/add-leave">

          <button className="add-btn">

            Add Leave

          </button>

        </Link>

      </div>

      <div className="leave-list">

        {

          leaves.map((leave) => (

            <LeaveCard
              key={leave.id}
              leave={leave}
            />

          ))

        }

      </div>

    </DashboardLayout>

  );

}

export default Leave;