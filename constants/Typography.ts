export interface ReadingSettings {
  titleFontSize: number;
  bodyFontSize: number;
  lineHeightMultiplier: number;
}

export interface ReadingTypography {
  titleSize: number;
  titleLineHeight: number;
  bodySize: number;
  bodyLineHeight: number;
  listTitleSize: number;
  listSummarySize: number;
  metaSize: number;
  sectionTitleSize: number;
}

export const READING_DEFAULTS: ReadingSettings = {
  titleFontSize: 24,
  bodyFontSize: 16,
  lineHeightMultiplier: 1.6,
};

export const READING_RANGES = {
  titleFontSize: { min: 18, max: 32, step: 1 },
  bodyFontSize: { min: 13, max: 22, step: 1 },
  lineHeightMultiplier: { min: 1.2, max: 2.2, step: 0.1 },
} as const;

export function deriveReadingTokens(settings: ReadingSettings): ReadingTypography {
  const { titleFontSize, bodyFontSize, lineHeightMultiplier } = settings;
  return {
    titleSize: titleFontSize,
    titleLineHeight: Math.round(titleFontSize * lineHeightMultiplier),
    bodySize: bodyFontSize,
    bodyLineHeight: Math.round(bodyFontSize * lineHeightMultiplier),
    listTitleSize: bodyFontSize,
    listSummarySize: Math.max(12, bodyFontSize - 2),
    metaSize: Math.max(12, bodyFontSize - 2),
    sectionTitleSize: bodyFontSize + 2,
  };
}
