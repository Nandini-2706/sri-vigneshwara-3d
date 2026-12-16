import { useState, useEffect } from 'react';
import { X, Copy, Check, Sparkles } from 'lucide-react';

interface CustomIdeaModalProps {
  open: boolean;
  presetItem?: string;
  onClose: () => void;
}

export function CustomIdeaModal({ open, presetItem, onClose }: CustomIdeaModalProps) {
  const [name, setName] = useState('');
  const [itemType, setItemType] = useState(presetItem || 'Custom Idea (From My Mind)');
  const [outputMode, setOutputMode] = useState<'2D Picture + 3D Print' | '2D Picture First'>(
    '2D Picture + 3D Print'
  );
  const [ideaDetails, setIdeaDetails] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (presetItem) {
      setItemType(presetItem);
    } else {
      setItemType('Custom Idea (From My Mind)');
    }
    setCopied(false);
  }, [presetItem, open]);

  if (!open) return null;

  const summaryText = `Hello Sri Vigneshwara 3D!
Name: ${name || 'Customer'}
Requested Item: ${itemType}
Preferred Format: ${outputMode}
What's in my mind / Details: ${ideaDetails || 'I would like to discuss a custom design.'}
Contact: +91 8074 903 170 | SriVigneshwara3d@gmail.com`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Custom 3D Idea Request"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
          aria-label="Close custom idea modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Sri Vigneshwara 3D · Custom Request</span>
        </div>

        <h3 className="font-display mt-3 text-xl font-bold text-stone-900">
          Bring Whatever Is In Your Brain
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-stone-600">
          Describe your wish below and send it to us on WhatsApp (+91 8074 903 170) or email
          (SriVigneshwara3d@gmail.com) for your 2D concept picture and 3D creation.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Karthik"
              className="mt-1.5 w-full rounded-xl border border-stone-200 bg-[#faf9f6] px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700">
              Item or Creation Type
            </label>
            <input
              type="text"
              value={itemType}
              onChange={(e) => setItemType(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-stone-200 bg-[#faf9f6] px-3.5 py-2.5 text-sm text-stone-900 focus:border-stone-400 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700">
              How Would You Like to Start?
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {(['2D Picture + 3D Print', '2D Picture First'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setOutputMode(mode)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    outputMode === mode
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700">
              Describe Your Idea / Size / Customization
            </label>
            <textarea
              rows={3}
              value={ideaDetails}
              onChange={(e) => setIdeaDetails(e.target.value)}
              placeholder="Tell us what you imagine — e.g., Krishna wall mount, black-frame lithophane, OG idol with sword, custom name plate..."
              className="mt-1.5 w-full rounded-xl border border-stone-200 bg-[#faf9f6] px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-stone-200 px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-stone-800"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-amber-300" />
                <span>Copied Request Summary!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Request Details</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
