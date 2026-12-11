"use client";

import { CSSProperties, FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RESERVATION_TIMES } from "@/data/menu";
import {
  ArrowRightIcon,
  CalendarIcon,
  LeafArtReservation,
  PhoneIcon,
  UserIcon,
} from "./Icons";

const SEATING_PLACES = [
  "Terrace",
  "Rooftop",
  "Dining Hall",
  "Garden",
  "Private Booth",
] as const;

export function ReservationSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [dateInputType, setDateInputType] = useState<"text" | "date">("text");
  const [minDate, setMinDate] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { threshold: 0.14 }
    );

    observer.observe(sec);
    return () => observer.disconnect();
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (
      !name.trim() ||
      !phone.trim() ||
      !date.trim() ||
      !time.trim() ||
      !place.trim()
    ) {
      setFeedback({
        type: "error",
        message:
          "Please fill in your name, phone number, date, time, and seating preference.",
      });
      return;
    }

    setFeedback({
      type: "success",
      message: `Thank you, ${name.trim()}! Your ${place} table at Newa Khaja Restaurant is reserved for ${date} at ${time}. We'll confirm shortly at ${phone.trim()}.`,
    });
    setName("");
    setPhone("");
    setDate("");
    setTime("");
    setPlace("");
    setDateInputType("text");
  }

  return (
    <section
      className={`reservation-section${inView ? " res-in-view" : ""}`}
      id="reservation"
      ref={sectionRef}
    >
      <div className="reservation-split">
        <div className="reservation-media res-enter-media">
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

          <div className="reservation-form-wrap">
            <h2
              className="section-title res-stagger"
              style={{ "--res-i": 0 } as CSSProperties}
            >
              Book Your Table
            </h2>

            <p
              className="reservation-subtitle res-stagger"
              style={{ "--res-i": 1 } as CSSProperties}
            >
              Enjoy a special dining experience. Reserve your table in just a
              few clicks.
            </p>

            <form className="reservation-form" onSubmit={handleSubmit} noValidate>
              <div className="form-stack">
                <label
                  className="input-field res-stagger"
                  style={{ "--res-i": 2 } as CSSProperties}
                >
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

                <label
                  className="input-field res-stagger"
                  style={{ "--res-i": 3 } as CSSProperties}
                >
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

                <div
                  className="place-selector res-stagger"
                  style={{ "--res-i": 4 } as CSSProperties}
                  role="group"
                  aria-label="Select Seating Area"
                >
                  <span className="place-selector-label">Preferred Seating</span>
                  <div className="place-pills">
                    {SEATING_PLACES.map((spot) => (
                      <button
                        key={spot}
                        type="button"
                        className={`place-pill${place === spot ? " active" : ""}`}
                        aria-pressed={place === spot}
                        onClick={() => setPlace(spot)}
                      >
                        {spot}
                      </button>
                    ))}
                  </div>
                </div>

                <label
                  className="input-field res-stagger"
                  style={{ "--res-i": 5 } as CSSProperties}
                >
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

                <div
                  className="place-selector res-stagger"
                  style={{ "--res-i": 6 } as CSSProperties}
                  role="group"
                  aria-label="Select Time"
                >
                  <span className="place-selector-label">Select Time</span>
                  <div className="place-pills">
                    {RESERVATION_TIMES.map((slot) => (
                      <button
                        key={slot.value}
                        type="button"
                        className={`place-pill${time === slot.value ? " active" : ""}`}
                        aria-pressed={time === slot.value}
                        onClick={() => setTime(slot.value)}
                      >
                        {slot.value}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-burgundy-pill btn-full res-stagger"
                style={{ "--res-i": 7 } as CSSProperties}
              >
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
