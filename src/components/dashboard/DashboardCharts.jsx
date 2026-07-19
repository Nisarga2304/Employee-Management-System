import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

function DashboardCharts() {

  const employeeData = [
    { department: "HR", employees: 12 },
    { department: "IT", employees: 18 },
    { department: "Finance", employees: 8 },
    { department: "Sales", employees: 10 },
    { department: "Marketing", employees: 6 },
  ];

  const attendanceData = [
    { name: "Present", value: 85 },
    { name: "Absent", value: 15 },
  ];

  const COLORS = [
    "#0088FE",
    "#00C49F",
  ];

  return (

    <div
      style={{
        display: "flex",
        gap: "30px",
        marginTop: "40px",
      }}
    >

      <div
        style={{
          width: "50%",
          height: 350,
        }}
      >

        <h2>Employees by Department</h2>

        <ResponsiveContainer>

          <BarChart data={employeeData}>

            <XAxis dataKey="department" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="employees"
              fill="#1976d2"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      <div
        style={{
          width: "50%",
          height: 350,
        }}
      >

        <h2>Attendance</h2>

        <ResponsiveContainer>

          <PieChart>

            <Pie
              data={attendanceData}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >

              {attendanceData.map((entry, index) => (

                <Cell
                  key={index}
                  fill={COLORS[index]}
                />

              ))}

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}

export default DashboardCharts;