import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ variant?: 'compact' | 'full' }> = ({
  variant = 'full',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'compact') return null;
    return (
      <div className="rounded-xl border-2 border-[#191919] bg-[#D4F85A] px-4 py-3 text-xs font-bold text-[#191919]">
        aana. is installed on your device and ready for offline reading.
      </div>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="nb-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D4F85A] px-4 py-2 text-sm font-bold text-[#191919] whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4" />
        <span>Install aana. App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="nb-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#BAE6FD] px-4 py-2 text-sm font-bold text-[#191919] whitespace-nowrap shrink-0"
        >
          <Smartphone className="h-4 w-4" />
          <span>Install on iPhone / iPad</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
            <div className="nb-card w-full max-w-sm rounded-2xl bg-[#F8F7F2] p-6 text-[#191919] dark:bg-[#242424] dark:text-[#F8F7F2]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold">Install on iOS Safari</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close installation guide"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#191919] bg-white text-[#191919]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ol className="mt-4 space-y-2 text-sm leading-relaxed">
                <li>1. Tap the <strong>Share</strong> icon in Safari’s bottom or top bar.</li>
                <li>2. Scroll down and select <strong>Add to Home Screen</strong>.</li>
                <li>3. Tap <strong>Add</strong> to keep aana. ready offline.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="nb-btn mt-5 w-full min-h-[44px] rounded-xl bg-[#D4F85A] font-bold text-sm text-[#191919]"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  if (variant === 'compact') return null;

  return (
    <div className="rounded-xl border-2 border-[#191919]/20 bg-[#F8F7F2] px-4 py-3 text-xs font-medium text-[#191919]/80 dark:border-[#404040] dark:bg-[#1E1E1E] dark:text-[#F8F7F2]/80">
      To install aana. as an app, open your browser menu and choose <strong>Install app</strong> or <strong>Add to Home Screen</strong>.
    </div>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 left-4 z-40 flex items-center gap-2 rounded-xl border-2 border-[#191919] bg-[#FFB99A] px-3 py-2 text-xs font-bold text-[#191919] shadow-[3px_3px_0px_#191919] md:bottom-5"
    >
      <WifiOff className="h-3.5 w-3.5" />
      <span>Offline Mode — All facts stay readable</span>
    </div>
  );
};
