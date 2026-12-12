import Image from "next/image";
import type { ComponentType } from "react";
import TripForm from "@/components/TripForm";
import {
  BedIcon,
  BinocularsIcon,
  BriefcaseIcon,
  ChatIcon,
  CheckIcon,
  ChevronIcon,
  ClockIcon,
  KeyIcon,
  MailIcon,
  MapIcon,
  PhoneIcon,
  PinIcon,
  PlaneIcon,
  RouteIcon,
  SeatIcon,
  ShieldIcon,
  TagIcon,
  TaxiIcon,
  WhatsAppIcon,
  WheelIcon,
} from "@/components/Icons";
import {
  EMAIL,
  PHONE_2,
  PHONE_2_RAW,
  PHONE_WA,
  PHONE_WA_RAW,
  drive,
  fleet,
  trip,
  waLink,
  type IconName,
  type Service,
} from "@/lib/site";

const ICONS: Record<IconName, ComponentType<{ className?: string }>> = {
  plane: PlaneIcon,
  taxi: TaxiIcon,
  key: KeyIcon,
  wheel: WheelIcon,
  route: RouteIcon,
  briefcase: BriefcaseIcon,
  binoculars: BinocularsIcon,
  map: MapIcon,
  bed: BedIcon,
};

const GENERAL_WA = waLink("Hello Tylan Tour, I would like to book: ");

