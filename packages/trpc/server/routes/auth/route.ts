import { z } from "../../schema";
import { userService } from "../../services";
import { publicProcedure, router } from "../../trpc";
import { getAuthenticationCookie, setAuthenticationCookie } from "../../utils/cookie";
import { generatePath } from "../../utils/path-generator";
import {
  getLoggedInUserInput,
  getLoggedInUserOutput,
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
    .mutation(async ({ input, ctx }) => {
      const { firstName, lastName, email, password } = input;
      const { id, token } = await userService.registerUserWithEmailAndPassword({
        firstName,
        lastName,
        email,
        password,
      });
      setAuthenticationCookie(ctx, token);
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
    .mutation(async ({ input, ctx }) => {
      const { email, password } = input;
      const { token } = await userService.loginUserWithEmailAndPassword({ email, password });
      setAuthenticationCookie(ctx, token);
      return { token };
    }),

  getLoggedInUserInfo: publicProcedure
    .meta({
      openapi: {
        method: "POST",
        path: "/getLoggedInUserInfo",
        tags: TAGS,
      },
    })
    .input(getLoggedInUserInput)
    .output(getLoggedInUserOutput)
    .query(async ({ ctx }) => {
      const userToken = getAuthenticationCookie(ctx);

      if (!userToken) throw new Error("User not loggedIn");

      const { id, firstName, lastName, email, avatarUrl } =
        await userService.getLoggedInUserInfo(userToken);

      return {
        id,
        firstName,
        lastName,
        email,
        avatarUrl,
      };
    }),
});
