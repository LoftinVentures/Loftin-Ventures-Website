import Link from "next/link";
import { AnalyticsLink } from "@/components/analytics-link";
import { PlanButton } from "@/components/plan-button";
import { SectionHeading } from "@/components/section-heading";
import { StartPointCalculator } from "@/components/start-point-calculator";
import { plan } from "@/lib/site";

const included = [
  {
    number: "01",
    title: "All 12 weeks, laid out",
    copy: "Every workout is written for you. Each one ends with a last set where you try to go past the number you had in mind.",
  },
  {
    number: "02",
    title: "A bad-night version",
    copy: "A 10-minute swap for every workout, for when someone wakes up or the day wins.",
  },
  {
    number: "03",
    title: "A simple food page",
    copy: "A few habits that work with family dinners. No calorie counting needed.",
  },
  {
    number: "04",
    title: "One page to track it",
    copy: "Write down what you lifted, so you can see it go up.",
  },
] as const;

const phases = [
  {
    weeks: "1–4",
    title: "Show up",
    copy: "Learn the moves with weights you can handle. The goal is three workouts a week.",
  },
  {
    weeks: "5–8",
    title: "Add weight",
    copy: "Same 30 minutes, with heavier dumbbells or more reps. Your log tells you which.",
  },
  {
    weeks: "9–12",
    title: "Push",
    copy: "Harder sets and shorter rests. In week 12 you repeat week 1 and see how far your limit moved.",
  },
] as const;

const sampleWorkout = [
  { move: "Goblet squat", sets: "3 sets of 10" },
  { move: "Dumbbell floor press", sets: "3 sets of 10" },
  { move: "One-arm row", sets: "3 sets of 10 each side" },
  { move: "Suitcase carry", sets: "3 walks of 30 seconds each side" },
] as const;

