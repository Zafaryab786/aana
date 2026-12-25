import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import type { CardTone, FinancialFact, IllustrationKey } from '../types/financial';

interface ShareModalProps {
  fact: FinancialFact | null;
  onClose: () => void;
}

type ShareFormat = 'square' | 'story';

const TONE_HEX: Record<CardTone, string> = {
  lime: '#D4F85A',
  lavender: '#C4B5FD',
  peach: '#FFB99A',
  sky: '#BAE6FD',
  cream: '#F8F7F2',
  white: '#FFFFFF',
};

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawCanvasMotif(
  ctx: CanvasRenderingContext2D,
  kind: IllustrationKey,
  cx: number,
  cy: number,
  size: number,
  accentHex: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#191919';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Badge circle backdrop
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.48, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (kind === 'coins' || kind === 'history') {
    ctx.fillStyle = '#D4F85A';
    ctx.beginPath();
    ctx.arc(-8, 8, size * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentHex === '#D4F85A' ? '#FFB99A' : accentHex;
    ctx.beginPath();
    ctx.arc(12, -10, size * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'compound') {
    ctx.beginPath();
    ctx.moveTo(-size * 0.25, size * 0.18);
    ctx.quadraticCurveTo(0, size * 0.12, size * 0.24, -size * 0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.1, -size * 0.2);
    ctx.lineTo(size * 0.24, -size * 0.2);
    ctx.lineTo(size * 0.24, -size * 0.06);
    ctx.stroke();
  } else if (kind === 'clock') {
    ctx.fillStyle = '#BAE6FD';
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.14);
    ctx.lineTo(0, 0);
    ctx.lineTo(size * 0.12, size * 0.08);
    ctx.stroke();
  } else if (kind === 'shield' || kind === 'risk') {
    ctx.fillStyle = '#FFB99A';
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.26);
    ctx.lineTo(size * 0.22, -size * 0.14);
    ctx.lineTo(0, size * 0.26);
    ctx.lineTo(-size * 0.22, -size * 0.14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.roundRect(-size * 0.22, -size * 0.22, size * 0.44, size * 0.44, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#191919';
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function renderShareCanvas(
  canvas: HTMLCanvasElement,
  fact: FinancialFact,
  format: ShareFormat
) {
  const width = 1080;
  const height = format === 'square' ? 1080 : 1920;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const category = CATEGORY_MAP[fact.category];
  const cardBg = TONE_HEX[fact.tone] === '#FFFFFF' ? '#F8F7F2' : TONE_HEX[fact.tone];

  // Outer backdrop
  ctx.fillStyle = '#191919';
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative grid dots in backdrop
  ctx.fillStyle = 'rgba(248, 247, 242, 0.09)';
  for (let gx = 40; gx < width; gx += 48) {
    for (let gy = 40; gy < height; gy += 48) {
      ctx.beginPath();
      ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const pad = format === 'square' ? 68 : 72;
  const topY = format === 'square' ? 68 : 130;
  const cardW = width - pad * 2;
  const cardH = format === 'square' ? height - pad * 2 : height - 260;

  // Neo-Brutalist offset shadow
  ctx.fillStyle = '#D4F85A';
  ctx.beginPath();
  ctx.roundRect(pad + 16, topY + 16, cardW, cardH, 40);
  ctx.fill();

  // Main Card
  ctx.fillStyle = cardBg;
  ctx.strokeStyle = '#191919';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(pad, topY, cardW, cardH, 40);
  ctx.fill();
  ctx.stroke();

  const innerX = pad + 64;
  const innerW = cardW - 128;

  // Header row inside card: wordmark + category
  ctx.fillStyle = '#191919';
  ctx.font = '700 44px "Space Grotesk", sans-serif';
  ctx.fillText('aana.', innerX, topY + 86);

  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(25, 25, 25, 0.72)';
  ctx.fillText(`${category.name}`, innerX, topY + 132);

  // Motif icon top-right
  drawCanvasMotif(
    ctx,
    fact.illustration,
    pad + cardW - 115,
    topY + 106,
    120,
    category.accentHex
  );

  // Divider line
  ctx.strokeStyle = 'rgba(25, 25, 25, 0.18)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(innerX, topY + 172);
  ctx.lineTo(innerX + innerW, topY + 172);
  ctx.stroke();

  // Headline
  let cursorY = format === 'square' ? topY + 250 : topY + 290;
  ctx.fillStyle = '#191919';
  ctx.font = `700 ${format === 'square' ? 46 : 56}px "Space Grotesk", sans-serif`;
  const titleLines = wrapLines(ctx, fact.title, innerW);
  for (const line of titleLines.slice(0, 3)) {
    ctx.fillText(line, innerX, cursorY);
    cursorY += format === 'square' ? 58 : 70;
  }

  // Highlighted Figure box
  cursorY += 20;
  const figBoxH = format === 'square' ? 140 : 175;
  ctx.fillStyle = '#191919';
  ctx.beginPath();
  ctx.roundRect(innerX, cursorY, innerW, figBoxH, 24);
  ctx.fill();

  ctx.fillStyle = '#D4F85A';
  let figFontSize = format === 'square' ? 68 : 78;
  ctx.font = `700 ${figFontSize}px "Space Grotesk", sans-serif`;
  while (ctx.measureText(fact.highlightedFigure).width > innerW - 64 && figFontSize > 32) {
    figFontSize -= 4;
    ctx.font = `700 ${figFontSize}px "Space Grotesk", sans-serif`;
  }
  ctx.fillText(
    fact.highlightedFigure,
    innerX + 34,
    cursorY + figBoxH / 2 + figFontSize * 0.34
  );

  cursorY += figBoxH + (format === 'square' ? 54 : 74);

  // Description
  ctx.fillStyle = '#191919';
  ctx.font = `600 ${format === 'square' ? 32 : 38}px "Plus Jakarta Sans", sans-serif`;
  const descLines = wrapLines(ctx, fact.description, innerW);
  for (const line of descLines.slice(0, format === 'square' ? 5 : 7)) {
    ctx.fillText(line, innerX, cursorY);
    cursorY += format === 'square' ? 44 : 54;
  }

  // Extra explanation on vertical story
  if (format === 'story') {
    cursorY += 28;
    ctx.fillStyle = 'rgba(25, 25, 25, 0.8)';
    ctx.font = '500 30px "Plus Jakarta Sans", sans-serif';
    const supportLines = wrapLines(ctx, fact.supportingExplanation, innerW);
    for (const line of supportLines.slice(0, 6)) {
      ctx.fillText(line, innerX, cursorY);
      cursorY += 44;
    }
  }

  // Footer attribution inside card
  const footerY = topY + cardH - 54;
  ctx.strokeStyle = 'rgba(25, 25, 25, 0.18)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(innerX, footerY - 56);
  ctx.lineTo(innerX + innerW, footerY - 56);
  ctx.stroke();

  ctx.fillStyle = 'rgba(25, 25, 25, 0.78)';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  const footerMeta = `${fact.sourceName} · ${fact.dateVerified}`;
  ctx.fillText(footerMeta.slice(0, 58), innerX, footerY - 12);

  ctx.fillStyle = '#191919';
  ctx.font = '700 22px "Space Grotesk", sans-serif';
  ctx.fillText('Small change. Big thinking.', innerX, footerY + 20);
}

export const ShareModal: React.FC<ShareModalProps> = ({ fact, onClose }) => {
  const [format, setFormat] = useState<ShareFormat>('square');
  const [copied, setCopied] = useState(false);
  const [sharingStatus, setSharingStatus] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const shareText = useMemo(() => {
    if (!fact) return '';
    return `${fact.title} — ${fact.highlightedFigure}\n\n${fact.description}\n\nSource: ${fact.sourceName}\nvia aana. (Small change. Big thinking.)`;
  }, [fact]);

  useEffect(() => {
    if (!fact || !canvasRef.current) return;
    renderShareCanvas(canvasRef.current, fact, format);
  }, [fact, format]);

  if (!fact) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `aana-${fact.id}-${format}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 'image/png');
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setSharingStatus('Unable to copy automatically.');
    }
  };

  const handleNativeShare = async () => {
    if (!navigator.share) {
      await handleCopyText();
      return;
    }

    const canvas = canvasRef.current;
    try {
      if (canvas && navigator.canShare) {
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), 'image/png')
        );
        if (blob) {
          const file = new File([blob], `aana-${fact.id}-${format}.png`, {
            type: 'image/png',
          });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: fact.title,
              text: shareText,
              files: [file],
            });
            return;
          }
        }
      }
      await navigator.share({
        title: fact.title,
        text: shareText,
      });
    } catch {
      // User cancelled native share sheet
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Share financial fact"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
    >
      <div className="nb-card flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-[#F8F7F2] text-[#191919] dark:bg-[#232323] dark:text-[#F8F7F2] sm:rounded-3xl">
        <div className="flex items-center justify-between border-b-2 border-[#191919]/15 px-5 py-4 dark:border-white/15">
          <div>
            <h2 className="font-display text-lg font-bold">Share this fact</h2>
            <p className="text-xs font-medium opacity-70">
              Generate a Neo-Brutalist card or copy as text
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share modal"
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#191919] bg-white text-[#191919] hover:bg-[#FFB99A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Format Switcher */}
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setFormat('square')}
              className={`min-h-[40px] rounded-xl border-2 border-[#191919] px-4 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                format === 'square'
                  ? 'bg-[#D4F85A] text-[#191919]'
                  : 'bg-white text-[#191919] dark:bg-[#191919] dark:text-[#F8F7F2]'
              }`}
            >
              Square (1080 × 1080)
            </button>
            <button
              type="button"
              onClick={() => setFormat('story')}
              className={`min-h-[40px] rounded-xl border-2 border-[#191919] px-4 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                format === 'story'
                  ? 'bg-[#D4F85A] text-[#191919]'
                  : 'bg-white text-[#191919] dark:bg-[#191919] dark:text-[#F8F7F2]'
              }`}
            >
              Story (1080 × 1920)
            </button>
          </div>

          {/* Live Canvas Preview */}
          <div className="flex justify-center">
            <canvas
              ref={canvasRef}
              className={`rounded-2xl border-2 border-[#191919] shadow-[4px_4px_0px_#191919] ${
                format === 'square' ? 'h-64 w-64 sm:h-72 sm:w-72' : 'h-80 w-auto sm:h-96'
              }`}
            />
          </div>

          {sharingStatus && (
            <p className="text-center text-xs font-semibold text-[#191919] dark:text-[#F8F7F2]">
              {sharingStatus}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 gap-2.5 border-t-2 border-[#191919]/15 bg-white/70 p-4 dark:border-white/15 dark:bg-[#1C1C1C] sm:grid-cols-3">
          <button
            type="button"
            onClick={handleDownload}
            className="nb-btn flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D4F85A] px-3 text-xs font-bold text-[#191919] whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            <span>Download PNG</span>
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className="nb-btn flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C4B5FD] px-3 text-xs font-bold text-[#191919] whitespace-nowrap"
          >
            <Share2 className="h-4 w-4" />
            <span>Share Card</span>
          </button>

          <button
            type="button"
            onClick={handleCopyText}
            className="nb-btn flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F8F7F2] px-3 text-xs font-bold text-[#191919] whitespace-nowrap"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copied!' : 'Copy Text'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
