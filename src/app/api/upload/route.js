import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

// Increase the body size limit for this API route (up to 200MB)
export const maxDuration = 60;

async function uploadToCloudinary(buffer, filename) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary env variables not set");
  }

  const ext = path.extname(filename).toLowerCase();
  const videoExts = [".mp4", ".webm", ".mov", ".avi", ".mkv"];
  const resourceType = videoExts.includes(ext) ? "video" : "image";

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = "portfolio";
  const signatureStr = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash("sha1").update(signatureStr).digest("hex");

  const formData = new FormData();
  const blob = new Blob([buffer]);
  formData.append("file", blob, filename);
  formData.append("api_key", apiKey);
  formData.append("timestamp", timestamp.toString());
  formData.append("signature", signature);
  formData.append("folder", folder);

  const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;
  const res = await fetch(uploadUrl, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("Cloudinary upload error:", errText);
    throw new Error("Cloudinary upload failed");
  }

  const data = await res.json();
  return data.secure_url;
}

async function uploadToLocal(buffer, filename) {
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadDir, { recursive: true });
  const filePath = path.join(uploadDir, filename);
  await fs.writeFile(filePath, buffer);
  return `/uploads/${filename}`;
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const target = formData.get("target");

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const MAX_SIZE = 200 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        {
          error: `File too large. Maximum size is 200MB, your file is ${(
            file.size /
            (1024 * 1024)
          ).toFixed(1)}MB`,
        },
        { status: 413 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ext = path.extname(file.name || "") || ".png";
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;

    const hasCloudinary =
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET;

    let url;
    if (hasCloudinary) {
      try {
        url = await uploadToCloudinary(buffer, filename);
      } catch (cloudErr) {
        console.error("Cloudinary failed, falling back to local:", cloudErr);
        url = await uploadToLocal(buffer, filename);
      }
    } else {
      url = await uploadToLocal(buffer, filename);
    }

    if (target === "profile") {
      try {
        const publicProfilePath = path.join(process.cwd(), "public", "profile.png");
        await fs.writeFile(publicProfilePath, buffer);
      } catch (err) {
        console.error("Could not overwrite public/profile.png:", err);
      }
    }

    return NextResponse.json({
      success: true,
      url,
      filename,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed: " + err.message }, { status: 500 });
  }
}
