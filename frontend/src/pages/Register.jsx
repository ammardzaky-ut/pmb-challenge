import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('/api/auth/register', form);
      setSuccess('Akun berhasil dibuat. Silakan login.');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.response?.data?.error || 'Terjadi kesalahan.');
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl bg-white p-10 shadow-sm shadow-slate-200">
        <h1 className="text-3xl font-semibold text-slate-900">Buat Akun Baru</h1>
        <p className="mt-3 text-slate-600">Isi data Anda untuk memulai pendaftaran mahasiswa baru.</p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Nama Lengkap</span>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-sky-500 focus:outline-none" placeholder="Nama lengkap" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-sky-500 focus:outline-none" placeholder="name@example.com" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-sky-500 focus:outline-none" placeholder="Minimal 8 karakter" />
          </label>

          {error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          {success && <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p>}

          <button type="submit" className="inline-flex w-full items-center justify-center rounded-2xl bg-sky-600 px-6 py-3 text-white hover:bg-sky-700">Daftar Akun</button>
        </form>
      </div>
    </main>
  );
}
