import React from "react";
import { StepStack, type Step } from "./step-stack";

const OPD_STEPS = [
  {
    step: "Step 1",
    title: "Book your slot",
    line: "You can connect with us through call, WhatsApp message or fill the form given below.",
  },
  {
    step: "Step 2",
    title: "Meet the expert",
    line: "Connect with our experts and discuss your issues and concerns through a proper detailed history in a private setting.",
  },
  {
    step: "Step 3",
    title: "Build a care plan",
    line: "Understand your options, how you will experience the treatment and build an agreeable personalised plan for your concerns.",
  },
  {
    step: "Step 4",
    title: "Follow up",
    line: "Our team reviews progress with you and adjust the plan according to the progress and your goals.",
  },
];

const STEPS: Step[] = OPD_STEPS.map((s, i) => ({
  label: `${s.step} of ${OPD_STEPS.length}: ${s.title}. ${s.line}`,
  content: (
    <div className="h-full w-full bg-[var(--step-bg,#FFFFFF)] text-[var(--step-ink,#142D6B)] [container-type:size]">
      <div className="flex h-full flex-col px-[8cqw] pt-[9.5cqw] pb-[7.5cqw]">
        <div className="flex items-start justify-between gap-[3cqw]">
          <span
            className="text-[24cqw] leading-[0.82] font-light tracking-[-0.06em] text-[var(--step-accent,#1C3C8C)]"
            style={{ fontFamily: "var(--font-heading, 'Fraunces', Georgia, serif)" }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="mt-[2cqw] text-[3.8cqw] font-semibold tracking-[0.12em] uppercase text-[var(--step-mute,#52607A)]">
            {s.step}
          </span>
        </div>

        <span
          className="mt-auto text-[8.2cqw] leading-[1.08] font-medium tracking-[-0.025em]"
          style={{ fontFamily: "var(--font-heading, 'Fraunces', Georgia, serif)" }}
        >
          {s.title}
        </span>

        <span className="mt-[2.8cqw] text-[4.55cqw] leading-[1.42] text-[var(--step-mute,#52607A)]">
          {s.line}
        </span>

        {/* 4-segment progress track */}
        <span className="mt-[6.5cqw] flex gap-[1.8cqw]">
          {OPD_STEPS.map((_, j) => (
            <span
              key={j}
              className="h-[1.2cqw] flex-1 rounded-full"
              style={{
                background:
                  j <= i
                    ? "var(--step-accent, #1C3C8C)"
                    : "var(--step-track, rgba(20,45,107,0.12))",
              }}
            />
          ))}
        </span>
      </div>
    </div>
  ),
}));

export function OpdStepStackSection() {
  return (
    <div className="go-eval-stack">
      <div className="container go-eval-stack__head">
        <div className="go-eval-stack__title-col">
          <p className="go-eyebrow go-eyebrow--light">your opd visit</p>
          <h2 id="steps-heading" className="go-display-title go-display-title--light">
            Your OPD visit- what to expect?
          </h2>
        </div>

        <div className="go-eval-stack__meta-col">
          <p className="go-eval__lead">
            Monday to Saturday, 10:00 am to 5:00 pm at our JP Nagar 4th Phase clinic or via online
            consultation — private, confidential, and structured around your pace.
          </p>
          <div className="go-eval-stack__bar">
            <div className="go-eval__fee-strip">
              <span>Consultation</span>
              <strong>₹1,000 · 20-minute consultation</strong>
            </div>
            <a className="btn btn--white go-eval-stack__cta" href="#book">
              Request an OPD appointment
            </a>
          </div>
        </div>
      </div>

      <StepStack
        steps={STEPS}
        marquee="Your OPD Visit"
        length={4.2}
        aspect={1.16}
        radius={24}
        tint="#1C3C8C"
        tintInk="#FFFFFF"
        curl={110}
        bounce={0.5}
        marqueeClassName="text-[clamp(4.5rem,12.5vw,12rem)] leading-none font-light tracking-[-0.04em] text-white/90"
      >
        {/* Seamless deep royal-blue (#16337A) stage with radiant cobalt glow under the deck */}
        <div className="absolute inset-0 bg-[#16337A]" />
        <div className="absolute inset-x-[-20%] bottom-0 h-[72svh] bg-[radial-gradient(50%_60%_at_50%_100%,rgba(74,116,209,0.52),rgba(28,60,140,0.22)_50%,transparent_80%)]" />
      </StepStack>
    </div>
  );
}

export default OpdStepStackSection;
