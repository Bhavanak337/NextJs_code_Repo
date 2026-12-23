"use client";
import React, { useRef, useState, useEffect } from "react";

const todayDateString = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const ReservationForm: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });
  const [minDate, setMinDate] = useState<string>(todayDateString());

  useEffect(() => {
    setMinDate(todayDateString());
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) {
      setStatus({ type: "error", message: "Please fill out all required fields correctly." });
      return;
    }
    setStatus({ type: "success", message: "Reservation requested! We'll be in touch soon." });
    form.reset();
  };

  return (
    <section id="reserve" className="section reservation-section" aria-labelledby="reserve-heading">
      <h2 id="reserve-heading">Reserve a table</h2>
      <form
        ref={formRef}
        className="reservation-form"
        id="reservation-form"
        onSubmit={handleSubmit}
        noValidate
        aria-live="polite"
      >
        <label htmlFor="reservation-name">
          Name
          <input
            id="reservation-name"
            name="name"
            type="text"
            minLength={2}
            required
            placeholder="Your name"
            autoComplete="name"
          />
        </label>
        <label htmlFor="reservation-email">
          Email
          <input
            id="reservation-email"
            name="email"
            type="email"
            required
            placeholder="<EMAIL_ADDRESS_1>"
            autoComplete="email"
          />
        </label>
        <label htmlFor="reservation-date">
          Date
          <input
            id="reservation-date"
            name="date"
            type="date"
            required
            min={minDate}
          />
        </label>
        <label htmlFor="reservation-guests">
          Guests
          <select id="reservation-guests" name="guests" required defaultValue="">
            <option value="" disabled>
              Select guests
            </option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
          </select>
        </label>
        <button type="submit" className="button">
          Request reservation
        </button>
        <span
          id="form-status"
          className={status.type ? status.type : undefined}
          aria-live="polite"
        >
          {status.message}
        </span>
      </form>
    </section>
  );
};

export default ReservationForm;
