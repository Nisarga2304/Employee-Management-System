import { useContext } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { DepartmentContext } from "../context/DepartmentContext";

function DepartmentDetails() {

  const { id } = useParams();

  const { departments } = useContext(DepartmentContext);

  const department = departments.find(
    (department) => department.id === Number(id)
  );

  return (

    <DashboardLayout>

      <div className="details-card">

        <h2>{department.name}</h2>

        <p>Department ID : {department.id}</p>

        <p>Manager : {department.manager}</p>

      </div>

    </DashboardLayout>

  );

}

export default DepartmentDetails;