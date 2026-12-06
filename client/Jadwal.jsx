import { useEffect, useState } from 'react';

const api = '/api/jadwal';
const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
const inputClass = 'min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-[0.95rem] focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20';

async function request(url, options, fallback) {
  const response = await fetch(url, options);
  if (response.ok) return response.json();

  const error = await response.json().catch(() => null);
  const message = Array.isArray(error?.message) ? error.message.join('. ') : error?.message;
  throw new Error(message || fallback);
}

export function Jadwal() {
  const [day, setDay] = useState('');
  const [list, setList] = useState(null);
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const abort = new AbortController();
    const url = day ? `${api}/${encodeURIComponent(day)}` : api;

    request(url, { signal: abort.signal }, 'Jadwal gagal dimuat.')
      .then((entries) => {
        if (!abort.signal.aborted) setList({ entries });
      })
      .catch(() => {
        if (!abort.signal.aborted) setList({ error: 'Jadwal gagal dimuat.' });
      });

    return () => abort.abort();
  }, [day, revision]);

  async function addSchedule(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const entry = Object.fromEntries(new FormData(form));
    setSaving(true);
    setFormError('');
    setSaved(false);

    try {
      await request(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      }, 'Jadwal gagal disimpan.');

      form.reset();
      setSaved(true);
      setList(null);
      setRevision((current) => current + 1);
    } catch (error) {
      setFormError(error instanceof TypeError ? 'Jadwal gagal disimpan.' : error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="jadwal" aria-labelledby="jadwal-title" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="jadwal-title" className="text-[1.3rem]">Jadwal Kuliah</h2>
        <label className="flex w-full flex-col gap-1 text-sm font-medium sm:w-48">
          Filter hari
          <select className={inputClass} value={day} onChange={(event) => {
            setList(null);
            setDay(event.target.value);
          }}>
            <option value="">Semua hari</option>
            {days.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>

      <div aria-live="polite">
        {list?.entries?.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
            {list.entries.map((entry, index) => (
              <li key={index} className="break-words rounded-[10px] border border-l-4 border-slate-200 border-l-indigo-600 bg-white p-5 shadow-sm">
                <h3 className="text-[1.1rem]">{entry.mataKuliah}</h3>
                <p className="text-[0.9rem] text-slate-600">{entry.hari} · {entry.jam}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-600">{list?.error ?? (list ? 'Belum ada jadwal.' : 'Memuat jadwal…')}</p>
        )}
      </div>

      <form onSubmit={addSchedule} noValidate className="rounded-[10px] border border-slate-200 bg-white p-6 shadow-sm max-md:p-5">
        <h3 className="mb-4 text-[1.1rem]">Tambah Jadwal Kuliah</h3>
        <fieldset disabled={saving} className="grid min-w-0 gap-4 md:grid-cols-[1fr_2fr_1fr]">
          <label className="flex flex-col gap-1 text-sm font-medium">
            Hari
            <select name="hari" className={inputClass} required defaultValue="">
              <option value="">Pilih hari</option>
              {days.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            Mata Kuliah
            <input name="mataKuliah" className={inputClass} required />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            Jam
            <input name="jam" placeholder="08:00" className={inputClass} required />
          </label>
          <button type="submit" className="min-h-11 rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 md:col-span-3 md:justify-self-start">
            {saving ? 'Menyimpan…' : 'Simpan Jadwal'}
          </button>
        </fieldset>
        {formError && <p role="alert" className="mt-3 text-sm text-red-700">{formError}</p>}
        {saved && <p role="status" className="mt-3 text-sm text-emerald-700">Jadwal berhasil disimpan.</p>}
      </form>
    </section>
  );
}
