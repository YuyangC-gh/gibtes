export type GithubUser = {
    login: string; // login is the users's username
    name: string | null;
    avatar_url: string;
    html_url: string; // the actual GitHub profile page
    followers: number;
    following: number;
    public_repos: number;
    bio: string | null;
    location: string;
}