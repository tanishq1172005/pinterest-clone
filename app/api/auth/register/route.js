import cloudinary from "@/libs/cloudinary";
import { connectDB } from "@/libs/db";
import { User } from "@/models/user.model";
import {NextResponse} from 'next/server'
import bcrypt from 'bcrypt'

export async function POST(request) {
  try {
    await connectDB();

    const { username, email, password, image } = await request.json();

    if (!image) {
      return NextResponse.json(
        { error: "No image received" },
        { status: 400 }
      );
    }

    const uploadedResponse = await cloudinary.uploader.upload(image, {
      folder: "avatars",
      resource_type: "auto",
    });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      image: uploadedResponse.secure_url,
    });

    return NextResponse.json(
      {
        success: true,
        message: "User registered",
        user,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("User registration failed", err);
    return NextResponse.json(
      {
        error: err.message || "User Registration Failed",
      },
      { status: 500 }
    );
  }
}