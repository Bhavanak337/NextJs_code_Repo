"use client";
import React, { useRef, useState, useEffect } from "react";

const ReservationForm: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const [formStatus, setFormStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });

  useEffect(() => {
    // Set min date to today
    if (dateRef.current) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate());
      dateRef.current.min = `${yyyy}-${mm}-${dd}`;
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) {
      setFormStatus({ type: "error", message: "Please complete all required fields." });
      return;
    }
    const formData = new FormData(form);
    const name = formData.get("name") as string;
    setFormStatus({ type: "success", message: `Thanks, ${name}. Your reservation request is ready.` });
    form.reset();
  };

  return (
    <section id="reserve" className="section reservation-section">
      <h2>Reserve a table</h2>
      <form
        id="reservation-form"
        className="reservation-form"
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-label="Reservation form"
      >
        <label>
          Name
          <input name="name" type="text" required placeholder="Your name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required placeholder="<EMAIL_ADDRESS_1>" />
        </label>
        <label>
          Date
          <input name="date" type="date" required ref={dateRef} />
        </label>
        <label>
          Time
          <select name="time" required defaultValue="">
            <option value="" disabled>
              Select time
            </option>
            <option value="08:00">08:00</option>
            <option value="09:00">09:00</option>
            <option value="10:00">10:00</option>
            <option value="11:00">11:00</option>
            <option value="12:00">12:00</option>
          </select>
        </label>
        <label>
          Guests
          <select name="guests" required defaultValue="">
            <option value="" disabled>
              Number of guests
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
        <div
          id="form-status"
          className={formStatus.type ? formStatus.type : undefined}
          aria-live="polite"
        >
          {formStatus.message}
        </div>
      </form>
    </section>
  );
};

export default ReservationForm;