function ServiceItem({ s }: { s: Service }) {
  const Icon = ICONS[s.icon];
  return (
    <li>
      <a className="svc" href={waLink(s.ask)} target="_blank" rel="noopener noreferrer">
        <span className="svc-ico">
          <Icon className="ico" />
        </span>
        <span className="svc-text">
          <span className="svc-name">{s.name}</span>
          <span className="svc-detail">{s.detail}</span>
        </span>
        <ChevronIcon className="svc-chev" />
        <span className="sr-only">(opens WhatsApp)</span>
      </a>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>

      <header className="top">
        <div className="wrap top-in">
          <a href="#main" className="brand">
            <Image
              className="brand-logo"
              src="/img/tylan-logo.jpeg"
              alt=""
              width={48}
              height={48}
              priority
            />
            <span className="brand-name">
              Tylan Tour <span>Ltd</span>
            </span>
          </a>
          <nav className="nav" aria-label="Sections">
            <a href="#services">Services</a>
            <a href="#fleet">Fleet</a>
            <a href="#places">Places</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="top-call" href={`tel:+${PHONE_WA_RAW}`}>
            <PhoneIcon className="ico-s" />
            {PHONE_WA}
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-h">
          <div className="wrap hero-banner-wrap">
            <figure className="hero-banner">
              <Image
                src="/img/hero-banner.jpeg"
                alt="Explore Kigali, Rwanda and beyond: Kigali skyline with a gorilla, giraffe and elephant"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </figure>
          </div>
          <div className="wrap hero-in">
            <div className="hero-copy">
              <h1 id="hero-h" className="hero-title">
                Travel • Drive • Stay with Confidence
              </h1>
              <p className="hero-lede">
                Taxis, car rental, private drivers, airport transfers, tours and safaris. Tell us
                where you&rsquo;re going and we&rsquo;ll take it from there. Based in Kigali, Rwanda.
              </p>
            </div>
          </div>
          <div className="wrap">
            <TripForm />
          </div>
        </section>

        <section className="how" aria-labelledby="how-h">
          <div className="wrap">
            <h2 id="how-h" className="h2 center">
              Booking takes one message
            </h2>
            <ol className="steps">
              <li>
                <ChatIcon className="step-ico" />
                <h3>Tell us your trip</h3>
                <p>Where, when and how many people, on WhatsApp or by phone.</p>
              </li>
              <li>
                <CheckIcon className="step-ico" />
                <h3>We confirm the details</h3>
                <p>The car, the driver and the plan, agreed with you before you travel.</p>
              </li>
              <li>
                <TaxiIcon className="step-ico" />
                <h3>We pick you up</h3>
                <p>At the airport, your hotel or anywhere in Kigali, on time.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="services" id="services" aria-labelledby="services-h">
          <div className="wrap">
            <h2 id="services-h" className="h2">
              What we do
            </h2>
            <div className="svc-cols">
              <div className="svc-group">
                <h3 className="h3">Need a car or driver</h3>
                <ul className="svc-list">
                  {drive.map((s) => (
                    <ServiceItem key={s.name} s={s} />
                  ))}
                </ul>
              </div>
              <div className="svc-group">
                <h3 className="h3">Plan a trip</h3>
                <ul className="svc-list">
                  {trip.map((s) => (
                    <ServiceItem key={s.name} s={s} />
                  ))}
                </ul>
                <figure className="svc-photo">
                  <Image
                    src="/img/akagera-zebra.webp"
                    alt="Zebras on the grassland of Akagera National Park"
                    fill
                    sizes="(max-width: 900px) 100vw, 40vw"
                  />
                  <figcaption>Akagera National Park · example photo</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="fleet" id="fleet" aria-labelledby="fleet-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="fleet-h" className="h2">
                Our fleet
              </h2>
              <p className="sec-note">
                Five models, from city hybrids to a Land Cruiser for the parks. Ask for the one you
                want and we&rsquo;ll confirm it for your dates.
              </p>
            </div>
            <ul className="cars">
              {fleet.map((c) => (
                <li key={c.model} className="car">
                  <p className="car-make">{c.make}</p>
                  <h3 className="car-model">{c.model}</h3>
                  <p className="car-meta">
                    <span>{c.kind}</span>
                    <span className="car-seats">
                      <SeatIcon className="ico-s" />
                      {c.seats} seats
                    </span>
                  </p>
                  <p className="car-good">{c.good}</p>
                  <a
                    className="car-ask"
                    href={waLink(`Hello Tylan Tour, I would like the ${c.make} ${c.model}. Dates: `)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask for this car
                    <ChevronIcon className="ico-s" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="fine">
              Types, seats and uses are typical for each model. Ask us to confirm for your booking.
            </p>
          </div>
        </section>

        <section className="places" id="places" aria-labelledby="places-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="places-h" className="h2">
                Ask us about
              </h2>
              <p className="sec-note">
                Trips to places like these. Tell us your dates and we&rsquo;ll plan the drive, the
                guide and the hotel.
              </p>
            </div>
            <div className="place-grid">
              <figure className="place place-big">
                <Image
                  src="/img/akagera-lake.webp"
                  alt="Green valley and lakes of Akagera National Park seen from a hilltop"
                  fill
                  sizes="(max-width: 900px) 100vw, 58vw"
                />
                <figcaption>
                  <strong>Akagera National Park</strong>
                  <span>Safari adventures</span>
                </figcaption>
              </figure>
              <figure className="place">
                <Image
                  src="/img/akagera-elephants.webp"
                  alt="A family of elephants walking along a road in Akagera"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                />
                <figcaption>
                  <strong>Game drives</strong>
                  <span>Ask us about safaris</span>
                </figcaption>
              </figure>
              <figure className="place">
                <Image
                  src="/img/kigali-hills.webp"
                  alt="Kigali neighbourhoods spread across green hills"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                />
                <figcaption>
                  <strong>Kigali</strong>
                  <span>City trips &amp; transfers</span>
                </figcaption>
              </figure>
            </div>
            <p className="fine">Photos are examples from Unsplash, not Tylan Tour&rsquo;s own.</p>
          </div>
        </section>

        <section className="why" aria-labelledby="why-h">
          <div className="wrap">
            <h2 id="why-h" className="h2 center">
              Travel Smart. Discover More.
            </h2>
            <ul className="why-list">
              <li>
                <ShieldIcon className="why-ico" />
                <strong>Reliable service</strong>
              </li>
              <li>
                <TagIcon className="why-ico" />
                <strong>Competitive prices</strong>
              </li>
              <li>
                <ClockIcon className="why-ico" />
                <strong>24/7 support</strong>
              </li>
              <li>
                <PinIcon className="why-ico" />
                <strong>Local expertise in Rwanda</strong>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="contact" id="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <div className="contact-card">
            <div className="contact-copy">
              <h2 id="contact-h" className="contact-title">
                Your journey, my priority!
              </h2>
              <p>
                Message us with where, when and how many people. Our team in Kigali answers by
                WhatsApp and phone, with support 24/7.
              </p>
            </div>
            <div className="contact-actions">
              <a className="btn btn-primary" href={GENERAL_WA} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="ico" />
                WhatsApp {PHONE_WA}
              </a>
              <a className="btn btn-light" href={`tel:+${PHONE_WA_RAW}`}>
                <PhoneIcon className="ico" />
                Call {PHONE_WA}
              </a>
              <a className="btn btn-light" href={`tel:${PHONE_2_RAW}`}>
                <PhoneIcon className="ico" />
                Call {PHONE_2}
              </a>
              <a className="contact-mail" href={`mailto:${EMAIL}`}>
                <MailIcon className="ico-s" />
                {EMAIL}
              </a>
            </div>
          </div>
          <div className="foot">
            <p>© Tylan Tour Ltd · Kigali, Rwanda</p>
            <p>
              Photos on Unsplash: Emmy Shingiro (
              <a href="https://unsplash.com/photos/a-group-of-zebras-stand-in-a-grassy-field-ZcxyiZ_MJ6U">zebras</a>,{" "}
              <a href="https://unsplash.com/photos/a-group-of-elephants-walk-down-a-dirt-road-R8LbxhlA87k">elephants</a>),{" "}
              <a href="https://unsplash.com/photos/a-landscape-with-trees-and-water-in-the-background-4MoRgY7H42s">Andrew Molo</a>,{" "}
              <a href="https://unsplash.com/photos/a-view-of-a-city-with-a-lot-of-houses-K15V22xU1zs">Protais Benjamin Mugenzi</a>,{" "}
              <a href="https://unsplash.com/photos/a-view-of-a-city-from-a-hill-top-VikU8k-XJ54">Xavier Praillet</a>
            </p>
          </div>
        </div>
      </footer>

      <nav className="dock" aria-label="Quick contact">
        <a className="dock-wa" href={GENERAL_WA} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="ico" /> WhatsApp
        </a>
        <a className="dock-call" href={`tel:+${PHONE_WA_RAW}`}>
          <PhoneIcon className="ico" /> Call
        </a>
      </nav>
    </>
  );
}
