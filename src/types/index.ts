export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  image: string;
}

export interface NewsDetail {
  id: number;
  title: string;
  content: string;
  publishTime: string;
  author: string;
  source: string;
  images: string[];
  tags: string[];
  readCount: number;
}

export interface Topic {
  id: number;
  title: string;
  description: string;
  coverImage: string;
  articleCount: number;
}

export interface TopicDetail extends Topic {
  articles: NewsItem[];
}

export interface NewsDetailParams {
  id: string;
  title: string;
  topicId: string;
}

export interface TopicDetailParams {
  id: string;
  title: string;
}
