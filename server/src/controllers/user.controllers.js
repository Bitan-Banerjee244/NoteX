import { prisma } from "../lib/prisma.js";
import { generateToken } from "../utils/genToken.js";
import bcrypt from "bcryptjs";

export const createUser = async (req, res) => {
  try {
    let { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required !",
      });
    }

    let existingUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists !",
      });
    }

    let hashPassword = await bcrypt.hash(password, 10);

    let newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashPassword,
      },

      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    let token = generateToken({ id: newUser.id });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      user: newUser,
      message: "User created successfully ! ",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server error",
      error,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required !",
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!existingUser) {
      return res.status(400).json({
        success: false,
        message: "User doesn't exists !",
      });
    }

    let isVerifiedPassword = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isVerifiedPassword) {
      return res.status(400).json({
        success: false,
        message: "Wrong Credentials !",
      });
    }

    let token = generateToken({ id: existingUser.id });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      user: existingUser,
      message: "Login Successful ! ",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server error",
      error,
    });
  }
};

export const logoutUser = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully!",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const getUserDetails = async (req, res) => {
  try {
    let userid = req.userId;
    if (!userid) {
      return res.status(400).json({
        success: false,
        message: "User is not authenticated ! Please Login",
      });
    }

    let user = await prisma.user.findUnique({
      where: {
        id: userid,
      },
      select: {
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
