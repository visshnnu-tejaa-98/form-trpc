import crypto, { createHmac, randomBytes } from "crypto";

const createSalt = (bytes: number) => randomBytes(bytes).toString("hex");
const hashPassword = (salt: string, password: string) =>
  createHmac("sha256", salt).update(password!).digest("hex");

export { createSalt, hashPassword };
