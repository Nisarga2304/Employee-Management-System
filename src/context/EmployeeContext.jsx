import { createContext, useState, useEffect } from "react";

export const EmployeeContext = createContext();

function EmployeeProvider({ children }) {

  const defaultEmployees = [
    {
      id: 1,
      name: "Rahul Sharma",
      department: "HR",
      email: "rahul@gmail.com",
      salary: 45000,
    },
    {
      id: 2,
      name: "Priya Singh",
      department: "IT",
      email: "priya@gmail.com",
      salary: 60000,
    },
    {
      id: 3,
      name: "Arjun Patel",
      department: "Finance",
      email: "arjun@gmail.com",
      salary: 55000,
    },
  ];

  const [employees, setEmployees] = useState(() => {

    const data = localStorage.getItem("employees");

    return data ? JSON.parse(data) : defaultEmployees;

  });

  useEffect(() => {

    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );

  }, [employees]);

  const addEmployee = (employee) => {

    setEmployees([
      ...employees,
      {
        ...employee,
        id: Date.now(),
      },
    ]);

  };

  const updateEmployee = (updatedEmployee) => {

    setEmployees(

      employees.map((employee) =>

        employee.id === updatedEmployee.id

          ? updatedEmployee

          : employee

      )

    );

  };

  const deleteEmployee = (id) => {

    setEmployees(

      employees.filter((employee) =>

        employee.id !== id

      )

    );

  };

  return (

    <EmployeeContext.Provider
      value={{
        employees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
      }}
    >

      {children}

    </EmployeeContext.Provider>

  );

}

export default EmployeeProvider;