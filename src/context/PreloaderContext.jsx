import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import rjLogo from '../assets/rj-logo.png';

const PreloaderContext = createContext(null);

// Assets the first screen actually needs. The loader preloads these and
// counts each one as it arrives, so progress follows the user's real
// connection speed: fast wifi finishes in a few hundred ms, a slow
// connection waits for the photos to really arrive. The crest is the same
// bundled file BrandLogo renders (shared browser cache — no double
// download); the photos are the home page's hero and featured images.
const CRITICAL_ASSETS = [
  { type: 'image', src: rjLogo },
  { type: 'image', src: '/images/maps/rj-maps-building-exterior.jpg' },
  { type: 'image', src: '/images/maps/rj-maps-stage-event.jpg' },
  { type: 'fonts' }
];

export function PreloaderProvider({ children }) {
  // Detect prefers-reduced-motion
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setIsReducedMotion(mediaQuery.matches);
      const listener = (e) => setIsReducedMotion(e.matches);
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, []);

  // Preloader phases:
  // 'intro-enter'    : Logo enters (opacity 0 -> 1, scale 0.75 -> 1.05, rotate -8deg -> 0deg)
  // 'intro-settle'   : Logo settles into scale 1.0, 0deg
  // 'loading'        : Logo at center with subtle breathing, progress 00% -> 100%
  // 'anticipation'   : 100% reached, logo slightly enlarges (pushback prep), text fades
  // 'traveling'      : Logo travels toward header with spring overshoot, curtain lifts, hero reveals
  // 'settled'        : Logo docked in header, homepage fully interactive
  const [phase, setPhase] = useState('intro-enter');
  const [progress, setProgress] = useState(0);

  // Staggered reveal flags
  const [headerRevealed, setHeaderRevealed] = useState(false);
  const [heroImageRevealed, setHeroImageRevealed] = useState(false);
  const [heroTextRevealed, setHeroTextRevealed] = useState(false);

  // Exact target rectangle of the logo slot in Header
  const [targetRect, setTargetRect] = useState(null);

  const registerTargetSlot = useCallback((rect) => {
    if (rect) {
      setTargetRect({
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height
      });
    }
  }, []);

  // Choreographed Cinematic Loading Sequence — driven by real loading.
  // The progress bar follows the user's actual connection: we preload the
  // first screen's assets in parallel with the intro and count each one as
  // it lands. Progress is the slower of (a) real asset arrivals and (b) a
  // short minimum time, so a fast connection finishes in ~650ms like
  // before, while a slow one waits for the downloads instead of faking it
  // with a timer. A hard cap guarantees the site always opens.
  useEffect(() => {
    // Repeat visits skip the intro entirely — the splash plays once per
    // browser session, then the site opens straight onto the page.
    let seenBefore = false;
    try {
      seenBefore = window.sessionStorage.getItem('rj-preloader-seen') === '1';
    } catch (e) {
      seenBefore = false;
    }
    const markSeen = () => {
      try {
        window.sessionStorage.setItem('rj-preloader-seen', '1');
      } catch (e) {
        /* storage unavailable — the intro simply replays next load */
      }
    };

    if (seenBefore) {
      setPhase('settled');
      setHeaderRevealed(true);
      setHeroImageRevealed(true);
      setHeroTextRevealed(true);
      return;
    }

    if (isReducedMotion) {
      // Reduced motion: instant reveal
      const timer = setTimeout(() => {
        setPhase('settled');
        setHeaderRevealed(true);
        setHeroImageRevealed(true);
        setHeroTextRevealed(true);
        markSeen();
      }, 150);
      return () => clearTimeout(timer);
    }

    // Start preloading right away, in parallel with the intro animation,
    // and count each asset as it arrives (a failed asset counts as done,
    // so a missing file can never hang the loader).
    const totalAssets = CRITICAL_ASSETS.length;
    let loadedAssets = 0;
    let cancelled = false;
    const markLoaded = () => {
      if (!cancelled) loadedAssets += 1;
    };
    CRITICAL_ASSETS.forEach((asset) => {
      if (asset.type === 'fonts') {
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(markLoaded, markLoaded);
        } else {
          markLoaded();
        }
        return;
      }
      const img = new Image();
      img.onload = markLoaded;
      img.onerror = markLoaded;
      img.src = asset.src;
    });

    const minLoadingDuration = 650; // floor so the logo journey still reads
    const maxLoadingDuration = 8000; // hard cap — never trap the user
    const introEnterDuration = 320;
    const introSettleDuration = 180;

    let finished = false;
    const forceSettled = () => {
      if (finished) return;
      finished = true;
      setPhase('settled');
      setHeaderRevealed(true);
      setHeroImageRevealed(true);
      setHeroTextRevealed(true);
      markSeen();
    };

    // Safety fallback: ensure header and hero are revealed even if loading
    // stalls or the tab is in the background
    const safetyTimer = setTimeout(forceSettled, 10000);

    // Step 1: Transition from intro-enter to intro-settle
    const enterTimer = setTimeout(() => {
      setPhase('intro-settle');
    }, introEnterDuration);

    // Step 2: Transition from intro-settle to loading with real progress
    let progressTimer;
    const settleTimer = setTimeout(() => {
      setPhase('loading');

      const startTime = Date.now();
      const updateProgress = () => {
        if (cancelled || finished) return;
        const elapsed = Date.now() - startTime;
        const assetPct = Math.floor((loadedAssets / totalAssets) * 100);
        const timePct = Math.floor((elapsed / minLoadingDuration) * 100);
        // Progress follows the slower of real downloads and the minimum time
        const pct = Math.min(100, assetPct, timePct);
        setProgress(pct);

        const assetsDone = loadedAssets >= totalAssets;
        const minTimeDone = elapsed >= minLoadingDuration;
        if ((assetsDone && minTimeDone) || elapsed >= maxLoadingDuration) {
          // Step 3: Brief hold at 100%, then anticipation / pushback prep
          setProgress(100);
          setTimeout(() => {
            setPhase('anticipation');

            // Step 4: Traveling toward header with spring overshoot + curtain lift
            setTimeout(() => {
              setPhase('traveling');
              // Simultaneously reveal hero image underneath
              setHeroImageRevealed(true);

              // Staggered header navigation appearance
              setTimeout(() => {
                setHeaderRevealed(true);
              }, 220);

              // Step 5: Settle into exact header logo position
              setTimeout(() => {
                setPhase('settled');
                markSeen();

                // Step 6: Hero typography & action buttons reveal
                setTimeout(() => {
                  setHeroTextRevealed(true);
                }, 100);

              }, 600); // 600ms travel & spring overshoot duration

            }, 180); // 180ms anticipation enlargement duration

          }, 100); // 100ms hold at 100%
        } else {
          progressTimer = requestAnimationFrame(updateProgress);
        }
      };

      progressTimer = requestAnimationFrame(updateProgress);
    }, introEnterDuration + introSettleDuration);

    return () => {
      cancelled = true;
      clearTimeout(safetyTimer);
      clearTimeout(enterTimer);
      clearTimeout(settleTimer);
      if (progressTimer) cancelAnimationFrame(progressTimer);
    };
  }, [isReducedMotion]);

  return (
    <PreloaderContext.Provider
      value={{
        phase,
        progress,
        isReducedMotion,
        headerRevealed,
        heroImageRevealed,
        heroTextRevealed,
        targetRect,
        registerTargetSlot,
        isSettled: phase === 'settled'
      }}
    >
      {children}
    </PreloaderContext.Provider>
  );
}

export function usePreloader() {
  const context = useContext(PreloaderContext);
  if (!context) {
    throw new Error('usePreloader must be used within a PreloaderProvider');
  }
  return context;
}
