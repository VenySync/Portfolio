import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/profile.js';

const initialForm = { name: '', email: '', subject: '', message: '' };

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export default function Contact() {
  const [form,     setForm]     = useState(initialForm);
  const [errors,   setErrors]   = useState({});
  const [status,   setStatus]   = useState(null);   // null | 'loading' | 'success' | 'error'
  const [errMsg,   setErrMsg]   = useState('');

  /* ── Validation ──────────────────────────────────────── */
  const validate = () => {
    const next = {};
    if (!form.name.trim())
      next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.subject.trim())
      next.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10)
      next.message = 'Message should be at least 10 characters.';
    return next;
  };

  /* ── Submit ──────────────────────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (status === 'loading') return;

    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus('error');
      setErrMsg('Please fix the highlighted fields and try again.');
      return;
    }

    setStatus('loading');
    setErrMsg('');

    try {
      const payload = {
        access_key:   WEB3FORMS_KEY,
        name:         form.name.trim(),
        email:        form.email.trim(),
        subject:      form.subject.trim(),
        message:      form.message.trim(),
        // Honeypot — spam protection
        botcheck:     '',
        // Reply-to so you can reply directly from Gmail
        replyto:      form.email.trim(),
        // Shows in your inbox subject line
        from_name:    form.name.trim(),
      };

      const res = await fetch('https://api.web3forms.com/submit', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body:    JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setForm(initialForm);
      } else {
        throw new Error(data.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setErrMsg(err.message || 'Something went wrong. Please try again later.');
    }
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    // Clear field error on change
    if (errors[e.target.name]) {
      setErrors((prev) => { const n = { ...prev }; delete n[e.target.name]; return n; });
    }
  };

  const contactLinks = [
    { href: `mailto:${profile.email}`, label: profile.email, Icon: Mail },
    { href: profile.github,            label: 'GitHub',      Icon: Github },
    { href: profile.linkedin,          label: 'LinkedIn',    Icon: Linkedin },
  ];

  const fields = [
    { name: 'name',    label: 'Your Name',  type: 'text'  },
    { name: 'email',   label: 'Your Email', type: 'email' },
    { name: 'subject', label: 'Subject',    type: 'text'  },
  ];

  const inputBase =
    'w-full rounded-xl border bg-brand-gold/[0.03] px-4 py-3 text-sm text-brand-white placeholder-brand-white/25 outline-none transition-all duration-300 focus:shadow-glow-sm';

  const isLoading = status === 'loading';

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Get in touch"
          title="Contact"
          highlight="Me"
          description="Have a project idea or an opportunity? Send a message and I will get back to you."
        />

        <div className="grid gap-8 lg:grid-cols-5">

          {/* ── Info panel ───────────────────────────────── */}
          <motion.aside
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="glass-card glow-border flex flex-col justify-center gap-6 p-8 lg:col-span-2"
          >
            <h3 className="font-serif text-xl font-bold text-brand-white">
              Let's build something together
            </h3>
            <p className="text-sm leading-relaxed text-brand-white/50">
              Fill in the form and I'll get back to you as soon as possible.
              You can also reach out directly through any of the channels below.
            </p>
            <ul className="flex flex-col gap-4">
              {contactLinks.map(({ href, label, Icon }) => (
                <li key={label}>
                  <motion.a
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noreferrer"
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 rounded-xl border border-brand-gold/10 bg-brand-gold/[0.03] p-4 transition-colors duration-300 hover:border-brand-gold/35 hover:bg-brand-gold/10"
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                      style={{ background: 'rgba(212,175,55,0.12)', color: '#D4AF37' }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 truncate text-sm font-medium text-brand-white/80">
                      {label}
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.aside>

          {/* ── Form ─────────────────────────────────────── */}
          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="glass-card glow-border p-8 lg:col-span-3"
          >
            {/* Honeypot — hidden, catches bots */}
            <input type="checkbox" name="botcheck" className="hidden" readOnly />

            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.name} className={field.name === 'subject' ? 'sm:col-span-2' : ''}>
                  <label
                    htmlFor={field.name}
                    className="mb-1.5 block text-sm font-medium text-brand-white/70"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    value={form[field.name]}
                    onChange={handleChange}
                    disabled={isLoading}
                    aria-invalid={Boolean(errors[field.name])}
                    placeholder={field.label}
                    className={`${inputBase} disabled:opacity-50 ${
                      errors[field.name]
                        ? 'border-red-400/60'
                        : 'border-brand-gold/15 focus:border-brand-gold/50'
                    }`}
                  />
                  {errors[field.name] && (
                    <p className="mt-1 text-xs text-red-400" role="alert">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}

              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-brand-white/70"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  disabled={isLoading}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Your Message"
                  className={`${inputBase} resize-none disabled:opacity-50 ${
                    errors.message
                      ? 'border-red-400/60'
                      : 'border-brand-gold/15 focus:border-brand-gold/50'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            {/* Submit button */}
            <motion.button
              type="submit"
              disabled={isLoading || status === 'success'}
              whileHover={isLoading || status === 'success' ? {} : { scale: 1.02 }}
              whileTap={isLoading  || status === 'success' ? {} : { scale: 0.97 }}
              className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  Send Message
                  <Send className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </motion.button>

            {/* Status messages */}
            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.p
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-300"
                  role="status"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Message sent! I'll get back to you soon.
                </motion.p>
              )}
              {status === 'error' && errMsg && (
                <motion.p
                  key="error"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-300"
                  role="alert"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {errMsg}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
