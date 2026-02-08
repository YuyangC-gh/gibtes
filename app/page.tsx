"use client";

import { useState } from "react";
import SearchBox from "./components/SearchBox";
import UserCard from "./components/UserCard";
import type { GithubUser } from "@/types/github";

export default function HomePage() {
    const [user, setUser] = useState<GithubUser | null>(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function onSearch(username: string) {
        setIsLoading(true);
        setError("");
        setUser(null);

        try {
            const res = await fetch(`/api/user?username=${encodeURIComponent(username)}`);
            if (!res.ok) throw new Error("Not found");
            const data: GithubUser = await res.json();
            setUser(data);
        } catch {
            setError("User not found or request failed.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <main style={{ padding: 24, maxWidth: 720, margin: "0 auto" }}>
            <h1>GitHub Finder</h1>
            <SearchBox onSearch={onSearch} isLoading={isLoading} />

            {error && <p style={{ marginTop: 16 }}>{error}</p>}
            {user && <UserCard user={user} />}
        </main>
    );
}
