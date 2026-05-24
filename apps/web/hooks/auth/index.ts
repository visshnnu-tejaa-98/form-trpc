import { trpc } from "~/trpc/client";

export const useSignUp = () => {
  const {
    mutateAsync: registerUserWithEmailAndPasswordAsync,
    mutate: registerUserWithEmailAndPassword,
    error,
    failureCount,
    isError,
    isIdle,
    isSuccess,
    status,
  } = trpc.auth.registerUserWithEmailAndPassword.useMutation();

  return {
    registerUserWithEmailAndPasswordAsync,
    registerUserWithEmailAndPassword,
    error,
    failureCount,
    isError,
    isIdle,
    isSuccess,
    status,
  };
};

export const useLogin = () => {
  const {
    mutateAsync: loginUserWithEmailAndPasswordAsync,
    mutate: loginUserWithEmailAndPassword,
    error,
    failureCount,
    isError,
    isIdle,
    isSuccess,
    status,
  } = trpc.auth.loginUserWithEmailAndPassword.useMutation();

  return {
    loginUserWithEmailAndPasswordAsync,
    loginUserWithEmailAndPassword,
    error,
    failureCount,
    isError,
    isIdle,
    isSuccess,
    status,
  };
};
