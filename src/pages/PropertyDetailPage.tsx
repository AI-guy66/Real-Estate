import { useState } from 'react';
import { ArrowLeft, Check, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  PROPERTIES,
  formatKes,
  getWhatsAppLink,
} from '../data/properties';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MapPlaceholder } from '../components/MapPlaceholder';

interface PropertyDetailPageProps {
  propertyId: string;
  onBackToListings: () => void;
}

export function PropertyDetailPage({
  propertyId,
  onBackToListings,
}: PropertyDetailPageProps) {
  const property = PROPERTIES.find((p) => p.id === propertyId) || PROPERTIES[0];
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  // Enquiry Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(
    `I am interested in "${property.title}" in ${property.locationLabel}. Please share viewing availability.`
  );
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Please enter your name, phone number, and email address.');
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
    `Hello Tsavo, I would like to book a viewing or get more details for "${property.title}" (${formatKes(property.priceKes)}${property.priceSuffix ? ` ${property.priceSuffix}` : ''}) in ${property.locationLabel}.`
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Top Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={onBackToListings}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1D33] hover:text-[#8F641B] transition-colors cursor-pointer min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Listings</span>
        </button>

        <div className="text-xs text-slate-500 flex items-center gap-2">
          <span>Listings</span>
          <span aria-hidden="true">/</span>
          <span>{property.neighborhood}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#0B1D33] font-medium truncate max-w-[200px]">
            {property.title}
          </span>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Gallery, Description, Amenities, Map */}
        <div className="lg:col-span-8 space-y-8">
          {/* Photo Gallery */}
          <div>
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100 border border-slate-200">
              <ImageWithFallback
                src={property.images[activePhotoIndex] || property.images[0]}
                alt={`${property.title} — View ${activePhotoIndex + 1}`}
                fallbackTitle={property.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {property.images.map((imgSrc, idx) => (
                <button
                  key={`${property.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  aria-label={`View photo ${idx + 1} of ${property.title}`}
                  className={`aspect-[4/3] overflow-hidden rounded-md border-2 transition-all cursor-pointer ${
                    activePhotoIndex === idx
                      ? 'border-[#0B1D33]'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <ImageWithFallback
                    src={imgSrc}
                    alt={`${property.title} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Header & Key Specs */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8F641B]">
              <span>{property.purpose === 'sale' ? 'For Sale' : 'For Rent'}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-600">{property.locationLabel}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-600">{property.titleStatus}</span>
            </div>

            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1D33] [text-wrap:balance]">
              {property.title}
            </h1>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-slate-100 tabular-nums">
              <div>
                <p className="text-xs text-slate-500">Property Type</p>
                <p className="mt-1 text-sm font-semibold text-[#0B1D33]">
                  {property.category}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Bedrooms</p>
                <p className="mt-1 text-sm font-semibold text-[#0B1D33]">
                  {property.category === 'Land' ? 'N/A (Plot)' : property.bedrooms}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Bathrooms</p>
                <p className="mt-1 text-sm font-semibold text-[#0B1D33]">
                  {property.category === 'Land' ? 'N/A (Plot)' : property.bathrooms}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Floor / Plot Size</p>
                <p className="mt-1 text-sm font-semibold text-[#0B1D33]">
                  {property.sizeLabel}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="font-display text-xl font-bold text-[#0B1D33]">
                Property Overview
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                {property.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <h2 className="font-display text-xl font-bold text-[#0B1D33] mb-4">
                Features & Amenities
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <Check className="w-4 h-4 text-[#8F641B] shrink-0 mt-0.5" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Location Map Placeholder */}
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1D33] mb-4">
              Neighborhood Location
            </h2>
            <MapPlaceholder
              title={property.locationLabel}
              subtitle={property.coordinatesLabel}
              landmarks={property.nearbyLandmarks}
            />
          </div>
        </div>

        {/* Right Column: Price, Enquiry Form & WhatsApp CTA */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <p className="text-xs font-medium text-slate-500">
              {property.purpose === 'sale' ? 'Asking Price' : 'Monthly Rent'}
            </p>
            <div className="mt-1 tabular-nums">
              <span className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D33]">
                {formatKes(property.priceKes)}
              </span>
              {property.priceSuffix && (
                <span className="text-sm text-slate-500 ml-1">
                  {property.priceSuffix}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-[#8F641B] font-medium">
              {property.titleStatus}
            </p>

            {/* Primary WhatsApp Direct Chat */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full h-11 px-4 inline-flex items-center justify-center gap-2 bg-[#15803D] text-white text-sm font-semibold rounded-md hover:bg-[#166534] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-2.5 w-full h-11 px-4 inline-flex items-center justify-center gap-2 border border-slate-200 text-[#0B1D33] text-sm font-semibold rounded-md hover:bg-slate-50 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <h2 className="text-base font-bold text-[#0B1D33]">
                Request a Viewing
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Leave your details and a Tsavo advisor will confirm a physical tour.
              </p>

              {submitted ? (
                <div className="mt-4 p-4 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
                  <p className="font-semibold">Enquiry received</p>
                  <p className="mt-1 text-xs leading-relaxed">
                    Thank you, {name}. Our Embakasi advisor will contact you on {phone} within 2 business hours to confirm viewing times.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-3 text-xs font-semibold underline cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitEnquiry} className="mt-4 space-y-3" noValidate>
                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded p-2.5">
                      {error}
                    </p>
                  )}

                  <div>
                    <label htmlFor="detail-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      id="detail-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Samuel Mwangi"
                      className="w-full h-10 px-3 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                    />
                  </div>

                  <div>
                    <label htmlFor="detail-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="detail-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+254 7XX XXX XXX"
                      className="w-full h-10 px-3 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                    />
                  </div>

                  <div>
                    <label htmlFor="detail-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      id="detail-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-10 px-3 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                    />
                  </div>

                  <div>
                    <label htmlFor="detail-msg" className="block text-xs font-semibold text-slate-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="detail-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#0B1D33]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 px-4 bg-[#0B1D33] text-white text-sm font-semibold rounded-md hover:bg-[#132C4A] transition-colors cursor-pointer"
                  >
                    Send Viewing Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
