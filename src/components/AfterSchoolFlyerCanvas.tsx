import React from 'react';
import type {
  FlyerFormState,
  HairColorId,
  HostTier,
  PaperConfig,
  SkinToneId,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Low-ink monochrome line art for home & school printers',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#18181B]', 'bg-[#71717A]'],
  },
  {
    id: 'warm-peach',
    name: 'Warm Peach',
    description: 'Warm peach canvas with burgundy, navy & emerald accents',
    isPro: true,
    swatchClasses: ['bg-[#FDECE2]', 'bg-[#8D2421]', 'bg-[#2D826D]'],
  },
  {
    id: 'academy-navy',
    name: 'Academy Navy',
    description: 'Crisp ivory sheet with heritage navy, gold & slate blue',
    isPro: true,
    swatchClasses: ['bg-[#F8F9FC]', 'bg-[#1B365D]', 'bg-[#C8922A]'],
  },
  {
    id: 'forest-mint',
    name: 'Forest Mint',
    description: 'Soft mint backdrop with pine green, terracotta & sage',
    isPro: true,
    swatchClasses: ['bg-[#F2F8F5]', 'bg-[#1F5144]', 'bg-[#C45B43]'],
  },
];

export interface SkinToneOption {
  id: SkinToneId;
  label: string;
  swatchClass: string;
  fill: string;
  shadow: string;
  blush: string;
  inkFill: string;
}

export const SKIN_TONE_OPTIONS: SkinToneOption[] = [
  {
    id: 'fair',
    label: 'Warm Fair',
    swatchClass: 'bg-[#F8C8B4]',
    fill: '#F8C8B4',
    shadow: '#E5A890',
    blush: '#EE9B8B',
    inkFill: '#FAFAFA',
  },
  {
    id: 'tan',
    label: 'Golden Tan',
    swatchClass: 'bg-[#E2AD84]',
    fill: '#E2AD84',
    shadow: '#C78E64',
    blush: '#D78472',
    inkFill: '#F0F0F2',
  },
  {
    id: 'brown',
    label: 'Warm Brown',
    swatchClass: 'bg-[#B97B56]',
    fill: '#B97B56',
    shadow: '#995F3E',
    blush: '#A85F4B',
    inkFill: '#E2E2E6',
  },
  {
    id: 'deep',
    label: 'Deep Umber',
    swatchClass: 'bg-[#7A4B34]',
    fill: '#7A4B34',
    shadow: '#5D3624',
    blush: '#8D4D3D',
    inkFill: '#D4D4D8',
  },
];

export interface HairColorOption {
  id: HairColorId;
  label: string;
  swatchClass: string;
  fill: string;
  inkFill: string;
}

export const HAIR_COLOR_OPTIONS: HairColorOption[] = [
  {
    id: 'black',
    label: 'Jet Black',
    swatchClass: 'bg-[#17171D]',
    fill: '#17171D',
    inkFill: '#27272A',
  },
  {
    id: 'brown',
    label: 'Chestnut',
    swatchClass: 'bg-[#5B3A29]',
    fill: '#5B3A29',
    inkFill: '#52525B',
  },
  {
    id: 'blonde',
    label: 'Honey Blonde',
    swatchClass: 'bg-[#D6A656]',
    fill: '#D6A656',
    inkFill: '#A1A1AA',
  },
  {
    id: 'auburn',
    label: 'Auburn',
    swatchClass: 'bg-[#943B28]',
    fill: '#943B28',
    inkFill: '#71717A',
  },
];

