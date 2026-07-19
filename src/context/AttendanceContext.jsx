import { createContext, useState, useEffect } from "react";

export const AttendanceContext = createContext();

function AttendanceProvider({ children }) {

  const defaultAttendance = [
    {
      id: 1,
      employee: "Rahul Sharma",
      date: "2026-07-01",
      status: "Present",
    },
    {
      id: 2,
      employee: "Priya Singh",
      date: "2026-07-01",
      status: "Absent",
    },
    {
      id: 3,
      employee: "Arjun Patel",
      date: "2026-07-01",
      status: "Present",
    },
  ];

  const [attendance, setAttendance] = useState(() => {

    const data = localStorage.getItem("attendance");

    return data ? JSON.parse(data) : defaultAttendance;

  });

  useEffect(() => {

    localStorage.setItem(

      "attendance",

      JSON.stringify(attendance)

    );

  }, [attendance]);

  const addAttendance = (record) => {

    setAttendance([

      ...attendance,

      {

        ...record,

        id: Date.now(),

      },

    ]);

  };

  const updateAttendance = (updatedRecord) => {

    setAttendance(

      attendance.map((record) =>

        record.id === updatedRecord.id

          ? updatedRecord

          : record

      )

    );

  };

  const deleteAttendance = (id) => {

    setAttendance(

      attendance.filter((record) =>

        record.id !== id

      )

    );

  };

  return (

    <AttendanceContext.Provider

      value={{

        attendance,

        addAttendance,

        updateAttendance,

        deleteAttendance,

      }}

    >

      {children}

    </AttendanceContext.Provider>

  );

}

export default AttendanceProvider;