import { fetchUser } from "@/lib/github";

export default async function UserPage({
                                           params,
                                       }: {
    params: { username: string };
}) {
    const { username } = await params; // unwrap params promise
    const user = await fetchUser(username);

    return (
        <main style={{ padding: 24, maxWidth: 720, margin: "0 auto" }}>
            <a href="/">← Back</a>

            <div style={{ display: "flex", gap: 16, marginTop: 16, alignItems: "center" }}>
                <img
                    src={user.avatar_url}
                    alt={user.login}
                    width={96}
                    height={96}
                    style={{ borderRadius: 999 }}
                />
                <div>
                    <h1 style={{ margin: 0 }}>{user.name ?? user.login}</h1>
                    <p style={{ margin: 0, opacity: 0.7 }}>@{user.login}</p>
                    <p>{user.bio ?? "No bio"}</p>
                    <a href={user.html_url} target="_blank" rel="noreferrer">
                        Open GitHub →
                    </a>
                </div>
            </div>

            <ul style={{ marginTop: 16 }}>
                <li>Repos: {user.public_repos}</li>
                <li>Followers: {user.followers}</li>
                <li>Following: {user.following}</li>
                <li>Location: {user.location ?? "Unknown"}</li>
            </ul>
        </main>
    );
}
