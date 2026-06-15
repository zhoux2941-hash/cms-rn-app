// ─── Aggregate Root ───
// Article 是聚合主键，readCount/tags 归属于此层，不按来源拆分
export interface Article {
  id: number;
  title: string;
  summary: string;
  coverImage: string;
  tags: string[];
  readCount: number;
  categoryId: number;
  primarySourceId: number;
  sourceCount: number;
  createdAt: string;
}

// ─── Per-Source Variant ───
// 同一篇文章在不同来源的内容版本
export interface SourceVersion {
  id: number;
  articleId: number;
  sourceName: string;
  sourceIcon?: string;
  author: string;
  publishTime: string;
  content: string;
  images: string[];
}

// ─── List Projection ───
// 所有列表消费方（首页、分类、历史、收藏）共用此投影
export interface ArticleListItem {
  articleId: number;
  title: string;
  summary: string;
  coverImage: string;
  primarySourceName: string;
  publishTime: string;
  readCount: number;
  sourceCount: number;
  tags: string[];
}

// ─── Detail Projection ───
// 详情页加载完整聚合：文章元信息 + 全部来源版本
export interface ArticleDetail {
  article: Article;
  sources: SourceVersion[];
}
