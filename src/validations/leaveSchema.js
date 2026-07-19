import * as yup from "yup";

const leaveSchema = yup.object({

  employee: yup
    .string()
    .required("Employee Name is required"),

  reason: yup
    .string()
    .required("Reason is required"),

  from: yup
    .string()
    .required("From Date is required"),

  to: yup
    .string()
    .required("To Date is required"),

  status: yup
    .string()
    .required("Status is required"),

});

export default leaveSchema;