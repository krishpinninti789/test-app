"use server";

export type Errors = {
  studentName?: string;
  roll?: string;
  title?: string;
};

export type FormState = {
  errors: Errors;
  message: string;
};

export async function addUser(prevState: FormState, formData: FormData) {
  const errors: Errors = {};

  const studentName = formData.get("sname") as string | null;
  const roll = formData.get("roll") as string | null;
  const title = formData.get("title") as string | null;

  if (!studentName) errors.studentName = "Student name is required";
  if (!roll) errors.roll = "Roll is required";
  if (!title) errors.title = "Title is required";

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      message: "Validation failed",
    };
  }

  console.log(studentName, roll, title);

  return {
    errors: {},
    message: "User added successfully",
  };
}
