"use client";
import React, { useRef, useState, useEffect } from "react";

const initialStatus = { message: "", type: "" };

const ReservationForm: React.FC = () => {
  const [status, setStatus] = useState<{ message: string; type: string }>(initialStatus);
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Set min date to today
    if (dateRef.current) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      dateRef.current.min = `${yyyy}-${mm}-${dd}`;
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) {
      setStatus({ message: "Please complete all required fields.", type: "error" });
      return;
    }
    setStatus({ message: "Reservation request submitted!", type: "success" });
    form.reset();
  };

  return (
    <form
      id="reservation-form"
      className="reservation-form"
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Reservation form"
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
        />
      </label>
      <label htmlFor="reservation-date">
        Date
        <input
          id="reservation-date"
          name="date"
          type="date"
          required
          ref={dateRef}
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
      <div
        id="form-status"
        className={status.type ? status.type : undefined}
        aria-live="polite"
      >
        {status.message}
      </div>
    </form>
  );
};

export default ReservationForm;
