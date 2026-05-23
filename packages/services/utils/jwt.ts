import jwt, { SignOptions } from "jsonwebtoken";

const generateAccessToken = (userId: string) => {
  const payload = { userId };
  const secret = process.env.JWT_ACCESS_TOKEN_SECRET;

  if (!secret) throw new Error("JWT_ACCESS_TOKEN_SECRET is missing");

  const options: SignOptions = {
    expiresIn: "5m",
  };

  return jwt.sign(payload, secret, options);
};

const generateRefreshToken = (userId: string) => {
  const payload = { userId };
  const secret = process.env.JWT_REFRESH_TOKEN_SECRET;

  if (!secret) throw new Error("JWT_REFRESH_TOKEN_SECRET is missing");

  const options: SignOptions = {
    expiresIn: "24h",
  };

  return jwt.sign(payload, secret, options);
};

export { generateAccessToken, generateRefreshToken };
