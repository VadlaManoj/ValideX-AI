// frontend/src/pages/Profile.jsx
import React, { useState } from 'react';
import { createProfile, getProfile } from '../services/api';

export default function Profile() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    github: '',
    linkedin: '',
    portfolio: ''
  });
  const [created, setCreated] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(null);

  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await createProfile(form);
      setCreated(data.profile || data);
    } catch (err) {
      setCreated({ error: err?.response?.data?.error || err.message });
    } finally {
      setLoading(false);
    }
  };

  const fetchProfile = async () => {
    if (!created?.id) return;
    try {
      const { data } = await getProfile(created.id);
      setFetched(data.profile || data);
    } catch (err) {
      setFetched({ error: err?.response?.data?.error || err.message });
    }
  };

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold text-indigo-400 mb-4">Create Profile</h2>
      <form onSubmit={submit} className="flex flex-col gap-2">
        <input value={form.name} onChange={onChange('name')} placeholder="Name" className="p-2 rounded bg-slate-800 text-white" required />
        <input value={form.email} onChange={onChange('email')} placeholder="Email" className="p-2 rounded bg-slate-800 text-white" required />
        <input value={form.github} onChange={onChange('github')} placeholder="GitHub URL" className="p-2 rounded bg-slate-800 text-white" />
        <input value={form.linkedin} onChange={onChange('linkedin')} placeholder="LinkedIn URL" className="p-2 rounded bg-slate-800 text-white" />
        <input value={form.portfolio} onChange={onChange('portfolio')} placeholder="Portfolio URL" className="p-2 rounded bg-slate-800 text-white" />
        <button type="submit" className="mt-2 px-4 py-2 bg-indigo-500 rounded" disabled={loading}>
          {loading ? 'Creating...' : 'Create Profile'}
        </button>
      </form>

      {created && (
        <section className="mt-4">
          <h3 className="text-lg text-indigo-300">Created</h3>
          <pre className="bg-slate-900 p-3 rounded text-sm text-gray-200 overflow-auto">{JSON.stringify(created, null, 2)}</pre>
          {created.id && (
            <button onClick={fetchProfile} className="mt-2 px-3 py-1 bg-indigo-600 rounded">
              Fetch Profile
            </button>
          )}
        </section>
      )}

      {fetched && (
        <section className="mt-4">
          <h3 className="text-lg text-indigo-300">Fetched Profile</h3>
          <pre className="bg-slate-900 p-3 rounded text-sm text-gray-200 overflow-auto">{JSON.stringify(fetched, null, 2)}</pre>
        </section>
      )}
    </main>
  );
}
