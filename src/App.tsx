import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  AfterSchoolFlyerCanvas,
  HAIR_COLOR_OPTIONS,
  SKIN_TONE_OPTIONS,
  THEME_OPTIONS,
} from './components/AfterSchoolFlyerCanvas';
import type {
  FlyerFormState,
  FlyerPreset,
  HairColorId,
  HostContext,
  HostTier,
  PaperSize,
  SkinToneId,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_TITLE = 'After School Program Flyer Maker';
const TOOL_SUBTITLE = 'Customize titles, highlights, schedule, student & themes';
const TOOL_SLUG = 'after-school-program-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const FLYER_PRESETS: FlyerPreset[] = [
  {
    id: 'after-school',
    label: 'After School',
    bannerText: 'Join the Community',
    headlineLine1: 'After School',
    headlineLine2: 'Program',
    highlightsHeading: 'Where the Fun Begins',
    highlight1: 'Play games and spend time with friends',
    highlight2: 'Games, creative play, and free activities',
    highlight3: 'Fun weekly projects & challenges',
    highlight4: 'A safe space to relax and be yourself',
    scheduleDays: 'Monday – Friday',
    scheduleHours: 'After School Hours (3 PM Onwards)',
    contactInfo: 'Register: (555) 234-5678 (Ms. Carter)',
  },
  {
    id: 'homework-club',
    label: 'Homework Club',
    bannerText: 'All Grades Welcome',
    headlineLine1: 'Homework &',
    headlineLine2: 'Reading Club',
    highlightsHeading: 'Learn Together Every Day',
    highlight1: 'Guided homework help in math & reading',
    highlight2: 'Quiet reading corner with leveled books',
    highlight3: 'Peer study buddies & teacher check-ins',
    highlight4: 'Healthy afternoon snacks provided daily',
    scheduleDays: 'Monday – Thursday',
    scheduleHours: '3:15 PM – 5:00 PM · Library Room 104',
    contactInfo: 'Sign Up: frontoffice@oakridge.edu',
  },
  {
    id: 'arts-crafts',
    label: 'Arts & Crafts',
    bannerText: 'Create & Imagine',
    headlineLine1: 'Creative Arts',
    headlineLine2: '& Crafts Club',
    highlightsHeading: 'Explore Hands-On Projects',
    highlight1: 'Watercolor, collage, and clay sculpting',
    highlight2: 'Seasonal crafts to bring home every week',
    highlight3: 'All art supplies & smocks included',
    highlight4: 'End-of-term student gallery showcase',
    scheduleDays: 'Tuesdays & Thursdays',
    scheduleHours: '3:30 PM – 5:00 PM · Art Studio B',
    contactInfo: 'Enroll: (555) 391-8420 (Mr. Brooks)',
  },
  {
    id: 'stem-club',
    label: 'STEM & Coding',
    bannerText: 'Build & Discover',
    headlineLine1: 'STEM & Coding',
    headlineLine2: 'Discovery Lab',
    highlightsHeading: 'Hands-On Science Fun',
    highlight1: 'Weekly robotics & block-coding quests',
    highlight2: 'Safe kitchen-chemistry experiments',
    highlight3: 'Team engineering & bridge challenges',
    highlight4: 'Beginner-friendly for grades 2 through 6',
    scheduleDays: 'Mon, Wed & Fri',
    scheduleHours: '3:15 PM – 4:45 PM · Science Lab 202',
    contactInfo: 'Register: (555) 608-1940 (Ms. Patel)',
  },
];

