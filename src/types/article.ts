/**
 * 多源新闻聚合 — 三层数据模型
 *
 * Article        ← 聚合实体，全局唯一主键，列表页/收藏/历史消费此层
 * SourceVersion  ← 同一文章的不同来源版本，详情页内切换
 * ArticleDetail  ← 具体正文内容，按需加载
 */

/** 来源元信息 */
export interface SourceMeta {
  id: number;
  name: string;
  icon?: string; // 来源 logo URL，可选
}

/** 文章正文（与特定来源版本绑定） */
export interface ArticleDetail {
  content: string;
  images: string[];
}

/** 来源版本（同一文章的不同来源稿件） */
export interface SourceVersion {
  versionId: string;
  sourceId: number;
  source: SourceMeta;
  author: string;
  publishTime: string;
  /** 正文内容；列表场景为 undefined，详情页按需加载 */
  detail?: ArticleDetail;
}

/** 聚合文章 — 全局主键实体 */
export interface Article {
  id: number;
  title: string;
  summary: string;
  coverImage: string;
  tags: string[];
  readCount: number;
  primarySource: SourceMeta;
  categoryIds: number[];
  publishedAt: string;
  /** 所有来源版本（至少 1 个） */
  sourceVersions: SourceVersion[];
}
