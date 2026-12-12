"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { EMAIL, drive, trip, waLink } from "@/lib/site";
import {
  CalendarIcon,
  FlagIcon,
  MailIcon,
  PeopleIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/Icons";

type Mode = "drive" | "trip";

const lists: Record<Mode, string[]> = {
  drive: drive.map((s) => s.name),
  trip: trip.map((s) => s.name),
};

function buildMessage(
  mode: Mode,
  service: string,
  from: string,
  to: string,
  date: string,
  people: string,
) {
  const lines = [
    mode === "drive"
      ? "Hello Tylan Tour, I would like to book a car or driver."
      : "Hello Tylan Tour, I would like to plan a trip.",
    "",
    `Service: ${service}`,
  ];
  if (from.trim()) lines.push(`${mode === "drive" ? "Pick-up" : "Starting from"}: ${from.trim()}`);
  if (to.trim()) lines.push(`Going to: ${to.trim()}`);
  if (date) {
    const d = new Date(`${date}T12:00:00`);
    lines.push(
      `Date: ${d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}`,
    );
  }
  if (people) lines.push(`People: ${people}`);
  return lines.join("\n");
}

function mailtoLink(mode: Mode, message: string) {
  const subject = mode === "drive" ? "Car or driver booking" : "Trip planning request";
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

export default function TripForm() {
  const id = useId();
  const [mode, setMode] = useState<Mode>("drive");
  const [service, setService] = useState(lists.drive[0]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("1");
  const [choosing, setChoosing] = useState(false);
  const firstChoice = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (choosing) firstChoice.current?.focus();
  }, [choosing]);

  const message = useMemo(
    () => buildMessage(mode, service, from, to, date, people),
    [mode, service, from, to, date, people],
  );

  const pick = (m: Mode) => {
    setMode(m);
    setService(lists[m][0]);
  };

  return (
    <form
      className="trip"
      aria-label="Plan your ride or trip"
      onSubmit={(e) => {
        e.preventDefault();
        setChoosing(true);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && choosing) setChoosing(false);
      }}
    >
      <div className="trip-tabs" role="group" aria-label="What do you need?">
        <button
          type="button"
          aria-pressed={mode === "drive"}
          className="trip-tab"
          onClick={() => pick("drive")}
        >
          A car or driver
        </button>
        <button
          type="button"
          aria-pressed={mode === "trip"}
          className="trip-tab"
          onClick={() => pick("trip")}
        >
          Plan a trip
        </button>
      </div>

      <div className="trip-fields">
        <label className="field field-service" htmlFor={`${id}-svc`}>
          <span className="field-label">Service</span>
          <select id={`${id}-svc`} value={service} onChange={(e) => setService(e.target.value)}>
            {lists[mode].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="field" htmlFor={`${id}-from`}>
          <PinIcon className="field-ico" />
          <span className="field-label">{mode === "drive" ? "Pick-up" : "Starting from"}</span>
          <input
            id={`${id}-from`}
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder={mode === "drive" ? "Kigali Airport" : "Kigali"}
            autoComplete="off"
          />
        </label>
        <label className="field" htmlFor={`${id}-to`}>
          <FlagIcon className="field-ico" />
          <span className="field-label">Going to</span>
          <input
            id={`${id}-to`}
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder={mode === "drive" ? "Your hotel" : "Akagera"}
            autoComplete="off"
          />
        </label>
        <label className="field field-date" htmlFor={`${id}-date`}>
          <CalendarIcon className="field-ico" />
          <span className="field-label">Date</span>
          <input id={`${id}-date`} type="date" className={date ? undefined : "is-empty"} value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="field field-people" htmlFor={`${id}-ppl`}>
          <PeopleIcon className="field-ico" />
          <span className="field-label">People</span>
          <input
            id={`${id}-ppl`}
            type="number"
            inputMode="numeric"
            min={1}
            max={60}
            value={people}
            onChange={(e) => setPeople(e.target.value)}
          />
        </label>
        <button type="submit" className="trip-send" aria-expanded={choosing}>
          Send
        </button>
      </div>

      {choosing && (
        <div className="trip-choose" role="group" aria-label="Send your message by">
          <span className="trip-choose-label">Send with</span>
          <a
            ref={firstChoice}
            className="trip-choice trip-choice-wa"
            href={waLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setChoosing(false)}
          >
            <WhatsAppIcon className="ico" />
            WhatsApp
          </a>
          <a
            className="trip-choice trip-choice-mail"
            href={mailtoLink(mode, message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setChoosing(false)}
          >
            <MailIcon className="ico" />
            Email
          </a>
          <button type="button" className="trip-choose-cancel" onClick={() => setChoosing(false)}>
            Cancel
          </button>
        </div>
      )}

      <p className="trip-preview" aria-live="polite">
        <span className="trip-preview-label">Your message</span>
        <span className="trip-preview-text">{message}</span>
      </p>
    </form>
  );
}
