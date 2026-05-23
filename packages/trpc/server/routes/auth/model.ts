import { z } from "zod";

export const registerUserWithEmailAndPasswordInput = z.object({
  firstName: z.string().trim().min(2).max(50).describe("first name of the user"),
  lastName: z
    .string()
    .trim()
    .min(2, { message: "first name must be at least 2 characters long" })
    .max(50, { message: "last name can not exceed 50 characters" })
    .describe("last name of the user")
    .optional()
    .or(z.literal("")),
  email: z.string().email().lowercase().describe("email of the user"),
  password: z.string().optional().describe("password of the user"),
});

export const registerUserWithEmailAndPasswordOutput = z.object({
  id: z.string().describe("id of the newly registered user"),
});

export const loginUserWithEmailAndPasswordInput = z.object({
  email: z.string().email().lowercase().describe("email of the user"),
  password: z.string().optional().describe("password of the user"),
});

export const loginUserWithEmailAndPasswordOutput = z.object({
  token: z.string().describe("access token of the user"),
});
