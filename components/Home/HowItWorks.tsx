import { BUSINESS } from "@/lib/business";

const STEPS = [
  {
    title: "Book Online",
    text: "Pick your appliance and a time that works. Booking online cuts the service fee from $85 to $51.",
    icon: (
      <svg aria-hidden="true" fill="none" height="26" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="26">
        <rect height="18" rx="2" width="18" x="3" y="4" />
        <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Same-Day Visit",
    text: "A licensed technician comes to your home, often the same day, and finds the real cause of the problem.",
    icon: (
      <svg aria-hidden="true" fill="none" height="26" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="26">
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />
      </svg>
    ),
  },
  {
    title: "Fixed With Warranty",
    text: "You approve the price before any work starts. Every repair comes with 90 days on parts and 30 days on labor.",
    icon: (
      <svg aria-hidden="true" fill="none" height="26" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="26">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

function HowItWorks() {
  return (
    <section className="hiw-section" id="how-it-works">
      <div className="container">
        <div className="hiw-header">
          <span className="hiw-eyebrow">How It Works</span>
          <h2>Appliance Repair in 3 Simple Steps</h2>
        </div>
        <ol className="hiw-steps">
          {STEPS.map((step, index) => (
            <li className="hiw-step" key={step.title}>
              <span className="hiw-num">{index + 1}</span>
              <span className="hiw-icon">{step.icon}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="hiw-cta">
          <a className="hiw-btn open-form-trigger" href="#">
            Book Online and Save 40%
          </a>
          <span>
            or call <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          </span>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
