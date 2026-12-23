import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  Mail,
  MapPin,
  Phone,
  Trash2,
} from 'lucide-react';
import { BRAND_LOGO, COMPANY_INFO, PRODUCTS } from '../data/catalog';
import type { EnquiryItem, SavedEnquiry } from '../types';

interface ContactViewProps {
  enquiryItems: EnquiryItem[];
  savedEnquiries: SavedEnquiry[];
  onRemoveItem: (productId: string) => void;
  onSubmitEnquiry: (enquiry: SavedEnquiry) => void;
  onClearEnquiryHistory: () => void;
}

const SUBJECT_OPTIONS = [
  'Product Quotation',
  'Bulk / Institutional Order',
  'Showroom Demonstration',
  'Warranty & Service Support',
  'General Business Enquiry',
];

function downloadSummary(enquiry: SavedEnquiry) {
  const lines = [
    `${COMPANY_INFO.name} — Enquiry Summary`,
    `Reference: ${enquiry.id}`,
    `Date: ${new Date(enquiry.submittedAt).toLocaleString()}`,
    `Status: ${enquiry.status}`,
    ``,
    `Contact Details`,
    `Name: ${enquiry.fullName}`,
    `Company: ${enquiry.company || 'N/A'}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || 'N/A'}`,
    `Subject: ${enquiry.subject}`,
    ``,
  ];

  if (enquiry.items.length > 0) {
    lines.push(`Requested Equipment`);
    enquiry.items.forEach((item) => {
      lines.push(`- ${item.brand} ${item.name} (${item.sku}) × ${item.quantity}`);
    });
    lines.push(``);
  }

  lines.push(`Message`);
  lines.push(enquiry.message || 'Please share pricing and availability.');

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${enquiry.id}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ContactView({
  enquiryItems,
  savedEnquiries,
  onRemoveItem,
  onSubmitEnquiry,
  onClearEnquiryHistory,
}: ContactViewProps) {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<SavedEnquiry | null>(null);

  const attachedProducts = enquiryItems
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !email.trim()) {
      setError('Please enter your full name and email address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const refSuffix = Math.floor(1000 + Math.random() * 9000);
    const newEnquiry: SavedEnquiry = {
      id: `INQ-${new Date().getFullYear()}-${refSuffix}`,
      submittedAt: new Date().toISOString(),
      fullName: fullName.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject,
      message: message.trim(),
      items: attachedProducts.map(({ product, quantity }) => ({
        productId: product.id,
        sku: product.sku,
        brand: product.brand,
        name: product.name,
        quantity,
      })),
      status: 'Submitted',
    };

    onSubmitEnquiry(newEnquiry);
    setLastSubmitted(newEnquiry);
    setFullName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <section className="animate-panel-in bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl border-b border-[#E5E7EB] pb-8">
          <h1 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#111318] sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4B5260]">
            Reach our commercial sales desk for formal quotations, stock availability,
            tender pricing, or product enquiries. All orders are invoiced directly — no
            online payment is processed on this site.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Enquiry Form */}
          <div className="lg:col-span-7">
            {lastSubmitted && (
              <div
                className="mb-8 rounded-lg border border-[#B3D7F2] bg-[#F0F7FD] p-5"
                role="status"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0071C1]"
                    aria-hidden="true"
                  />
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display text-base font-semibold text-[#111318]">
                      Enquiry {lastSubmitted.id} saved
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-[#4B5260]">
                      Thank you, {lastSubmitted.fullName}. Your enquiry has been recorded
                      below for your reference. You can also download the summary or email
                      us directly at{' '}
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="font-medium text-[#0071C1] hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      .
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => downloadSummary(lastSubmitted)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#0071C1] bg-white px-3.5 text-xs font-semibold text-[#0071C1] hover:bg-[#E1EFFA]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Download Summary (.txt)
                      </button>
                      <button
                        type="button"
                        onClick={() => setLastSubmitted(null)}
                        className="inline-flex h-9 items-center text-xs font-medium text-[#4B5260] hover:text-[#111318]"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {attachedProducts.length > 0 && (
                <div className="rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] p-4">
                  <p className="text-xs font-semibold text-[#111318]">
                    Attached Equipment ({attachedProducts.length})
                  </p>
                  <ul className="mt-3 divide-y divide-[#E5E7EB]">
                    {attachedProducts.map(({ product, quantity }) => (
                      <li
                        key={product.id}
                        className="flex items-center justify-between gap-3 py-2 text-sm first:pt-0 last:pb-0"
                      >
                        <div className="min-w-0">
                          <span className="font-medium text-[#111318]">
                            {product.brand} {product.name}
                          </span>
                          <span className="ml-2 font-mono text-xs text-[#6B7280] tabular-nums">
                            × {quantity}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name} from enquiry`}
                          className="text-[#9CA3AF] hover:text-[#B91C1C]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#111318]"
                  >
                    Full Name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rohan Mehta"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#D1D5DB] bg-white px-3 text-sm text-[#111318] placeholder:text-[#9CA3AF] focus:border-[#0071C1] focus:outline-none focus:ring-2 focus:ring-[#0071C1]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold text-[#111318]"
                  >
                    Company / Organisation
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Horizon Media Pvt. Ltd."
                    className="mt-1.5 h-10 w-full rounded-md border border-[#D1D5DB] bg-white px-3 text-sm text-[#111318] placeholder:text-[#9CA3AF] focus:border-[#0071C1] focus:outline-none focus:ring-2 focus:ring-[#0071C1]/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#111318]"
                  >
                    Work Email <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#D1D5DB] bg-white px-3 text-sm text-[#111318] placeholder:text-[#9CA3AF] focus:border-[#0071C1] focus:outline-none focus:ring-2 focus:ring-[#0071C1]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-[#111318]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98100 00000"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#D1D5DB] bg-white px-3 text-sm text-[#111318] placeholder:text-[#9CA3AF] focus:border-[#0071C1] focus:outline-none focus:ring-2 focus:ring-[#0071C1]/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#111318]"
                >
                  Enquiry Type
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-md border border-[#D1D5DB] bg-white px-3 text-sm text-[#111318] focus:border-[#0071C1] focus:outline-none focus:ring-2 focus:ring-[#0071C1]/15"
                >
                  {SUBJECT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#111318]"
                >
                  Project Details &amp; Quantity Notes
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share room size, product types (projectors, TVs, audio, printers, copiers, etc.), delivery city, or expected timeline..."
                  className="mt-1.5 w-full rounded-md border border-[#D1D5DB] bg-white px-3 py-2.5 text-sm text-[#111318] placeholder:text-[#9CA3AF] focus:border-[#0071C1] focus:outline-none focus:ring-2 focus:ring-[#0071C1]/15"
                />
              </div>

              {error && (
                <p className="text-sm font-medium text-[#B91C1C]" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#6B7280]">
                  Saved locally in your browser until sent to our team.
                </p>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-md bg-[#0071C1] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#005A98] whitespace-nowrap shrink-0"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          </div>

          {/* Right: Direct Showroom & Sales Information */}
          <aside className="lg:col-span-5">
            <div className="rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] p-6 sm:p-8">
              <img
                src={BRAND_LOGO}
                alt={COMPANY_INFO.name}
                className="mb-5 h-10 w-auto object-contain mix-blend-multiply"
              />
              <h2 className="font-display text-lg font-bold text-[#111318]">
                Sales Desk &amp; Enquiries
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5260]">
                {COMPANY_INFO.tagline}. Call or email us directly to verify stock, request bulk quotations, or
                discuss commercial warranty terms.
              </p>

              <dl className="mt-6 space-y-5 border-t border-[#E5E7EB] pt-6 text-sm">
                <div className="flex gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0071C1]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#111318]">Phone</dt>
                    <dd className="mt-0.5 font-mono text-[#4B5260] tabular-nums">
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="hover:text-[#0071C1]"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0071C1]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#111318]">Email</dt>
                    <dd className="mt-0.5 break-all text-[#4B5260]">
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="hover:text-[#0071C1]"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0071C1]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#111318]">Address</dt>
                    <dd className="mt-0.5 leading-relaxed text-[#4B5260]">
                      {COMPANY_INFO.name}
                      <br />
                      {COMPANY_INFO.addressLine1}
                      <br />
{COMPANY_INFO.addressLine2}
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0071C1]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#111318]">Business Hours</dt>
                    <dd className="mt-0.5 leading-relaxed text-[#4B5260]">
                      {COMPANY_INFO.hours}
                      <br />
                      Sunday: Closed
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-[#E5E7EB] pt-5 text-xs leading-relaxed text-[#6B7280]">
                Authorised dealer for Sony, BenQ, Panasonic, ViewSonic, Canon, and Epson.
                Institutional purchase orders and bank-transfer GST billing accepted.
              </div>
            </div>
          </aside>
        </div>

        {/* Saved Enquiry History */}
        {savedEnquiries.length > 0 && (
          <div className="mt-14 border-t border-[#E5E7EB] pt-10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#111318]">
                  Recent Enquiries
                </h2>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Stored locally on this device for your reference.
                </p>
              </div>
              <button
                type="button"
                onClick={onClearEnquiryHistory}
                className="text-xs font-medium text-[#6B7280] hover:text-[#B91C1C]"
              >
                Clear History
              </button>
            </div>

            <div className="mt-6 overflow-x-auto rounded-lg border border-[#E5E7EB]">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-semibold text-[#4B5260]">
                    <th className="px-4 py-3">Reference</th>
                    <th className="px-4 py-3">Subject</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Equipment</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {savedEnquiries.map((enquiry) => (
                    <tr key={enquiry.id}>
                      <td className="px-4 py-3.5 font-mono text-xs font-medium text-[#111318] tabular-nums">
                        {enquiry.id}
                      </td>
                      <td className="px-4 py-3.5 text-[#111318]">{enquiry.subject}</td>
                      <td className="px-4 py-3.5 text-[#4B5260]">
                        {enquiry.fullName}
                        {enquiry.company ? ` · ${enquiry.company}` : ''}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#4B5260] tabular-nums">
                        {enquiry.items.length > 0
                          ? `${enquiry.items.reduce((s, i) => s + i.quantity, 0)} unit(s)`
                          : 'General'}
                      </td>
                      <td className="px-4 py-3.5 text-xs font-medium text-[#0071C1]">
                        {enquiry.status}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => downloadSummary(enquiry)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#111318] hover:text-[#0071C1]"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
