// use Next.js API routes as a server-side proxy to handle errors consistently and hide third-party API details
import { NextResponse } from "next/server";
import { fetchUser } from "@/lib/github";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const username = (searchParams.get("username") ?? "").trim();

    if (!username) {
        return NextResponse.json({ message: "Missing username" }, { status: 400 });
    }

    try {
        const user = await fetchUser(username);
        return NextResponse.json(user);
    } catch {
        return NextResponse.json({ message: "Not found" }, { status: 404 });
    }
}