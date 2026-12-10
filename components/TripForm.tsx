"use client";

import { useId, useMemo, useState } from "react";
import { drive, trip, waLink } from "@/lib/site";
import { CalendarIcon, FlagIcon, PeopleIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";

type Mode = "drive" | "trip";

const lists: Record<Mode, string[]> = {
  drive: drive.map((s) => s.name),
  trip: trip.map((s) => s.name),
};

function buildMessage(service: string, from: string, to: string, date: string, people: string) {
  const parts = [`Hello Tylan Tour, I would like: ${service}.`];
  if (from.trim()) parts.push(`From: ${from.trim()}.`);
  if (to.trim()) parts.push(`To: ${to.trim()}.`);
  if (date) {
    const d = new Date(`${date}T12:00:00`);
    parts.push(
      `Date: ${d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}.`,
    );
  }
  if (people) parts.push(`People: ${people}.`);
  return parts.join(" ");
}

export default function TripForm() {
  const id = useId();
  const [mode, setMode] = useState<Mode>("drive");
  const [service, setService] = useState(lists.drive[0]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("1");

  const message = useMemo(
    () => buildMessage(service, from, to, date, people),
    [service, from, to, date, people],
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
        window.open(waLink(message), "_blank", "noopener,noreferrer");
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
        <button type="submit" className="trip-send">
          <WhatsAppIcon className="ico" />
          Send on WhatsApp
        </button>
      </div>

      <p className="trip-preview" aria-live="polite">
        <span className="trip-preview-label">Your message</span>
        <span className="trip-preview-text">{message}</span>
      </p>
    </form>
  );
}
