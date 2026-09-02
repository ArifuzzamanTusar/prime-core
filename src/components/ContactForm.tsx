'use client';

import { useState } from 'react';
import { CheckCircle, Loader2, Calendar, ShieldCheck, AlertCircle } from 'lucide-react';
import { siteConfig } from '@/config';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    practice: '',
    email: '',
    specialty: '',
    billingVolume: '$50k - $100k/mo',
    botcheck: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    // If honeypot is filled, silent discard to thwart bots
    if (formData.botcheck) {
      setLoading(false);
      setSubmitted(true);
      return;
    }

    try {
      const response = await fetch(siteConfig.forms.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: siteConfig.forms.web3formsAccessKey,
          subject: `New Revenue Analysis Request: ${formData.practice || formData.fname}`,
          from_name: `${siteConfig.name} Website`,
          name: `${formData.fname} ${formData.lname}`.trim(),
          first_name: formData.fname,
          last_name: formData.lname,
          email: formData.email,
          practice_name: formData.practice,
          medical_specialty: formData.specialty || 'Not specified',
          estimated_monthly_billing: formData.billingVolume,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(
          result.message || 'Something went wrong submitting your request. Please try again or email us directly.'
        );
      }
    } catch {
      setErrorMessage(
        'Unable to connect to the server. Please check your internet connection or email us at ' + siteConfig.contact.email
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="bg-paper dark:bg-white/[0.04] border border-gold/50 rounded-md p-8 sm:p-10 text-center animate-in fade-in duration-300 shadow-xl">
        <div className="w-16 h-16 rounded-full bg-gold/20 text-golddark dark:text-goldlight flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-ink dark:text-white mb-3">
          Analysis Request Received
        </h3>
        <p className="text-stone dark:text-white/70 text-sm leading-relaxed max-w-sm mx-auto mb-6">
          Thank you, <strong className="text-ink dark:text-white">{formData.fname || 'Doctor'}</strong>. A senior {siteConfig.shortName} revenue analyst will examine your specialty details and reach out within 24 business hours.
        </p>
        <div className="p-4 bg-cream dark:bg-ink/80 border hairline dark:border-white/10 rounded text-left text-xs font-mono text-stone dark:text-white/70 mb-6">
          <p className="text-golddark dark:text-goldlight font-semibold mb-1">What happens next?</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Secure transfer protocol for trailing 90-day claim sampling</li>
            <li>In-depth coding audit &amp; payer contract evaluation</li>
            <li>Custom Revenue Ledger delivered with recoverable balance breakdown</li>
          </ol>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="text-xs font-mono uppercase text-golddark dark:text-goldlight hover:underline"
        >
          Submit another practice request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-paper dark:bg-white/[0.03] border hairline dark:border-white/10 rounded-md p-8 sm:p-10 shadow-xl"
    >
      {/* Honeypot field for spam prevention */}
      <input
        type="checkbox"
        id="botcheck"
        name="botcheck"
        className="hidden"
        style={{ display: 'none' }}
        checked={!!formData.botcheck}
        onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked ? 'bot' : '' })}
      />

      {errorMessage && (
        <div className="mb-6 p-4 rounded bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs flex items-start gap-3">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fname"
            className="block text-xs font-mono uppercase tracking-wide text-ink dark:text-white/80 font-semibold mb-2"
          >
            First name <span className="text-golddark dark:text-goldlight">*</span>
          </label>
          <input
            id="fname"
            type="text"
            required
            value={formData.fname}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-stone/30 dark:border-white/25 py-2.5 text-ink dark:text-white placeholder:text-stone/40 dark:placeholder:text-white/30 focus:border-golddark dark:focus:border-goldlight outline-none transition-colors text-sm"
            placeholder="Dr. Jane"
          />
        </div>
        <div>
          <label
            htmlFor="lname"
            className="block text-xs font-mono uppercase tracking-wide text-ink dark:text-white/80 font-semibold mb-2"
          >
            Last name <span className="text-golddark dark:text-goldlight">*</span>
          </label>
          <input
            id="lname"
            type="text"
            required
            value={formData.lname}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-stone/30 dark:border-white/25 py-2.5 text-ink dark:text-white placeholder:text-stone/40 dark:placeholder:text-white/30 focus:border-golddark dark:focus:border-goldlight outline-none transition-colors text-sm"
            placeholder="Smith"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="practice"
          className="block text-xs font-mono uppercase tracking-wide text-ink dark:text-white/80 font-semibold mb-2"
        >
          Practice name <span className="text-golddark dark:text-goldlight">*</span>
        </label>
        <input
          id="practice"
          type="text"
          required
          value={formData.practice}
          onChange={handleChange}
          className="w-full bg-transparent border-b border-stone/30 dark:border-white/25 py-2.5 text-ink dark:text-white placeholder:text-stone/40 dark:placeholder:text-white/30 focus:border-golddark dark:focus:border-goldlight outline-none transition-colors text-sm"
          placeholder="Manhattan Medical Associates"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="email"
          className="block text-xs font-mono uppercase tracking-wide text-ink dark:text-white/80 font-semibold mb-2"
        >
          Work email <span className="text-golddark dark:text-goldlight">*</span>
        </label>
        <input
          id="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full bg-transparent border-b border-stone/30 dark:border-white/25 py-2.5 text-ink dark:text-white placeholder:text-stone/40 dark:placeholder:text-white/30 focus:border-golddark dark:focus:border-goldlight outline-none transition-colors text-sm"
          placeholder="jsmith@manhattanmed.com"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mt-5">
        <div>
          <label
            htmlFor="specialty"
            className="block text-xs font-mono uppercase tracking-wide text-ink dark:text-white/80 font-semibold mb-2"
          >
            Medical Specialty
          </label>
          <input
            id="specialty"
            type="text"
            value={formData.specialty}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-stone/30 dark:border-white/25 py-2.5 text-ink dark:text-white placeholder:text-stone/40 dark:placeholder:text-white/30 focus:border-golddark dark:focus:border-goldlight outline-none transition-colors text-sm"
            placeholder="e.g. Orthopedics, Cardiology"
          />
        </div>
        <div>
          <label
            htmlFor="billingVolume"
            className="block text-xs font-mono uppercase tracking-wide text-ink dark:text-white/80 font-semibold mb-2"
          >
            Est. Monthly Billing
          </label>
          <select
            id="billingVolume"
            value={formData.billingVolume}
            onChange={handleChange}
            className="w-full bg-paper dark:bg-ink border-b border-stone/30 dark:border-white/25 py-2.5 text-ink dark:text-white focus:border-golddark dark:focus:border-goldlight outline-none transition-colors text-sm cursor-pointer"
          >
            <option value="Under $50k/mo">Under $50,000 / mo</option>
            <option value="$50k - $100k/mo">$50,000 - $100,000 / mo</option>
            <option value="$100k - $250k/mo">$100,000 - $250,000 / mo</option>
            <option value="$250k - $500k/mo">$250,000 - $500,000 / mo</option>
            <option value="$500k+/mo">$500,000+ / mo</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold btn-gold-lg w-full mt-8 py-4 rounded-sm font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Analyzing Practice Data...</span>
          </>
        ) : (
          <span>Request My Free Revenue Analysis</span>
        )}
      </button>

      <div className="mt-5 flex items-center justify-between text-stone dark:text-white/50 text-xs font-mono pt-3 border-t hairline dark:border-white/10">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-golddark dark:text-goldlight" /> HIPAA Compliant &amp; Confidential
        </span>
        <a
          href="https://calendly.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-golddark dark:hover:text-goldlight transition-colors flex items-center gap-1 underline"
        >
          <Calendar className="w-3.5 h-3.5" /> Book directly
        </a>
      </div>
    </form>
  );
}
