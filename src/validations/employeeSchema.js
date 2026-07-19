import * as yup from "yup";

const employeeSchema = yup.object({

  name: yup
    .string()
    .required("Name is required"),

  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),

  department: yup
    .string()
    .required("Department is required"),

  salary: yup
    .number()
    .typeError("Salary must be a number")
    .positive("Salary must be greater than 0")
    .required("Salary is required"),

});

export default employeeSchema;