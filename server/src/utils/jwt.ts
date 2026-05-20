import jwt from "jsonwebtoken";
import { IUser } from "../models/User";

export interface JwtPayload {
  userId: string;
  role: "admin" | "sales";
}

export const generateToken = (user: IUser): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  const payload: JwtPayload = {
    userId: user._id.toString(),
    role: user.role
  };

  return jwt.sign(
    payload,
    secret,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d"
    } as jwt.SignOptions
  );
};

export const verifyToken = (token: string): JwtPayload => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.verify(token, secret) as JwtPayload;
};