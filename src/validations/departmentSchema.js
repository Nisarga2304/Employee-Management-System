import * as yup from "yup";

const departmentSchema = yup.object({

  name: yup
    .string()
    .required("Department Name is required"),

  manager: yup
    .string()
    .required("Manager Name is required"),

});

export default departmentSchema;