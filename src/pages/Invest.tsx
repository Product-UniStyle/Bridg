import { useState } from 'react';
import { X, Check } from 'lucide-react';
import PageLayout from '../components/shared/PageLayout';
import LiquidSelect from '../components/shared/LiquidSelect';
import { useLeadForm } from '../lib/useLeadForm';
import { DIAL_CODE_OPTIONS } from '../data/countryCodes';

type Field = 'name' | 'email' | 'mobileCountryCode' | 'mobileNumber' | 'message';
type FormData = Record<Field, string>;

const EMPTY: FormData = { name: '', email: '', mobileCountryCode: '', mobileNumber: '', message: '' };

function findErrors(data: FormData): Partial<FormData> {
  const errors: Partial<FormData> = {};
  if (!data.name.trim()) errors.name = 'Please enter your name.';
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(data.email.trim())) {
    errors.email = 'Please enter a valid email, like name@example.com.';
  }
  if (!data.mobileCountryCode) errors.mobileCountryCode = 'Please choose your country code.';
  const digits = data.mobileNumber.replace(/\D/g, '');
  if (!/^[\d\s()-]+$/.test(data.mobileNumber.trim()) || digits.length < 6 || digits.length > 14) {
    errors.mobileNumber = 'Please enter a valid mobile number, without the country code.';
  }
  if (!data.message.trim()) errors.message = 'Please tell us how you would like to partner.';
  return errors;
}

function FieldError({ field, text }: { field: Field; text?: string }) {
  if (!text) return null;
  return <p id={`invest-${field}-error`} className="text-red-600 text-xs mt-1">{text}</p>;
}

export default function Invest() {
  const [formData, setFormData] = useState<FormData>(EMPTY);
  const [fieldErrors, setFieldErrors] = useState<Partial<FormData>>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const { sending, error, sendLead } = useLeadForm();

  const updateField = (field: Field, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const errorProps = (field: Field) => ({
    id: `invest-${field}`,
    'aria-invalid': Boolean(fieldErrors[field]),
    'aria-describedby': fieldErrors[field] ? `invest-${field}-error` : undefined,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = findErrors(formData);
    setFieldErrors(errors);
    const firstWrong = Object.keys(errors)[0];
    if (firstWrong) {
      document.getElementById(`invest-${firstWrong}`)?.focus();
      return;
    }
    const sent = await sendLead({
      form: 'Partner / Investor',
      name: formData.name,
      email: formData.email,
      phone: `${formData.mobileCountryCode} ${formData.mobileNumber.trim()}`,
      message: formData.message,
    });
    if (!sent) return;
    setFormData(EMPTY);
    setShowSuccess(true);
  };

  return (
    <PageLayout>
      <div className="pt-20 md:pt-24 pb-16 px-6 md:px-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-10 items-center justify-items-center">
          {/* Left: copy */}
          <div className="max-w-md">
            <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#00A868' }}>
              Become a Partner
            </h1>
            <div className="w-24 md:w-56 h-1 mb-8" style={{ backgroundColor: '#00A868' }} />

            <p className="text-base md:text-lg leading-relaxed mb-6" style={{ color: '#1A1A1A' }}>
              BRIDG is the world&apos;s first student led venture building platform, connecting students, startups, investors, universities, and industry leaders through one integrated ecosystem.
            </p>
            <p className="text-base md:text-lg leading-relaxed mb-6" style={{ color: '#1A1A1A' }}>
              We welcome partnerships with universities, incubators, accelerators, venture capital firms, angel investors, corporations, government organisations, and ecosystem enablers committed to shaping the future of entrepreneurship.
            </p>
            <p className="text-base md:text-lg leading-relaxed" style={{ color: '#1A1A1A' }}>
              Together, we&apos;re building the next generation of founders, startups, and industry defining companies.
            </p>
          </div>

          {/* Right: contact box */}
          <form onSubmit={handleSubmit} noValidate className="rounded-lg px-2 py-8 md:p-10 w-full max-w-[460px]">
            <h2 className="text-xl md:text-2xl text-center uppercase tracking-wide text-[#666] mb-8">
              Partner With BRIDG
            </h2>

            <div className="space-y-6">
              <div>
                <input
                  {...errorProps('name')}
                  type="text"
                  placeholder="Name *"
                  required
                  className="form-input-underline"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                />
                <FieldError field="name" text={fieldErrors.name} />
              </div>
              <div>
                <input
                  {...errorProps('email')}
                  type="email"
                  placeholder="Email *"
                  required
                  className="form-input-underline"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />
                <FieldError field="email" text={fieldErrors.email} />
              </div>
              <div>
                <div className="flex gap-3">
                  <div className="w-24 md:w-28 shrink-0">
                    <LiquidSelect
                      id="invest-mobileCountryCode"
                      placeholder="Code *"
                      value={formData.mobileCountryCode}
                      onChange={(v) => updateField('mobileCountryCode', v)}
                      options={DIAL_CODE_OPTIONS}
                    />
                  </div>
                  <input
                    {...errorProps('mobileNumber')}
                    type="tel"
                    placeholder="Mobile Number *"
                    required
                    className="form-input-underline flex-1 min-w-0"
                    value={formData.mobileNumber}
                    onChange={(e) => updateField('mobileNumber', e.target.value)}
                  />
                </div>
                <FieldError field="mobileCountryCode" text={fieldErrors.mobileCountryCode} />
                <FieldError field="mobileNumber" text={fieldErrors.mobileNumber} />
              </div>
              <div>
                <textarea
                  {...errorProps('message')}
                  placeholder="Message *"
                  required
                  className="form-input-underline resize-none h-20"
                  value={formData.message}
                  onChange={(e) => updateField('message', e.target.value)}
                />
                <FieldError field="message" text={fieldErrors.message} />
              </div>
            </div>

            {error && <p role="alert" className="text-center text-red-500 text-sm mt-6">{error}</p>}
            <div className="flex justify-center pt-8">
              <button type="submit" disabled={sending} className="yellow-btn disabled:opacity-60">{sending ? 'Sending...' : 'Submit'}</button>
            </div>
          </form>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="relative w-full max-w-md bg-white rounded-lg p-8 md:p-10 text-center">
            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="absolute top-4 right-4 text-[#1A1A1A] hover:opacity-60 transition-opacity"
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <div
              className="mx-auto mb-6 w-16 h-16 rounded-full border-2 flex items-center justify-center"
              style={{ borderColor: '#00A868' }}
            >
              <Check size={28} style={{ color: '#00A868' }} strokeWidth={3} />
            </div>

            <h2 className="text-2xl font-bold mb-4">Success</h2>

            <p className="text-base leading-relaxed mb-6" style={{ color: '#1A1A1A' }}>
              Thank you for your interest in partnering with BRIDG. We have received your submission and our team will get in touch with you shortly.
            </p>

            <p className="text-base leading-relaxed">
              Regards,
              <br />
              Team BRIDG
            </p>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
