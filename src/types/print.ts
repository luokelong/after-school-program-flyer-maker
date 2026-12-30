export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId = 'ink-saver' | 'warm-peach' | 'academy-navy' | 'forest-mint';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type SkinToneId = 'fair' | 'tan' | 'brown' | 'deep';
export type HairColorId = 'black' | 'brown' | 'blonde' | 'auburn';

export interface FlyerFormState extends Record<string, unknown> {
  bannerText: string;
  headlineLine1: string;
  headlineLine2: string;
  highlightsHeading: string;
  highlight1: string;
  highlight2: string;
  highlight3: string;
  highlight4: string;
  scheduleDays: string;
  scheduleHours: string;
  contactInfo: string;
  showStudent: boolean;
  showDecorations: boolean;
  skinToneId: SkinToneId;
  hairColorId: HairColorId;
  paperSize: PaperSize;
  themeId: ThemeId;
}

export interface FlyerPreset {
  id: string;
  label: string;
  bannerText: string;
  headlineLine1: string;
  headlineLine2: string;
  highlightsHeading: string;
  highlight1: string;
  highlight2: string;
  highlight3: string;
  highlight4: string;
  scheduleDays: string;
  scheduleHours: string;
  contactInfo: string;
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
