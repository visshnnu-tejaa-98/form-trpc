import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../env";
import { GenerateAccessTokenPayloadType, GenerateRefreshTokenPayloadType } from "../user/model";

const generateAccessToken = (payload: GenerateAccessTokenPayloadType) => {
  const secret = env.JWT_ACCESS_TOKEN_SECRET;

  const options: SignOptions = {
    expiresIn: "5m",
  };

  return jwt.sign(payload, secret, options);
};

const generateRefreshToken = (payload: GenerateRefreshTokenPayloadType) => {
  const secret = env.JWT_REFRESH_TOKEN_SECRET;

  const options: SignOptions = {
    expiresIn: "24h",
  };

  return jwt.sign(payload, secret, options);
};

const verifyAccessToken = (token: string) => {
  const secret = env.JWT_ACCESS_TOKEN_SECRET;

  try {
    const decoded = jwt.verify(token, secret);
    const { id } = decoded as GenerateAccessTokenPayloadType;

    return { id };
  } catch (error) {
    throw new Error("Invalid token");
  }
};

export { generateAccessToken, generateRefreshToken, verifyAccessToken };
