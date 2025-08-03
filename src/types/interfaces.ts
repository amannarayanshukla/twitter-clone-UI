export interface Tweet {
    id: string;
    content: string;
    author: User;
    createdAt: string;
    likes: number;
    retweets: number;
    replies: number;
}

export interface User {
    id: string;
    username: string;
    displayName: string;
    avatar: string;
    bio?: string;
}
