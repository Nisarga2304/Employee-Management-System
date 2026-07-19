import * as yup from "yup";

const attendanceSchema = yup.object({

  employee: yup
    .string()
    .required("Employee Name is required"),

  date: yup
    .string()
    .required("Date is required"),

  status: yup
    .string()
    .required("Status is required"),

});

export default attendanceSchema;