interface FlyerPalette {
  isInkSaver: boolean;
  pageFill: string;
  bannerFill: string;
  bannerStroke: string;
  bannerText: string;
  titleFill: string;
  badgeFill: string;
  badgeStroke: string;
  badgeText: string;
  bodyText: string;
  bulletFill: string;
  barFill: string;
  barStroke: string;
  barText: string;
  barDotFill: string;
  barDotStroke: string;
  starFill: string;
  starStroke: string;
  starFace: string;
  dashStroke: string;
  dotColors: [string, string, string];
  bookGreenCover: string;
  bookGreenSpine: string;
  bookRedCover: string;
  bookRedSpine: string;
  bookTealCover: string;
  bookTealSpine: string;
  bookPageFill: string;
  bookLineStroke: string;
  cornerWaveFill: string;
  cornerWaveStroke: string;
  chairBackFill: string;
  chairCushionFill: string;
  chairBaseFill: string;
  deskTopFill: string;
  deskEdgeFill: string;
  deskLegFill: string;
  sweaterFill: string;
  sweaterTrim: string;
  shirtFill: string;
  tieFill: string;
  pantsFill: string;
  heldBookCover: string;
  heldBookPages: string;
  deskBookCover: string;
  outlineStroke: string;
  displayFont: string;
  bodyFont: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerPalette> = {
  'ink-saver': {
    isInkSaver: true,
    pageFill: '#FFFFFF',
    bannerFill: '#FFFFFF',
    bannerStroke: '#18181B',
    bannerText: '#18181B',
    titleFill: '#18181B',
    badgeFill: '#FFFFFF',
    badgeStroke: '#18181B',
    badgeText: '#18181B',
    bodyText: '#18181B',
    bulletFill: '#18181B',
    barFill: '#FFFFFF',
    barStroke: '#18181B',
    barText: '#18181B',
    barDotFill: '#F4F4F5',
    barDotStroke: '#18181B',
    starFill: '#FFFFFF',
    starStroke: '#18181B',
    starFace: '#18181B',
    dashStroke: '#52525B',
    dotColors: ['#18181B', '#71717A', '#A1A1AA'],
    bookGreenCover: '#FFFFFF',
    bookGreenSpine: '#E4E4E7',
    bookRedCover: '#F4F4F5',
    bookRedSpine: '#D4D4D8',
    bookTealCover: '#FFFFFF',
    bookTealSpine: '#E4E4E7',
    bookPageFill: '#FFFFFF',
    bookLineStroke: '#52525B',
    cornerWaveFill: '#FAFAFA',
    cornerWaveStroke: '#D4D4D8',
    chairBackFill: '#E4E4E7',
    chairCushionFill: '#F4F4F5',
    chairBaseFill: '#71717A',
    deskTopFill: '#FFFFFF',
    deskEdgeFill: '#E4E4E7',
    deskLegFill: '#F4F4F5',
    sweaterFill: '#E4E4E7',
    sweaterTrim: '#FFFFFF',
    shirtFill: '#FFFFFF',
    tieFill: '#52525B',
    pantsFill: '#D4D4D8',
    heldBookCover: '#E4E4E7',
    heldBookPages: '#FFFFFF',
    deskBookCover: '#F4F4F5',
    outlineStroke: '#18181B',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'warm-peach': {
    isInkSaver: false,
    pageFill: '#FDECE2',
    bannerFill: '#8D2421',
    bannerStroke: 'none',
    bannerText: '#FFF8F3',
    titleFill: '#23335A',
    badgeFill: '#8D2421',
    badgeStroke: 'none',
    badgeText: '#FFF8F3',
    bodyText: '#23335A',
    bulletFill: '#23335A',
    barFill: '#2D826D',
    barStroke: 'none',
    barText: '#F8FBF9',
    barDotFill: '#FDECE2',
    barDotStroke: 'none',
    starFill: '#23335A',
    starStroke: 'none',
    starFace: '#FDECE2',
    dashStroke: '#23335A',
    dotColors: ['#2D826D', '#B23A30', '#589C89'],
    bookGreenCover: '#1F634B',
    bookGreenSpine: '#398A6D',
    bookRedCover: '#932624',
    bookRedSpine: '#C1423B',
    bookTealCover: '#226B64',
    bookTealSpine: '#3B948A',
    bookPageFill: '#FBF4EA',
    bookLineStroke: '#C8B9A6',
    cornerWaveFill: '#8D2421',
    cornerWaveStroke: 'none',
    chairBackFill: '#4F423B',
    chairCushionFill: '#7C6558',
    chairBaseFill: '#2F2724',
    deskTopFill: '#9B9693',
    deskEdgeFill: '#6F6A68',
    deskLegFill: '#8D8987',
    sweaterFill: '#20314D',
    sweaterTrim: '#EBD9B4',
    shirtFill: '#FFFFFF',
    tieFill: '#A62D2A',
    pantsFill: '#3B5878',
    heldBookCover: '#9E6B4F',
    heldBookPages: '#FBF2E6',
    deskBookCover: '#C89E5D',
    outlineStroke: 'none',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'academy-navy': {
    isInkSaver: false,
    pageFill: '#F8F9FC',
    bannerFill: '#1B365D',
    bannerStroke: 'none',
    bannerText: '#FFFFFF',
    titleFill: '#1B365D',
    badgeFill: '#C8922A',
    badgeStroke: 'none',
    badgeText: '#FFFFFF',
    bodyText: '#1E2F4D',
    bulletFill: '#C8922A',
    barFill: '#2B5B84',
    barStroke: 'none',
    barText: '#FFFFFF',
    barDotFill: '#F4D89B',
    barDotStroke: 'none',
    starFill: '#1B365D',
    starStroke: 'none',
    starFace: '#F8F9FC',
    dashStroke: '#4D6B94',
    dotColors: ['#C8922A', '#2B5B84', '#7C98BA'],
    bookGreenCover: '#2B5B84',
    bookGreenSpine: '#4479A6',
    bookRedCover: '#B88122',
    bookRedSpine: '#DBA43F',
    bookTealCover: '#1B365D',
    bookTealSpine: '#345485',
    bookPageFill: '#FFFDF8',
    bookLineStroke: '#C5CEDD',
    cornerWaveFill: '#1B365D',
    cornerWaveStroke: 'none',
    chairBackFill: '#384152',
    chairCushionFill: '#5C677D',
    chairBaseFill: '#242B38',
    deskTopFill: '#9BA3B0',
    deskEdgeFill: '#6D7685',
    deskLegFill: '#858E9E',
    sweaterFill: '#1B365D',
    sweaterTrim: '#E8C574',
    shirtFill: '#FFFFFF',
    tieFill: '#C8922A',
    pantsFill: '#475569',
    heldBookCover: '#8D5E3C',
    heldBookPages: '#FFFDF7',
    deskBookCover: '#C8922A',
    outlineStroke: 'none',
    displayFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'forest-mint': {
    isInkSaver: false,
    pageFill: '#F2F8F5',
    bannerFill: '#1F5144',
    bannerStroke: 'none',
    bannerText: '#F6FBF8',
    titleFill: '#183B35',
    badgeFill: '#C45B43',
    badgeStroke: 'none',
    badgeText: '#FFF9F6',
    bodyText: '#1D3E37',
    bulletFill: '#C45B43',
    barFill: '#3A8268',
    barStroke: 'none',
    barText: '#F7FCF9',
    barDotFill: '#F2F8F5',
    barDotStroke: 'none',
    starFill: '#183B35',
    starStroke: 'none',
    starFace: '#F2F8F5',
    dashStroke: '#3A8268',
    dotColors: ['#C45B43', '#3A8268', '#83B4A1'],
    bookGreenCover: '#2D6B57',
    bookGreenSpine: '#469178',
    bookRedCover: '#C45B43',
    bookRedSpine: '#DD7B64',
    bookTealCover: '#1F5144',
    bookTealSpine: '#347564',
    bookPageFill: '#FBFBF7',
    bookLineStroke: '#B8CEC5',
    cornerWaveFill: '#1F5144',
    cornerWaveStroke: 'none',
    chairBackFill: '#4B443E',
    chairCushionFill: '#786D63',
    chairBaseFill: '#2E2926',
    deskTopFill: '#969B98',
    deskEdgeFill: '#6B726E',
    deskLegFill: '#848C87',
    sweaterFill: '#1F5144',
    sweaterTrim: '#E6D6B0',
    shirtFill: '#FFFFFF',
    tieFill: '#C45B43',
    pantsFill: '#3E5B55',
    heldBookCover: '#9E6A4E',
    heldBookPages: '#FCF8F0',
    deskBookCover: '#D49A56',
    outlineStroke: 'none',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
};

function charAdvanceEm(ch: string): number {
  if (ch === ' ') return 0.34;
  if ("I1|!'.,:;".includes(ch)) return 0.36;
  if ('JLFT-–/()'.includes(ch)) return 0.56;
  if ('MW@#%&'.includes(ch)) return 0.92;
  if ('ABCDEFGHKNOPQRSUVXYZ023456789'.includes(ch)) return 0.72;
  if ('iltjrf'.includes(ch)) return 0.38;
  if ('mw'.includes(ch)) return 0.84;
  return 0.58;
}

function measureTextWidth(text: string, fontSize: number, trackingEm = 0.03): number {
  let totalEm = 0;
  for (let i = 0; i < text.length; i += 1) {
    totalEm += charAdvanceEm(text[i]) + (i < text.length - 1 ? trackingEm : 0);
  }
  return totalEm * fontSize;
}

function fitFontSize(
  text: string,
  maxWidth: number,
  maxSize: number,
  minSize: number,
  trackingEm = 0.03
): number {
  const cleaned = text.trim();
  if (!cleaned) return maxSize;
  const widthAtMax = measureTextWidth(cleaned, maxSize, trackingEm);
  if (widthAtMax <= maxWidth) return maxSize;
  return Math.max(minSize, (maxSize * maxWidth) / widthAtMax);
}

function wrapBulletText(text: string, maxWidthPt: number, fontSize: number, maxLines = 3): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (measureTextWidth(candidate, fontSize, 0.015) <= maxWidthPt) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) {
        const rest = words.slice(i).join(' ');
        if (measureTextWidth(rest, fontSize, 0.015) <= maxWidthPt) {
          lines.push(rest);
        } else {
          let trimmed = rest;
          while (
            trimmed.length > 4 &&
            measureTextWidth(`${trimmed}…`, fontSize, 0.015) > maxWidthPt
          ) {
            trimmed = trimmed.slice(0, -1).trimEnd();
          }
          lines.push(`${trimmed}…`);
        }
        return lines;
      }
    }
  }

  if (current) {
    lines.push(current);
  }
  return lines;
}

interface ArchedTextProps {
  text: string;
  cx: number;
  peakY: number;
  radius: number;
  maxWidth: number;
  maxFontSize: number;
  minFontSize: number;
  trackingEm?: number;
  fill: string;
  fontFamily: string;
  fontWeight?: number;
}

/**
 * Pure geometric circular-arc text renderer using per-character translate/rotate transforms.
 * Avoids SVG <textPath> so svg2pdf.js exports curved headlines with 100% browser parity.
 */
function ArchedText({
  text,
  cx,
  peakY,
  radius,
  maxWidth,
  maxFontSize,
  minFontSize,
  trackingEm = 0.06,
  fill,
  fontFamily,
  fontWeight = 700,
}: ArchedTextProps) {
  const chars = Array.from(text.trim());
  if (chars.length === 0) return null;

  const advances = chars.map((ch) => charAdvanceEm(ch));
  const totalEm =
    advances.reduce((sum, adv) => sum + adv, 0) + Math.max(0, chars.length - 1) * trackingEm;

  // Cap arc length so chord width stays cleanly within maxWidth and angular span <= ~68 deg
  const maxAngle = Math.min(1.18, 2 * Math.asin(Math.min(0.95, maxWidth / (2 * radius))));
  const maxArcLen = radius * maxAngle;
  const computedSize = Math.max(minFontSize, Math.min(maxFontSize, maxArcLen / totalEm));
  const totalLen = totalEm * computedSize;
  const arcCy = peakY + radius;

  let cursor = -totalLen / 2;

  return (
    <g>
      {chars.map((ch, idx) => {
        const w = advances[idx] * computedSize;
        const mid = cursor + w / 2;
        cursor += w + trackingEm * computedSize;

        if (ch === ' ') return null;

        const theta = mid / radius;
        const x = cx + radius * Math.sin(theta);
        const y = arcCy - radius * Math.cos(theta);
        const deg = (theta * 180) / Math.PI;

        return (
          <text
            key={`${idx}-${ch}`}
            x={0}
            y={0}
            transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${deg.toFixed(2)})`}
            fill={fill}
            fontFamily={fontFamily}
            fontSize={Number(computedSize.toFixed(2))}
            fontWeight={fontWeight}
            textAnchor="middle"
            dominantBaseline="central"
          >
            {ch}
          </text>
        );
      })}
    </g>
  );
}

function SmilingStar({
  x,
  y,
  scale = 1,
  rotate = 0,
  fill,
  stroke,
  faceColor,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  fill: string;
  stroke: string;
  faceColor: string;
}) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M 0,-20 C 3.2,-19.8 5.2,-10.2 7.5,-8.5 C 9.8,-6.8 19.2,-7.6 20,-4.4 C 20.8,-1.2 12.6,3.4 11.7,6.2 C 10.8,9 14.4,17.6 11.8,19.4 C 9.2,21.2 2.8,14.6 0,14.6 C -2.8,14.6 -9.2,21.2 -11.8,19.4 C -14.4,17.6 -10.8,9 -11.7,6.2 C -12.6,3.4 -20.8,-1.2 -20,-4.4 C -19.2,-7.6 -9.8,-6.8 -7.5,-8.5 C -5.2,-10.2 -3.2,-19.8 0,-20 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke === 'none' ? 0 : 1.7}
        strokeLinejoin="round"
      />
      {/* Happy curved eyes */}
      <path
        d="M -6.2,0.5 Q -4.4,-2.2 -2.6,0.5"
        fill="none"
        stroke={faceColor}
        strokeWidth={1.35}
        strokeLinecap="round"
      />
      <path
        d="M 2.6,0.5 Q 4.4,-2.2 6.2,0.5"
        fill="none"
        stroke={faceColor}
        strokeWidth={1.35}
        strokeLinecap="round"
      />
      {/* Little smile */}
      <path
        d="M -1.8,3.2 Q 0,5.2 1.8,3.2"
        fill="none"
        stroke={faceColor}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
    </g>
  );
}

function OpenFloatingBook({
  x,
  y,
  rotate = 0,
  coverColor,
  spineColor,
  pageColor,
  lineColor,
  outline,
}: {
  x: number;
  y: number;
  rotate?: number;
  coverColor: string;
  spineColor: string;
  pageColor: string;
  lineColor: string;
  outline: string;
}) {
  const sw = outline === 'none' ? 0 : 1.4;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotate})`}>
      {/* Left cover wing */}
      <polygon
        points="-28,-10 -3,-16 -2,20 -24,25"
        fill={coverColor}
        stroke={outline}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Right cover wing */}
      <polygon
        points="28,-10 3,-16 2,20 24,25"
        fill={coverColor}
        stroke={outline}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Center spine */}
      <rect
        x={-3.5}
        y={-15}
        width={7}
        height={37}
        rx={2}
        fill={spineColor}
        stroke={outline}
        strokeWidth={sw}
      />
      {/* Open inner pages */}
      <polygon
        points="-23,-14 -2,-19 -1,15 -20,19"
        fill={pageColor}
        stroke={outline === 'none' ? lineColor : outline}
        strokeWidth={outline === 'none' ? 0.6 : 1}
        strokeLinejoin="round"
      />
      <polygon
        points="23,-14 2,-19 1,15 20,19"
        fill={pageColor}
        stroke={outline === 'none' ? lineColor : outline}
        strokeWidth={outline === 'none' ? 0.6 : 1}
        strokeLinejoin="round"
      />
      {/* Page text hints */}
      <line x1={-17} y1={-6} x2={-6} y2={-9} stroke={lineColor} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={-16} y1={1} x2={-6} y2={-2} stroke={lineColor} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={6} y1={-9} x2={17} y2={-6} stroke={lineColor} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={6} y1={-2} x2={16} y2={1} stroke={lineColor} strokeWidth={0.9} strokeLinecap="round" />
    </g>
  );
}

function FlatClosedBook({
  x,
  y,
  coverColor,
  spineColor,
  pageColor,
  lineColor,
  outline,
}: {
  x: number;
  y: number;
  coverColor: string;
  spineColor: string;
  pageColor: string;
  lineColor: string;
  outline: string;
}) {
  const sw = outline === 'none' ? 0 : 1.4;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      {/* Top cover perspective */}
      <polygon
        points="-34,0 16,-7 38,-5 18,4 -34,4"
        fill={coverColor}
        stroke={outline}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Spine band */}
      <rect
        x={-34}
        y={2}
        width={48}
        height={10}
        rx={3}
        fill={spineColor}
        stroke={outline}
        strokeWidth={sw}
      />
      {/* Decorative spine notch */}
      <line x1={-24} y1={2.5} x2={-24} y2={11.5} stroke={pageColor} strokeWidth={1.2} />
      <line x1={4} y1={2.5} x2={4} y2={11.5} stroke={pageColor} strokeWidth={1.2} />
      {/* Page stack edge on right */}
      <polygon
        points="14,3 37,-3 37,5 14,11"
        fill={pageColor}
        stroke={outline === 'none' ? lineColor : outline}
        strokeWidth={outline === 'none' ? 0.8 : 1.2}
        strokeLinejoin="round"
      />
      <line x1={16} y1={6.5} x2={35} y2={1} stroke={lineColor} strokeWidth={0.8} />
    </g>
  );
}

