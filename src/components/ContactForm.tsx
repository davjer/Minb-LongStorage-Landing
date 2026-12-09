import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import type { Language, TranslationSchema } from '../i18n/translations';

interface ContactFormProps {
  language: Language;
  copy: TranslationSchema['contact']['form'];
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm({ language, copy }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState(copy.topics[0] ?? '');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot field
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Keep selected topic synchronized when switching languages if user hasn't typed custom
  const activeTopic = copy.topics.includes(topic) ? topic : copy.topics[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setSubmitState('error');
      setErrorMessage(copy.errors.invalidName);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitState('error');
      setErrorMessage(copy.errors.invalidEmail);
      return;
    }

    if (trimmedMessage.length < 10) {
      setSubmitState('error');
      setErrorMessage(copy.errors.invalidMessage);
      return;
    }

    setSubmitState('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          organization: organization.trim(),
          topic: activeTopic,
          message: trimmedMessage,
          language,
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitState('error');
        if (data.code === 'MAILGUN_NOT_CONFIGURED') {
          setErrorMessage(copy.errors.mailgunNotConfigured);
        } else if (data.code === 'RATE_LIMITED') {
          setErrorMessage(copy.errors.rateLimited);
        } else if (data.code === 'INVALID_NAME') {
          setErrorMessage(copy.errors.invalidName);
        } else if (data.code === 'INVALID_EMAIL') {
          setErrorMessage(copy.errors.invalidEmail);
        } else if (data.code === 'INVALID_MESSAGE') {
          setErrorMessage(copy.errors.invalidMessage);
        } else {
          setErrorMessage(copy.errors.generic);
        }
        return;
      }

      setSubmitState('success');
      setName('');
      setEmail('');
      setOrganization('');
      setMessage('');
    } catch {
      setSubmitState('error');
      setErrorMessage(copy.errors.generic);
    }
  }

  if (submitState === 'success') {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{copy.successTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{copy.successBody}</p>
            <button
              type="button"
              onClick={() => setSubmitState('idle')}
              className="mt-6 inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#1E40AF] bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
            >
              {copy.sendAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
    >
      {/* Honeypot input hidden from visual and assistive users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 mb-1.5">
            {copy.nameLabel}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800 mb-1.5">
            {copy.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.emailPlaceholder}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-org" className="block text-sm font-medium text-slate-800 mb-1.5">
            {copy.orgLabel}
          </label>
          <input
            id="contact-org"
            name="organization"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder={copy.orgPlaceholder}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800 mb-1.5">
            {copy.topicLabel}
          </label>
          <select
            id="contact-topic"
            name="topic"
            value={activeTopic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15 transition-colors"
          >
            {copy.topics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800 mb-1.5">
          {copy.messageLabel}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={copy.messagePlaceholder}
          className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15 transition-colors resize-y"
        />
      </div>

      {submitState === 'error' && errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitState === 'submitting'}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1D4ED8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{submitState === 'submitting' ? copy.submitSending : copy.submitIdle}</span>
        </button>
      </div>
    </form>
  );
}
