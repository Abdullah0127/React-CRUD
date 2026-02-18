import * as yup from "yup";

export const UserSchema = yup.object({
  name: yup.string().trim().required("Name is required"),
  username: yup.string().trim().required("Username is required"),
  email: yup
    .string()
    .trim()
    .email("Invalid Email")
    .required("Email is required"),
  age: yup
    .number()
    .typeError("Age must be a number")
    .required("Age is required")
    .integer("Age must be an integer")
    .positive("Age must be positive"),
});
