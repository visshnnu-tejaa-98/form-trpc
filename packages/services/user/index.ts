import crypto, { createHmac, randomBytes } from "crypto";
import { db, eq } from "@repo/database";
import { usersTable } from "@repo/database/schema";
import {
  registerUserWithEmailAndPasswordInput,
  RegisterUserWithEmailAndPasswordInputType,
} from "./model";
import { createSalt, hashPassword } from "../utils/crypto";

class UserService {
  private getUserByEmail = async (email: string) => {
    const result = await db.select().from(usersTable).where(eq(usersTable.email, email));
    if (!result || result.length === 0) return null;
    return result[0];
  };

  public registerUserWithEmailAndPassword = async (
    payload: RegisterUserWithEmailAndPasswordInputType,
  ) => {
    const { firstName, lastName, email, password } =
      await registerUserWithEmailAndPasswordInput.parseAsync(payload);

    const existingUser = await this.getUserByEmail(email);
    if (existingUser) throw new Error(`User with email ${email} already exists`);

    const salt = createSalt(16);
    const hash = hashPassword(salt, password!);

    // insert new user in to db
    const userInsertResult = await db
      .insert(usersTable)
      .values({ firstName, lastName, email, password: hash, salt })
      .returning({ id: usersTable.id });

    if (!userInsertResult || userInsertResult.length === 0 || !userInsertResult[0]?.id)
      throw new Error("Something went wrong while creating an user");

    return {
      id: userInsertResult[0].id,
    };
  };
}

export default UserService;
