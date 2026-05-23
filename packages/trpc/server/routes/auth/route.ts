import { z } from "../../schema";
import { userService } from "../../services";
import { publicProcedure, router } from "../../trpc";
import { generatePath } from "../../utils/path-generator";
import {
  loginUserWithEmailAndPasswordInput,
  loginUserWithEmailAndPasswordOutput,
  registerUserWithEmailAndPasswordInput,
  registerUserWithEmailAndPasswordOutput,
} from "./model";

const TAGS = ["Authentication"];
const getPath = generatePath("/authentication");

export const authRouter = router({
  registerUserWithEmailAndPassword: publicProcedure
    .meta({
      openapi: {
        method: "POST",
        path: "/registerUserWithEmailAndPassword",
        tags: TAGS,
      },
    })
    .input(registerUserWithEmailAndPasswordInput)
    .output(registerUserWithEmailAndPasswordOutput)
    .mutation(async ({ input }) => {
      const { firstName, lastName, email, password } = input;
      const { id } = await userService.registerUserWithEmailAndPassword({
        firstName,
        lastName,
        email,
        password,
      });
      return { id };
    }),

  loginUserWithEmailAndPassword: publicProcedure
    .meta({
      openapi: {
        method: "POST",
        path: "/loginUserWithEmailAndPassword",
        tags: TAGS,
      },
    })
    .input(loginUserWithEmailAndPasswordInput)
    .output(loginUserWithEmailAndPasswordOutput)
    .mutation(async ({ input }) => {
      const { email, password } = input;
      const { token } = await userService.loginUserWithEmailAndPassword({ email, password });
      return { token };
    }),
});
