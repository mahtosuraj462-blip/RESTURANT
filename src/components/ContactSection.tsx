import { useState, type FormEvent } from 'react';
import { Check, Copy, MapPin, Phone } from 'lucide-react';

export const RESTAURANT_PHONE_RAW = '9065942604';
export const RESTAURANT_PHONE_HREF = 'tel:+919065942604';
export const RESTAURANT_PHONE_DISPLAY = '+91 9065942604';

interface FormState {
  name: string;
  phone: string;
  guests: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  guests: '2',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_PHONE_RAW);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!digits) {
      nextErrors.phone = 'Please enter your mobile number.';
    } else if (digits.length < 10 || digits.length > 12) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedData({ ...form });
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full scroll-mt-[72px] border-t border-hairline bg-white py-16 sm:py-20 lg:scroll-mt-[80px] lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct Contact Details Column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="font-sans text-[12px] font-medium tracking-[0.18em] text-gold-deep">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-charcoal [text-wrap:balance]"
            >
              Plan your visit
            </h2>
            <p className="mt-4 max-w-[46ch] font-sans text-[15px] leading-[1.7] text-charcoal-soft sm:text-[16px]">
              Call us directly for table reservations, family dinners, or private dining enquiries,
              or leave your details and our team will reach out.
            </p>

            <div className="mt-8 divide-y divide-hairline border-y border-hairline">
              <div className="flex items-start justify-between gap-4 py-5">
                <div className="flex items-start gap-3.5">
                  <Phone
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="font-sans text-[12px] font-medium tracking-[0.06em] text-charcoal-soft">
                      Mobile Number
                    </p>
                    <a
                      href={RESTAURANT_PHONE_HREF}
                      className="font-heading mt-1 inline-block text-[20px] font-semibold leading-snug tracking-[-0.01em] text-charcoal tabular-nums transition-colors duration-200 hover:text-gold-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-4 rounded-[2px]"
                    >
                      {RESTAURANT_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy mobile number"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-[4px] border border-hairline bg-white px-3 py-1.5 font-sans text-[13px] font-medium text-charcoal-soft transition-colors duration-150 hover:border-gold hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2"
                >
                  {copied ? (
                    <>
                      <Check aria-hidden="true" className="h-3.5 w-3.5 text-gold-deep" strokeWidth={2} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="font-sans text-[12px] font-medium tracking-[0.06em] text-charcoal-soft">
                    Location
                  </p>
                  <p className="font-heading mt-1 text-[16px] font-semibold text-charcoal">
                    Big Restaurant, Dhanbad
                  </p>
                  <p className="mt-0.5 font-sans text-[14px] text-charcoal-soft">
                    Jharkhand, India
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={RESTAURANT_PHONE_HREF}
                className="inline-flex min-h-[46px] items-center gap-2.5 whitespace-nowrap rounded-[4px] bg-gold px-6 py-3 font-heading text-[14px] font-semibold leading-none tracking-[0.01em] text-charcoal shadow-[0_1px_2px_rgba(23,23,23,0.08)] transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-gold-hover hover:shadow-[0_4px_14px_-4px_rgba(201,154,69,0.5)] active:bg-gold-active active:translate-y-[0.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2"
              >
                <Phone aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
                <span className="tabular-nums">Call {RESTAURANT_PHONE_RAW}</span>
              </a>
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="rounded-[4px] border border-hairline bg-canvas p-6 sm:p-8 lg:col-span-7 lg:p-10">
            {submittedData ? (
              <div className="flex h-full flex-col justify-center py-8" role="status" aria-live="polite">
                <p className="font-sans text-[12px] font-medium tracking-[0.16em] text-gold-deep">
                  Enquiry Noted
                </p>
                <h3 className="font-heading mt-2 text-[22px] font-semibold text-charcoal">
                  Thank you, {submittedData.name}
                </h3>
                <p className="mt-3 max-w-[48ch] font-sans text-[15px] leading-[1.65] text-charcoal-soft">
                  For immediate table confirmation for {submittedData.guests}{' '}
                  {Number(submittedData.guests) === 1 ? 'guest' : 'guests'}, please call us directly
                  on{' '}
                  <a
                    href={RESTAURANT_PHONE_HREF}
                    className="font-medium text-charcoal underline decoration-gold underline-offset-4 tabular-nums hover:text-gold-deep"
                  >
                    {RESTAURANT_PHONE_DISPLAY}
                  </a>
                  .
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={RESTAURANT_PHONE_HREF}
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-[4px] bg-gold px-5 py-2.5 font-heading text-[14px] font-semibold text-charcoal transition-colors duration-200 hover:bg-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2"
                  >
                    <Phone aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
                    <span>Call Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-[4px] border border-hairline bg-white px-5 py-2.5 font-sans text-[14px] font-medium text-charcoal transition-colors duration-150 hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-heading text-[18px] font-semibold text-charcoal">
                    Send an enquiry
                  </h3>
                  <p className="mt-1 font-sans text-[14px] text-charcoal-soft">
                    Fields marked with an asterisk are required.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-sans text-[13px] font-medium text-charcoal"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, name: event.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className={`mt-1.5 min-h-[44px] w-full rounded-[4px] border bg-white px-3.5 py-2.5 font-sans text-[15px] text-charcoal placeholder:text-[#8c8c8c] transition-colors duration-150 focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                        errors.name ? 'border-[#b91c1c]' : 'border-hairline'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 font-sans text-[12px] text-[#b91c1c]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-sans text-[13px] font-medium text-charcoal"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, phone: event.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      placeholder="10-digit mobile number"
                      className={`mt-1.5 min-h-[44px] w-full rounded-[4px] border bg-white px-3.5 py-2.5 font-sans text-[15px] text-charcoal placeholder:text-[#8c8c8c] tabular-nums transition-colors duration-150 focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                        errors.phone ? 'border-[#b91c1c]' : 'border-hairline'
                      }`}
                    />
                    {errors.phone && (
                      <p id="contact-phone-error" className="mt-1.5 font-sans text-[12px] text-[#b91c1c]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-guests"
                    className="block font-sans text-[13px] font-medium text-charcoal"
                  >
                    Guests
                  </label>
                  <select
                    id="contact-guests"
                    name="guests"
                    value={form.guests}
                    onChange={(event) => setForm((prev) => ({ ...prev, guests: event.target.value }))}
                    className="mt-1.5 min-h-[44px] w-full rounded-[4px] border border-hairline bg-white px-3.5 py-2.5 font-sans text-[15px] text-charcoal transition-colors duration-150 focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/30 sm:max-w-[200px]"
                  >
                    {['1', '2', '3', '4', '5', '6', '8', '10+'].map((count) => (
                      <option key={count} value={count}>
                        {count} {count === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-sans text-[13px] font-medium text-charcoal"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                    placeholder="Preferred date, time, or seating request"
                    className="mt-1.5 w-full resize-none rounded-[4px] border border-hairline bg-white px-3.5 py-2.5 font-sans text-[15px] leading-relaxed text-charcoal placeholder:text-[#8c8c8c] transition-colors duration-150 focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/30"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-[4px] bg-charcoal px-7 py-3 font-heading text-[14px] font-semibold leading-none tracking-[0.01em] text-white transition-colors duration-200 hover:bg-[#2b2b2b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2"
                  >
                    Send Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
