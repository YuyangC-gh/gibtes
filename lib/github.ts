// import type 让typescript明确知道 这个只用于类型检查，运行时不需要
import type { GithubUser } from "@/types/github";

// encapsulate data fetching in lib to keep pages clean and reusable
export async function fetchUser(username: string): Promise<GithubUser> {
    // `` the url uses template literals (backticks(=) so ${username} gets inserted into the string
    const res = await fetch(`https://api.github.com/users/${username}`, {
        cache: "no-store", // don't cache result, always get fresh data
    });

    if (!res.ok) {
        throw new Error("User not found");
    }

    return res.json();
}
