"use client";
import { useState } from "react";
import Image from "next/image";
import {
  House,
  ListChecks,
  Wallet,
  Flame,
  CircleCheck,
  ShieldCheck,
} from "lucide-react";

const screens = [
  {
    name: "Home",
    src: "home",
    alt: "CashEarn home preview showing a sample wallet, streak tracker and recent activity",
    icon: House,
    mark: Flame,
    label: "Daily streak",
    detail: "7-day check-in",
  },
  {
    name: "Tasks",
    src: "tasks",
    alt: "CashEarn tasks preview showing task filters, check-ins and example offers",
    icon: ListChecks,
    mark: CircleCheck,
    label: "Task activity",
    detail: "Track your progress",
  },
  {
    name: "Wallet",
    src: "wallet",
    alt: "CashEarn example wallet with a balance, withdrawal options and transaction history",
    icon: Wallet,
    mark: ShieldCheck,
    label: "Wallet security",
    detail: "Verified withdrawals",
  },
];
export default function Preview() {
  const [index, setIndex] = useState(0);
  const screen = screens[index],
    Mark = screen.mark;
  return (
    <figure className="preview">
      <div className="artboard">
        <span className="art-label">
          <i /> APP PREVIEW
        </span>
        <div className="orbit orbit-a" aria-hidden="true" />
        <div className="orbit orbit-b" aria-hidden="true" />
        <div className="coin" aria-hidden="true">
          <span>₹</span>
        </div>
        <div className="phone" id="preview-screen">
          <div className="phone-display">
            <Image
              priority
              src={"/product/" + screen.src + ".webp"}
              alt={screen.alt}
              width={620}
              height={1342}
              sizes="240px"
              unoptimized
            />
          </div>
        </div>
        <div className={"float-note note-" + screen.src} aria-hidden="true">
          <div className="note-icon">
            <Mark size={22} />
          </div>
          <div>
            <small>{screen.label}</small>
            <strong>{screen.detail}</strong>
          </div>
        </div>
      </div>
      <div className="preview-tools">
        <span className="switch-caption">Explore screens</span>
        <div className="switcher" role="group" aria-label="App preview screen">
          {screens.map(({ name, icon: Icon }, i) => (
            <button
              type="button"
              key={name}
              aria-pressed={index === i}
              aria-controls="preview-screen"
              onClick={() => setIndex(i)}
            >
              <Icon size={15} />
              {name}
            </button>
          ))}
        </div>
      </div>
      <figcaption className="sr-only" aria-live="polite">
        {screen.name} screen. Figures shown are examples from a demonstration
        account.
      </figcaption>
    </figure>
  );
}