const faqs = [
  {
    question: "I haven’t worked out in years. Is this for me?",
    answer: "Yes. Week 1 is built for that. You start light and you pick the weight.",
  },
  {
    question: "What equipment do I need?",
    answer:
      "A pair of dumbbells and some floor space. Adjustable dumbbells help later on.",
  },
  {
    question: "What if I miss a week?",
    answer:
      "Pick up where you stopped. The plan has no dates in it, so there is nothing to catch up on.",
  },
  {
    question: "Does it have to be at night?",
    answer: "No. Before work or at lunch is the same 30 minutes.",
  },
  {
    question: "What if I have an injury or a health condition?",
    answer:
      "Talk to your doctor before you start, and skip anything that hurts. The plan is general fitness information, not medical advice.",
  },
] as const;

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero section-dark" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{plan.name} · 12 weeks at home</p>
            <h1 id="hero-title">
              You have more in you <span>than you think.</span>
            </h1>
            <p className="hero-lede">
              A home workout plan for dads who know something has to change.
              Three 30-minute workouts a week, after the kids are in bed, with
              one pair of dumbbells.
            </p>
            <p className="hero-promise">
              No gym. No punishment. No plan that collapses when life gets busy.
            </p>
            <div className="button-row">
              <AnalyticsLink
                className="button"
                href="#price"
                eventName="plan_cta_clicked"
                eventLocation="hero"
              >
                Get the plan for ${plan.price} <span aria-hidden="true">↓</span>
              </AnalyticsLink>
              <AnalyticsLink
                className="text-link"
                href="#workout"
                eventName="sample_workout_viewed"
                eventLocation="hero"
              >
                See a workout <span aria-hidden="true">↓</span>
              </AnalyticsLink>
            </div>
            <p className="microcopy">
              Built by a dad who spent 6 years as a personal trainer
            </p>
          </div>

          <aside className="protocol-card" aria-label="Plan summary">
            <p className="protocol-label">8:30 PM / KIDS DOWN</p>
            <div className="protocol-number">30</div>
            <p className="protocol-unit">minutes</p>
            <dl>
              <div>
                <dt>Training</dt>
                <dd>3× / week</dd>
              </div>
              <div>
                <dt>Equipment</dt>
                <dd>One pair of dumbbells</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>${plan.price} once</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section section-paper" id="plan">
        <div className="container">
          <SectionHeading
            eyebrow="What you get"
            title="A plan that fits the life you already have."
            copy="You’re tired by noon and your kids want to play longer than you can. You need half an hour, a pair of dumbbells, and a reason to do one more rep than you planned."
          />
          <ol className="deliverables-grid deliverables-grid-pairs">
            {included.map((item) => (
              <li key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-dark method-compact" id="method">
        <div className="container">
          <SectionHeading
            eyebrow="How the 12 weeks go"
            title="Show up. Add weight. Push."
          />
          <ol className="phase-list phase-list-compact">
            {phases.map((phase) => (
              <li key={phase.weeks}>
                <span className="phase-number">Weeks {phase.weeks}</span>
                <h3>{phase.title}</h3>
                <p>{phase.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-light" id="workout">
        <div className="container split-layout">
          <SectionHeading
            eyebrow="A workout from week 1"
            title="Guess your limit. Then beat it."
            copy="Four moves, about 30 minutes with a warm-up. On your very last set, guess your limit, then try to beat it by one clean rep or a few more seconds. Stop if your form goes."
          />
          <ul className="workout-list">
            {sampleWorkout.map((item) => (
              <li key={item.move}>
                <strong>{item.move}</strong>
                <span>{item.sets}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-paper" id="jay">
        <div className="container split-layout">
          <SectionHeading eyebrow="Who built this" title="Hi, I’m Jay." />
          <div className="body-stack">
            <p className="lead-paragraph">
              I’m a dad with a baby at home. I was a personal trainer for 6 years
              and I’ve trained over 100 people.
            </p>
            <p>
              Training changed every part of my life for the better. I believe in
              pushing yourself past what you think your limit is, and that you
              don’t need a lot of equipment to do it.
            </p>
            <p>I made this plan because I want to change dads’ lives for the better.</p>
          </div>
        </div>
      </section>

      <section className="section section-dark investment-section" id="price">
        <div className="container investment-grid">
          <div>
            <p className="eyebrow">{plan.name}</p>
            <h2>One price. Yours to keep.</h2>
            <ul className="commitment-list">
              <li>12 weeks of 30-minute workouts, three a week</li>
              <li>A 10-minute version of every workout</li>
              <li>The food page and the tracking page</li>
            </ul>
          </div>
          <div className="price-block">
            <p className="price-kicker">12-week plan</p>
            <p className="price">${plan.price}</p>
            <p className="price-option">once, no subscription</p>
            <PlanButton className="button button-full" eventLocation="price" />
            <p className="price-note">
              {plan.checkoutUrl
                ? "The plan arrives by email right after you pay."
                : "Not on sale yet. Send the email and you’ll hear first."}
            </p>
          </div>
        </div>
      </section>

      <section className="section calculator-section section-light" id="calculator">
        <div className="container calculator-layout">
          <SectionHeading
            eyebrow="Free starting-point calculator"
            title="Like numbers? Get yours in 60 seconds."
            copy="The plan works without counting anything. If you want a target, this estimates daily calories and protein for losing fat while you get stronger. No email required."
          />
          <StartPointCalculator />
        </div>
      </section>

      <section className="section section-paper faq-section">
        <div className="container faq-grid">
          <SectionHeading eyebrow="Straight answers" title="Questions dads ask." />
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
            <p className="coaching-note">
              Want me in your corner every week?{" "}
              <Link href="/coaching">See private coaching</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="final-cta section-orange">
        <div className="container final-cta-inner">
          <p className="eyebrow">Your move</p>
          <h2>Your limit is further out than you believe.</h2>
          <p>Half an hour, three nights a week. Find out what you’ve got.</p>
          <PlanButton className="button button-dark" eventLocation="final_cta" />
        </div>
      </section>
    </main>
  );
}
