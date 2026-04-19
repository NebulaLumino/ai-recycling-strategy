"use client";

import { useState } from "react";

const INPUTS_3880 = [
  { id: "organization_type", label: "Organization Type", placeholder: "e.g., Municipality, University, Manufacturing plant", type: "text" },
  { id: "current_diversion_rate", label: "Current Waste Diversion Rate (%)", placeholder: "e.g., 25", type: "text" },
  { id: "total_waste_tonnage", label: "Annual Waste Tonnage", placeholder: "e.g., 5000", type: "text" },
  { id: "waste_stream", label: "Primary Waste Stream", placeholder: "e.g., Mixed municipal, Industrial, Commercial", type: "text" },
  { id: "organic_waste", label: "Organic Waste Volume (%)", placeholder: "e.g., 40", type: "text" },
  { id: "recyclable_materials", label: "Key Recyclable Materials", placeholder: "e.g., Cardboard, PET bottles, Aluminum", type: "text" },
  { id: "collection_method", label: "Current Collection Method", placeholder: "e.g., Single-stream, Multi-stream, No recycling", type: "text" },
  { id: "budget_range", label: "Available Budget ($)", placeholder: "e.g., 200000", type: "text" },
  { id: "population_served", label: "Population / Users Served", placeholder: "e.g., 50000, 5000 employees", type: "text" },
  { id: "regulatory_requirements", label: "Regulatory Environment", placeholder: "e.g., Mandatory recycling state, EPR program, None", type: "text" },
];

export default function RecyclingStrategyPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleChange = (id: string, value: string) => {
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setResult("");
    const inputsStr = INPUTS_3880.map((f) => `${f.label}: ${form[f.id] || "Not provided"}`).join("\n");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: inputsStr }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col">
      <header className="border-b border-rose-900/50 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-2xl">
            ♻️
          </div>
          <div>
            <h1 className="text-xl font-bold text-rose-400">AI Recycling Strategy Builder</h1>
            <p className="text-xs text-gray-400">Build a waste diversion & circular economy plan</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 grid md:grid-cols-2 gap-8">
        <section>
          <div className="bg-gray-900/60 border border-rose-900/40 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-rose-400 uppercase tracking-wider mb-4">
              🏭 Waste & Operations Details
            </h2>
            <div className="space-y-4">
              {INPUTS_3880.map((field) => (
                <div key={field.id} className="flex flex-col gap-1">
                  <label className="text-xs text-gray-400 font-medium" htmlFor={field.id}>
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type="text"
                    placeholder={field.placeholder}
                    value={form[field.id] || ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    className="bg-gray-800/80 border border-rose-900/50 rounded-lg px-3 py-2 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-rose-500/70 focus:ring-1 focus:ring-rose-500/30 transition-all"
                  />
                </div>
              ))}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full mt-2 bg-rose-600 hover:bg-rose-500 disabled:bg-rose-800 disabled:text-rose-200 text-white font-semibold py-3 rounded-xl transition-all duration-200 text-sm tracking-wide shadow-lg shadow-rose-900/30"
              >
                {loading ? "⏳ Building Strategy..." : "♻️ Generate Recycling Strategy"}
              </button>
            </div>
          </div>
        </section>

        <section>
          <div className="bg-gray-900/60 border border-rose-900/40 rounded-2xl p-6 h-full flex flex-col">
            <h2 className="text-sm font-semibold text-rose-400 uppercase tracking-wider mb-4">
              📋 Waste Diversion Strategy
            </h2>
            <div className="flex-1 overflow-auto">
              {error && (
                <div className="text-red-400 text-sm bg-red-900/20 border border-red-800/50 rounded-lg p-4">
                  ❌ {error}
                </div>
              )}
              {loading && !result && (
                <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                  <div className="w-10 h-10 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mb-3" />
                  <p className="text-sm">Building waste diversion strategy...</p>
                </div>
              )}
              {!loading && !result && !error && (
                <div className="flex flex-col items-center justify-center h-64 text-gray-600">
                  <span className="text-4xl mb-3">♻️</span>
                  <p className="text-sm text-center">Fill in waste stream details<br />and click &ldquo;Generate Recycling Strategy&rdquo;</p>
                </div>
              )}
              {result && (
                <div className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
                  {result}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-rose-900/30 px-6 py-4 text-center text-xs text-gray-600">
        Powered by DeepSeek AI · Cycle 127 Environmental AI
      </footer>
    </div>
  );
}
