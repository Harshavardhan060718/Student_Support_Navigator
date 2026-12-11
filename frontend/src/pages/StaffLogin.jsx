import { AlertCircle, Eye, EyeOff, LogIn } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button";
import { fieldClass, labelClass } from "../components/formStyles";
import { DEMO_STAFF } from "../data/referenceData";

const REMEMBER_KEY = "ssn.staff.email";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readRememberedEmail() {
  try {
    return localStorage.getItem(REMEMBER_KEY) ?? "";
  } catch {
    return "";
  }
}

function writeRememberedEmail(email) {
  try {
    if (email) localStorage.setItem(REMEMBER_KEY, email);
    else localStorage.removeItem(REMEMBER_KEY);
  } catch {
    /* storage unavailable: remembering is a convenience only */
  }
}

function validate({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = "Enter your institutional email address.";
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Enter a valid email address, such as name@university.edu.";

  if (!password) errors.password = "Enter your password.";
  else if (password.length < 6) errors.password = "Password must be at least 6 characters.";
  return errors;
}

// "anita.menon@university.edu" -> "Anita Menon"
function staffFromEmail(email) {
  const name = email
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
  return { name: name || "Staff Member", email, role: "Student Support Staff" };
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-clay">
      <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
      {message}
    </p>
  );
}

function StaffLogin({ onLogin }) {
  const [values, setValues] = useState(() => ({ email: readRememberedEmail(), password: "" }));
  const [remember, setRemember] = useState(() => Boolean(readRememberedEmail()));
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const errors = validate(values);
  const visibleError = (field) => (touched[field] || submitted ? errors[field] : undefined);

  const handleChange = (field) => (event) => setValues((current) => ({ ...current, [field]: event.target.value }));
  const handleBlur = (field) => () => setTouched((current) => ({ ...current, [field]: true }));

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);

    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      document.getElementById(`login-${firstInvalid}`)?.focus();
      return;
    }

    writeRememberedEmail(remember ? values.email.trim() : "");
    setIsSigningIn(true);
    // Mock authentication: a short delay stands in for a network call.
    setTimeout(() => onLogin(staffFromEmail(values.email.trim())), 500);
  };

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="flex flex-col justify-between bg-forest px-8 py-10 text-ivory sm:px-12 lg:min-h-screen lg:px-14 lg:py-14">
        <div>
          <span aria-hidden="true" className="mb-4 block h-0.5 w-10 bg-terracotta" />
          <p className="font-serif text-2xl font-medium leading-tight">
            Student Support
            <br />
            Navigator
          </p>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-sage">Staff Portal</p>
        </div>

        <div className="my-12 hidden max-w-md lg:block">
          <p className="font-serif text-4xl font-medium leading-[1.15]">
            Every concern deserves a thoughtful reply.
          </p>
          <p className="mt-5 text-base leading-relaxed text-ivory/75">
            Review what students have shared, route it to the right people and follow each request through to a
            resolution.
          </p>
        </div>

        <p className="hidden text-sm text-ivory/60 lg:block">Academic · Counselling · Financial · Technical · Administrative</p>
      </aside>

      <main className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink/60">Institutional staff login</p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-ink">Welcome back</h1>
          <p className="mt-2 text-ink/70">Sign in with your university email to open the staff dashboard.</p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <div>
              <label htmlFor="login-email" className={labelClass}>
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="username"
                value={values.email}
                onChange={handleChange("email")}
                onBlur={handleBlur("email")}
                placeholder="name@university.edu"
                aria-invalid={Boolean(visibleError("email"))}
                aria-describedby={visibleError("email") ? "login-email-error" : undefined}
                className={`${fieldClass} py-2.5 ${visibleError("email") ? "border-clay!" : ""}`}
              />
              <FieldError id="login-email-error" message={visibleError("email")} />
            </div>

            <div>
              <label htmlFor="login-password" className={labelClass}>
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={values.password}
                  onChange={handleChange("password")}
                  onBlur={handleBlur("password")}
                  aria-invalid={Boolean(visibleError("password"))}
                  aria-describedby={visibleError("password") ? "login-password-error" : undefined}
                  className={`${fieldClass} py-2.5 pr-11 ${visibleError("password") ? "border-clay!" : ""}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-ink/60 hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <Eye aria-hidden="true" className="h-4 w-4" />
                  )}
                </button>
              </div>
              <FieldError id="login-password-error" message={visibleError("password")} />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink/80">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 rounded-sm border-ink/30 accent-forest"
              />
              Remember me on this device
            </label>

            <Button type="submit" size="lg" icon={LogIn} className="w-full" disabled={isSigningIn}>
              {isSigningIn ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <div className="mt-8 border-t border-ink/10 pt-6">
            <p className="text-sm text-ink/70">
              <strong className="font-medium text-ink">Development build.</strong> Sign-in is simulated: any valid
              email and a password of 6+ characters will open the dashboard. No password is checked or stored.
            </p>
            <Button variant="secondary" className="mt-4 w-full" onClick={() => onLogin(DEMO_STAFF)} disabled={isSigningIn}>
              Continue with demo account
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default StaffLogin;
