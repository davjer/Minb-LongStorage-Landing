import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Globe, Share2 } from 'lucide-react';
import { ContactForm } from './components/ContactForm';
import { ResilientImage } from './components/ResilientImage';
import { TechStackSlider } from './components/TechStackSlider';
import { SOCIAL_LINKS, TRANSLATIONS, type Language } from './i18n/translations';

const LANGUAGES: Array<{ code: Language; short: string; name: string }> = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'fr', short: 'FR', name: 'Français' },
  { code: 'de', short: 'DE', name: 'Deutsch' },
];

const HERO_IMAGE = '/src/assets/images/hero_longstorage_vault_1796781894641.jpg';
const NODES_IMAGE = '/src/assets/images/architecture_distributed_nodes_1796781894699.jpg';
const SEAL_IMAGE = '/src/assets/images/security_cryptographic_seal_1796781893262.jpg';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [shareCopied, setShareCopied] = useState(false);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  async function handleShare() {
    const shareUrl = 'https://longstorage.app';
    const shareData = {
      title: 'longstorage · MInB Coming Soon',
      text: t.hero.shareText,
      url: shareUrl,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.setAttribute('readonly', '');
      textarea.className = 'sr-only';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2500);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-[#F8FAFC]/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            longstorage
          </a>

          {/* Zone 2: 4 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#overview"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.overview}
            </a>
            <a
              href="#architecture"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.architecture}
            </a>
            <a
              href="#solidity"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.solidity}
            </a>
            <a
              href="#benefits"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.benefits}
            </a>
            <a
              href="#contact"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1D4ED8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-6 pt-10 pb-14 lg:pt-14 lg:pb-20">
          {/* Interactive Language Segmented Control placed in Hero */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-medium text-slate-500 tracking-wide">{t.hero.kicker}</p>

            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500 ml-2 mr-1" aria-hidden="true" />
              {LANGUAGES.map((item) => {
                const isActive = language === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLanguage(item.code)}
                    aria-pressed={isActive}
                    className={`min-h-[32px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1E40AF] ${
                      isActive
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {item.short} <span className="hidden sm:inline font-normal">· {item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.1] text-[#0F172A] text-balance max-w-xl">
                {t.hero.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
                {t.hero.subtitle}
              </p>
              <p className="mt-3 text-sm font-medium text-[#1E40AF]">{t.hero.comingSoonNote}</p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1D4ED8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#architecture"
                  className="inline-flex items-center min-h-[44px] px-2 text-sm font-medium text-slate-700 hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  {t.hero.secondaryCta}
                </a>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-live="polite"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
                >
                  {shareCopied ? (
                    <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  ) : (
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{shareCopied ? t.hero.shareCopied : t.hero.shareLabel}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt={t.hero.imageAlt}
                  fallbackTitle="longstorage · MInB Archival Infrastructure"
                  className="w-full h-full lg:h-full object-cover aspect-video lg:aspect-auto"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Specification Strip below Hero Split */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {t.specs.map((spec) => (
              <div key={spec.label} className="p-6">
                <div className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
                  {spec.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-slate-800">{spec.label}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{spec.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 1: Overview */}
        <section id="overview" className="border-t border-slate-200 bg-white">
          <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#1E40AF]">{t.overview.kicker}</p>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance">
                  {t.overview.title}
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-6">
                <p className="text-base leading-[1.7] text-slate-600 max-w-2xl">
                  {t.overview.description}
                </p>
                <div className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-xl max-w-2xl">
                  <h3 className="text-base font-semibold text-[#0F172A]">
                    {t.overview.launchHighlightTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t.overview.launchHighlightBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Technical Architecture (Asymmetric Bento Grid) */}
        <section id="architecture" className="border-t border-slate-200 bg-[#F8FAFC]">
          <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#1E40AF]">{t.architecture.kicker}</p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance">
                {t.architecture.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.architecture.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Row 1: col-span-2 Card + col-span-1 Hardware Visual */}
              <article className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-slate-500 tabular-nums">
                    {t.architecture.cards[0].index}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#0F172A]">
                    {t.architecture.cards[0].title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                    {t.architecture.cards[0].summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {t.architecture.cards[0].meta}
                </div>
              </article>

              <div className="lg:col-span-1 rounded-xl overflow-hidden border border-slate-200 bg-white">
                <ResilientImage
                  src={SEAL_IMAGE}
                  alt={t.architecture.sealImageAlt}
                  fallbackTitle="Cryptographic Sealing Module"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>

              {/* Row 2: col-span-1 Card + col-span-2 Card */}
              <article className="lg:col-span-1 bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-slate-500 tabular-nums">
                    {t.architecture.cards[1].index}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#0F172A]">
                    {t.architecture.cards[1].title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {t.architecture.cards[1].summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {t.architecture.cards[1].meta}
                </div>
              </article>

              <article className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-slate-500 tabular-nums">
                    {t.architecture.cards[2].index}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#0F172A]">
                    {t.architecture.cards[2].title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                    {t.architecture.cards[2].summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {t.architecture.cards[2].meta}
                </div>
              </article>

              {/* Row 3: col-span-1 Hardware Visual + col-span-2 Card */}
              <div className="lg:col-span-1 rounded-xl overflow-hidden border border-slate-200 bg-white">
                <ResilientImage
                  src={NODES_IMAGE}
                  alt={t.architecture.nodeImageAlt}
                  fallbackTitle="Distributed Storage Array"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>

              <article className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-slate-500 tabular-nums">
                    {t.architecture.cards[3].index}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#0F172A]">
                    {t.architecture.cards[3].title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                    {t.architecture.cards[3].summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {t.architecture.cards[3].meta}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 3: Technical Solidity & Mathematical Persistence Model */}
        <section id="solidity" className="border-t border-slate-200 bg-white">
          <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-[#1E40AF]">{t.solidity.kicker}</p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance">
                {t.solidity.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.solidity.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Card 1: Endowment Sustainability Formula */}
              <article className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-slate-500 tabular-nums">
                    {t.solidity.formulaCard.index}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#0F172A]">
                    {t.solidity.formulaCard.title}
                  </h3>

                  <div className="mt-5 px-5 py-4 bg-white border border-slate-200 rounded-lg font-mono text-base sm:text-lg font-semibold text-[#1E40AF] overflow-x-auto whitespace-nowrap">
                    {t.solidity.formulaCard.formula}
                  </div>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                    {t.solidity.formulaCard.explanation}
                  </p>
                </div>

                <dl className="mt-6 pt-5 border-t border-slate-200 space-y-2.5">
                  {t.solidity.formulaCard.variables.map((variable) => (
                    <div key={variable.symbol} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm">
                      <dt className="sm:col-span-3 font-mono font-semibold text-[#0F172A] tabular-nums">
                        {variable.symbol}
                      </dt>
                      <dd className="sm:col-span-9 text-slate-600">{variable.meaning}</dd>
                    </div>
                  ))}
                </dl>
              </article>

              {/* Card 2: Proof of Access (PoA) */}
              <article className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-slate-500 tabular-nums">
                    {t.solidity.poaCard.index}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#0F172A]">
                    {t.solidity.poaCard.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                    {t.solidity.poaCard.explanation}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200">
                  <p className="text-sm font-medium text-[#0F172A] leading-relaxed">
                    “{t.solidity.quote}”
                  </p>
                  <div className="mt-3 text-xs font-medium text-slate-500">
                    {t.solidity.poaCard.meta}
                  </div>
                </div>
              </article>
            </div>

            {/* Horizontal Technology Stack Slider */}
            <TechStackSlider
              language={language}
              title={t.solidity.stackTitle}
              subtitle={t.solidity.stackSubtitle}
              prevLabel={t.solidity.prevLabel}
              nextLabel={t.solidity.nextLabel}
            />
          </div>
        </section>

        {/* Section 4: Benefits & Deployment Scenarios */}
        <section id="benefits" className="border-t border-slate-200 bg-[#F8FAFC]">
          <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#1E40AF]">{t.benefits.kicker}</p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance">
                {t.benefits.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.benefits.subtitle}
              </p>
            </div>

            <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
              {t.benefits.items.map((item) => (
                <div
                  key={item.title}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-3">
                    <div className="font-mono text-lg font-semibold text-[#1E40AF] tabular-nums">
                      {item.metric}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">{item.context}</div>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="text-lg font-semibold text-[#0F172A]">{item.title}</h3>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14">
              <h3 className="text-base font-semibold text-[#0F172A]">
                {t.benefits.useCasesTitle}
              </h3>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {t.benefits.useCases.map((useCase) => (
                  <div
                    key={useCase.sector}
                    className="p-5 bg-white border border-slate-200 rounded-xl"
                  >
                    <h4 className="text-sm font-semibold text-[#0F172A]">{useCase.sector}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{useCase.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Contact & Mailgun Form */}
        <section id="contact" className="border-t border-slate-200 bg-white">
          <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#1E40AF]">{t.contact.kicker}</p>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance">
                  {t.contact.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {t.contact.subtitle}
                </p>

                <div className="mt-10 pt-8 border-t border-slate-200">
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    {t.contact.channelsTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t.contact.channelsNote}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {SOCIAL_LINKS.map((social) => (
                      <li key={social.id}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between w-full sm:w-auto sm:min-w-[260px] px-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-lg text-sm text-slate-800 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                        >
                          <span>
                            <span className="font-medium">{social.label}</span>
                            <span className="mx-2 text-slate-400" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-slate-500">{social.handle}</span>
                          </span>
                          <ArrowUpRight className="w-4 h-4 shrink-0 ml-3" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm language={language} copy={t.contact.form} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <div className="text-base font-bold tracking-tight text-[#0F172A]">
                longstorage
              </div>
              <a
                href="https://longstorage.app"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-xs font-mono text-[#1E40AF] hover:underline underline-offset-4"
              >
                <span>longstorage.app</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 max-w-sm">
                {t.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold text-[#0F172A]">{t.footer.navigationTitle}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <a href="#overview" className="hover:text-[#0F172A] transition-colors">
                    {t.nav.overview}
                  </a>
                </li>
                <li>
                  <a href="#architecture" className="hover:text-[#0F172A] transition-colors">
                    {t.nav.architecture}
                  </a>
                </li>
                <li>
                  <a href="#solidity" className="hover:text-[#0F172A] transition-colors">
                    {t.nav.solidity}
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="hover:text-[#0F172A] transition-colors">
                    {t.nav.benefits}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#0F172A] transition-colors">
                    {t.nav.contact}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-[#0F172A]">{t.footer.socialTitle}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#0F172A] transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold text-[#0F172A]">{t.footer.languageTitle}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLanguage(item.code)}
                    className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                      language === item.code
                        ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {item.short}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 text-xs text-slate-500">
            © {new Date().getFullYear()} {t.footer.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
}
