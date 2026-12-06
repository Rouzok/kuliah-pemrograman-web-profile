import { useState } from 'react';
import { Jadwal } from './Jadwal.jsx';

const links = [
  ['Dashboard', 'dashboard'],
  ['Ringkasan', 'task-summary'],
  ['Daftar Tugas', 'task'],
  ['Tambah Tugas', 'add-task'],
  ['Jadwal', 'jadwal'],
];

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Rouzok was here */}

      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-8 py-4 max-md:flex-wrap max-md:px-6">
        <div>
          <h1 className="text-[1.4rem] text-indigo-600">StudyFlow</h1>
          {/* <p className="text-[0.8rem] text-slate-500">Khalil salto</p> */}
        </div>

        <button
          type="button"
          aria-label="Menu utama"
          aria-controls="main-nav"
          aria-expanded={menuOpen}
          className="-my-2.5 flex h-11 w-11 items-center justify-center md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true" className="flex h-[18px] w-6 flex-col justify-between [&>span]:h-0.5 [&>span]:rounded-sm [&>span]:bg-indigo-600">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav id="main-nav" className={`${menuOpen ? 'block' : 'hidden'} max-md:mt-4 max-md:w-full md:block`}>
          <ul className="flex list-none gap-6 max-md:flex-col max-md:gap-0">
            {links.map(([label, id]) => (
              <li key={id} className="max-md:border-t max-md:border-slate-200">
                <a href={`#${id}`} onClick={() => setMenuOpen(false)} className="block text-[0.95rem] font-medium text-slate-500 transition-colors hover:text-indigo-600 max-md:py-4 max-md:text-center">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto my-8 flex max-w-[1000px] flex-col gap-10 px-6 max-md:my-4 max-md:gap-8 max-md:px-4">
        <section id="dashboard" className="rounded-[10px] bg-gradient-to-br from-indigo-600 to-blue-500 px-8 py-10 text-white shadow-[0_10px_15px_-3px_rgba(79,70,229,0.2)] max-md:px-4 max-md:py-6 max-md:text-center">
          <span className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-[0.8rem] font-semibold">Semester Ganjil</span>
          <h2 className="mb-2 text-[1.8rem]">Kelola aktifitas akademik terstruktur</h2>
          <p className="mb-6 text-base text-indigo-100">StudyFlow membantu mahasiswa mengawasi tugas praktikum</p>
          <div className="flex flex-wrap gap-4 max-md:flex-col max-md:gap-3">
            <a href="#add-task" className="rounded-md bg-white px-5 py-2.5 text-[0.9rem] font-semibold text-indigo-600 no-underline transition-all hover:bg-slate-100 max-md:w-full max-md:text-center">Catat Tugas Baru</a>
            <a href="#task" className="rounded-md border border-white/60 px-5 py-2.5 text-[0.9rem] font-semibold text-white no-underline transition-all hover:bg-white/10 max-md:w-full max-md:text-center">Lihat Semua Tugas</a>
          </div>
        </section>

        <section id="task-summary">
          <h2 className="mb-4 text-[1.3rem]">Status Belajar</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4 max-md:grid-cols-[repeat(auto-fit,minmax(140px,1fr))]">
            <article className="rounded-[10px] border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-[3px] hover:shadow-md"><h1 className="text-base font-semibold text-slate-900">Total Tugas</h1></article>
            <article className="rounded-[10px] border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-[3px] hover:shadow-md"><h1 className="text-base font-semibold text-slate-900">Prioritas Tinggi</h1></article>
            <article className="rounded-[10px] border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-[3px] hover:shadow-md"><h1 className="text-base font-semibold text-slate-900">Sedang Berjalan</h1></article>
            <article className="rounded-[10px] border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-[3px] hover:shadow-md"><h1 className="text-base font-semibold text-slate-900">Sudah Selesai</h1></article>
          </div>
        </section>

        <section id="task" className="flex flex-col gap-4">
          <div>
            <h2 className="text-[1.3rem]">Daftar Tugas Kuliah</h2>
            <p className="text-[0.9rem] text-slate-500">Aktifitas Berjalan</p>
          </div>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 max-md:grid-cols-1">
            <li className="rounded-[10px] border border-slate-200 border-l-4 border-l-indigo-600 bg-white p-5 shadow-sm">
              <h3 className="mb-[0.3rem] text-[1.1rem]">Jurnal Pemweb</h3>
              <p className="text-[0.9rem] text-slate-500">Implementasi HTML</p>
            </li>
            <li className="rounded-[10px] border border-slate-200 border-l-4 border-l-indigo-600 bg-white p-5 shadow-sm">
              <h3 className="mb-[0.3rem] text-[1.1rem]">Basis Data</h3>
              <p className="text-[0.9rem] text-slate-500">ERD</p>
            </li>
          </ul>
        </section>

        <section id="add-task" className="rounded-[10px] border border-slate-200 bg-white p-6 shadow-sm max-md:p-5">
          <div className="mb-6">
            <h2 className="text-[1.3rem]">Tambah tugas akademik baru</h2>
            <p className="text-[0.9rem] text-slate-500">Catat tugas anda!</p>
          </div>
          <form action="POST" className="flex flex-col gap-4">
            <div className="flex flex-col gap-[0.4rem]">
              <label htmlFor="nama_tugas" className="text-[0.9rem] font-medium">Nama Tugas</label>
              <input
                id="nama_tugas"
                type="text"
                name="nama_tugas"
                className="rounded-md border border-slate-200 px-3 py-2.5 text-[0.95rem] outline-none transition-[border-color,box-shadow] focus:border-indigo-600 focus:ring-[3px] focus:ring-indigo-600/15"
              />
            </div>
            <div className="flex flex-col gap-[0.4rem]">
              <label htmlFor="nama_matkul" className="text-[0.9rem] font-medium">Nama Mata Kuliah</label>
              <input
                id="nama_matkul"
                type="text"
                name="nama_matkul"
                className="rounded-md border border-slate-200 px-3 py-2.5 text-[0.95rem] outline-none transition-[border-color,box-shadow] focus:border-indigo-600 focus:ring-[3px] focus:ring-indigo-600/15"
              />
            </div>
            <button type="submit" className="mt-2 self-start rounded-md border-0 bg-indigo-600 px-[1.4rem] py-[0.65rem] text-[0.95rem] font-semibold text-white transition-colors hover:bg-indigo-700 max-md:mt-4 max-md:self-stretch">
              Simpan Tugas
            </button>
          </form>
        </section>
        <Jadwal />
      </main>
    </>
  );
}
