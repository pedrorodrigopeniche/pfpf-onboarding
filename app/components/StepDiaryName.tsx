import { useState } from "react";

export function StepDiaryName({ onNext }: { onNext: (name: string) => void }) {
  const [name, setName] = useState("");
  const canContinue = name.trim().length > 0;

  const handleSubmit = () => {
    if (canContinue) onNext(name.trim());
  };

  return (
    <div className="flex-1 flex flex-col justify-between px-6 py-16 gap-8">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight">
            What should we call your diary?
          </h1>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-400">Your name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="e.g. Rodrigo"
            autoFocus
            className="w-full bg-zinc-900 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-700"
          />
          <p className="text-xs text-zinc-600">You can change this later.</p>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!canContinue}
        className={`w-full font-semibold text-base rounded-2xl py-4 transition-all active:scale-95 ${
          canContinue
            ? "bg-white text-black"
            : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
        }`}
      >
        Start
      </button>
    </div>
  );
}
