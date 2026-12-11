"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import { RESERVATION_TIMES } from "@/data/menu";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  LeafArtReservation,
  PhoneIcon,
  UserIcon,
} from "./Icons";

export function ReservationSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [dateInputType, setDateInputType] = useState<"text" | "date">("text");
  const [minDate, setMinDate] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date.trim() || !time.trim()) {
      setFeedback({
        type: "error",
        message:
          "Please fill in your name, phone number, date, and time to reserve a table.",
      });
      return;
    }

    setFeedback({
      type: "success",
      message: `Thank you, ${name.trim()}! Your table at Newa Khaja Restaurant is reserved for ${date} at ${time}. We'll confirm shortly at ${phone.trim()}.`,
    });
    setName("");
    setPhone("");
    setDate("");
    setTime("");
    setDateInputType("text");
  }

  return (
    <section className="reservation-section" id="reservation">
      <div className="reservation-split">
        <div className="reservation-media">
          <Image
            src="/assets/reservation-interior.jpg"
            alt="Candlelit dining room at Newa Khaja Restaurant"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="reservation-media-fade" />
        </div>

        <div className="reservation-panel">
          <LeafArtReservation />

          <div className="reservation-form-wrap reveal">
            <div className="eyebrow">
              <span>RESERVATION</span>
              <span className="eyebrow-rule" />
            </div>

            <h2 className="section-title">Book Your Table</h2>

            <p className="reservation-subtitle">
              Enjoy a special dining experience. Reserve your table in just a
              few clicks.
            </p>

            <form className="reservation-form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <label className="input-field">
                  <UserIcon />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    autoComplete="name"
                  />
                </label>

                <label className="input-field">
                  <PhoneIcon />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    autoComplete="tel"
                  />
                </label>

                <label className="input-field">
                  <CalendarIcon className="input-icon" />
                  <input
                    type={dateInputType}
                    name="date"
                    placeholder="Select Date"
                    min={minDate || undefined}
                    value={date}
                    onFocus={() => setDateInputType("date")}
                    onBlur={() => {
                      if (!date) setDateInputType("text");
                    }}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </label>

                <label className="input-field">
                  <ClockIcon />
                  <select
                    name="time"
                    aria-label="Select Time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    required
                  >
                    <option value="" disabled>
                      Select Time
                    </option>
                    {RESERVATION_TIMES.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <button type="submit" className="btn btn-burgundy-pill btn-full">
                <span>Reserve Now</span>
                <ArrowRightIcon />
              </button>

              <p
                className={`form-feedback${feedback ? ` ${feedback.type}` : ""}`}
                role="status"
                aria-live="polite"
              >
                {feedback?.message ?? ""}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

