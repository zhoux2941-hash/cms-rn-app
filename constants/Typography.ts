/**
 * Centralized typography system for reading-related pages.
 *
 * All font sizes and line heights are derived from a single
 * `TypographySettings` object. Consumers should use the semantic
 * roles (articleTitle, body, summary, etc.) instead of raw numbers.
 */

import { TextStyle } from 'react-native';

// ---------------------------------------------------------------------------
// Settings shape
// ---------------------------------------------------------------------------

export interface TypographySettings {
  /** Article / page title font size (px) */
  titleSize: number;
  /** Body / paragraph font size (px) */
  bodySize: number;
  /** Line-height multiplier (unitless) */
  lineHeight: number;
}

// ---------------------------------------------------------------------------
// Defaults & slider ranges
// ---------------------------------------------------------------------------

export const DEFAULT_TYPOGRAPHY: TypographySettings = {
  titleSize: 24,
  bodySize: 16,
  lineHeight: 1.6,
};

export const TYPOGRAPHY_RANGES = {
  titleSize: { min: 20, max: 32, step: 2 },
  bodySize: { min: 14, max: 22, step: 1 },
  lineHeight: { min: 1.2, max: 2.4, step: 0.1 },
} as const;

// ---------------------------------------------------------------------------
// Semantic role styles (resolved from settings)
// ---------------------------------------------------------------------------

export interface TypographyStyles {
  /** News detail page title */
  articleTitle: TextStyle;
  /** Section heading on home page ("热门新闻") */
  sectionTitle: TextStyle;
  /** Title text inside a list item */
  listItemTitle: TextStyle;
  /** Article body paragraph */
  body: TextStyle;
  /** Summary / excerpt shown in list items */
  summary: TextStyle;
  /** Metadata text (source, author, time, read count) */
  meta: TextStyle;
  /** Small caption (tags, badges) – intentionally fixed */
  caption: TextStyle;
}

/**
 * Derive a full set of semantic typography styles from raw settings.
 *
 * The ratios between roles are intentionally kept stable so that
 * adjusting the base sizes produces a harmonious result everywhere.
 */
export function resolveTypography(settings: TypographySettings): TypographyStyles {
  const { titleSize, bodySize, lineHeight } = settings;

  return {
    articleTitle: {
      fontSize: titleSize,
      fontWeight: 'bold',
      lineHeight: Math.round(titleSize * lineHeight),
    },
    sectionTitle: {
      fontSize: Math.round(bodySize * 1.125), // 18 when body=16
      fontWeight: 'bold',
      lineHeight: Math.round(bodySize * 1.125 * lineHeight),
    },
    listItemTitle: {
      fontSize: bodySize,
      fontWeight: '500',
      lineHeight: Math.round(bodySize * lineHeight),
    },
    body: {
      fontSize: bodySize,
      lineHeight: Math.round(bodySize * lineHeight),
    },
    summary: {
      fontSize: Math.round(bodySize * 0.875), // 14 when body=16
      lineHeight: Math.round(bodySize * 0.875 * lineHeight),
    },
    meta: {
      fontSize: Math.round(bodySize * 0.875),
      lineHeight: Math.round(bodySize * 0.875 * lineHeight),
    },
    caption: {
      fontSize: 12,
      lineHeight: Math.round(12 * lineHeight),
    },
  };
}
