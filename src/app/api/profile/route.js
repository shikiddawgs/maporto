import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const filePath = path.join(process.cwd(), "profile.json");

const DEFAULT_PROFILE = {
  name: "KIDOSKIEE",
  role: "AMV Editor · Motion Designer",
  avatarUrl: "/profile.png",
  spotifyTitle: "",
  spotifySubtitle: "",
};

async function readProfile() {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch {
    return DEFAULT_PROFILE;
  }
}

async function writeProfile(data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

export async function GET() {
  const profile = await readProfile();
  return NextResponse.json(profile);
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const current = await readProfile();
    const updated = {
      ...current,
      name:
        typeof body.name === "string" && body.name.trim()
          ? body.name.trim()
          : current.name,
      role: typeof body.role === "string" ? body.role.trim() : current.role,
      avatarUrl:
        typeof body.avatarUrl === "string" && body.avatarUrl.trim()
          ? body.avatarUrl.trim()
          : current.avatarUrl,
      spotifyTitle:
        typeof body.spotifyTitle === "string"
          ? body.spotifyTitle
          : current.spotifyTitle,
      spotifySubtitle:
        typeof body.spotifySubtitle === "string"
          ? body.spotifySubtitle
          : current.spotifySubtitle,
    };

    await writeProfile(updated);
    return NextResponse.json(updated);
  } catch (err) {
    console.error("Profile update error:", err);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
