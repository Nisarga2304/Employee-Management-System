import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "./index.css";

import { BrowserRouter } from "react-router-dom";

import EmployeeProvider from "./context/EmployeeContext";
import DepartmentProvider from "./context/DepartmentContext";
import AttendanceProvider from "./context/AttendanceContext";
import LeaveProvider from "./context/LeaveContext";
import ReportProvider from "./context/ReportContext";
import ThemeProvider from "./context/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")).render(

    <BrowserRouter>

        <ThemeProvider>

            <EmployeeProvider>

                <DepartmentProvider>

                    <AttendanceProvider>

                        <LeaveProvider>

                            <ReportProvider>

                                <App/>

                            </ReportProvider>

                        </LeaveProvider>

                    </AttendanceProvider>

                </DepartmentProvider>

            </EmployeeProvider>

        </ThemeProvider>

    </BrowserRouter>

);