function StandingClosedBook({
  x,
  y,
  rotate = -16,
  coverColor,
  spineColor,
  pageColor,
  lineColor,
  outline,
}: {
  x: number;
  y: number;
  rotate?: number;
  coverColor: string;
  spineColor: string;
  pageColor: string;
  lineColor: string;
  outline: string;
}) {
  const sw = outline === 'none' ? 0 : 1.4;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotate})`}>
      {/* Main front cover */}
      <rect
        x={-18}
        y={-24}
        width={38}
        height={48}
        rx={4}
        fill={coverColor}
        stroke={outline}
        strokeWidth={sw}
      />
      {/* Spine edge */}
      <rect
        x={-22}
        y={-24}
        width={9}
        height={48}
        rx={3}
        fill={spineColor}
        stroke={outline}
        strokeWidth={sw}
      />
      {/* Cover emblem panel */}
      <rect
        x={-6}
        y={-14}
        width={19}
        height={12}
        rx={2}
        fill={spineColor}
        stroke={outline === 'none' ? 'none' : outline}
        strokeWidth={outline === 'none' ? 0 : 0.9}
      />
      {/* Bottom page block */}
      <rect
        x={-16}
        y={17}
        width={34}
        height={7}
        rx={2}
        fill={pageColor}
        stroke={outline === 'none' ? lineColor : outline}
        strokeWidth={outline === 'none' ? 0.8 : 1.1}
      />
      <line x1={-12} y1={20.5} x2={14} y2={20.5} stroke={lineColor} strokeWidth={0.8} />
    </g>
  );
}

function SeatedStudentScene({
  x,
  y,
  palette,
  skin,
  hair,
}: {
  x: number;
  y: number;
  palette: FlyerPalette;
  skin: SkinToneOption;
  hair: HairColorOption;
}) {
  const ink = palette.isInkSaver;
  const stroke = palette.outlineStroke;
  const sw = ink ? 1.5 : 0;
  const skinFill = ink ? skin.inkFill : skin.fill;
  const hairFill = ink ? hair.inkFill : hair.fill;
  const blushFill = ink ? '#E4E4E7' : skin.blush;
  const eyeFill = '#18181B';
  const featureStroke = ink ? '#18181B' : '#2C2324';

  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      {/* Office Chair Base & Caster Wheels */}
      <rect
        x={76}
        y={254}
        width={14}
        height={42}
        fill={palette.chairBaseFill}
        stroke={stroke}
        strokeWidth={sw}
      />
      <path
        d="M 83,290 L 30,312 L 34,321 L 83,302 L 138,320 L 142,311 Z"
        fill={palette.chairBaseFill}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <circle cx={34} cy={327} r={10} fill={palette.chairBaseFill} stroke={stroke} strokeWidth={sw} />
      <circle cx={34} cy={327} r={3.2} fill={palette.deskTopFill} />
      <circle cx={138} cy={327} r={10} fill={palette.chairBaseFill} stroke={stroke} strokeWidth={sw} />
      <circle cx={138} cy={327} r={3.2} fill={palette.deskTopFill} />

      {/* Office Chair Backrest & Seat */}
      <path
        d="M 10,122 C 6,112 14,104 26,104 L 68,104 C 78,104 84,112 85,124 L 92,232 L 34,238 L 10,122 Z"
        fill={palette.chairBackFill}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path
        d="M 24,112 L 66,112 C 72,112 76,116 77,124 L 84,224 L 40,228 L 24,112 Z"
        fill={palette.chairCushionFill}
        stroke={stroke}
        strokeWidth={ink ? 1 : 0}
      />
      {/* Chair Seat Base */}
      <path
        d="M 30,228 L 154,228 C 162,228 166,236 164,246 C 162,254 154,258 144,258 L 42,258 C 32,258 26,250 26,240 Z"
        fill={palette.chairBackFill}
        stroke={stroke}
        strokeWidth={sw}
      />

      {/* Student Seated Legs & Shoes */}
      <path
        d="M 74,200 L 182,202 C 204,202 216,216 218,242 L 222,292 L 180,292 L 176,244 L 84,242 C 68,240 64,218 74,200 Z"
        fill={palette.pantsFill}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <rect
        x={175}
        y={288}
        width={48}
        height={10}
        rx={4}
        fill={palette.shirtFill}
        stroke={stroke}
        strokeWidth={sw}
      />

      {/* Student Torso — Navy Sweater Vest */}
      <path
        d="M 52,188 C 40,174 44,132 66,104 C 82,84 102,76 122,78 C 148,80 166,102 174,132 L 182,190 L 58,192 Z"
        fill={palette.sweaterFill}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />

      {/* White Collared Shirt V-Neck & Necktie */}
      <polygon
        points="92,76 130,78 146,112 126,144 96,114"
        fill={palette.shirtFill}
        stroke={stroke}
        strokeWidth={ink ? 1.2 : 0}
        strokeLinejoin="round"
      />
      {/* Sweater V-neck double cream trim */}
      <polyline
        points="88,80 126,148 151,106"
        fill="none"
        stroke={palette.sweaterTrim}
        strokeWidth={4.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {!ink ? (
        <polyline
          points="94,80 126,140 146,106"
          fill="none"
          stroke={palette.sweaterFill}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {/* Necktie */}
      <polygon
        points="116,94 128,94 125,104 119,104"
        fill={palette.tieFill}
        stroke={stroke}
        strokeWidth={ink ? 1 : 0}
      />
      <polygon
        points="119,104 125,104 130,136 123,144 116,136"
        fill={palette.tieFill}
        stroke={stroke}
        strokeWidth={ink ? 1 : 0}
      />
      {/* Shirt collar flaps */}
      <polygon
        points="96,76 116,94 102,99"
        fill={palette.shirtFill}
        stroke={ink ? stroke : '#D8DEE6'}
        strokeWidth={1}
      />
      <polygon
        points="132,78 128,94 140,94"
        fill={palette.shirtFill}
        stroke={ink ? stroke : '#D8DEE6'}
        strokeWidth={1}
      />

      {/* Student Neck & Head */}
      <path
        d="M 98,64 L 122,68 L 120,90 C 110,92 100,88 94,80 Z"
        fill={skinFill}
        stroke={stroke}
        strokeWidth={sw}
      />
      {/* Back Hair Volume */}
      <path
        d="M 88,54 C 78,30 92,4 122,4 C 150,4 166,22 162,48 C 154,32 132,32 114,42 Z"
        fill={hairFill}
        stroke={stroke}
        strokeWidth={sw}
      />
      {/* Head Oval */}
      <ellipse
        cx={126}
        cy={48}
        rx={27}
        ry={30}
        transform="rotate(14 126 48)"
        fill={skinFill}
        stroke={stroke}
        strokeWidth={sw}
      />
      {/* Left Ear */}
      <ellipse
        cx={102}
        cy={48}
        rx={5.5}
        ry={7.5}
        transform="rotate(-8 102 48)"
        fill={skinFill}
        stroke={stroke}
        strokeWidth={sw}
      />
      {/* Front Sweeping Bangs */}
      <path
        d="M 94,40 C 90,14 114,0 138,6 C 156,10 166,26 160,44 C 156,36 150,24 142,20 C 138,28 126,38 110,41 C 105,36 98,38 94,40 Z"
        fill={hairFill}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Rosy Cheeks */}
      <ellipse cx={121} cy={58} rx={6} ry={3.8} fill={blushFill} />
      <ellipse cx={145} cy={61} rx={5} ry={3.2} fill={blushFill} />
      {/* Expressive Eyes & Smile */}
      <ellipse cx={129} cy={49} rx={2.5} ry={3.3} fill={eyeFill} />
      <circle cx={128.3} cy={48} r={0.9} fill="#FFFFFF" />
      <ellipse cx={142} cy={52} rx={2.4} ry={3.2} fill={eyeFill} />
      <circle cx={141.3} cy={51} r={0.9} fill="#FFFFFF" />
      {/* Subtle Eyebrows */}
      <path d="M 124,42 Q 129,39 133,42" fill="none" stroke={featureStroke} strokeWidth={1.3} strokeLinecap="round" />
      <path d="M 139,45 Q 143,43 147,46" fill="none" stroke={featureStroke} strokeWidth={1.3} strokeLinecap="round" />
      {/* Nose */}
      <path d="M 136,54 Q 139,57 135,58" fill="none" stroke={featureStroke} strokeWidth={1.1} strokeLinecap="round" />
      {/* Gentle Content Smile */}
      <path d="M 126,61 Q 131,66 137,63" fill="none" stroke={featureStroke} strokeWidth={1.5} strokeLinecap="round" />

      {/* Left Arm Bending Forward Across Torso */}
      <path
        d="M 62,118 C 40,148 36,184 56,192 L 122,192 L 122,166 L 78,164 L 84,126 Z"
        fill={palette.sweaterFill}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* White Shirt Cuff */}
      <rect
        x={114}
        y={166}
        width={13}
        height={25}
        rx={2}
        fill={palette.shirtFill}
        stroke={stroke}
        strokeWidth={sw}
      />

      {/* Second Closed Book Resting on Desk */}
      <rect
        x={208}
        y={173}
        width={74}
        height={16}
        rx={3}
        fill={palette.deskBookCover}
        stroke={stroke}
        strokeWidth={sw}
      />
      <rect
        x={214}
        y={178}
        width={65}
        height={7}
        rx={1.5}
        fill={palette.heldBookPages}
        stroke={ink ? stroke : 'none'}
        strokeWidth={ink ? 0.8 : 0}
      />

      {/* Open Hardcover Book Held by Student */}
      <g>
        {/* Left & Right Book Covers */}
        <polygon
          points="146,190 198,190 212,140 162,135"
          fill={palette.heldBookCover}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="196,190 226,188 242,142 212,140"
          fill={ink ? '#D4D4D8' : '#7F523B'}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        {/* Open Curved Pages */}
        <path
          d="M 164,135 Q 186,128 210,140 L 204,154 Q 182,142 158,148 Z"
          fill={palette.heldBookPages}
          stroke={stroke}
          strokeWidth={ink ? 1 : 0}
        />
        <path
          d="M 210,140 Q 226,128 242,136 L 236,152 Q 220,143 204,154 Z"
          fill={palette.heldBookPages}
          stroke={stroke}
          strokeWidth={ink ? 1 : 0}
        />
      </g>

      {/* Student Left & Right Hands Holding Book */}
      <path
        d="M 124,168 L 154,164 C 164,163 170,170 168,178 C 166,186 158,190 148,190 L 124,190 Z"
        fill={skinFill}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <line x1={152} y1={172} x2={164} y2={171} stroke={ink ? stroke : skin.shadow} strokeWidth={1.1} strokeLinecap="round" />
      <line x1={152} y1={179} x2={164} y2={178} stroke={ink ? stroke : skin.shadow} strokeWidth={1.1} strokeLinecap="round" />

      <path
        d="M 224,154 C 234,152 241,158 239,167 C 237,175 230,179 221,178 Z"
        fill={skinFill}
        stroke={stroke}
        strokeWidth={sw}
      />

      {/* Reading Desk Tabletop & Vertical Legs */}
      <rect
        x={38}
        y={190}
        width={280}
        height={8}
        rx={2}
        fill={palette.deskEdgeFill}
        stroke={stroke}
        strokeWidth={sw}
      />
      <rect
        x={34}
        y={196}
        width={288}
        height={12}
        rx={2}
        fill={palette.deskTopFill}
        stroke={stroke}
        strokeWidth={sw}
      />
      {/* Desk Left & Right Legs */}
      <rect
        x={56}
        y={208}
        width={13}
        height={138}
        rx={2}
        fill={palette.deskLegFill}
        stroke={stroke}
        strokeWidth={sw}
      />
      <rect
        x={290}
        y={208}
        width={13}
        height={138}
        rx={2}
        fill={palette.deskLegFill}
        stroke={stroke}
        strokeWidth={sw}
      />
    </g>
  );
}

export interface AfterSchoolFlyerCanvasProps {
  form: FlyerFormState;
  paper: PaperConfig;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function AfterSchoolFlyerCanvas({
  form,
  paper,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: AfterSchoolFlyerCanvasProps) {
  const palette = THEME_PALETTES[form.themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === form.themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const skinOption =
    SKIN_TONE_OPTIONS.find((opt) => opt.id === form.skinToneId) ?? SKIN_TONE_OPTIONS[0];
  const hairOption =
    HAIR_COLOR_OPTIONS.find((opt) => opt.id === form.hairColorId) ?? HAIR_COLOR_OPTIONS[0];

  const { widthPt, heightPt, marginPt } = paper;
  const cx = widthPt / 2;
  const safeLeft = marginPt;
  const safeRight = widthPt - marginPt;
  const safeW = widthPt - marginPt * 2;
  const extraY = heightPt - 792;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Top Curved Banner geometry
  const cleanBanner = form.bannerText.trim().toUpperCase();
  const bannerPeakY = 60 + extraY * 0.1;
  const bannerBandH = 36;
  const bannerArchSag = 11;
  const bannerHalfW = Math.min(
    144,
    Math.max(106, measureTextWidth(cleanBanner || 'JOIN THE COMMUNITY', 13.5, 0.05) * 0.56 + 24)
  );
  const bannerPath = [
    `M ${(cx - bannerHalfW).toFixed(1)},${(bannerPeakY + bannerArchSag).toFixed(1)}`,
    `Q ${cx.toFixed(1)},${(bannerPeakY - bannerArchSag).toFixed(1)} ${(cx + bannerHalfW).toFixed(1)},${(bannerPeakY + bannerArchSag).toFixed(1)}`,
    `Q ${(cx + bannerHalfW + 8).toFixed(1)},${(bannerPeakY + bannerArchSag + 4).toFixed(1)} ${(cx + bannerHalfW + 5).toFixed(1)},${(bannerPeakY + bannerArchSag + 14).toFixed(1)}`,
    `L ${(cx + bannerHalfW - 2).toFixed(1)},${(bannerPeakY + bannerArchSag + bannerBandH - 6).toFixed(1)}`,
    `Q ${(cx + bannerHalfW - 5).toFixed(1)},${(bannerPeakY + bannerArchSag + bannerBandH + 2).toFixed(1)} ${(cx + bannerHalfW - 14).toFixed(1)},${(bannerPeakY + bannerArchSag + bannerBandH).toFixed(1)}`,
    `Q ${cx.toFixed(1)},${(bannerPeakY - bannerArchSag + bannerBandH).toFixed(1)} ${(cx - bannerHalfW + 14).toFixed(1)},${(bannerPeakY + bannerArchSag + bannerBandH).toFixed(1)}`,
    `Q ${(cx - bannerHalfW + 5).toFixed(1)},${(bannerPeakY + bannerArchSag + bannerBandH + 2).toFixed(1)} ${(cx - bannerHalfW + 2).toFixed(1)},${(bannerPeakY + bannerArchSag + bannerBandH - 6).toFixed(1)}`,
    `L ${(cx - bannerHalfW - 5).toFixed(1)},${(bannerPeakY + bannerArchSag + 14).toFixed(1)}`,
    `Q ${(cx - bannerHalfW - 8).toFixed(1)},${(bannerPeakY + bannerArchSag + 4).toFixed(1)} ${(cx - bannerHalfW).toFixed(1)},${(bannerPeakY + bannerArchSag).toFixed(1)}`,
    'Z',
  ].join(' ');

  // Arched Headline geometry
  const cleanLine1 = form.headlineLine1.trim().toUpperCase();
  const cleanLine2 = form.headlineLine2.trim().toUpperCase();
  const headlineBaseY = cleanBanner ? 154 + extraY * 0.14 : 128 + extraY * 0.12;
  const line1PeakY = headlineBaseY;
  const line2PeakY = cleanLine1 ? headlineBaseY + 60 : headlineBaseY + 18;

  // Highlights section geometry
  const cleanHighlightsHeading = form.highlightsHeading.trim().toUpperCase();
  const activeHighlights = [
    form.highlight1,
    form.highlight2,
    form.highlight3,
    form.highlight4,
  ]
    .map((item) => item.trim())
    .filter(Boolean);

  const colX = form.showStudent ? Math.round(widthPt * 0.478) : cx - Math.min(210, safeW * 0.4);
  const colW = form.showStudent ? safeRight - colX : Math.min(420, safeW * 0.8);
  const highlightsTopY = form.showStudent ? 342 + extraY * 0.28 : 350 + extraY * 0.24;

  const badgeFontSize = fitFontSize(cleanHighlightsHeading, colW - 24, 14, 10, 0.04);
  const badgeW = Math.min(
    colW,
    Math.max(150, measureTextWidth(cleanHighlightsHeading || 'WHERE THE FUN BEGINS', badgeFontSize, 0.04) + 26)
  );
  const badgeX = form.showStudent ? colX : cx - badgeW / 2;

  const bulletFontSize = form.showStudent ? 12.6 : 13.5;
  const bulletLineHeight = form.showStudent ? 16.5 : 18.5;
  const bulletTextMaxW = colW - 18;

  const wrappedBullets = activeHighlights.map((text) =>
    wrapBulletText(text, bulletTextMaxW, bulletFontSize, 2)
  );

  // Schedule & Registration Capsule Bars (strictly 3 optional slots)
  const rawBars = [
    { id: 'days', text: form.scheduleDays.trim().toUpperCase(), hasDot: true, ratioX: 0.435 },
    { id: 'hours', text: form.scheduleHours.trim().toUpperCase(), hasDot: false, ratioX: 0.255 },
    { id: 'contact', text: form.contactInfo.trim().toUpperCase(), hasDot: false, ratioX: 0.215 },
  ];
  const activeBars = rawBars.filter((bar) => bar.text.length > 0);
  const barHeight = 46;
  const barGap = 14;
  const barStackHeight =
    activeBars.length > 0
      ? activeBars.length * barHeight + (activeBars.length - 1) * barGap
      : 0;
  const barStackBottomY = heightPt - marginPt - (showFreeWatermark ? 22 : 16);
  const barStackTopY = barStackBottomY - barStackHeight;

  const studentX = Math.max(18, Math.round(widthPt * 0.045));
  const studentY = barStackBottomY - 344;
  const cornerWaveTopY = studentY + 150;

  // Dynamic highlight start Y so it sits nicely below the badge
  const bulletsStartY = cleanHighlightsHeading ? highlightsTopY + 52 : highlightsTopY + 16;

  // Star bottom-right coordinates
  const bottomStarX = safeRight - 14;
  const bottomStarY = barStackBottomY - 8;

  const accessibleTitle =
    [cleanLine1, cleanLine2].filter(Boolean).join(' ') || 'After School Program Flyer';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={accessibleTitle}
      >
        {/* Full-bleed flat poster backdrop */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Lower-left sweeping organic backdrop wave behind student desk */}
        {form.showStudent ? (
          <path
            d={`M 0,${cornerWaveTopY.toFixed(1)} C 142,${(cornerWaveTopY - 12).toFixed(1)} 296,${(cornerWaveTopY + 56).toFixed(1)} 362,${heightPt.toFixed(1)} L 0,${heightPt.toFixed(1)} Z`}
            fill={palette.cornerWaveFill}
            stroke={palette.cornerWaveStroke}
            strokeWidth={palette.cornerWaveStroke === 'none' ? 0 : 1.2}
          />
        ) : null}

        {/* Playful Vector Decorations: Floating Books, Stars, Confetti Dots & Dashed Loops */}
        {form.showDecorations ? (
          <g>
            {/* Top-left smiling star */}
            <SmilingStar
              x={safeLeft + 20}
              y={58 + extraY * 0.06}
              scale={0.86}
              rotate={-12}
              fill={palette.starFill}
              stroke={palette.starStroke}
              faceColor={palette.starFace}
            />

            {/* Top-left open book + floating dots */}
            <OpenFloatingBook
              x={safeLeft + 74}
              y={114 + extraY * 0.08}
              rotate={-14}
              coverColor={palette.bookGreenCover}
              spineColor={palette.bookGreenSpine}
              pageColor={palette.bookPageFill}
              lineColor={palette.bookLineStroke}
              outline={palette.outlineStroke}
            />
            <circle cx={safeLeft + 58} cy={82 + extraY * 0.08} r={2} fill={palette.dotColors[1]} />
            <circle cx={safeLeft + 74} cy={74 + extraY * 0.08} r={2.8} fill={palette.dotColors[1]} />
            <circle cx={safeLeft + 88} cy={66 + extraY * 0.08} r={1.8} fill={palette.dotColors[0]} />
            <circle cx={safeLeft + 94} cy={49 + extraY * 0.08} r={1.5} fill={palette.dotColors[2]} />

            {/* Top-right dashed curly flight trail + smiling star */}
            <path
              d={`M ${(safeRight - 36).toFixed(1)},${(44 + extraY * 0.05).toFixed(1)} C ${(safeRight - 14).toFixed(1)},${(74 + extraY * 0.05).toFixed(1)} ${(safeRight + 8).toFixed(1)},${(50 + extraY * 0.05).toFixed(1)} ${(safeRight - 4).toFixed(1)},${(34 + extraY * 0.05).toFixed(1)} C ${(safeRight - 16).toFixed(1)},${(20 + extraY * 0.05).toFixed(1)} ${(safeRight - 22).toFixed(1)},${(72 + extraY * 0.05).toFixed(1)} ${(safeRight + 16).toFixed(1)},${(92 + extraY * 0.05).toFixed(1)}`}
              fill="none"
              stroke={palette.dashStroke}
              strokeWidth={1.8}
              strokeDasharray="4.5 4.5"
              strokeLinecap="round"
            />
            <SmilingStar
              x={safeRight - 38}
              y={42 + extraY * 0.05}
              scale={0.86}
              rotate={12}
              fill={palette.starFill}
              stroke={palette.starStroke}
              faceColor={palette.starFace}
            />

            {/* Top-right open book + floating dots */}
            <OpenFloatingBook
              x={safeRight - 72}
              y={114 + extraY * 0.08}
              rotate={14}
              coverColor={palette.bookRedCover}
              spineColor={palette.bookRedSpine}
              pageColor={palette.bookPageFill}
              lineColor={palette.bookLineStroke}
              outline={palette.outlineStroke}
            />
            <circle cx={safeRight - 88} cy={66 + extraY * 0.08} r={2} fill={palette.dotColors[1]} />
            <circle cx={safeRight - 74} cy={76 + extraY * 0.08} r={2.8} fill={palette.dotColors[0]} />
            <circle cx={safeRight - 56} cy={86 + extraY * 0.08} r={1.8} fill={palette.dotColors[1]} />
            <circle cx={safeRight - 96} cy={48 + extraY * 0.08} r={1.5} fill={palette.dotColors[1]} />

            {/* Mid-left closed flat book + dots */}
            <FlatClosedBook
              x={safeLeft + 34}
              y={292 + extraY * 0.22}
              coverColor={palette.bookRedCover}
              spineColor={palette.bookRedSpine}
              pageColor={palette.bookPageFill}
              lineColor={palette.bookLineStroke}
              outline={palette.outlineStroke}
            />
            <circle cx={safeLeft + 88} cy={298 + extraY * 0.22} r={4.2} fill={palette.dotColors[0]} />
            <circle cx={safeLeft + 86} cy={318 + extraY * 0.22} r={2.4} fill={palette.dotColors[1]} />
            <circle cx={safeLeft + 4} cy={274 + extraY * 0.22} r={1.8} fill={palette.dotColors[2]} />

            {/* Mid-right standing closed book + dots */}
            <StandingClosedBook
              x={safeRight - 54}
              y={294 + extraY * 0.22}
              rotate={-18}
              coverColor={palette.bookTealCover}
              spineColor={palette.bookTealSpine}
              pageColor={palette.bookPageFill}
              lineColor={palette.bookLineStroke}
              outline={palette.outlineStroke}
            />
            <circle cx={safeRight - 10} cy={264 + extraY * 0.22} r={3.6} fill={palette.dotColors[1]} />
            <circle cx={safeRight - 82} cy={266 + extraY * 0.22} r={2} fill={palette.dotColors[2]} />

            {/* Mid-left dashed curly loop above desk */}
            <path
              d={`M ${(safeLeft - 24).toFixed(1)},${(376 + extraY * 0.28).toFixed(1)} C ${(safeLeft + 10).toFixed(1)},${(364 + extraY * 0.28).toFixed(1)} ${(safeLeft + 34).toFixed(1)},${(404 + extraY * 0.28).toFixed(1)} ${(safeLeft + 16).toFixed(1)},${(416 + extraY * 0.28).toFixed(1)} C ${(safeLeft - 2).toFixed(1)},${(428 + extraY * 0.28).toFixed(1)} ${(safeLeft + 2).toFixed(1)},${(386 + extraY * 0.28).toFixed(1)} ${(safeLeft + 28).toFixed(1)},${(376 + extraY * 0.28).toFixed(1)} C ${(safeLeft + 52).toFixed(1)},${(368 + extraY * 0.28).toFixed(1)} ${(safeLeft + 56).toFixed(1)},${(388 + extraY * 0.28).toFixed(1)} ${(safeLeft + 52).toFixed(1)},${(400 + extraY * 0.28).toFixed(1)}`}
              fill="none"
              stroke={palette.dashStroke}
              strokeWidth={1.8}
              strokeDasharray="4.5 4.5"
              strokeLinecap="round"
            />

            {/* Center smiling star between arched title and desk */}
            <SmilingStar
              x={form.showStudent ? Math.round(widthPt * 0.405) : cx}
              y={324 + extraY * 0.25}
              scale={1.06}
              rotate={8}
              fill={palette.starFill}
              stroke={palette.starStroke}
              faceColor={palette.starFace}
            />
          </g>
        ) : null}

        {/* Top Curved Ribbon Banner */}
        {cleanBanner ? (
          <g>
            <path
              d={bannerPath}
              fill={palette.bannerFill}
              stroke={palette.bannerStroke}
              strokeWidth={palette.bannerStroke === 'none' ? 0 : 1.8}
              strokeLinejoin="round"
            />
            <ArchedText
              text={cleanBanner}
              cx={cx}
              peakY={bannerPeakY + bannerBandH * 0.5 - 2}
              radius={560}
              maxWidth={bannerHalfW * 1.82}
              maxFontSize={14}
              minFontSize={9.5}
              trackingEm={0.07}
              fill={palette.bannerText}
              fontFamily={palette.bodyFont}
              fontWeight={700}
            />
          </g>
        ) : null}

        {/* Two-Line Arched Hero Headline */}
        {cleanLine1 ? (
          <ArchedText
            text={cleanLine1}
            cx={cx}
            peakY={line1PeakY}
            radius={320}
            maxWidth={safeW - 26}
            maxFontSize={52}
            minFontSize={26}
            trackingEm={0.05}
            fill={palette.titleFill}
            fontFamily={palette.displayFont}
            fontWeight={700}
          />
        ) : null}
        {cleanLine2 ? (
          <ArchedText
            text={cleanLine2}
            cx={cx}
            peakY={line2PeakY}
            radius={260}
            maxWidth={safeW - 56}
            maxFontSize={50}
            minFontSize={26}
            trackingEm={0.06}
            fill={palette.titleFill}
            fontFamily={palette.displayFont}
            fontWeight={700}
          />
        ) : null}

        {/* Seated Student Reading at Desk (Pure Vector SVG) */}
        {form.showStudent ? (
          <SeatedStudentScene
            x={studentX}
            y={studentY}
            palette={palette}
            skin={skinOption}
            hair={hairOption}
          />
        ) : null}

        {/* Mid-Right Highlights Section: Rounded Subheading Badge & Bulleted List */}
        <g>
          {cleanHighlightsHeading ? (
            <g>
              <rect
                x={badgeX}
                y={highlightsTopY}
                width={badgeW}
                height={30}
                rx={9}
                fill={palette.badgeFill}
                stroke={palette.badgeStroke}
                strokeWidth={palette.badgeStroke === 'none' ? 0 : 1.7}
              />
              <text
                x={badgeX + badgeW / 2}
                y={highlightsTopY + 15.5}
                fill={palette.badgeText}
                fontFamily={palette.bodyFont}
                fontSize={Number(badgeFontSize.toFixed(2))}
                fontWeight={700}
                letterSpacing={0.5}
                textAnchor="middle"
                dominantBaseline="central"
              >
                {cleanHighlightsHeading}
              </text>
            </g>
          ) : null}

          {/* Bulleted Activity Highlights */}
          {(() => {
            let cursorY = bulletsStartY;
            const maxBulletBottomY = barStackTopY - 14;
            return wrappedBullets.map((lines, bulletIdx) => {
              if (cursorY > maxBulletBottomY) return null;
              const itemStartY = cursorY;
              const bulletBlock = (
                <g key={bulletIdx}>
                  <circle cx={colX + 6} cy={itemStartY - 4} r={2.4} fill={palette.bulletFill} />
                  {lines.map((line, lineIdx) => {
                    const lineY = itemStartY + lineIdx * bulletLineHeight;
                    if (lineY > maxBulletBottomY + 4) return null;
                    return (
                      <text
                        key={lineIdx}
                        x={colX + 16}
                        y={lineY}
                        fill={palette.bodyText}
                        fontFamily={palette.bodyFont}
                        fontSize={bulletFontSize}
                        fontWeight={400}
                        dominantBaseline="alphabetic"
                      >
                        {line}
                      </text>
                    );
                  })}
                </g>
              );
              cursorY += lines.length * bulletLineHeight + 8;
              return bulletBlock;
            });
          })()}
        </g>

        {/* Bottom 3 Schedule & Registration Capsule Bars */}
        {activeBars.length > 0 ? (
          <g>
            {activeBars.map((bar, idx) => {
              const barY = barStackTopY + idx * (barHeight + barGap);
              const barX = form.showStudent
                ? Math.round(widthPt * bar.ratioX)
                : cx - Math.min(220, (safeW - 20) / 2);
              const barW = form.showStudent
                ? safeRight - barX
                : Math.min(440, safeW - 20);
              const textLeftInset = bar.hasDot ? 52 : 20;
              const textRightInset = 20;
              const availableTextW = Math.max(80, barW - textLeftInset - textRightInset);
              const barFontSize = fitFontSize(bar.text, availableTextW, 14.2, 9.8, 0.045);
              const textCenterX = barX + textLeftInset + availableTextW / 2;

              return (
                <g key={bar.id}>
                  <rect
                    x={barX}
                    y={barY}
                    width={barW}
                    height={barHeight}
                    rx={barHeight / 2}
                    fill={palette.barFill}
                    stroke={palette.barStroke}
                    strokeWidth={palette.barStroke === 'none' ? 0 : 1.8}
                  />
                  {bar.hasDot ? (
                    <circle
                      cx={barX + 28}
                      cy={barY + barHeight / 2}
                      r={13.5}
                      fill={palette.barDotFill}
                      stroke={palette.barDotStroke}
                      strokeWidth={palette.barDotStroke === 'none' ? 0 : 1.5}
                    />
                  ) : null}
                  <text
                    x={textCenterX}
                    y={barY + barHeight / 2 + 0.5}
                    fill={palette.barText}
                    fontFamily={palette.bodyFont}
                    fontSize={Number(barFontSize.toFixed(2))}
                    fontWeight={700}
                    letterSpacing={0.45}
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {bar.text}
                  </text>
                </g>
              );
            })}
          </g>
        ) : null}

        {/* Bottom-right smiling star accent perched cleanly near the last capsule */}
        {form.showDecorations ? (
          <SmilingStar
            x={bottomStarX}
            y={bottomStarY}
            scale={1.04}
            rotate={-8}
            fill={palette.starFill}
            stroke={palette.starStroke}
            faceColor={palette.starFace}
          />
        ) : null}

        {/* Conditional Free-Tier Centered Footer Watermark (Ink Saver + Free Tier ONLY) */}
        {showFreeWatermark ? (
          <text
            x={cx}
            y={heightPt - 16}
            fill="#999999"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
