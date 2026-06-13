export default function Dashboard() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="rounded-3xl bg-white p-10 shadow-sm shadow-slate-200">
        <h1 className="text-3xl font-semibold text-slate-900">Dashboard Pendaftar</h1>
        <p className="mt-3 text-slate-600">Halaman dashboard ini akan berisi status pendaftaran, dokumen, dan pembayaran.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900">Status Pendaftaran</h2>
            <p className="mt-3 text-slate-600">Informasi status pendaftaran akan ditampilkan di sini.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-slate-900">Status Pembayaran</h2>
            <p className="mt-3 text-slate-600">Ringkasan pembayaran dan informasi Virtual Account akan tampil di sini.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
