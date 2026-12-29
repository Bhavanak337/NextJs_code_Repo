"use client";
import React, { useRef, useState, useEffect } from "react";

const ReservationForm: React.FC = () => {
  const [status, setStatus] = useState<{ type: "success" | "error" | ""; message: string }>({ type: "", message: "" });
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Set min date to today
    if (dateRef.current) {
      const today = new Date();
      const tzOffset = today.getTimezoneOffset() * 60000;
      const localISO = new Date(today.getTime() - tzOffset).toISOString().slice(0, 10);
      dateRef.current.min = localISO;
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) {
      setStatus({ type: "error", message: "Please complete all required fields." });
      return;
    }
    const formData = new FormData(form);
    const name = String(formData.get("name")).trim();
    setStatus({ type: "success", message: `Thanks, ${name}. Your reservation request is ready.` });
    form.reset();
  };

  return (
    <section id="reserve" className="section reservation-section">
      <h2>Reserve a table</h2>
      <form id="reservation-form" className="reservation-form" ref={formRef} onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input name="name" minLength={2} required />
        </label>
        <label>
          Email
          <input name="email" type="email" required />
        </label>
        <label>
          Date
          <input id="reservation-date" name="date" type="date" required ref={dateRef} />
        </label>
        <label>
          Guests
          <select name="guests" required defaultValue="">
            <option value="">Choose guests</option>
            <option value="2">2 guests</option>
            <option value="4">4 guests</option>
            <option value="6">6 guests</option>
          </select>
        </label>
        <button type="submit" className="button">Request reservation</button>
        <p
          id="form-status"
          role="status"
          aria-live="polite"
          className={status.type ? status.type : undefined}
        >
          {status.message}
        </p>
      </form>
    </section>
  );
};

export default ReservationForm;
