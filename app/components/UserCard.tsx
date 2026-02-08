import Link from "next/link";
import type { GithubUser } from "@/types/github";

export default function UserCard({ user }: { user: GithubUser }) {
    return (
        <div style={{ display: "flex", gap: 12, marginTop: 16, alignItems: "center" }}>
            <img
                src={user.avatar_url}
                alt={user.login}
                width={64}
                height={64}
                style={{ borderRadius: 999 }}
            />
            <div>
                <div style={{ fontWeight: 700 }}>
                    {user.name ?? user.login}{" "}
                    <span style={{ fontWeight: 400, opacity: 0.7 }}>@{user.login}</span>
                </div>
                <div style={{ opacity: 0.8 }}>{user.bio ?? "No bio"}</div>
                <Link href={`/users/${user.login}`}>View details →</Link>
            </div>
        </div>
    );
}
