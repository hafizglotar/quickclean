'use client';

import { useState } from 'react';
import { CircleCheck, WhatsApp } from './icons';

const PROPERTY_TYPES = ['Studio', '1 Bedroom', '2 Bedrooms', '3 Bedrooms', '4 Bedrooms', 'Villa', 'Office'];
const FREQUENCIES = ['One off', 'Weekly', 'Fortnightly', 'Monthly', 'Per guest turnover'];
const TIME_WINDOWS = ['Morning', 'Afternoon', 'Evening', 'Flexible'];
const PHONE_PREFIX = '+971 ';

const EMPTY = {
  name: '',
  phone: PHONE_PREFIX,
  email: '',
  area: '',
  propertyType: '',
  service: '',
  frequency: '',
  date: '',
  timeWindow: '',
  notes: '',
};

const digits = (v) => String(v).replace(/\D/g, '');

/* `areas` and `services` are plain name lists passed in by the server
   component, so the area copy is not bundled into the browser. */
export default function QuoteForm({ areas = [], services = [], whatsappUrl }) {
  const [values, setValues] = useState(EMPTY);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending' || status === 'sent') return;

    const next = {};
    if (!values.name.trim()) next.name = true;
    // Country code plus a real number: at least 11 digits for +971 numbers.
    if (digits(values.phone).length < 11) next.phone = true;
    if (values.email.trim() && !/.+@.+\..+/.test(values.email)) next.email = true;
    if (!values.area) next.area = true;
    if (!values.propertyType) next.propertyType = true;
    if (!values.service) next.service = true;
    if (!values.frequency) next.frequency = true;
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus('sending');

    // Our own route does the sending, so we get a real status back and can
    // tell the visitor the truth.
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, honeypot }),
      });
      if (!res.ok) throw new Error(`Quote request failed: ${res.status}`);
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const sending = status === 'sending';
  const sent = status === 'sent';
  const cls = (f) => (errors[f] ? 'invalid' : '');

  const select = (field, label, options, placeholder = 'Choose') => (
    <div className="field">
      <label htmlFor={field}>{label}</label>
      <select
        id={field}
        name={field}
        required
        value={values[field]}
        onChange={update(field)}
        aria-invalid={errors[field] || undefined}
        className={cls(field)}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );

  if (sent) {
    return (
      <div className="quote-form quote-done" role="status">
        <span className="quote-done-ic" aria-hidden="true">
          <CircleCheck size={30} />
        </span>
        <h3>Thank you, {values.name.trim().split(' ')[0]}</h3>
        <p>We have your request and will reply with your quote shortly.</p>
        {whatsappUrl && (
          <>
            <p className="quote-done-or">Want a faster answer? Message us on WhatsApp.</p>
            <a href={whatsappUrl} className="btn btn-whatsapp btn-block btn-lg" target="_blank" rel="noopener noreferrer">
              <WhatsApp size={19} /> WhatsApp Us
            </a>
          </>
        )}
      </div>
    );
  }

  return (
    <form className="quote-form reveal" onSubmit={handleSubmit} noValidate>
      <h3>Get my free quote</h3>

      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={values.name}
          onChange={update('name')}
          aria-invalid={errors.name || undefined}
          className={cls('name')}
        />
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="phone">Phone or WhatsApp</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={update('phone')}
            aria-invalid={errors.phone || undefined}
            className={cls('phone')}
          />
        </div>
        <div className="field">
          <label htmlFor="email">
            Email <span>(optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={errors.email || undefined}
            className={cls('email')}
          />
        </div>
      </div>

      <div className="field-row">
        {select('area', 'Property Area', [...areas, 'Other'], 'Choose area')}
        {select('propertyType', 'Property Type', PROPERTY_TYPES)}
      </div>

      <div className="field-row">
        {select('service', 'Service Needed', services)}
        {select('frequency', 'Frequency', FREQUENCIES)}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="date">
            Preferred Date <span>(optional)</span>
          </label>
          <input id="date" name="date" type="date" value={values.date} onChange={update('date')} />
        </div>
        <div className="field">
          <label htmlFor="timeWindow">
            Time Window <span>(optional)</span>
          </label>
          <select id="timeWindow" name="timeWindow" value={values.timeWindow} onChange={update('timeWindow')}>
            <option value="">Any time</option>
            {TIME_WINDOWS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="notes">
          Message <span>(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={2}
          placeholder="Pets, parking, access or anything else we should know"
          value={values.notes}
          onChange={update('notes')}
        />
      </div>

      {/* Spam trap. Real people never see it, so it must come back empty. */}
      <input
        type="text"
        name="cd_website"
        hidden
        aria-hidden="true"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
      />

      {Object.values(errors).some(Boolean) && (
        <p className="form-error" role="alert">
          Please fill in the highlighted fields.
        </p>
      )}

      <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={sending}>
        {sending ? 'Sending' : 'Get My Free Quote'}
      </button>
      <p className="form-fineprint">
        By submitting you agree to be contacted about your quote. We never share your details.
      </p>
      {status === 'error' && (
        <p className="form-error" role="alert">
          Something went wrong sending your request. Please try again, or message us on WhatsApp
          {whatsappUrl ? (
            <>
              {' '}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                here
              </a>
            </>
          ) : null}
          .
        </p>
      )}
    </form>
  );
}
