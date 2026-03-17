import { Context } from "hono";
import { User, IUser } from "../models/User.ts";
import { generateToken } from "../utils/jwt.ts";
import { sendEmail } from "../utils/email.ts";

export const signup = async (c: Context) => {
  try {
    const { name, email, password } = await c.req.json();

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return c.json({ error: "Email already in use" }, 400);
    }

    // Generate 6-digit OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    const user = await User.create({
      name,
      email,
      password,
      otp: { code: otpCode, expiresAt: otpExpires },
    });

    // Send Welcome OTP Email
    await sendEmail(
      email,
      "Welcome to e-radio - Verify your email",
      `<h1>Welcome ${name}!</h1><p>Your verification code is: <b>${otpCode}</b></p><p>It expires in 10 minutes.</p>`
    );

    const token = await generateToken(user._id.toString());

    return c.json({
      message: "User created successfully. Please verify your email.",
      token,
      user: { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified },
    }, 201);

  } catch (err) {
    const error = err as Error;
    return c.json({ error: error.message }, 500);
  }
};

export const login = async (c: Context) => {
  try {
    const { email, password } = await c.req.json();

    const user = await User.findOne({ email }).select("+password") as IUser | null;
    if (!user || !(await user.comparePassword(password))) {
      return c.json({ error: "Invalid email or password" }, 401);
    }

    const token = await generateToken(user._id.toString());

    return c.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified },
    });

  } catch (err) {
    const error = err as Error;
    return c.json({ error: error.message }, 500);
  }
};

export const verifyOTP = async (c: Context) => {
  try {
    const { email, code } = await c.req.json();

    const user = await User.findOne({ email });
    if (!user) return c.json({ error: "User not found" }, 404);

    if (user.otp?.code !== code || (user.otp?.expiresAt && user.otp.expiresAt < new Date())) {
      return c.json({ error: "Invalid or expired OTP" }, 400);
    }

    user.isVerified = true;
    user.otp = undefined;
    await user.save();

    const token = await generateToken(user._id.toString());

    return c.json({ 
      message: "Email verified successfully", 
      isVerified: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified }
    });

  } catch (err) {
    const error = err as Error;
    return c.json({ error: error.message }, 500);
  }
};

export const forgotPassword = async (c: Context) => {
  try {
    const { email } = await c.req.json();

    const user = await User.findOne({ email });
    if (!user) return c.json({ error: "No user found with that email" }, 404);

    // Generate forgot password OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    user.otp = { code: otpCode, expiresAt: otpExpires };
    await user.save();

    await sendEmail(
      email,
      "Password Reset Code - e-radio",
      `<h1>Password Reset</h1><p>Your 6-digit reset code is: <b>${otpCode}</b></p><p>It expires in 10 minutes.</p>`
    );

    return c.json({ message: "Reset code sent to your email" });

  } catch (err) {
    const error = err as Error;
    return c.json({ error: error.message }, 500);
  }
};

export const resetPassword = async (c: Context) => {
  try {
    const { email, code, newPassword } = await c.req.json();

    const user = await User.findOne({ email }).select("+password");
    if (!user) return c.json({ error: "User not found" }, 404);

    if (user.otp?.code !== code || (user.otp?.expiresAt && user.otp.expiresAt < new Date())) {
      return c.json({ error: "Invalid or expired reset code" }, 400);
    }

    user.password = newPassword;
    user.otp = undefined;
    await user.save();

    return c.json({ message: "Password reset successful. You can now login with your new password." });

  } catch (err) {
    const error = err as Error;
    return c.json({ error: error.message }, 500);
  }
};

export const getMe = async (c: Context) => {
  try {
    const userId = c.get("userId");
    const user = await User.findById(userId);

    if (!user) {
      return c.json({ error: "User not found" }, 404);
    }

    return c.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified,
      }
    });

  } catch (err) {
    const error = err as Error;
    return c.json({ error: error.message }, 500);
  }
};

