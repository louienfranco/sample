"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 text-foreground">
      {/* Soft radial background */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(800px_300px_at_0%_0%,rgba(99,102,241,0.12),transparent),radial-gradient(800px_300px_at_100%_100%,rgba(16,185,129,0.12),transparent)]" />

      {/* Floating glows */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/4 -z-10 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl"
        animate={{ x: [0, 20, 0], y: [0, -12, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, 14, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative w-full max-w-xl">
        {/* Watermark 404 */}
        <div className="pointer-events-none absolute inset-x-0 -top-16 -z-10 select-none text-center text-[clamp(8rem,20vw,14rem)] font-extrabold leading-none tracking-tighter text-foreground/5">
          404
        </div>

        {/* Premium card with gradient border */}
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-violet-500/50 via-fuchsia-500/30 to-emerald-400/50 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset,0_30px_60px_-15px_rgba(0,0,0,0.35)]">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/40">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center"
            >
              <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                <span>404 — Page not found</span>
              </div>

              <h1 className="mb-3 text-6xl font-semibold leading-none tracking-tight md:text-7xl">
                <span className="bg-gradient-to-br from-white via-white/90 to-white/70 bg-clip-text text-transparent">
                  Lost in the pixels
                </span>
              </h1>

              <p className="mx-auto max-w-md text-sm text-muted-foreground">
                The page you’re looking for doesn’t exist or has been moved.
                Let’s get you back on track.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg px-4 py-2 text-sm font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50"
                >
                  <span className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-violet-500 to-emerald-400 transition-opacity group-hover:opacity-95" />
                  <span>Go home</span>
                  <motion.span
                    aria-hidden
                    className="translate-y-[1px]"
                    initial={{ x: -2 }}
                    whileHover={{ x: 2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    →
                  </motion.span>
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-transparent px-4 py-2 text-sm text-foreground/80 backdrop-blur-md transition hover:border-white/20 hover:bg-white/5 hover:text-foreground"
                >
                  Contact support
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
