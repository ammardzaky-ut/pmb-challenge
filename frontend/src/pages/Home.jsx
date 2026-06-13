import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-12 rounded-3xl bg-white p-10 shadow-sm shadow-slate-200">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Sistem Informasi PMB</p>
        <h1 className="mt-6 text-4xl font-semibold text-slate-900 md:text-5xl">Pendaftaran Mahasiswa Baru Online</h1>
        <p className="mt-4 text-slate-600 sm:text-lg">Kelola pendaftaran, unggah dokumen, dan cek status kelulusan dalam satu portal.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/register" className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 text-white shadow hover:bg-sky-700">Daftar Sekarang</Link>
          <Link to="/login" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-slate-900 shadow-sm hover:bg-slate-50">Login</Link>
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl bg-white p-8 shadow-sm shadow-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">Formulir Pendaftaran</h2>
          <p className="mt-3 text-slate-600">Isi data pribadi, data orang tua, dan pilih program studi dengan mudah.</p>
        </article>
        <article className="rounded-3xl bg-white p-8 shadow-sm shadow-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">Unggah Dokumen</h2>
          <p className="mt-3 text-slate-600">Unggah KTP, KK, Ijazah, dan pas foto dengan validasi file otomatis.</p>
        </article>
        <article className="rounded-3xl bg-white p-8 shadow-sm shadow-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">Pembayaran & Status</h2>
          <p className="mt-3 text-slate-600">Dapatkan Virtual Account dan pantau status pembayaran serta pengumuman.</p>
        </article>
      </section>
    </main>
  );
}
