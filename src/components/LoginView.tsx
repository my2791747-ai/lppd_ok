import { useState } from 'react';
import { AlertCircle, Lock, LogIn } from 'lucide-react';
import { SerangCrestSvg } from './SerangCrestSvg';
import { loginWithGoogle } from '../firebase';

const LOGIN_BANNER_SRC = '/src/assets/images/login_dinkes_banner_1796744210309.jpg';
const SERANG_LOGO_SRC = '/assets/aistudio/logo_kab_serang_b40440ba.png';

function formatAuthErrorMessage(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Jendela login Google ditutup sebelum proses selesai. Silakan coba lagi.';
    case 'auth/popup-blocked':
      return 'Browser memblokir jendela login pop-up. Izinkan pop-up untuk situs ini lalu coba kembali.';
    case 'auth/cancelled-popup-request':
      return 'Permintaan login sebelumnya dibatalkan. Silakan klik tombol masuk kembali.';
    case 'auth/network-request-failed':
      return 'Koneksi jaringan bermasalah. Periksa sambungan internet Anda dan ulangi.';
    case 'auth/unauthorized-domain':
      return 'Domain aplikasi belum diizinkan pada konfigurasi Firebase Authentication.';
    default:
      return 'Gagal masuk dengan akun Google. Silakan coba beberapa saat lagi.';
  }
}

export function LoginView() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [imageError, setImageError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setErrorMsg(formatAuthErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 grid grid-cols-1 lg:grid-cols-12">
      {/* Left Column: Logo Header + Full-Height Visual Image */}
      <div className="flex flex-col border-b border-slate-200 bg-slate-100 lg:col-span-7 lg:min-h-screen lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-start gap-3.5 border-b border-slate-200 bg-white px-6 py-4 text-left sm:px-8">
          {!logoError ? (
            <img
              src={SERANG_LOGO_SRC}
              alt="Logo Kabupaten Serang"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-12 w-auto shrink-0 object-contain"
            />
          ) : (
            <SerangCrestSvg className="h-12 w-10 shrink-0" />
          )}
          <div className="text-left">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Pemerintah Kabupaten Serang
            </p>
            <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              Dinas Kesehatan
            </h1>
            <p className="text-xs font-medium text-teal-800">
              Sistem Informasi Pelaporan IKK (SIP-IKK)
            </p>
          </div>
        </div>

        <div className="relative flex-1 bg-slate-100">
          {!imageError ? (
            <img
              src={LOGIN_BANNER_SRC}
              alt="Suasana pelayanan dan penyusunan laporan kinerja Dinas Kesehatan Kabupaten Serang"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="block h-64 w-full object-cover sm:h-80 lg:absolute lg:inset-0 lg:h-full"
            />
          ) : (
            <div className="flex h-64 w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-teal-50/40 to-slate-200 p-8 text-center sm:h-80 lg:h-full">
              <SerangCrestSvg className="h-16 w-14" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-700">
                Dinas Kesehatan Kabupaten Serang
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Sistem Informasi Pelaporan IKK (1.b.1 – 1.b.14)
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Full-Height Sign-In Panel */}
      <div className="flex flex-col justify-between bg-white px-6 py-8 sm:px-10 lg:col-span-5 lg:min-h-screen lg:px-12 lg:py-10">
        <div className="my-auto w-full max-w-md mx-auto py-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-800">
            <Lock className="h-3.5 w-3.5" />
            <span>Akses Terautentikasi</span>
          </div>

          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900">
            Masuk ke Aplikasi
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Silakan masuk menggunakan akun Google Anda untuk mengakses pengisian data fasyankes, ringkasan capaian, dan cetak laporan resmi IKK.
          </p>

          {errorMsg && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2 rounded border border-red-200 bg-red-50 p-3 text-xs text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="mt-7">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2.5 rounded border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>{isSubmitting ? 'Memproses Masuk...' : 'Masuk dengan Google'}</span>
            </button>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto pt-4">
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <LogIn className="h-4 w-4 text-teal-700 shrink-0" />
              <span>Catatan Keamanan</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              Sesi login terhubung melalui autentikasi Google terverifikasi. Pastikan Anda keluar setelah selesai menggunakan perangkat bersama.
            </p>
          </div>
          <p className="mt-3.5 text-center text-xs font-semibold text-slate-800">
            All rights reserved Bagian Perencanaan by cuepsoft
          </p>
        </div>
      </div>
    </div>
  );
}
