import { useEffect, useId, useRef, useState } from "react";
import type { UiCopy } from "../../data/ui-copy";
import {
  EMAIL_HTML_PATTERN,
  isValidEmailAddress,
  isValidPhoneNumber,
  PHONE_HTML_PATTERN,
} from "../../lib/contact-validation";
import type { Locale } from "../../lib/i18n";

export interface WizardServiceOption {
  slug: string;
  code: string;
  title: string;
}

interface ProjectBriefWizardProps {
  locale: Locale;
  sourcePath: string;
  services: WizardServiceOption[];
  copy: UiCopy["wizard"];
  bookingUrl: string;
  privacyHref: string;
  initialServiceSlug?: string;
}

export default function ProjectBriefWizard({
  locale,
  sourcePath,
  services,
  copy,
  bookingUrl,
  privacyHref,
  initialServiceSlug,
}: ProjectBriefWizardProps) {
  const uid = useId();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialServiceSlug ? [initialServiceSlug] : [],
  );
  const [budgetBand, setBudgetBand] = useState<string>(copy.budgets[1] ?? "");
  const [timeline, setTimeline] = useState<string>(copy.timelines[1] ?? "");
  const [fullName, setFullName] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [website, setWebsite] = useState<string>("");

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>("");
  const [submitted, setSubmitted] = useState<{
    leadId: string;
    telegramUrl: string;
  } | null>(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const svc = params.get("service");
    if (svc && services.some((item) => item.slug === svc)) {
      setSelectedServices((prev) => (prev.includes(svc) ? prev : [svc, ...prev]));
    }
  }, [services]);

  const toggleService = (slug: string) => {
    setSelectedServices((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      if (next.length > 0 && fieldErrors.services) {
        setFieldErrors((errs) => {
          const clone = { ...errs };
          delete clone.services;
          return clone;
        });
      }
      return next;
    });
  };

  const validateSingleField = (
    field: "fullName" | "email" | "phone" | "message",
    value: string,
  ) => {
    const trimmed = value.trim();
    let msg = "";
    if (field === "fullName" && (trimmed.length < 2 || trimmed.length > 120)) {
      msg = copy.errors.fullName;
    }
    if (field === "email" && !isValidEmailAddress(trimmed)) {
      msg = copy.errors.email;
    }
    if (field === "phone" && !isValidPhoneNumber(trimmed)) {
      msg = copy.errors.phone;
    }
    if (field === "message" && (trimmed.length < 10 || trimmed.length > 2000)) {
      msg = copy.errors.message;
    }

    setFieldErrors((prev) => {
      const next = { ...prev };
      if (msg) next[field] = msg;
      else delete next[field];
      return next;
    });

    if (msg) {
      setLiveAnnouncement(msg);
    }
  };

  const goNextFromStep1 = () => {
    if (selectedServices.length === 0) {
      setFieldErrors((prev) => ({ ...prev, services: copy.errors.services }));
      setLiveAnnouncement(copy.errors.services);
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");

    const errors: Record<string, string> = {};
    if (selectedServices.length === 0) errors.services = copy.errors.services;
    if (fullName.trim().length < 2 || fullName.trim().length > 120) {
      errors.fullName = copy.errors.fullName;
    }
    if (!isValidEmailAddress(email)) errors.email = copy.errors.email;
    if (!isValidPhoneNumber(phone)) errors.phone = copy.errors.phone;
    if (message.trim().length < 10 || message.trim().length > 2000) {
      errors.message = copy.errors.message;
    }

    if (Object.keys(errors).length > 0) {
      setTouched({ fullName: true, email: true, phone: true, message: true });
      setFieldErrors(errors);
      if (errors.services) {
        setStep(1);
      } else if (errors.fullName) {
        nameRef.current?.focus();
      } else if (errors.email) {
        emailRef.current?.focus();
      } else if (errors.phone) {
        phoneRef.current?.focus();
      } else if (errors.message) {
        messageRef.current?.focus();
      }
      setLiveAnnouncement(Object.values(errors)[0] ?? copy.errors.generic);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          services: selectedServices,
          budgetBand,
          timeline,
          message: message.trim(),
          locale,
          sourcePath,
          website,
        }),
      });

      let payload: {
        ok?: boolean;
        leadId?: string;
        telegramUrl?: string;
        fieldErrors?: Record<string, string>;
        error?: string;
      } = {};
      try {
        payload = (await response.json()) as typeof payload;
      } catch {
        payload = {};
      }

      if (!response.ok || !payload.ok || !payload.leadId || !payload.telegramUrl) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
          if (payload.fieldErrors.services) {
            setStep(1);
          }
        }
        setSubmitError(payload.error || copy.errors.generic);
        setLiveAnnouncement(payload.error || copy.errors.generic);
        return;
      }

      setSubmitted({
        leadId: payload.leadId,
        telegramUrl: payload.telegramUrl,
      });
      if (typeof window !== "undefined") {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "generate_lead",
          lead_id: payload.leadId,
          lead_locale: locale,
          lead_services: selectedServices,
          lead_budget_band: budgetBand || "unspecified",
          lead_timeline: timeline || "unspecified",
          page_path: sourcePath,
        });
      }
      setLiveAnnouncement(copy.successTitle);
    } catch {
      setSubmitError(copy.errors.generic);
      setLiveAnnouncement(copy.errors.generic);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded border border-[#1F6F4A] bg-[#FFFFFF] p-7 sm:p-9">
        <div className="inline-flex items-center gap-2 rounded bg-[#EAF6F0] px-3 py-1 font-mono text-xs font-semibold text-[#155739]">
          <span aria-hidden="true">✓</span>
          <span>{submitted.leadId}</span>
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-[#111317]">
          {copy.successTitle}
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4E535D]">
          {copy.successBody}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={submitted.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            {copy.openTelegram}
          </a>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-light"
          >
            {copy.bookCall}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setStep(1);
              setMessage("");
            }}
            className="min-h-11 px-3 font-mono text-xs text-[#555A64] underline hover:text-[#111317]"
          >
            {copy.resetBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded border border-[#D6D3C9] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10">
      {/* Polite screen reader announcer */}
      <div aria-live="polite" className="sr-only-live">
        {liveAnnouncement}
      </div>

      {/* Step progress header (stacks cleanly at 320px) */}
      <ol className="mb-8 grid grid-cols-1 gap-2 sm:grid-cols-3 border-b border-[#ECEAE3] pb-5">
        {(
          [
            [1, copy.step1Label],
            [2, copy.step2Label],
            [3, copy.step3Label],
          ] as const
        ).map(([idx, label]) => (
          <li key={idx}>
            <button
              type="button"
              onClick={() => {
                if (idx === 1 || selectedServices.length > 0) setStep(idx);
              }}
              aria-current={step === idx ? "step" : undefined}
              className={`w-full rounded border px-3 py-2.5 text-left font-mono text-xs font-medium transition-colors ${
                step === idx
                  ? "border-[#0B0C0F] bg-[#0B0C0F] text-[#F4F3EE]"
                  : idx < step
                    ? "border-[#E63E1C]/40 bg-[#FFF7F5] text-[#111317]"
                    : "border-[#E2DFD6] bg-[#F8F7F4] text-[#555A64]"
              }`}
            >
              {label}
            </button>
          </li>
        ))}
      </ol>

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot anti-spam */}
        <div className="sr-only-live" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input
            id={`${uid}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {/* Step 1: Select services */}
        {step === 1 && (
          <div>
            <p className="mb-4 font-display text-base font-semibold text-[#111317]">
              {copy.selectServicesPrompt}
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((svc) => {
                const checked = selectedServices.includes(svc.slug);
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleService(svc.slug)}
                    className={`flex min-h-12 items-start gap-2.5 rounded border px-3.5 py-3 text-left transition-colors ${
                      checked
                        ? "border-[#E63E1C] bg-[#FFF4F1] text-[#111317]"
                        : "border-[#D6D3C9] bg-[#FFFFFF] text-[#2A2E37] hover:border-[#111317]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                        checked ? "text-[#E63E1C]" : "text-[#7A7F8A]"
                      }`}
                    >
                      {svc.code}
                    </span>
                    <span className="text-sm font-medium leading-snug">{svc.title}</span>
                  </button>
                );
              })}
            </div>

            {fieldErrors.services && (
              <p role="alert" className="mt-3 text-sm font-medium text-[#C93112]">
                {fieldErrors.services}
              </p>
            )}

            <div className="mt-7 flex justify-end">
              <button type="button" onClick={goNextFromStep1} className="btn-primary">
                <span>{copy.nextBtn}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Budget & Timeline */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <p className="mb-3 font-display text-sm font-semibold text-[#111317]">
                {copy.budgetLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {copy.budgets.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={budgetBand === option}
                    onClick={() => setBudgetBand(option)}
                    className={`min-h-11 rounded border px-4 py-2 text-sm font-medium transition-colors ${
                      budgetBand === option
                        ? "border-[#0B0C0F] bg-[#0B0C0F] text-[#FFFFFF]"
                        : "border-[#D6D3C9] bg-[#FFFFFF] text-[#2A2E37] hover:border-[#111317]"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 font-display text-sm font-semibold text-[#111317]">
                {copy.timelineLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {copy.timelines.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={timeline === option}
                    onClick={() => setTimeline(option)}
                    className={`min-h-11 rounded border px-4 py-2 text-sm font-medium transition-colors ${
                      timeline === option
                        ? "border-[#E63E1C] bg-[#E63E1C] text-[#FFFFFF]"
                        : "border-[#D6D3C9] bg-[#FFFFFF] text-[#2A2E37] hover:border-[#111317]"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3">
              <button type="button" onClick={() => setStep(1)} className="btn-secondary-light">
                ← {copy.backBtn}
              </button>
              <button type="button" onClick={() => setStep(3)} className="btn-primary">
                {copy.nextBtn} →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Contact details & Project summary */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${uid}-name`}
                  className="block font-display text-sm font-semibold text-[#111317]"
                >
                  {copy.nameLabel} *
                </label>
                <span id={`${uid}-name-hint`} className="mt-1 mb-1.5 block text-xs text-[#555A64]">
                  {copy.nameHint}
                </span>
                <input
                  ref={nameRef}
                  id={`${uid}-name`}
                  name="fullName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (touched.fullName) validateSingleField("fullName", e.target.value);
                  }}
                  onBlur={(e) => {
                    setTouched((prev) => ({ ...prev, fullName: true }));
                    validateSingleField("fullName", e.target.value);
                  }}
                  aria-invalid={fieldErrors.fullName ? "true" : "false"}
                  aria-describedby={
                    fieldErrors.fullName
                      ? `${uid}-name-hint ${uid}-name-error`
                      : `${uid}-name-hint`
                  }
                  className="field-input"
                />
                {fieldErrors.fullName && (
                  <p id={`${uid}-name-error`} className="mt-1.5 text-xs font-medium text-[#C93112]">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${uid}-company`}
                  className="block font-display text-sm font-semibold text-[#111317]"
                >
                  {copy.companyLabel}
                </label>
                <span className="mt-1 mb-1.5 block text-xs text-[#555A64]">&nbsp;</span>
                <input
                  id={`${uid}-company`}
                  name="company"
                  type="text"
                  maxLength={140}
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="field-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${uid}-email`}
                  className="block font-display text-sm font-semibold text-[#111317]"
                >
                  {copy.emailLabel} *
                </label>
                <span id={`${uid}-email-hint`} className="mt-1 mb-1.5 block text-xs text-[#555A64]">
                  {copy.emailHint}
                </span>
                <input
                  ref={emailRef}
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  maxLength={160}
                  pattern={EMAIL_HTML_PATTERN}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (touched.email) validateSingleField("email", e.target.value);
                  }}
                  onBlur={(e) => {
                    setTouched((prev) => ({ ...prev, email: true }));
                    validateSingleField("email", e.target.value);
                  }}
                  aria-invalid={fieldErrors.email ? "true" : "false"}
                  aria-describedby={
                    fieldErrors.email
                      ? `${uid}-email-hint ${uid}-email-error`
                      : `${uid}-email-hint`
                  }
                  className="field-input"
                />
                {fieldErrors.email && (
                  <p id={`${uid}-email-error`} className="mt-1.5 text-xs font-medium text-[#C93112]">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${uid}-phone`}
                  className="block font-display text-sm font-semibold text-[#111317]"
                >
                  {copy.phoneLabel} *
                </label>
                <span id={`${uid}-phone-hint`} className="mt-1 mb-1.5 block text-xs text-[#555A64]">
                  {copy.phoneHint}
                </span>
                <input
                  ref={phoneRef}
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  maxLength={32}
                  pattern={PHONE_HTML_PATTERN}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (touched.phone) validateSingleField("phone", e.target.value);
                  }}
                  onBlur={(e) => {
                    setTouched((prev) => ({ ...prev, phone: true }));
                    validateSingleField("phone", e.target.value);
                  }}
                  aria-invalid={fieldErrors.phone ? "true" : "false"}
                  aria-describedby={
                    fieldErrors.phone
                      ? `${uid}-phone-hint ${uid}-phone-error`
                      : `${uid}-phone-hint`
                  }
                  className="field-input"
                />
                {fieldErrors.phone && (
                  <p id={`${uid}-phone-error`} className="mt-1.5 text-xs font-medium text-[#C93112]">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor={`${uid}-message`}
                className="block font-display text-sm font-semibold text-[#111317]"
              >
                {copy.messageLabel} *
              </label>
              <span id={`${uid}-message-hint`} className="mt-1 mb-1.5 block text-xs text-[#555A64]">
                {copy.messageHint}
              </span>
              <textarea
                ref={messageRef}
                id={`${uid}-message`}
                name="message"
                rows={4}
                required
                minLength={10}
                maxLength={2000}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (touched.message) validateSingleField("message", e.target.value);
                }}
                onBlur={(e) => {
                  setTouched((prev) => ({ ...prev, message: true }));
                  validateSingleField("message", e.target.value);
                }}
                aria-invalid={fieldErrors.message ? "true" : "false"}
                aria-describedby={
                  fieldErrors.message
                    ? `${uid}-message-hint ${uid}-message-error`
                    : `${uid}-message-hint`
                }
                className="field-input min-h-28 resize-y"
              />
              {fieldErrors.message && (
                <p id={`${uid}-message-error`} className="mt-1.5 text-xs font-medium text-[#C93112]">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {submitError && (
              <p role="alert" className="rounded border border-[#C93112]/30 bg-[#FFF4F1] p-3 text-sm text-[#C93112]">
                {submitError}
              </p>
            )}

            <p className="text-xs text-[#555A64]">
              <a href={privacyHref} className="underline hover:text-[#111317]">
                {copy.privacyNote}
              </a>
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button type="button" onClick={() => setStep(2)} className="btn-secondary-light">
                ← {copy.backBtn}
              </button>
              <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-60">
                {submitting ? copy.submittingBtn : copy.submitBtn}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