const DEFAULT_FORM_STATE: FlyerFormState = {
  bannerText: FLYER_PRESETS[0].bannerText,
  headlineLine1: FLYER_PRESETS[0].headlineLine1,
  headlineLine2: FLYER_PRESETS[0].headlineLine2,
  highlightsHeading: FLYER_PRESETS[0].highlightsHeading,
  highlight1: FLYER_PRESETS[0].highlight1,
  highlight2: FLYER_PRESETS[0].highlight2,
  highlight3: FLYER_PRESETS[0].highlight3,
  highlight4: FLYER_PRESETS[0].highlight4,
  scheduleDays: FLYER_PRESETS[0].scheduleDays,
  scheduleHours: FLYER_PRESETS[0].scheduleHours,
  contactInfo: FLYER_PRESETS[0].contactInfo,
  showStudent: true,
  showDecorations: true,
  skinToneId: 'fair',
  hairColorId: 'black',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_SKIN_TONES = new Set<SkinToneId>(SKIN_TONE_OPTIONS.map((option) => option.id));
const VALID_HAIR_COLORS = new Set<HairColorId>(HAIR_COLOR_OPTIONS.map((option) => option.id));

function sanitizeString(value: unknown, fallback: string, maxLen: number): string {
  return typeof value === 'string' ? value.slice(0, maxLen) : fallback;
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;
  const skinToneId: SkinToneId =
    typeof raw.skinToneId === 'string' && VALID_SKIN_TONES.has(raw.skinToneId as SkinToneId)
      ? (raw.skinToneId as SkinToneId)
      : defaults.skinToneId;
  const hairColorId: HairColorId =
    typeof raw.hairColorId === 'string' && VALID_HAIR_COLORS.has(raw.hairColorId as HairColorId)
      ? (raw.hairColorId as HairColorId)
      : defaults.hairColorId;

  return {
    bannerText: sanitizeString(raw.bannerText, defaults.bannerText, 32),
    headlineLine1: sanitizeString(raw.headlineLine1, defaults.headlineLine1, 22),
    headlineLine2: sanitizeString(raw.headlineLine2, defaults.headlineLine2, 22),
    highlightsHeading: sanitizeString(raw.highlightsHeading, defaults.highlightsHeading, 32),
    highlight1: sanitizeString(raw.highlight1, defaults.highlight1, 68),
    highlight2: sanitizeString(raw.highlight2, defaults.highlight2, 68),
    highlight3: sanitizeString(raw.highlight3, defaults.highlight3, 68),
    highlight4: sanitizeString(raw.highlight4, defaults.highlight4, 68),
    scheduleDays: sanitizeString(raw.scheduleDays, defaults.scheduleDays, 44),
    scheduleHours: sanitizeString(raw.scheduleHours, defaults.scheduleHours, 44),
    contactInfo: sanitizeString(raw.contactInfo, defaults.contactInfo, 44),
    showStudent: typeof raw.showStudent === 'boolean' ? raw.showStudent : defaults.showStudent,
    showDecorations:
      typeof raw.showDecorations === 'boolean' ? raw.showDecorations : defaults.showDecorations,
    skinToneId,
    hairColorId,
    paperSize,
    themeId,
  };
}

function toSafeFilename(line1: string, line2: string): string {
  const combined = `${line1.trim()} ${line2.trim()}`.trim();
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const { paperSize, themeId } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleApplyPreset = useCallback(
    (preset: FlyerPreset) => {
      setFormState((prev) => ({
        ...prev,
        bannerText: preset.bannerText,
        headlineLine1: preset.headlineLine1,
        headlineLine2: preset.headlineLine2,
        highlightsHeading: preset.highlightsHeading,
        highlight1: preset.highlight1,
        highlight2: preset.highlight2,
        highlight3: preset.highlight3,
        highlight4: preset.highlight4,
        scheduleDays: preset.scheduleDays,
        scheduleHours: preset.scheduleHours,
        contactInfo: preset.contactInfo,
      }));
      showToast({
        tone: 'info',
        title: `${preset.label} preset loaded`,
        detail: 'Updated flyer copy while preserving your paper size, theme, and illustration style.',
      });
    },
    [setFormState, showToast]
  );

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored default After School Program flyer, US Letter size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const activePresetId = useMemo(() => {
    const match = FLYER_PRESETS.find(
      (preset) =>
        preset.headlineLine1 === formState.headlineLine1 &&
        preset.headlineLine2 === formState.headlineLine2 &&
        preset.bannerText === formState.bannerText
    );
    return match?.id ?? null;
  }, [formState.bannerText, formState.headlineLine1, formState.headlineLine2]);

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(formState.headlineLine1, formState.headlineLine2);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector flyer for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const inputClassName =
    'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Quick Presets & Flyer Title */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Presets &amp; Flyer Title
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* One-Click Activity Presets */}
        <div
          role="group"
          aria-label="Quick program presets"
          className="grid grid-cols-2 gap-1.5"
        >
          {FLYER_PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleApplyPreset(preset)}
                className={`min-h-[34px] px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50/80 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100/80'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="banner-text" className="text-xs font-medium text-slate-700">
              Top Curved Banner
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.bannerText.length}/32
            </span>
          </div>
          <input
            id="banner-text"
            type="text"
            value={formState.bannerText}
            maxLength={32}
            onChange={(e) => updateFormField('bannerText', e.target.value)}
            placeholder="Join the Community (leave blank to hide)"
            className={inputClassName}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="headline-line-1" className="text-xs font-medium text-slate-700">
                Arched Title Line 1
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {formState.headlineLine1.length}/22
              </span>
            </div>
            <input
              id="headline-line-1"
              type="text"
              value={formState.headlineLine1}
              maxLength={22}
              onChange={(e) => updateFormField('headlineLine1', e.target.value)}
              placeholder="After School"
              className={inputClassName}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="headline-line-2" className="text-xs font-medium text-slate-700">
                Arched Title Line 2
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {formState.headlineLine2.length}/22
              </span>
            </div>
            <input
              id="headline-line-2"
              type="text"
              value={formState.headlineLine2}
              maxLength={22}
              onChange={(e) => updateFormField('headlineLine2', e.target.value)}
              placeholder="Program"
              className={inputClassName}
            />
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Program Highlights */}
      <section aria-labelledby="section-highlights" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-highlights" className="text-xs font-semibold text-slate-900">
            2. Program Highlights
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Blank lines hide
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="highlights-heading" className="text-xs font-medium text-slate-700">
              Section Subheading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.highlightsHeading.length}/32
            </span>
          </div>
          <input
            id="highlights-heading"
            type="text"
            value={formState.highlightsHeading}
            maxLength={32}
            onChange={(e) => updateFormField('highlightsHeading', e.target.value)}
            placeholder="Where the Fun Begins"
            className={inputClassName}
          />
        </div>

        {(
          [
            { key: 'highlight1', label: 'Highlight 1', placeholder: 'Play games and spend time with friends' },
            { key: 'highlight2', label: 'Highlight 2', placeholder: 'Games, creative play, and free activities' },
            { key: 'highlight3', label: 'Highlight 3', placeholder: 'Fun weekly projects & challenges' },
            { key: 'highlight4', label: 'Highlight 4', placeholder: 'A safe space to relax and be yourself' },
          ] as const
        ).map((item) => (
          <div key={item.key} className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={item.key} className="text-xs font-medium text-slate-700">
                {item.label}
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {formState[item.key].length}/68
              </span>
            </div>
            <input
              id={item.key}
              type="text"
              value={formState[item.key]}
              maxLength={68}
              onChange={(e) => updateFormField(item.key, e.target.value)}
              placeholder={item.placeholder}
              className={inputClassName}
            />
          </div>
        ))}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Schedule & Registration Bars */}
      <section aria-labelledby="section-schedule" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-schedule" className="text-xs font-semibold text-slate-900">
            3. Schedule &amp; Contact Bars
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Leave blank to hide
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="schedule-days" className="text-xs font-medium text-slate-700">
              Bar 1 · Program Days
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.scheduleDays.length}/44
            </span>
          </div>
          <input
            id="schedule-days"
            type="text"
            value={formState.scheduleDays}
            maxLength={44}
            onChange={(e) => updateFormField('scheduleDays', e.target.value)}
            placeholder="Monday – Friday"
            className={inputClassName}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="schedule-hours" className="text-xs font-medium text-slate-700">
              Bar 2 · Program Hours
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.scheduleHours.length}/44
            </span>
          </div>
          <input
            id="schedule-hours"
            type="text"
            value={formState.scheduleHours}
            maxLength={44}
            onChange={(e) => updateFormField('scheduleHours', e.target.value)}
            placeholder="After School Hours (3 PM Onwards)"
            className={inputClassName}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-info" className="text-xs font-medium text-slate-700">
              Bar 3 · Registration / Contact
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.contactInfo.length}/44
            </span>
          </div>
          <input
            id="contact-info"
            type="text"
            value={formState.contactInfo}
            maxLength={44}
            onChange={(e) => updateFormField('contactInfo', e.target.value)}
            placeholder="Register: (555) 234-5678 (Ms. Carter)"
            className={inputClassName}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Student Illustration & Accents */}
      <section aria-labelledby="section-illustration" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-illustration" className="text-xs font-semibold text-slate-900">
            4. Student Illustration
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Pure vector
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            aria-pressed={formState.showStudent}
            onClick={() => updateFormField('showStudent', !formState.showStudent)}
            className={`min-h-[38px] px-3 py-2 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
              formState.showStudent
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            {formState.showStudent ? 'Student: Shown' : 'Student: Hidden'}
          </button>

          <button
            type="button"
            aria-pressed={formState.showDecorations}
            onClick={() => updateFormField('showDecorations', !formState.showDecorations)}
            className={`min-h-[38px] px-3 py-2 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
              formState.showDecorations
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            {formState.showDecorations ? 'Books & Stars: On' : 'Books & Stars: Off'}
          </button>
        </div>

        {formState.showStudent ? (
          <div className="space-y-3 pt-1">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">Skin Tone</span>
                <span className="text-[11px] text-slate-500">
                  {SKIN_TONE_OPTIONS.find((opt) => opt.id === formState.skinToneId)?.label}
                </span>
              </div>
              <div role="radiogroup" aria-label="Student skin tone" className="grid grid-cols-4 gap-2">
                {SKIN_TONE_OPTIONS.map((tone) => {
                  const selected = formState.skinToneId === tone.id;
                  return (
                    <button
                      key={tone.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={tone.label}
                      onClick={() => updateFormField('skinToneId', tone.id)}
                      className={`h-9 rounded-lg border-2 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                        selected
                          ? 'border-slate-900 bg-slate-50'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full border border-slate-900/15 block ${tone.swatchClass}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">Hair Color</span>
                <span className="text-[11px] text-slate-500">
                  {HAIR_COLOR_OPTIONS.find((opt) => opt.id === formState.hairColorId)?.label}
                </span>
              </div>
              <div role="radiogroup" aria-label="Student hair color" className="grid grid-cols-4 gap-2">
                {HAIR_COLOR_OPTIONS.map((hair) => {
                  const selected = formState.hairColorId === hair.id;
                  return (
                    <button
                      key={hair.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={hair.label}
                      onClick={() => updateFormField('hairColorId', hair.id)}
                      className={`h-9 rounded-lg border-2 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                        selected
                          ? 'border-slate-900 bg-slate-50'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full border border-slate-900/15 block ${hair.swatchClass}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 5. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            5. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–65 lb (105–176 gsm) paper or cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; in your PDF viewer so
          arched titles, schedule bars, and 36 pt safe margins stay true to scale.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Handouts vs. Hallway Posters
          </strong>
          Use 24–28 lb paper for backpack flyers and take-home copies, or 65–80 lb matte cardstock
          for classroom doors and bulletin boards.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Ink Saver or Full Color
          </strong>
          Choose <strong>Ink Saver</strong> for economical black-and-white school copiers, or select
          a color Pro theme for vibrant welcome displays.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle={TOOL_TITLE}
      toolSubtitle={TOOL_SUBTITLE}
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <AfterSchoolFlyerCanvas
          form={formState}
          paper={paper}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
