import { useRef } from 'react';
import { ImagePlus, Trash2, Contrast } from 'lucide-react';

export type AttachedImagePosition = 'above' | 'below' | 'inside';

interface AttachedImageControlProps {
  imageUrl: string | null;
  imageName: string | null;
  position: AttachedImagePosition;
  scrim: boolean;
  onUploadImage: (file: File) => void;
  onRemoveImage: () => void;
  onChangePosition: (pos: AttachedImagePosition) => void;
  onToggleScrim: (enabled: boolean) => void;
}

const POSITION_OPTIONS: Array<{ value: AttachedImagePosition; label: string }> = [
  { value: 'above', label: 'ছবির উপরে লেখা' },
  { value: 'below', label: 'ছবির নিচে লেখা' },
  { value: 'inside', label: 'ছবির ভেতরে লেখা' },
];

export function AttachedImageControl({
  imageUrl,
  imageName,
  position,
  scrim,
  onUploadImage,
  onRemoveImage,
  onChangePosition,
  onToggleScrim,
}: AttachedImageControlProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <section className="space-y-2.5 p-3 rounded-2xl bg-[#F4F9F9] border border-[#157A7A]/12">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-[#157A7A]">সংযুক্ত ছবি</h3>
          <p className="text-[11px] text-[#0F2929]/55 mt-0.5">
            ব্যাকগ্রাউন্ড নয় — লেখার সাথে আলাদা ফ্রেমে বসবে
          </p>
        </div>
        {imageUrl && (
          <button
            type="button"
            onClick={onRemoveImage}
            aria-label="সংযুক্ত ছবি সরান"
            className="h-7 px-2.5 rounded-lg text-[11px] font-semibold text-red-600 hover:bg-red-50 border border-red-200/80 flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3 h-3" />
            ছবি সরান
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file && file.type.startsWith('image/')) {
            onUploadImage(file);
          }
          e.target.value = '';
        }}
      />

      {!imageUrl ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full h-11 rounded-xl bg-[#FFFFFF] hover:bg-[#157A7A]/8 border border-dashed border-[#157A7A]/35 text-xs font-semibold text-[#157A7A] flex items-center justify-center gap-2 transition-colors"
        >
          <ImagePlus className="w-4 h-4 text-[#157A7A]" />
          ছবি সংযুক্ত করুন
        </button>
      ) : (
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#FFFFFF] border border-[#157A7A]/15">
            <div className="w-12 h-12 rounded-lg bg-[#F4F9F9] border border-[#157A7A]/10 overflow-hidden flex items-center justify-center shrink-0">
              <img
                src={imageUrl}
                alt={imageName || 'সংযুক্ত ছবি'}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[#0F2929] truncate">
                {imageName || 'সংযুক্ত ছবি'}
              </p>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="text-[11px] font-semibold text-[#157A7A] hover:underline mt-0.5"
              >
                অন্য ছবি বাছাই করুন
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-[#0F2929]/70 block">
              ছবির সাথে লেখার অবস্থান
            </span>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#FFFFFF] border border-[#157A7A]/12">
              {POSITION_OPTIONS.map((opt) => {
                const active = position === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangePosition(opt.value)}
                    className={`h-9 px-1.5 rounded-lg text-[11px] leading-tight transition-colors ${
                      active
                        ? 'bg-[#157A7A] text-[#FFFFFF] font-bold shadow-2xs'
                        : 'text-[#0F2929]/75 hover:text-[#157A7A] hover:bg-[#157A7A]/8 font-medium'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {position === 'inside' && (
            <button
              type="button"
              aria-pressed={scrim}
              onClick={() => onToggleScrim(!scrim)}
              className={`w-full h-9 px-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-colors ${
                scrim
                  ? 'bg-[#157A7A]/12 border-[#157A7A]/35 text-[#157A7A]'
                  : 'bg-[#FFFFFF] border-[#157A7A]/15 text-[#0F2929]/70 hover:text-[#157A7A]'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Contrast className="w-3.5 h-3.5" />
                টেক্সট পড়ার সুবিধায় হালকা শেড
              </span>
              <span className="text-[11px] font-bold">
                {scrim ? 'চালু' : 'বন্ধ'}
              </span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
