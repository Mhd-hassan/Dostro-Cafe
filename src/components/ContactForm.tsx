import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export const ENQUIRY_TYPES = [
  'General Enquiry',
  'Menu Enquiry',
  'Location Enquiry',
  'Group Gathering',
  'Catering / Events',
  'Franchise Enquiry',
  'Feedback',
  'Other',
] as const;

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s\-()]{7,20}$/;

function resolveInitialEnquiryType(param: string | null): string {
  if (!param) return 'General Enquiry';
  const found = ENQUIRY_TYPES.find(
    (type) => type.toLowerCase() === param.toLowerCase(),
  );
  return found ?? 'General Enquiry';
}

export function ContactForm() {
  const [searchParams] = useSearchParams();
  const initialType = resolveInitialEnquiryType(searchParams.get('type'));

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    enquiryType: initialType,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const param = searchParams.get('type');
    if (param) {
      setValues((prev) => ({
        ...prev,
        enquiryType: resolveInitialEnquiryType(param),
      }));
    }
  }, [searchParams]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!PHONE_PATTERN.test(data.phone.trim())) {
      next.phone = 'Please enter a valid phone number (7–20 digits).';
    }
    if (!data.enquiryType) {
      next.enquiryType = 'Please select an enquiry type.';
    }
    if (data.message.trim().length < 15) {
      next.message = 'Please share a few details (at least 15 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setPrepared(false);
    setCopied(false);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const formattedMessage = [
    `Hello DOSTRO CAFE,`,
    '',
    `Enquiry Type: ${values.enquiryType}`,
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    '',
    values.message.trim(),
  ].join('\n');

  const configuredEmail = BUSINESS_CONFIG.contact.email;
  const whatsappDigits =
    BUSINESS_CONFIG.contact.whatsappNumber?.replace(/\D/g, '') ?? '';

  const mailtoHref = configuredEmail
    ? `mailto:${configuredEmail}?subject=${encodeURIComponent(
        `[DOSTRO CAFE] ${values.enquiryType} — ${values.fullName.trim()}`,
      )}&body=${encodeURIComponent(formattedMessage)}`
    : null;

  const whatsappHref =
    whatsappDigits.length >= 8
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
          formattedMessage,
        )}`
      : null;

  const handlePrepare = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPrepared(false);
      return;
    }
    setErrors({});
    setPrepared(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'mt-2 w-full rounded-sm border bg-[#041C16] px-4 py-3 text-sm text-[#F6F0E4] placeholder:text-[#EEE5D5]/40 transition-colors focus:border-[#C9A45C] focus:outline-none';

  return (
    <form
      onSubmit={handlePrepare}
      noValidate
      className="rounded-sm border border-[#C9A45C]/30 bg-[#09271F] p-6 sm:p-10"
    >
      <div className="mb-8">
        <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
          Enquiry Message Builder
        </p>
        <h2 className="mt-2 font-display text-2xl font-medium text-[#F6F0E4] sm:text-3xl">
          Start a Conversation With DOSTRO.
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#EEE5D5]/70">
          This is a static website with no backend database. Complete the fields
          below to prepare your message for email, WhatsApp, or copying directly.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-medium tracking-[0.06em] text-[#EEE5D5]"
          >
            Full Name <span className="text-[#C9A45C]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBaseClass} ${
              errors.fullName ? 'border-red-400/70' : 'border-[#C9A45C]/25'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-300">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium tracking-[0.06em] text-[#EEE5D5]"
          >
            Email <span className="text-[#C9A45C]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={`${inputBaseClass} ${
              errors.email ? 'border-red-400/70' : 'border-[#C9A45C]/25'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-300">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-medium tracking-[0.06em] text-[#EEE5D5]"
          >
            Phone Number <span className="text-[#C9A45C]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 ..."
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBaseClass} ${
              errors.phone ? 'border-red-400/70' : 'border-[#C9A45C]/25'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-300">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiryType"
            className="block text-xs font-medium tracking-[0.06em] text-[#EEE5D5]"
          >
            Enquiry Type <span className="text-[#C9A45C]">*</span>
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            value={values.enquiryType}
            onChange={(e) => handleChange('enquiryType', e.target.value)}
            aria-invalid={Boolean(errors.enquiryType)}
            className={`${inputBaseClass} ${
              errors.enquiryType ? 'border-red-400/70' : 'border-[#C9A45C]/25'
            }`}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#041C16] text-[#F6F0E4]">
                {type}
              </option>
            ))}
          </select>
          {errors.enquiryType && (
            <p className="mt-1.5 text-xs text-red-300">{errors.enquiryType}</p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="message"
          className="block text-xs font-medium tracking-[0.06em] text-[#EEE5D5]"
        >
          Message <span className="text-[#C9A45C]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Tell us about your visit, gathering, menu question, or franchise interest..."
          aria-invalid={Boolean(errors.message)}
          className={`${inputBaseClass} resize-y ${
            errors.message ? 'border-red-400/70' : 'border-[#C9A45C]/25'
          }`}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-300">{errors.message}</p>
        )}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#041C16] transition-colors duration-200 hover:bg-[#D9B66F] sm:w-auto"
        >
          <span>Prepare Enquiry Message</span>
        </button>

        <p className="text-xs text-[#EEE5D5]/55">
          Messages are not stored on this website.
        </p>
      </div>

      {prepared && (
        <div
          role="region"
          aria-label="Prepared enquiry message"
          className="mt-8 rounded-sm border border-[#C9A45C]/45 bg-[#041C16] p-5"
        >
          <p className="font-display text-lg text-[#E6C98A]">
            Your Message Is Ready to Send
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#EEE5D5]/75">
            Choose an option below to send your enquiry directly. This form does
            not submit or save messages automatically.
          </p>

          <pre className="mt-4 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-sm border border-[#C9A45C]/20 bg-[#09271F]/70 p-4 font-sans text-xs leading-relaxed text-[#F6F0E4]/90">
            {formattedMessage}
          </pre>

          <div className="mt-5 flex flex-wrap gap-3">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#C9A45C] px-5 py-2.5 text-xs font-semibold tracking-[0.07em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </a>
            )}
            {mailtoHref && (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#C9A45C]/65 px-5 py-2.5 text-xs font-semibold tracking-[0.07em] text-[#E6C98A] transition-colors hover:bg-[#063B2D]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send via Email App</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#C9A45C]/45 px-5 py-2.5 text-xs font-semibold tracking-[0.07em] text-[#EEE5D5] transition-colors hover:border-[#E6C98A] hover:text-[#E6C98A]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#E6C98A]" aria-hidden="true" />
                  <span>Copied Message</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>

          {!mailtoHref && !whatsappHref && (
            <p className="mt-3 text-xs text-[#EEE5D5]/55">
              Direct Email and WhatsApp buttons activate once verified contact
              details are added in{' '}
              <span className="text-[#E6C98A]">src/config/business.ts</span>.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
