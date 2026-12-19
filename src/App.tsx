import { MotionConfig } from 'motion/react';
import { EmptyWallSlot } from './components/EmptyWallSlot';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WallTile } from './components/WallTile';
import { VIBE_APPS } from './data/apps';

const TARGET_MIN_SLOTS = 18;

function getSlotVisibilityClass(slotIndex: number): string {
  if (slotIndex < 6) return 'flex';
  if (slotIndex < 9) return 'hidden sm:flex';
  if (slotIndex < 12) return 'hidden md:flex';
  if (slotIndex < 15) return 'hidden lg:flex';
  return 'hidden xl:flex';
}

export default function App() {
  const total = VIBE_APPS.length;
  const formattedCount = String(total).padStart(2, '0');
  const emptySlotIndices =
    total < TARGET_MIN_SLOTS
      ? Array.from({ length: TARGET_MIN_SLOTS - total }, (_, i) => total + i)
      : [];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] overflow-x-clip bg-[#06070A] text-zinc-100">
        <div aria-hidden="true" className="tech-grid-bg pointer-events-none fixed inset-0 z-0" />
        <div
          aria-hidden="true"
          className="tech-ambient-glow pointer-events-none fixed inset-x-0 top-0 z-0 h-[360px]"
        />

        <div className="relative z-10 flex min-h-[100dvh] flex-col">
          <Navbar />

          <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-6 pt-8 sm:px-6 lg:px-8">
            <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h1 className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                Vibe Coding 开源作品墙
              </h1>
              <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/[0.08] bg-[#0C0E14]/90 px-3.5 py-1.5 font-mono text-xs text-zinc-400">
                <strong className="font-semibold tabular-nums text-sky-400">{formattedCount}</strong>
                <span>OPEN SOURCE APPS</span>
              </div>
            </header>

            <section aria-label="开源作品格子墙">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {VIBE_APPS.map((app, index) => (
                  <WallTile key={app.id} app={app} index={index} />
                ))}
                {emptySlotIndices.map((slotIndex) => (
                  <EmptyWallSlot
                    key={`empty-slot-${slotIndex}`}
                    index={slotIndex}
                    visibilityClass={getSlotVisibilityClass(slotIndex)}
                  />
                ))}
              </div>
            </section>
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
