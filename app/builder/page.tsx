"use client";

import { useState } from "react";

export default function BuilderPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const generateDashboard = async () => {
    setLoading(true);

    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ input }),
    });

    const data = await res.json();
    console.log(data);

    setLoading(false);

      localStorage.setItem("dashboard", JSON.stringify(data));

  window.location.href = "/dashboard";
  };

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        AI Business Dashboard Builder
      </h1>

      <textarea
        className="w-full border p-3 rounded"
        rows={6}
        placeholder="Describe your business data or paste JSON..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        onClick={generateDashboard}
        className="mt-4 px-4 py-2 bg-black text-white rounded"
      >
        {loading ? "Generating..." : "Generate Dashboard"}
      </button>
    </div>
  );
}