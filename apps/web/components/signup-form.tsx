"use client";
import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";

import { useForm, SubmitHandler } from "react-hook-form";
import { trpc } from "~/trpc/client";

type SignupFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export function SignupForm({ className, ...props }: React.ComponentProps<"form">) {
  const { mutateAsync: registerUserWithEmailAndPassword } =
    trpc.auth.registerUserWithEMailAndPassword.useMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit: SubmitHandler<SignupFormValues> = async (values) => {
    const { firstName, lastName, email, password } = values;
    const { id } = await registerUserWithEmailAndPassword({ firstName, lastName, email, password });

    console.log({ id });
  };

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={handleSubmit(onSubmit)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>

          <p className="text-sm text-balance text-muted-foreground">
            Fill in the form below to create your account
          </p>
        </div>

        {/* NAME */}
        <Field>
          <FieldLabel htmlFor="name">Full Name</FieldLabel>

          <Input
            id="firstName"
            type="text"
            placeholder="John"
            {...register("firstName", {
              required: "First name is required",
              minLength: {
                value: 3,
                message: "First name must be at least 3 characters",
              },
            })}
          />

          {errors.firstName && <p className="text-sm text-red-500">{errors.firstName.message}</p>}
        </Field>

        <Field>
          <FieldLabel htmlFor="name">Full Name</FieldLabel>

          <Input id="lastName" type="text" placeholder="Doe" {...register("lastName")} />

          {errors.lastName && <p className="text-sm text-red-500">{errors.lastName.message}</p>}
        </Field>

        {/* EMAIL */}
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>

          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address",
              },
            })}
          />

          <FieldDescription>We&apos;ll use this to contact you.</FieldDescription>

          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
        </Field>

        {/* PASSWORD */}
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>

          <Input
            id="password"
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            })}
          />

          <FieldDescription>Must be at least 8 characters long.</FieldDescription>

          {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
        </Field>

        {/* CONFIRM PASSWORD */}
        <Field>
          <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>

          <Input
            id="confirmPassword"
            type="password"
            {...register("confirmPassword", {
              required: "Please confirm your password",
              validate: (value) => value === password || "Passwords do not match",
            })}
          />

          <FieldDescription>Please confirm your password.</FieldDescription>

          {errors.confirmPassword && (
            <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
          )}
        </Field>

        {/* SUBMIT BUTTON */}
        <Field>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </Button>
        </Field>

        {/* FOOTER */}
        <Field>
          <FieldDescription className="px-6 text-center">
            Already have an account? <a href="#">Sign in</a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
