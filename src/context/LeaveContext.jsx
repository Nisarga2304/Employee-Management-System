import { createContext, useState, useEffect } from "react";

export const LeaveContext = createContext();

function LeaveProvider({ children }) {

  const defaultLeaves = [
    {
      id: 1,
      employee: "Rahul Sharma",
      reason: "Medical",
      from: "2026-07-01",
      to: "2026-07-03",
      status: "Approved",
    },
    {
      id: 2,
      employee: "Priya Singh",
      reason: "Vacation",
      from: "2026-07-05",
      to: "2026-07-08",
      status: "Pending",
    },
  ];

  const [leaves, setLeaves] = useState(() => {

    const data = localStorage.getItem("leaves");

    return data ? JSON.parse(data) : defaultLeaves;

  });

  useEffect(() => {

    localStorage.setItem(

      "leaves",

      JSON.stringify(leaves)

    );

  }, [leaves]);

  const addLeave = (leave) => {

    setLeaves([

      ...leaves,

      {

        ...leave,

        id: Date.now(),

      },

    ]);

  };

  const updateLeave = (updatedLeave) => {

    setLeaves(

      leaves.map((leave) =>

        leave.id === updatedLeave.id

          ? updatedLeave

          : leave

      )

    );

  };

  const deleteLeave = (id) => {

    setLeaves(

      leaves.filter((leave) =>

        leave.id !== id

      )

    );

  };

  return (

    <LeaveContext.Provider

      value={{

        leaves,

        addLeave,

        updateLeave,

        deleteLeave,

      }}

    >

      {children}

    </LeaveContext.Provider>

  );

}

export default LeaveProvider;