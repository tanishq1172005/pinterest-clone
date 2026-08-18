import cloudinary from "@/libs/cloudinary";
import { connectDB } from "@/libs/db";
import { NextResponse } from "next/server";
import Pin from "@/models/pin.model";

export const POST = async (req) => {  
  try {
    await connectDB();

    const body = await req.json();
    const { image, title, description, tags, user } = body;

    if (!image) {
      return NextResponse.json(
        { error: "No valid image received." },
        { status: 400 }
      );
    }

    const uploadedResponse = await cloudinary.uploader.upload(image, {
      folder: "pins",
      resource_type: "auto",
    });

    if (!uploadedResponse || !uploadedResponse.secure_url) {
      return NextResponse.json(
        { error: "Failed to upload image to Cloudinary." },
        { status: 500 }
      );
    }

    const tagsArray =
      typeof tags === "string" && tags.trim()
        ? tags.split(",").map((tag) => tag.trim()).filter(Boolean)
        : Array.isArray(tags)
        ? tags
        : [];

    const pin = await Pin.create({
      user: user || "Anonymous",
      title: title || "",
      image: { url: uploadedResponse.secure_url },
      description: description || "",
      tags: tagsArray,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Pin posted successfully.",
        pin,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error uploading pin to Cloudinary/DB:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Error uploading pin",
        details: error.http_code ? `Cloudinary HTTP ${error.http_code}` : undefined,
      },
      { status: 500 }
    );
  }
};

export const GET = async (req) => {
  try {
    await connectDB();
    const search = req.nextUrl.searchParams.get("search");

    let pins;

    if (search) {
      const searchRegex = new RegExp(search, "i");

      pins = await Pin.find({
        $or: [
          { title: { $regex: searchRegex } },
          { description: { $regex: searchRegex } },
          { tags: { $in: [search] } },
        ],
      });
    } else {
      pins = await Pin.find();
    }
    return NextResponse.json(
      {
        success: true,
        pins,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching pins:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error fetching pins",
      },
      { status: 500 }
    );
  }
};