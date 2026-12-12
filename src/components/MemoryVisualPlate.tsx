import { useRef } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { MemorySlide } from '../types/memory';

interface MemoryVisualPlateProps {
  memory: MemorySlide;
  customImage?: string;
  onUploadPhoto: (memoryId: string, dataUrl: string) => void;
  onRemovePhoto: (memoryId: string) => void;
}

const CHAPTER_IMAGE_MAP: Partial<Record<MemorySlide['chapterId'], string>> = {
  'chapter-3': '/src/assets/images/chapter_music_vinyl_1797067766571.jpg',
  'chapter-5': '/src/assets/images/chapter_emerald_ring_1797067765422.jpg',
  'chapter-6': '/src/assets/images/chapter_pillow_haven_1797067766554.jpg',
  'chapter-7': '/src/assets/images/corner_annabelle_gothic_1797067766043.jpg',
};

export function MemoryVisualPlate({
  memory,
  customImage,
  onUploadPhoto,
  onRemovePhoto,
}: MemoryVisualPlateProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPhoto(memory.id, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Use user-added photo first, else bespoke chapter art on key thematic slides, else custom SVG editorial plate
  const chapterHeroImg =
    memory.imagePath ||
    (memory.slideNumber % 2 === 1 ? CHAPTER_IMAGE_MAP[memory.chapterId] : undefined) ||
    (memory.chapterId === 'chapter-1' && memory.slideNumber === 1
      ? '/src/assets/images/hero_emerald_universe_1797067765296.jpg'
      : undefined) ||
    (memory.chapterId === 'chapter-4' && memory.isSpecialMilestone
      ? '/src/assets/images/hero_emerald_universe_1797067765296.jpg'
      : undefined);

  const displayImage = customImage || chapterHeroImg;

  return (
    <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0B0F0D] sm:min-h-[360px]">
      {displayImage ? (
        <div className="relative h-full min-h-[260px] w-full flex-1 sm:min-h-[360px]">
          <img
            src={displayImage}
            alt={
              customImage
                ? `Personal photograph added for ${memory.title}`
                : `Editorial artwork for ${memory.title}`
            }
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070908]/90 via-[#070908]/25 to-transparent" />
        </div>
      ) : (
        <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1410] via-[#111513] to-[#070908] p-6 text-center">
          {/* Subtle bespoke SVG editorial motif */}
          <EditorialMotifSVG motif={memory.visualMotif} slideNumber={memory.slideNumber} />
          <p className="mt-5 font-serif text-xl italic text-[#EAE7DF]">
            {memory.emotionalTone}
          </p>
          <p className="mt-1 text-xs tracking-widest uppercase text-[#9CA6A0]">
            Add your own private photograph here
          </p>
        </div>
      )}

      {/* Bottom caption & private photo slot actions */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/10 bg-[#0A0D0B]/90 px-4 py-2.5 backdrop-blur-sm">
        <span className="truncate font-mono text-xs text-[#9CA6A0] tabular-nums">
          Plate {String(memory.slideNumber).padStart(3, '0')} · {memory.category}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label={`Upload photograph for ${memory.title}`}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-[#EAE7DF] transition-colors hover:border-emerald-400/60 hover:bg-emerald-950/60"
          >
            <ImagePlus className="h-3.5 w-3.5 text-emerald-400" />
            <span>{customImage ? 'Replace Photo' : 'Add Photo'}</span>
          </button>
          {customImage && (
            <button
              type="button"
              onClick={() => onRemovePhoto(memory.id)}
              title="Remove custom photograph"
              aria-label="Remove custom photograph"
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#9CA6A0] transition-colors hover:border-red-400/40 hover:text-red-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function EditorialMotifSVG({
  motif,
  slideNumber,
}: {
  motif: MemorySlide['visualMotif'];
  slideNumber: number;
}) {
  if (motif === 'ring-facet') {
    return (
      <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none" aria-hidden="true">
        <circle cx="60" cy="68" r="30" stroke="#D4AF37" strokeWidth="1.6" strokeOpacity="0.7" />
        <polygon
          points="60,20 76,34 68,52 52,52 44,34"
          stroke="#10B981"
          strokeWidth="1.8"
          fill="rgba(16,185,129,0.16)"
        />
        <line x1="60" y1="20" x2="60" y2="52" stroke="#6EE7B7" strokeWidth="0.9" strokeOpacity="0.6" />
      </svg>
    );
  }

  if (motif === 'pillow-cloud') {
    return (
      <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none" aria-hidden="true">
        <rect
          x="18"
          y="38"
          width="84"
          height="46"
          rx="16"
          stroke="#6EE7B7"
          strokeWidth="1.6"
          fill="rgba(16,185,129,0.09)"
        />
        <path
          d="M28 48 C45 55, 75 55, 92 48"
          stroke="#D4AF37"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        <circle cx="94" cy="30" r="2.2" fill="#D4AF37" fillOpacity="0.75" />
      </svg>
    );
  }

  if (motif === 'vinyl-wave') {
    return (
      <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="40" stroke="#9CA6A0" strokeWidth="1.3" strokeOpacity="0.45" />
        <circle cx="60" cy="60" r="28" stroke="#10B981" strokeWidth="1.4" strokeOpacity="0.65" />
        <circle cx="60" cy="60" r="14" stroke="#D4AF37" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="3" fill="#F4F1EA" />
      </svg>
    );
  }

  if (motif === 'annabelle-frame') {
    return (
      <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none" aria-hidden="true">
        <rect
          x="30"
          y="18"
          width="60"
          height="84"
          rx="30"
          stroke="#9CA6A0"
          strokeWidth="1.4"
          strokeOpacity="0.6"
        />
        <rect
          x="38"
          y="26"
          width="44"
          height="68"
          rx="22"
          stroke="#10B981"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <path d="M60 44 L64 56 L60 68 L56 56 Z" fill="#D4AF37" fillOpacity="0.65" />
      </svg>
    );
  }

  if (motif === 'milestone-seal') {
    return (
      <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="38" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="60" cy="60" r="28" stroke="#10B981" strokeWidth="1.6" />
        <path
          d="M60 72 C60 72 45 62 45 51 C45 46 49 42 54 42 C57 42 59 44 60 46 C61 44 63 42 66 42 C71 42 75 46 75 51 C75 62 60 72 60 72 Z"
          stroke="#10B981"
          strokeWidth="1.6"
          fill="rgba(16,185,129,0.16)"
        />
      </svg>
    );
  }

  const rotation = (slideNumber * 23) % 360;
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-28 w-28"
      fill="none"
      aria-hidden="true"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <circle cx="60" cy="60" r="36" stroke="#10B981" strokeWidth="1.2" strokeOpacity="0.45" />
      <line x1="25" y1="60" x2="95" y2="60" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="60" y1="25" x2="60" y2="95" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.4" />
      <circle cx="60" cy="36" r="2.8" fill="#10B981" />
      <circle cx="84" cy="60" r="2.2" fill="#D4AF37" />
      <circle cx="42" cy="78" r="2.5" fill="#F4F1EA" fillOpacity="0.7" />
    </svg>
  );
}
