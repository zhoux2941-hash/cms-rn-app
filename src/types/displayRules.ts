import { ArticleDetail, SourceVersion } from './article';

/**
 * 获取主来源版本（列表展示用的默认版本）
 */
export function getPrimarySource(detail: ArticleDetail): SourceVersion {
  const primary = detail.sources.find(
    (s) => s.id === detail.article.primarySourceId
  );
  return primary ?? detail.sources[0];
}

/**
 * 详情页初始展示的来源（当前等同于 primary，未来可扩展为"上次阅读的来源"）
 */
export function getDefaultSource(detail: ArticleDetail): SourceVersion {
  return getPrimarySource(detail);
}

/**
 * 来源数量提示文案，单来源时返回 null（不展示）
 */
export function formatSourceBadge(sourceCount: number): string | null {
  if (sourceCount <= 1) return null;
  return `${sourceCount} 个来源`;
}

/**
 * 来源排序：主来源在前，其余按发布时间倒序
 */
export function sortSources(
  sources: SourceVersion[],
  primarySourceId: number
): SourceVersion[] {
  return [...sources].sort((a, b) => {
    if (a.id === primarySourceId) return -1;
    if (b.id === primarySourceId) return 1;
    return new Date(b.publishTime).getTime() - new Date(a.publishTime).getTime();
  });
}
