import "dotenv/config";

import express from "express";

import cors from "cors";
import cookieParser from "cookie-parser";

import jwt from "jsonwebtoken";

import {
  createUser,
  loginSchema,
  registerSchema,
  signToken,
  validateLogin,
} from "./auth";

import { prisma } from "./prisma";

const app = express();

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret-change-me";

app.use(express.json());

app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.post("/api/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid input" });
  }

  try {
    const user = await createUser(parsed.data);
    const token = signToken(user.id);

    res.cookie("session", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    return res.status(201).json({ user });
  } catch {
    return res.status(409).json({ message: "User or email already exists." });
  }
});

app.post("/api/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid input" });
  }
  const user = await validateLogin(parsed.data);

  if (!user) {
    return res.status(401).json({ message: "Incorrect email or password" });
  }

  const token = signToken(user.id);

  res.cookie("session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 1000 * 60 * 60 * 24 * 7,
  });

  return res.json({ user });
});

app.post("/api/logout", (_req, res) => {
  res.clearCookie("session");
  return res.status(204).send();
});

app.get("/api/me", async (req, res) => {
  const token = req.cookies.session;

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET) as { sub: string };

    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, name: true, email: true },
    });

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    return res.json({ user });
  } catch {
    return res.status(401).json({ message: "Unauthorized" });
  }
});

app.listen(2004, () => {
  console.log("We're running BABY!!! port 2004 for the win.");
});
