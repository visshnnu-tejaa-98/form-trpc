import { db, eq } from "@repo/database";
import { usersTable } from "@repo/database/schema";
import {
  LoginUserWithEmailAndPasswordInputType,
  registerUserWithEmailAndPasswordInput,
  registerUserWithEmailAndPasswordInputType,
} from "./model";
import { createSalt, hash, hashPassword } from "../utils/crypto";
import { generateAccessToken, generateRefreshToken, verifyAccessToken } from "../utils/jwt";

class UserService {
  private getUserByEmail = async (email: string) => {
    const result = await db.select().from(usersTable).where(eq(usersTable.email, email));
    if (!result || result.length === 0) return null;
    return result[0];
  };

  private getUserInfoById = async (id: string) => {
    const user = await db
      .select({
        id: usersTable.id,
        firstName: usersTable.firstName,
        lastName: usersTable.lastName,
        email: usersTable.email,
        avatarUrl: usersTable.avatarUrl,
      })
      .from(usersTable)
      .where(eq(usersTable.id, id));

    if (!user || user.length === 0) return null;
    return user[0];
  };

  public registerUserWithEmailAndPassword = async (
    payload: registerUserWithEmailAndPasswordInputType,
  ) => {
    const { firstName, lastName, email, password } =
      await registerUserWithEmailAndPasswordInput.parseAsync(payload);

    const existingUser = await this.getUserByEmail(email);
    if (existingUser) throw new Error(`User with email ${email} already exists`);

    const salt = createSalt(16);
    const hashedPassword = hashPassword(salt, password!);

    const userInsertResult = await db
      .insert(usersTable)
      .values({ firstName, lastName, email, password: hashedPassword, salt })
      .returning({ id: usersTable.id });

    if (!userInsertResult || userInsertResult.length === 0 || !userInsertResult[0]?.id)
      throw new Error("Something went wrong while creating an user");

    const userId = userInsertResult[0].id;
    const accessToken = generateAccessToken({ id: userId });
    const refreshToken = generateRefreshToken({ id: userId });

    await db.update(usersTable).set({ refreshToken }).where(eq(usersTable.id, userId));

    return {
      id: userId,
      token: accessToken,
    };
  };

  public loginUserWithEmailAndPassword = async (
    payload: LoginUserWithEmailAndPasswordInputType,
  ) => {
    const { email, password } = payload;
    const user = await this.getUserByEmail(email);

    if (!user) throw new Error(`user with email ${email} does not exists!`);

    const hashedPassword = hashPassword(user.salt!, password!);

    if (hashedPassword !== user.password!) throw new Error(`invalid email 111 or password`);

    const accessToken = generateAccessToken({ id: user.id });
    const refreshToken = generateRefreshToken({ id: user.id });

    await db.update(usersTable).set({ refreshToken }).where(eq(usersTable.email, email));

    return {
      token: accessToken,
    };
  };

  public getLoggedInUserInfo = async (token: string) => {
    const { id } = verifyAccessToken(token);

    const user = await this.getUserInfoById(id);

    if (!user) throw new Error("User not found");

    return { ...user };
  };
}

export default UserService;
