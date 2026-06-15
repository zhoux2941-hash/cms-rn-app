// ─── Author ───────────────────────────────────────

/** 最小作者引用，可嵌入任何上下文（详情页 meta、列表卡片署名等） */
export interface AuthorRef {
  id: string;
  name: string;
  avatar: string;
}

/** 作者主页用的完整资料 */
export interface AuthorProfile extends AuthorRef {
  bio: string;
  articleCount: number;
}

// ─── Article ──────────────────────────────────────

/** 列表卡片（首页、分类页、作者页共用） */
export interface NewsListItem {
  id: number;
  title: string;
  summary: string;
  image: string;
  /** 显式 nullable — 列表场景不一定有作者信息 */
  author: AuthorRef | null;
}

/** 详情页完整数据（同时也是统一数据源的存储形状） */
export interface NewsDetailData {
  id: number;
  title: string;
  /** 摘要 — 列表卡片和分享预览使用 */
  summary: string;
  /** 封面图 — 列表缩略图使用 */
  image: string;
  content: string;
  publishTime: string;
  /** 详情页作者必填 */
  author: AuthorRef;
  source: string;
  /** 文章内嵌图片 */
  images: string[];
  tags: string[];
  readCount: number;
}
