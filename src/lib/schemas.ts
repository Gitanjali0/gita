import { z } from "zod";

export const predictionSchema = z.object({
  attendance: z
    .number({ required_error: "Attendance is required." })
    .min(0, "Attendance must be at least 0.")
    .max(100, "Attendance cannot exceed 100."),
  grades: z
    .number({ required_error: "Average grade is required." })
    .min(0, "Grades must be at least 0.")
    .max(100, "Grades cannot exceed 100."),
  studyHours: z
    .number({ required_error: "Study hours are required." })
    .min(0, "Study hours must be at least 0.")
    .max(100, "Study hours seem high, but we believe you!"),
  studyHabits: z
    .string()
    .min(10, {
      message: "Please describe your study habits in at least 10 characters.",
    })
    .max(500, {
      message: "Study habits description cannot exceed 500 characters.",
    }),
});

export type PredictionInput = z.infer<typeof predictionSchema>;

export const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long." }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export type SignupInput = z.infer<typeof signupSchema>;
