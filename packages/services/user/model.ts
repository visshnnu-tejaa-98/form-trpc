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
  email: z
    .string()
    .email({ message: "invalid email address" })
    .lowercase()
    .describe("email of the user"),
  password: z.string().optional().describe("password of the user"),
});

export const loginUserWithEmailAndPasswordInput = z.object({
  email: z
    .string()
    .email({ message: "invalid email address" })
    .lowercase()
    .describe("email of the user"),
  password: z.string().optional().describe("password of the user"),
});

export const generateAccessTokenPayload = z.object({
  id: z.string().describe("uuid of the user"),
});

export const generateRefreshTokenPayload = z.object({
  id: z.string().describe("uuid of the user"),
});

export type registerUserWithEmailAndPasswordInputType = z.infer<
  typeof registerUserWithEmailAndPasswordInput
>;

export type LoginUserWithEmailAndPasswordInputType = z.infer<
  typeof loginUserWithEmailAndPasswordInput
>;

export type GenerateAccessTokenPayloadType = z.infer<typeof generateAccessTokenPayload>;
export type GenerateRefreshTokenPayloadType = z.infer<typeof generateRefreshTokenPayload>;
