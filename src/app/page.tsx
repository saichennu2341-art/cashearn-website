import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowDownRight,
  CalendarPlus,
  Check,
  CircleCheck,
  Clock3,
  Fingerprint,
  Flame,
  ListChecks,
  Plus,
  Smartphone,
  Wallet,
} from "lucide-react";
import Preview from "./preview";

const launchDate = "January 15, 2027";
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description:
    "CashEarn is planning its Android launch in India for January 15, 2027. Explore the app, its rewards wallet and release updates.",
};
const questions = [
  [
    "When can I download CashEarn?",
    `We’re planning the Android launch in India for ${launchDate}. The app is in private testing. We’ll share the official Google Play link here when it’s available.`,
  ],
  [
    "Which tasks can I try?",
    "The app has sections for tasks, surveys and rewarded videos. Public campaigns will appear once the providers approve them and offers are available in your region.",
  ],
  [
    "Does registration cost ₹5?",
    "The private app includes a ₹5 test checkout. Public pricing and refund terms will be published before registration opens.",
  ],
  [
    "Can I withdraw the amounts shown here?",
    "The screenshots use a demonstration account. Public cash withdrawals are closed. The private app tests withdrawal requests and verification.",
  ],
];
export default function Home() {
  return (
    <main id="main-content">
      <section className="wrap hero">
        <div className="hero-copy">
          <p className="status-pill">
            <i /> Android · Planned launch Jan 15, 2027
          </p>
          <h1>
            Every task.
            <br />
            <em>One wallet.</em>
          </h1>
          <p className="lead">
            Track tasks, build your daily streak and follow your rewards in
            CashEarn, an Android app for India.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#features">
              Explore CashEarn <ArrowDown size={17} />
            </a>
            <a className="text-link" href="#how-it-works">
              How it works <ArrowDownRight size={16} />
            </a>
          </div>
          <p className="hero-foot">
            <Smartphone size={15} /> Preview uses a demo account.
          </p>
        </div>
        <Preview />
      </section>
      <section className="features band" id="features">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Inside the app</p>
              <h2>Your earning toolkit.</h2>
            </div>
            <p>
              From a daily check-in to a wallet entry,
              <br className="desktop" /> see what happened at each step.
            </p>
          </div>
          <div className="tiles">
            <article className="tile lilac">
              <div className="sample">
                <div className="mini-task">
                  <span className="mini-symbol">
                    <ListChecks size={23} />
                  </span>
                  <span>
                    Task submission<small>Awaiting review</small>
                  </span>
                  <Clock3 size={17} />
                </div>
              </div>
              <div className="tile-copy">
                <h3>Tasks &amp; offers</h3>
                <p>
                  Read the requirements, submit your proof and track the review.
                </p>
              </div>
            </article>
            <article className="tile melon">
              <div className="sample">
                <div
                  className="mini-week"
                  aria-label="Illustrated check-in week"
                >
                  {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                    <span key={i} className={i < 3 ? "checked" : ""}>
                      <small>{day}</small>
                      {i < 3 ? (
                        <Check size={15} />
                      ) : i === 3 ? (
                        <Flame size={15} />
                      ) : (
                        <b>·</b>
                      )}
                    </span>
                  ))}
                </div>
              </div>
              <div className="tile-copy">
                <h3>Daily streaks</h3>
                <p>
                  Check in each day and see how many days you’ve kept your
                  streak going.
                </p>
              </div>
            </article>
            <article className="tile mint">
              <div className="sample">
                <div className="mini-wallet">
                  <Wallet size={21} />
                  <span>Wallet activity</span>
                  <CircleCheck size={18} />
                </div>
              </div>
              <div className="tile-copy">
                <h3>Rewards wallet</h3>
                <p>
                  See approved rewards and follow each withdrawal request
                  through review.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="wrap journey" id="how-it-works">
        <div>
          <p className="eyebrow">How it works</p>
          <h2>
            How rewards
            <br />
            are tracked.
          </h2>
        </div>
        <ol>
          {[
            {
              icon: Fingerprint,
              title: "Set up your CashEarn ID",
              body: "Verify your mobile number and email in the Android app.",
            },
            {
              icon: ListChecks,
              title: "Follow an eligible task",
              body: "Check the requirements and submit the requested proof when you finish.",
            },
            {
              icon: Wallet,
              title: "Review your wallet",
              body: "Approved rewards appear in your history. A withdrawal request requires confirmation for its amount and UPI ID.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <span className="step-icon">
                <Icon size={22} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section id="availability" className="release">
        <div className="wrap release-inner" id="release-status">
          <div>
            <p className="eyebrow">
              <i /> Release status
            </p>
            <h2>
              Planned launch · <time dateTime="2027-01-15">{launchDate}</time>
            </h2>
            <p>
              CashEarn is in private testing for Android in India. The Google
              Play link will appear here when available.
            </p>
          </div>
          <a className="btn light" href="/cashearn-launch.ics" download>
            Save the date <CalendarPlus size={17} />
          </a>
        </div>
      </section>
      <section className="wrap faq" id="questions">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2>Good to know.</h2>
        </div>
        <div>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={18} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
