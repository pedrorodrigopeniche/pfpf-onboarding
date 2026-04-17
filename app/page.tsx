import Link from "next/link";
import { Logo } from "./components/Logo";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm flex flex-col gap-10">
        <Logo />
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            World Cup 2026
          </p>
          <h1 className="text-3xl font-bold tracking-tight leading-tight">
            Your football memories deserve to be remembered.
          </h1>
        </div>

        <div className="flex flex-col gap-4">
          <Link
            href="/simple"
            className="flex flex-col gap-1 rounded-2xl bg-zinc-800 hover:bg-zinc-700 transition-colors px-6 py-5"
          >
            <span className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">
              Flow A
            </span>
            <span className="text-lg font-semibold">Simple onboarding</span>
            <span className="text-sm text-zinc-400">
              Fast and frictionless — under 45 seconds.
            </span>
          </Link>

          <Link
            href="/complex"
            className="flex flex-col gap-1 rounded-2xl bg-zinc-800 hover:bg-zinc-700 transition-colors px-6 py-5"
          >
            <span className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">
              Flow B
            </span>
            <span className="text-lg font-semibold">Complex onboarding</span>
            <span className="text-sm text-zinc-400">
              Emotionally driven — tests your memory first.
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}
