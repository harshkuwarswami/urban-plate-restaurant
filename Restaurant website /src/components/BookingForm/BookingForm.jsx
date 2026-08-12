import { useState } from 'react';
import { CalendarDays, Clock, Users, User, Phone, Mail, MessageSquare, CheckCircle } from 'lucide-react';
import Button from '../Button/Button';
import styles from './BookingForm.module.css';

const TIME_SLOTS = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '6:00 PM', '6:30 PM',
  '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
  '9:00 PM', '9:30 PM',
];

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  date: '',
  time: '',
  guests: '2',
  request: '',
};

const BookingForm = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.phone.trim()) errs.phone = 'Phone is required';
    else if (!/^\+?[\d\s\-]{8,}$/.test(form.phone)) errs.phone = 'Enter a valid phone number';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.date) errs.date = 'Please select a date';
    if (!form.time) errs.time = 'Please select a time';
    if (!form.guests) errs.guests = 'Please select number of guests';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    // Simulate API call — replace with real endpoint later
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  // Get today's date string for min attribute
  const today = new Date().toISOString().split('T')[0];

  if (submitted) {
    return (
      <div className={styles.success}>
        <div className={styles.successIcon}>
          <CheckCircle size={56} />
        </div>
        <h3 className={styles.successTitle}>Reservation Confirmed!</h3>
        <p className={styles.successText}>
          Thank you, <strong>{form.name}</strong>! Your table for{' '}
          <strong>{form.guests} guest{form.guests !== '1' ? 's' : ''}</strong> on{' '}
          <strong>{form.date}</strong> at <strong>{form.time}</strong> has been
          received. We'll send a confirmation to <strong>{form.email}</strong>
          {' '}shortly. We look forward to welcoming you to Urban Plate.
        </p>
        <Button variant="ghost" onClick={handleReset}>
          Make Another Reservation
        </Button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        {/* Name */}
        <div className={styles.field}>
          <label className={styles.label} htmlFor="booking-name">
            <User size={14} /> Full Name
          </label>
          <input
            id="booking-name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
            autoComplete="name"
          />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </div>

        {/* Phone */}
        <div className={styles.field}>
          <label className={styles.label} htmlFor="booking-phone">
            <Phone size={14} /> Phone Number
          </label>
          <input
            id="booking-phone"
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
            autoComplete="tel"
          />
          {errors.phone && <span className={styles.error}>{errors.phone}</span>}
        </div>
      </div>

      {/* Email */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="booking-email">
          <Mail size={14} /> Email Address
        </label>
        <input
          id="booking-email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          autoComplete="email"
        />
        {errors.email && <span className={styles.error}>{errors.email}</span>}
      </div>

      <div className={styles.row}>
        {/* Date */}
        <div className={styles.field}>
          <label className={styles.label} htmlFor="booking-date">
            <CalendarDays size={14} /> Date
          </label>
          <input
            id="booking-date"
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            min={today}
            className={`${styles.input} ${errors.date ? styles.inputError : ''}`}
          />
          {errors.date && <span className={styles.error}>{errors.date}</span>}
        </div>

        {/* Guests */}
        <div className={styles.field}>
          <label className={styles.label} htmlFor="booking-guests">
            <Users size={14} /> Guests
          </label>
          <select
            id="booking-guests"
            name="guests"
            value={form.guests}
            onChange={handleChange}
            className={`${styles.input} ${styles.select} ${errors.guests ? styles.inputError : ''}`}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
            <option value="9+">9+ Guests (Large Group)</option>
          </select>
          {errors.guests && <span className={styles.error}>{errors.guests}</span>}
        </div>
      </div>

      {/* Time */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="booking-time">
          <Clock size={14} /> Preferred Time
        </label>
        <select
          id="booking-time"
          name="time"
          value={form.time}
          onChange={handleChange}
          className={`${styles.input} ${styles.select} ${errors.time ? styles.inputError : ''}`}
        >
          <option value="">Select a time</option>
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>
        {errors.time && <span className={styles.error}>{errors.time}</span>}
      </div>

      {/* Special Request */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="booking-request">
          <MessageSquare size={14} /> Special Requests <span className={styles.optional}>(Optional)</span>
        </label>
        <textarea
          id="booking-request"
          name="request"
          value={form.request}
          onChange={handleChange}
          placeholder="Dietary requirements, special occasions, seating preferences…"
          rows={3}
          className={`${styles.input} ${styles.textarea}`}
        />
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
        {loading ? 'Confirming Reservation…' : 'Confirm Reservation'}
      </Button>

      <p className={styles.note}>
        Our team will call you to confirm within 30 minutes.
      </p>
    </form>
  );
};

export default BookingForm;
