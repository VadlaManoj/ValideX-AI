// frontend/src/pages/Validate.jsx
import React, { useState } from 'react';
import { validateIdea, getValidationReport } from '../services/api';

export default function Validate() {
  const [idea, setIdea] = useState('');
  const [industry, setIndustry] = useState('');
  const [targetMarket, setTargetMarket] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const { data } = await validateIdea({ idea, industry, targetMarket });
      // API returns validationId and data
      setResult(data.data || data);
    } catch (err) {
      setResult({ error: err?.response?.data?.error || err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold text-indigo-400 mb-4">Validate Idea</h2>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Describe your idea"
          rows="4"
          className="p-3 rounded bg-slate-800 text-white"
          required
        />
        <input
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          placeholder="Industry (e.g., FinTech)"
          className="p-2 rounded bg-slate-800 text-white"
        />
        <input
          value={targetMarket}
          onChange={(e) => setTargetMarket(e.target.value)}
          placeholder="Target market (e.g., Small hotels in India)"
          className="p-2 rounded bg-slate-800 text-white"
        />
        <button
          type="submit"
          className="mt-2 px-4 py-2 bg-indigo-500 rounded hover:bg-indigo-600"
          disabled={loading}
        >
          {loading ? 'Analyzing...' : 'Analyze Idea'}
        </button>
      </form>

      <section className="mt-6">
        {result && (
          <pre className="bg-slate-900 p-4 rounded text-sm text-gray-200 overflow-auto">
            {result.error ? JSON.stringify(result, null, 2) : JSON.stringify(result.analysis || result, null, 2)}
          </pre>
        )}
      </section>
    </main>
  );
}
