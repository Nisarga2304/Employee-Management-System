import { createContext, useState, useEffect } from "react";

export const DepartmentContext = createContext();

function DepartmentProvider({ children }) {

  const defaultDepartments = [
    {
      id: 1,
      name: "HR",
      manager: "Rahul Sharma",
    },
    {
      id: 2,
      name: "IT",
      manager: "Priya Singh",
    },
    {
      id: 3,
      name: "Finance",
      manager: "Arjun Patel",
    },
  ];

  const [departments, setDepartments] = useState(() => {

    const data = localStorage.getItem("departments");

    return data ? JSON.parse(data) : defaultDepartments;

  });

  useEffect(() => {

    localStorage.setItem(
      "departments",
      JSON.stringify(departments)
    );

  }, [departments]);

  const addDepartment = (department) => {

    setDepartments([
      ...departments,
      {
        ...department,
        id: Date.now(),
      },
    ]);

  };

  const updateDepartment = (updatedDepartment) => {

    setDepartments(

      departments.map((department) =>

        department.id === updatedDepartment.id

          ? updatedDepartment

          : department

      )

    );

  };

  const deleteDepartment = (id) => {

    setDepartments(

      departments.filter((department) =>

        department.id !== id

      )

    );

  };

  return (

    <DepartmentContext.Provider
      value={{
        departments,
        addDepartment,
        updateDepartment,
        deleteDepartment,
      }}
    >

      {children}

    </DepartmentContext.Provider>

  );

}

export default DepartmentProvider;