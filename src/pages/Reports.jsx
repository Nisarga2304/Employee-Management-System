import { useContext } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import { ReportContext } from "../context/ReportContext";

function Reports() {

  const { reports } = useContext(ReportContext);

  return (

    <DashboardLayout>

      <h1>Reports</h1>

      <div className="report-grid">

        {

          reports.map((report) => (

            <div
              className="report-card"
              key={report.id}
            >

              <h2>{report.title}</h2>

              <h1>{report.value}</h1>

            </div>

          ))

        }

      </div>

    </DashboardLayout>

  );

}

export default Reports;