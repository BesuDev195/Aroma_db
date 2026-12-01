import { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Lock, Mail, X, LogIn, AlertCircle, Eye, EyeOff } from 'lucide-react';

const MANAGER_EMAIL = 'manager@aroma.et';
const MANAGER_PASS = 'Aroma@2026';

const COPY = {
  en: {
    title: 'Manager Portal Login',
    subtitle: 'Enter your manager email and password to access the Aroma control panel.',
    managerId: 'Manager Email',
    emailPlaceholder: 'Enter manager email',
    accessKey: 'Password',
    passPlaceholder: 'Enter password',
    loginBtn: 'Sign In',
    errorMsg: 'Invalid manager email or password. Please try again.',
  },
  am: {
    title: 'የአስተዳዳሪ መግቢያ',
    subtitle: 'ወደ አሮማ የአስተዳደር ገጽ ለመግባት የአስተዳዳሪ ኢሜይል እና የይለፍ ቃል ያስገቡ።',
    managerId: 'የአስተዳዳሪ ኢሜይል',
    emailPlaceholder: 'ኢሜይል ያስገቡ',
    accessKey: 'የይለፍ ቃል',
    passPlaceholder: 'የይለፍ ቃል ያስገቡ',
    loginBtn: 'ግባ',
    errorMsg: 'የተሳሳተ ኢሜይል ወይም የይለፍ ቃል ነው። እባክዎ እንደገና ይሞክሩ።',
  },
};

export default function AdminLoginModal({ lang = 'en', isOpen, onClose, onLoginSuccess }) {
  const dialogRef = useRef(null);
  const copy = COPY[lang] || COPY.en;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setError('');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setEmail('');
      setPassword('');
      setError('');
      setShowPassword(false);
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    let cleanupPointer = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupPointer = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupPointer();
    };
  }, [onClose]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === MANAGER_EMAIL && password === MANAGER_PASS) {
      setError('');
      setEmail('');
      setPassword('');
      onLoginSuccess();
      dialogRef.current?.close();
    } else {
      setError(copy.errorMsg);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="admin-login-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-[#333333]/10 bg-white p-0 text-[#333333] shadow-2xl"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close manager login dialog"
          className="absolute right-5 top-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#333333]/5 text-[#333333] transition-colors hover:bg-[#333333]/10"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8BC53F]/15 text-[#5b8722]">
          <ShieldCheck className="h-7 w-7" aria-hidden="true" />
        </div>

        <h1
          id="admin-login-title"
          className="mt-4 text-center font-display text-2xl font-bold text-[#333333]"
        >
          {copy.title}
        </h1>
        <p className="mt-1.5 text-center text-sm text-[#333333]/70">{copy.subtitle}</p>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#333333]/75"
            >
              <Mail className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
              {copy.managerId}
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoFocus
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={copy.emailPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-4 py-2.5 text-sm text-[#333333] focus:border-[#8BC53F] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-pass"
              className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#333333]/75"
            >
              <Lock className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
              {copy.accessKey}
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-pass"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={copy.passPlaceholder}
                className="w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] py-2.5 pl-4 pr-11 text-sm text-[#333333] focus:border-[#8BC53F] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-[#333333]/50 hover:text-[#333333]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8BC53F] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(139,197,63,0.4)] transition-all hover:bg-[#74ab2c]"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            {copy.loginBtn}
          </button>
        </form>
      </div>
    </dialog>
  );
}
