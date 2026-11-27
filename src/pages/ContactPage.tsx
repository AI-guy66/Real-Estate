import { useEffect, useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/properties';
import { MapPlaceholder } from '../components/MapPlaceholder';

interface ContactPageProps {
  initialInterest?: string;
}

const INTEREST_OPTIONS = [
  'Buying',
  'Renting',
  'Selling',
  'Management',
  'Valuation',
] as const;

export function ContactPage({ initialInterest }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState<string>(initialInterest || 'Buying');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialInterest) {
      setInterest(initialInterest);
    }
  }, [initialInterest]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setError('Please complete all required fields before sending your message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappHref = getWhatsAppLink(
    `Hello Tsavo, I am interested in ${interest} in Embakasi, Nairobi and would like to speak with an advisor.`
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-[#8F641B]">
          Contact Tsavo
        </p>
        <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#0B1D33]">
          Speak with an Embakasi Property Advisor
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Book a viewing, list a property for sale or management, or visit our office along Fedha Road in Embakasi.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#0B1D33]">
            Send Us a Message
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            We respond to all enquiries within 2 business hours during office hours.
          </p>

          {submitted ? (
            <div className="mt-6 p-6 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950">
              <h3 className="text-base font-bold">Message sent successfully</h3>
              <p className="mt-2 text-sm leading-relaxed">
                Thank you, {name}. Your enquiry regarding{' '}
                <span className="font-semibold">{interest}</span> has been logged with our Embakasi team. We will call or WhatsApp you at{' '}
                <span className="font-semibold tabular-nums">{phone}</span> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="mt-4 inline-flex items-center px-4 py-2 bg-[#0B1D33] text-white text-xs font-semibold rounded-md hover:bg-[#132C4A] cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {error && (
                <p
                  role="alert"
                  className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md p-3"
                >
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Grace Wambui"
                    className="w-full h-11 px-3 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+254 712 345 678"
                    className="w-full h-11 px-3 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    I am interested in
                  </label>
                  <select
                    id="contact-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt === 'Buying'
                          ? 'Buying a Property or Land'
                          : opt === 'Renting'
                          ? 'Renting an Apartment / Home'
                          : opt === 'Selling'
                          ? 'Selling / Listing My Property'
                          : opt === 'Management'
                          ? 'Property Management'
                          : 'Property Valuation'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  How can we help?
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred Embakasi neighborhood, budget in KES, or property details if listing..."
                  className="w-full p-3 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 h-11 bg-[#0B1D33] text-white text-sm font-semibold rounded-md hover:bg-[#132C4A] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Office Details & Business Hours */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#0B1D33]">
              Embakasi Office Details
            </h2>

            <ul className="space-y-4 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8F641B] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#0B1D33]">Office Address</p>
                  <p className="text-slate-600 mt-0.5">{BUSINESS_INFO.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#8F641B] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#0B1D33]">Phone Line</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-slate-600 hover:text-[#0B1D33] tabular-nums mt-0.5 inline-block"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#8F641B] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#0B1D33]">Email</p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-slate-600 hover:text-[#0B1D33] mt-0.5 inline-block"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#8F641B] shrink-0 mt-1" />
                <div className="w-full">
                  <p className="font-semibold text-[#0B1D33]">Business Hours</p>
                  <dl className="mt-1.5 space-y-1.5 text-xs text-slate-600">
                    {BUSINESS_INFO.hours.map((row) => (
                      <div key={row.days} className="flex justify-between gap-4">
                        <dt>{row.days}</dt>
                        <dd className="font-medium text-[#0B1D33] tabular-nums">
                          {row.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            </ul>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 px-4 inline-flex items-center justify-center gap-2 bg-[#15803D] text-white text-sm font-semibold rounded-md hover:bg-[#166534] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp Now</span>
            </a>
          </div>

          <MapPlaceholder
            title="Tsavo Embakasi Office"
            subtitle="Fedha Road Commercial Arcade, Suite 12 · Off Outer Ring Rd"
            landmarks={[
              '2 min from Fedha Stage',
              'Opposite Nyayo Estate Gate B',
              'Free client parking on site',
            ]}
          />
        </div>
      </div>
    </div>
  );
}
