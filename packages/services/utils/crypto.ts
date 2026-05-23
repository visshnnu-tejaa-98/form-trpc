import crypto, { createHash, createHmac, randomBytes } from "crypto";

const createSalt = (bytes: number) => randomBytes(bytes).toString("hex");
const hashPassword = (salt: string, password: string) =>
  createHmac("sha256", salt).update(password!).digest("hex");

const hash = (token: string) => createHash("sha256").update(token).digest("hex");

export { createSalt, hashPassword, hash };
