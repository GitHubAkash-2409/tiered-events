"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TierSwitcher() {
  const [tier, setTier] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const updateTier = async (newTier: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/set-tier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ tier: newTier }),
      });
      const data = await res.json();
      if (res.ok) {
        setTier(data.tier);
        router.refresh();
      } else {
        setError(data.error || "Failed");
      }
    } catch (e) {
      setError("Network error");
    }
    setLoading(false);
  };

  return (
    <div className="p-6 flex flex-col items-center gap-6 max-w-xl mx-auto">
      <h2 className="text-3xl font-semibold text-gray-800 dark:text-white text-center">
        Change Tier:
      </h2>

      <div className="flex gap-4 justify-center flex-wrap">
        {["free", "silver", "gold", "platinum"].map((t) => (
          <button
            key={t}
            onClick={() => updateTier(t)}
            disabled={loading}
            className={`bg-gradient-to-r from-[#00FFF7] to-[#E4FF63] rounded-full px-6 py-3 text-black font-semibold hover:from-[#E4FF63] hover:to-[#00FFF7] transition-all duration-300 transform ${
              loading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {loading && (
        <div className="mt-4 flex items-center justify-center">
          <div className="w-6 h-6 border-4 border-t-4 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
          <p className="ml-2 text-gray-500">Processing...</p>
        </div>
      )}

      {tier && (
        <p className="mt-4 text-xl text-gray-800 dark:text-gray-200">
          Current tier set to:{" "}
          <span className="font-semibold text-indigo-600">{tier}</span>
        </p>
      )}

      {error && (
        <p className="mt-2 text-red-500 text-sm font-semibold bg-red-100 px-4 py-2 rounded-lg shadow-md">
          Error: {error}
        </p>
      )}
    </div>
  );
}
