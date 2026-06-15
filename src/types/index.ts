/** Minimal author reference — enough to display name and navigate to profile */
export interface AuthorRef {
  id: number;
  name: string;
}

/** Full author profile for the author page */
export interface Author extends AuthorRef {
  avatar: string;
  bio: string;
}

/** List-level article card — lean, no author */
export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  image: string;
}

/** Detail-level article — author is a required AuthorRef, not a plain string */
export interface NewsDetail {
  id: number;
  title: string;
  content: string;
  publishTime: string;
  author: AuthorRef;
  source: string;
  images: string[];
  tags: string[];
  readCount: number;
}
