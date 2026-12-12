import { useState } from 'react';
import { CheckCircle2, FileText, RotateCcw, Upload, X } from 'lucide-react';
import { MemorySlide } from '../types/memory';
import { validateMemories } from '../data/memories';

interface CuratorStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  memories: MemorySlide[];
  onAppendParsedMemories: (newSlides: MemorySlide[]) => void;
  onResetAllEdits: () => void;
  onReplayIntro: () => void;
}

interface ParsedChatSummary {
  fileName: string;
  totalLines: number;
  uniqueDates: string[];
  sampleHighlights: Array<{ date: string; snippet: string }>;
}

export function CuratorStudioModal({
  isOpen,
  onClose,
  memories,
  onAppendParsedMemories,
  onResetAllEdits,
  onReplayIntro,
}: CuratorStudioModalProps) {
  const [parsedSummary, setParsedSummary] = useState<ParsedChatSummary | null>(null);
  const [importStatus, setImportStatus] = useState<string>('');

  if (!isOpen) return null;

  const report = validateMemories(memories);

  const handleChatFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
      // Match standard WhatsApp export timestamps like "03/09/26, 21:14 - ..." or "[14/10/2026, ...]"
      const dateRegex = /^\[?(\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}),\s+\d{1,2}:\d{2}/;
      const dateSet = new Set<string>();
      const highlights: Array<{ date: string; snippet: string }> = [];

      for (const line of lines) {
        const match = line.match(dateRegex);
        if (match) {
          const dateStr = match[1];
          dateSet.add(dateStr);
          if (highlights.length < 8 && line.length > 35 && !line.includes('Media omitted')) {
            const msgPart = line.split(' - ').slice(1).join(' - ') || line;
            highlights.push({
              date: dateStr,
              snippet: msgPart.slice(0, 140),
            });
          }
        }
      }

      setParsedSummary({
        fileName: file.name,
        totalLines: lines.length,
        uniqueDates: Array.from(dateSet),
        sampleHighlights: highlights,
      });
      setImportStatus(
        `Scanned ${lines.length.toLocaleString()} lines locally in your browser. Nothing was uploaded to any server.`
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCreateSlideFromImport = () => {
    if (!parsedSummary || parsedSummary.uniqueDates.length === 0) return;
    const nextNum = memories.length + 1;
    const dateSpan = `${parsedSummary.uniqueDates[0]} — ${
      parsedSummary.uniqueDates[parsedSummary.uniqueDates.length - 1]
    }`;

    const story = `Across ${parsedSummary.totalLines.toLocaleString()} private lines imported locally from ${parsedSummary.fileName}, our conversations spanned ${parsedSummary.uniqueDates.length} distinct days between ${dateSpan}. Looking at the sheer rhythm of how often we checked in, teased each other, shared music, and checked on each other’s evenings reminds me that no single milestone date holds our whole story by itself. Every single ordinary reply tucked inside those days helped turn two people talking across screens into something warm, steady, and completely irreplaceable. This page holds space for every quiet message from that archive that never needed an audience to feel precious.`;

    const newSlide: MemorySlide = {
      id: `mem-custom-${Date.now()}`,
      slideNumber: nextNum,
      chapterId: 'chapter-9',
      title: 'The Quiet Rhythm Across Our Chat Archive',
      date: dateSpan,
      dateVerified: true,
      category: 'Little Things',
      emotionalTone: 'Personal Archive',
      quoteReference: `${parsedSummary.uniqueDates.length} conversation days remembered privately`,
      visualMotif: 'constellation',
      story,
      wordCount: story.trim().split(/\s+/).filter(Boolean).length,
    };

    onAppendParsedMemories([newSlide]);
    setImportStatus(`Added Slide #${nextNum} to Chapter 9 from your local WhatsApp summary.`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Private Curator Studio"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-2xl border border-white/10 bg-[#0C100E] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#F4F1EA]">
              Private Curator Studio
            </h2>
            <p className="text-xs text-[#9CA6A0]">
              Everything here runs locally in your browser—private and unindexed.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close Curator Studio"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#9CA6A0] hover:text-[#F4F1EA]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-6 overflow-y-auto pr-1">
          {/* Programmatic Story Word-Count Validation */}
          <div className="rounded-xl border border-emerald-500/25 bg-[#111513] p-5">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <h3 className="text-sm font-medium">Archive Quality & Word Count Check</h3>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 border-t border-white/10 pt-4 text-center">
              <div>
                <p className="font-mono text-2xl font-semibold text-[#F4F1EA] tabular-nums">
                  {report.totalSlides}
                </p>
                <p className="text-xs text-[#9CA6A0]">Unique Slides</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-emerald-400 tabular-nums">
                  {report.passingSlides}/{report.totalSlides}
                </p>
                <p className="text-xs text-[#9CA6A0]">100+ Words Verified</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-[#D4AF37] tabular-nums">
                  {report.totalWords.toLocaleString()}
                </p>
                <p className="text-xs text-[#9CA6A0]">Total Story Words</p>
              </div>
            </div>
          </div>

          {/* Private Local WhatsApp Export Scanner */}
          <div className="rounded-xl border border-white/10 bg-[#111513] p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl text-[#F4F1EA]">
                  Private WhatsApp .txt Scanner
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#9CA6A0]">
                  Optionally load your{' '}
                  <span className="text-[#EAE7DF]">
                    WhatsApp Chat with Obsession (Timida).txt
                  </span>{' '}
                  locally in your browser to inspect dates without exposing the raw chat
                  publicly.
                </p>
              </div>
              <FileText className="h-5 w-5 shrink-0 text-emerald-400" />
            </div>

            <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-emerald-500/40 bg-emerald-950/20 px-4 py-4 text-xs font-medium text-[#EAE7DF] transition-colors hover:bg-emerald-950/40">
              <Upload className="h-4 w-4 text-emerald-400" />
              <span>Select .txt Chat Export (Stays on This Device)</span>
              <input
                type="file"
                accept=".txt,text/plain"
                onChange={handleChatFileUpload}
                className="hidden"
              />
            </label>

            {importStatus && (
              <p className="mt-3 text-xs text-emerald-300">{importStatus}</p>
            )}

            {parsedSummary && (
              <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-xs text-[#C9D0CB]">
                <p>
                  Found{' '}
                  <span className="font-mono text-[#F4F1EA]">
                    {parsedSummary.uniqueDates.length}
                  </span>{' '}
                  active chat dates across{' '}
                  <span className="font-mono text-[#F4F1EA]">
                    {parsedSummary.totalLines.toLocaleString()}
                  </span>{' '}
                  lines.
                </p>
                <button
                  type="button"
                  onClick={handleCreateSlideFromImport}
                  className="min-h-[38px] rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-[#F4F1EA] hover:bg-emerald-600"
                >
                  Add Summary Memory Slide
                </button>
              </div>
            )}
          </div>

          {/* Utility Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onReplayIntro();
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#EAE7DF] hover:bg-white/5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Opening Letters</span>
            </button>

            <button
              type="button"
              onClick={onResetAllEdits}
              className="min-h-[40px] rounded-lg border border-white/10 px-4 py-2 text-xs text-[#9CA6A0] hover:border-red-400/40 hover:text-red-300"
            >
              Reset Local Customizations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
