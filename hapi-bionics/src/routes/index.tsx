import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ThemeToggle } from "@/components/landing/ThemeToggle";
import { EmgCanvas } from "@/components/landing/EmgCanvas";

function EmailCtaForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) && trimmed.length <= 255;
    if (!valid) {
      setStatus("error");
      return;
    }
    const subject = encodeURIComponent("Interested in Hapi Bionics");
    const body = encodeURIComponent(`Hi Lorik,\n\nI'd like to learn more.\n\nFrom: ${trimmed}`);
    window.location.href = `mailto:loriksh12@gmail.com?subject=${subject}&body=${body}`;
    setStatus("success");
    setEmail("");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
      noValidate
    >
      <label htmlFor="cta-email" className="sr-only">
        Email address
      </label>
      <input
        id="cta-email"
        type="email"
        required
        maxLength={255}
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (status !== "idle") setStatus("idle");
        }}
        placeholder="you@company.com"
        className="flex-1 rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-hapi-cyan focus:outline-none focus:ring-2 focus:ring-hapi-cyan/30"
      />
      <button type="submit" className="btn-primary justify-center">
        <span>→</span> Contact us
      </button>
      {status === "error" && (
        <p className="w-full text-left text-xs text-red-500 sm:text-center">
          Please enter a valid email address.
        </p>
      )}
      {status === "success" && (
        <p className="w-full text-left text-xs text-hapi-success sm:text-center">
          Opening your email client…
        </p>
      )}
    </form>
  );
}

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      {
        title: "Hapi Bionics — AI Personalized Medicine for Phantom Limb Pain",
      },
      {
        name: "description",
        content:
          "Hapi Bionics is building a closed-loop AI neuromodulation platform for phantom limb pain — 65M people worldwide with limb loss.",
      },
      { property: "og:title", content: "Hapi Bionics" },
      {
        property: "og:description",
        content: "Closed-loop AI neuromodulation for phantom limb pain.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function useReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const els = container.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    els.forEach((el) => obs.observe(el));

    return () => obs.disconnect();
  }, []);

  return containerRef;
}

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex h-[68px] items-center justify-between border-b border-border/60 bg-background/85 px-[clamp(1.5rem,5vw,4rem)] backdrop-blur-[16px]">
      <a href="#hero" className="flex items-center gap-2.5 no-underline">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-hapi-cyan to-hapi-blue font-display text-sm font-bold text-white">
          HB
        </div>
        <span className="font-display text-base font-semibold text-foreground">
          <span className="text-hapi-cyan">HAPI</span> Bionics
        </span>
      </a>
      <ul className="hidden items-center gap-8 list-none md:flex">
        <li>
          <a
            href="#problem"
            className="text-sm font-normal text-muted-foreground transition-colors hover:text-foreground"
          >
            Problem
          </a>
        </li>
        <li>
          <a
            href="#how"
            className="text-sm font-normal text-muted-foreground transition-colors hover:text-foreground"
          >
            Solution
          </a>
        </li>
        <li>
          <a
            href="#built"
            className="text-sm font-normal text-muted-foreground transition-colors hover:text-foreground"
          >
            Built
          </a>
        </li>
        <li>
          <a
            href="#team"
            className="text-sm font-normal text-muted-foreground transition-colors hover:text-foreground"
          >
            Team
          </a>
        </li>
        <li>
          <a
            href="#contact"
            className="rounded-md border border-hapi-cyan px-5 py-2 text-sm font-medium text-hapi-cyan transition-colors hover:bg-hapi-cyan/[0.08]"
          >
            Get in touch
          </a>
        </li>
      </ul>
      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-[clamp(1.5rem,5vw,4rem)] pt-[100px] pb-20 text-center"
    >
      <div className="hero-grid-bg" />
      <div className="hero-glow" />

      <div className="relative z-10 mb-8 inline-flex items-center gap-2 rounded-full border border-hapi-cyan/20 bg-hapi-cyan/[0.08] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-widest text-hapi-cyan uppercase">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-hapi-cyan" />
        AI Personalized Medicine · Phantom Limb Pain
      </div>

      <h1 className="relative z-10 max-w-[14ch] font-display text-[clamp(2.4rem,6vw,5rem)] font-bold leading-[1.1] tracking-tight">
        The pain signal
        <br />
        stops <em className="text-gradient not-italic">here.</em>
      </h1>

      <p className="relative z-10 mt-6 max-w-[52ch] text-[clamp(1rem,2vw,1.2rem)] font-normal leading-relaxed text-muted-foreground">
        Hapi Bionics is building a closed-loop AI platform that learns each amputee's personal pain
        signature and intervenes automatically — before phantom pain reaches the brain.
      </p>

      <EmgCanvas />

      <div className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-4">
        <a href="#contact" className="btn-primary">
          <span>→</span> Get in touch
        </a>
        <a href="#how" className="btn-secondary">
          See how it works
        </a>
      </div>
    </section>
  );
}

function StatStrip() {
  return (
    <div className="flex flex-wrap justify-center gap-[clamp(2rem,6vw,6rem)] border-y border-border bg-muted px-[clamp(1.5rem,5vw,4rem)] py-10">
      <div className="reveal text-center">
        <div className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-none text-red-500">
          80%
        </div>
        <div className="mt-1.5 text-xs font-normal text-muted-foreground">
          of amputees develop
          <br />
          phantom limb pain
        </div>
      </div>
      <div className="reveal text-center">
        <div className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-none text-hapi-warn">
          1M+
        </div>
        <div className="mt-1.5 text-xs font-normal text-muted-foreground">
          amputations per year
          <br />
          worldwide
        </div>
      </div>
      <div className="reveal text-center">
        <div className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-none text-hapi-cyan">
          65M
        </div>
        <div className="mt-1.5 text-xs font-normal text-muted-foreground">
          people worldwide
          <br />
          with limb loss
        </div>
      </div>
      <div className="reveal text-center">
        <div className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-none text-hapi-success">
          0
        </div>
        <div className="mt-1.5 text-xs font-normal text-muted-foreground">
          closed-loop AI devices
          <br />
          approved for PLP
        </div>
      </div>
    </div>
  );
}

function Problem() {
  return (
    <section
      id="problem"
      className="mx-auto max-w-[1200px] border-t border-border px-[clamp(1.5rem,5vw,4rem)] py-[clamp(4rem,8vw,7rem)]"
    >
      <div className="reveal">
        <div className="mb-4 font-mono text-[11px] font-medium tracking-widest text-hapi-cyan uppercase">
          The Problem
        </div>
        <h2 className="max-w-[20ch] font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] tracking-tight">
          Medicine has failed
          <br />
          800,000 people a year.
        </h2>
        <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-relaxed text-muted-foreground">
          Phantom limb pain is chronic, debilitating, and poorly understood by most clinicians. The
          current standard of care — opioids and passive liners — has not meaningfully changed in
          decades.
        </p>
      </div>

      <div className="reveal mt-12 grid gap-px overflow-hidden rounded-[14px] border border-border bg-border [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
        <div className="relative bg-card p-8 before:absolute before:top-0 before:left-0 before:right-0 before:h-0.5 before:bg-red-500">
          <span className="mb-4 inline-block rounded bg-red-500/12 px-2 py-1 font-mono text-[10px] font-medium tracking-widest text-red-500 uppercase">
            STATUS QUO
          </span>
          <h3 className="font-display text-lg font-semibold">Passive Liners</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Standard silicone prosthetic liners provide zero therapeutic value. They cushion but
            cannot sense, respond to, or treat phantom pain. Patients are handed foam and told to
            manage.
          </p>
        </div>
        <div className="relative bg-card p-8 before:absolute before:top-0 before:left-0 before:right-0 before:h-0.5 before:bg-hapi-warn">
          <span className="mb-4 inline-block rounded bg-hapi-warn/12 px-2 py-1 font-mono text-[10px] font-medium tracking-widest text-hapi-warn uppercase">
            HIGH RISK
          </span>
          <h3 className="font-display text-lg font-semibold">Opioid Dependency</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Chronic phantom pain drives long-term opioid prescriptions — with addiction risk,
            cognitive side effects, and no resolution of the underlying pain mechanism. The
            treatment is often worse than the diagnosis.
          </p>
        </div>
        <div className="relative bg-card p-8 before:absolute before:top-0 before:left-0 before:right-0 before:h-0.5 before:bg-hapi-cyan">
          <span className="mb-4 inline-block rounded bg-hapi-cyan/12 px-2 py-1 font-mono text-[10px] font-medium tracking-widest text-hapi-cyan uppercase">
            OPPORTUNITY
          </span>
          <h3 className="font-display text-lg font-semibold">No Closed-Loop Solution</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            No device currently senses a patient's individual pain-triggering patterns and responds
            automatically in real time. The gap between what neuroscience understands and what
            patients receive is wide open.
          </p>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: "⚡",
      label: "Sense",
      title: "EMG Signal Acquisition",
      body: "8 high-density EMG sensors read myoelectric signals from the residual limb at 1,000 samples per second — capturing muscle tension and activation patterns in real time.",
    },
    {
      num: "02",
      icon: "🧠",
      label: "Learn",
      title: "Personal Pain Signature",
      body: "Our AI model establishes each patient's individual baseline over two weeks. It learns their specific pre-pain EMG pattern — the muscle signature that predicts a phantom episode before it begins.",
    },
    {
      num: "03",
      icon: "🎯",
      label: "Decide",
      title: "Closed-Loop Detection",
      body: "When the AI detects the patient's pain-triggering pattern with sufficient confidence, it acts immediately. No button press. No app interaction. No manual input of any kind.",
    },
    {
      num: "04",
      icon: "🔁",
      label: "Treat",
      title: "Automatic Intervention",
      body: "Targeted electrical stimulation is delivered to interrupt the pain signal. Parameters are personalized and adapt over time based on what works for this specific patient. Drug-free. Continuous. Automated.",
    },
  ];

  return (
    <section
      id="how"
      className="mx-auto max-w-[1200px] border-t border-border px-[clamp(1.5rem,5vw,4rem)] py-[clamp(4rem,8vw,7rem)]"
    >
      <div className="reveal">
        <div className="mb-4 font-mono text-[11px] font-medium tracking-widest text-hapi-cyan uppercase">
          The Solution
        </div>
        <h2 className="max-w-[20ch] font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] tracking-tight">
          The Hapi Smart Sleeve.
        </h2>
        <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-relaxed text-muted-foreground">
          A medical-grade wearable that sits between the residual limb and prosthetic socket. It
          senses, learns, and treats — continuously, automatically, personally.
        </p>
      </div>

      <div className="mt-12 grid gap-0.5 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
        {steps.map((step, i) => (
          <div
            key={step.num}
            className="reveal relative overflow-hidden rounded-xl border border-border bg-card p-8"
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div className="absolute top-4 right-6 font-display text-5xl font-bold leading-none text-hapi-cyan/[0.08]">
              {step.num}
            </div>
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] border border-hapi-cyan/20 bg-hapi-cyan/10 text-xl">
              {step.icon}
            </div>
            <span className="mb-2 block font-mono text-[10px] tracking-widest text-hapi-cyan uppercase">
              {step.label}
            </span>
            <h3 className="font-display text-base font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Science() {
  return (
    <section
      id="science"
      className="mx-auto max-w-[1200px] border-t border-border px-[clamp(1.5rem,5vw,4rem)] py-[clamp(4rem,8vw,7rem)]"
    >
      <div className="reveal">
        <div className="mb-4 font-mono text-[11px] font-medium tracking-widest text-hapi-cyan uppercase">
          The Science
        </div>
        <h2 className="max-w-[25ch] font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] tracking-tight">
          PLP is a three-level problem.
          <br />
          We address all three.
        </h2>
        <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-relaxed text-muted-foreground">
          Phantom limb pain is not peripheral — it operates simultaneously at the peripheral nerve,
          spinal cord, and cortical levels. Treatments that address only one level have limited
          efficacy. Hapi Bionics is designed around the full mechanism.
        </p>
      </div>

      <div className="reveal mt-12 grid items-start gap-16 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className="rounded-r-[10px] border border-border border-l-[3px] border-l-hapi-cyan bg-card p-5">
            <span className="mb-1.5 block font-mono text-[9px] tracking-widest text-hapi-cyan uppercase">
              Peripheral Layer
            </span>
            <h4 className="font-display text-[0.95rem] font-semibold">Residual Limb Stimulation</h4>
            <p className="mt-1 text-[0.83rem] leading-relaxed text-muted-foreground">
              EMG-triggered electrical stimulation targets surviving nerve tissue in the residual
              limb. The closed-loop delivery mechanism addresses the primary limitation of
              conventional TENS — poor targeting and fixed protocols.
            </p>
          </div>
          <div className="rounded-r-[10px] border border-border border-l-[3px] border-l-hapi-blue bg-card p-5">
            <span className="mb-1.5 block font-mono text-[9px] tracking-widest text-hapi-blue uppercase">
              Spinal Layer
            </span>
            <h4 className="font-display text-[0.95rem] font-semibold">
              Transcutaneous Spinal Stimulation
            </h4>
            <p className="mt-1 text-[0.83rem] leading-relaxed text-muted-foreground">
              Non-invasive electrode patches on the lower back address dorsal horn sensitization —
              the spinal amplification of pain signals that occurs after amputation. A future
              accessory in the platform roadmap.
            </p>
          </div>
          <div className="rounded-r-[10px] border border-border border-l-[3px] border-l-hapi-success bg-card p-5">
            <span className="mb-1.5 block font-mono text-[9px] tracking-widest text-hapi-success uppercase">
              Central / Cortical Layer
            </span>
            <h4 className="font-display text-[0.95rem] font-semibold">
              Behavioral Cortical Retraining
            </h4>
            <p className="mt-1 text-[0.83rem] leading-relaxed text-muted-foreground">
              The patient mobile app guides graded motor imagery and mirror therapy protocols — the
              two behavioral interventions with the strongest evidence base for reversing
              maladaptive cortical remapping in amputees.
            </p>
          </div>
        </div>

        <div className="reveal rounded-[14px] border border-border bg-card p-8">
          <div className="mb-6 font-mono text-[11px] font-medium tracking-widest text-hapi-cyan uppercase">
            Evidence Base
          </div>
          <div className="flex flex-col gap-4">
            <div className="rounded-lg border border-hapi-cyan/12 bg-hapi-cyan/[0.05] p-4">
              <div className="mb-1.5 font-mono text-[10px] text-hapi-cyan">
                rTMS · STRONGEST EVIDENCE
              </div>
              <p className="text-[0.83rem] leading-relaxed text-muted-foreground">
                High-frequency rTMS on the contralateral motor cortex produced 53% mean pain
                reduction in amputees, with 63% of patients achieving &gt;50% relief. (Tao et al.,
                Frontiers in Neurology 2025)
              </p>
            </div>
            <div className="rounded-lg border border-hapi-success/12 bg-hapi-success/[0.05] p-4">
              <div className="mb-1.5 font-mono text-[10px] text-hapi-success">
                GMI + MIRROR THERAPY
              </div>
              <p className="text-[0.83rem] leading-relaxed text-muted-foreground">
                Graded Motor Imagery and mirror therapy are the two non-pharmacological
                interventions with the strongest peer-reviewed evidence for PLP reduction.
                (Limakatso & Parker, PM&R 2021)
              </p>
            </div>
            <div className="rounded-lg border border-hapi-blue/20 bg-hapi-blue/[0.05] p-4">
              <div className="mb-1.5 font-mono text-[10px] text-hapi-blue">COCHRANE REVIEW GAP</div>
              <p className="text-[0.83rem] leading-relaxed text-muted-foreground">
                The 2015 Cochrane review called for large multicentric RCTs on closed-loop
                electrical stimulation for PLP. No such study exists. Hapi Bionics is building the
                evidence and the device simultaneously.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Built() {
  const cards = [
    {
      status: "LIVE",
      statusClass: "bg-hapi-success/12 text-hapi-success",
      title: "Doctor's Hub",
      body: "Web dashboard for clinicians — real-time EMG visualization, patient management, remote monitoring, and session history.",
      features: [
        "Real-time EMG waveform visualization",
        "Patient management & session logs",
        "Supabase backend with Row Level Security",
        "Secure clinician authentication",
      ],
    },
    {
      status: "COMPLETE",
      statusClass: "bg-hapi-success/12 text-hapi-success",
      title: "Patient Mobile App",
      body: "React Native (Expo) — iOS and Android. Connects to the sleeve via BLE, streams live EMG, and logs pain episodes.",
      features: [
        "Live EMG stream via Bluetooth (BLE)",
        "AI pain episode logging — manual & auto-detected",
        "Emergency stop — offline, BLE-only",
        "4-week therapy history & trend charts",
      ],
    },
    {
      status: "FUNCTIONAL",
      statusClass: "bg-hapi-success/12 text-hapi-success",
      title: "Bench Prototype",
      body: "Working closed-loop electronics bench: EMG sensor reads muscle signals and automatically triggers electrical stimulation when the threshold is crossed.",
      features: [
        "Arduino Uno + AD8232 EMG sensor",
        "TENS unit controlled via relay module",
        "Closed-loop logic: sense → decide → trigger",
        "BLE streaming to mobile app",
      ],
    },
    {
      status: "IN DEVELOPMENT",
      statusClass: "bg-hapi-warn/12 text-hapi-warn",
      title: "Hapi Smart Sleeve",
      body: "Medical-grade silicone sleeve integrating EMG sensors and stimulation electrodes — designed to fit between the residual limb and prosthetic socket.",
      features: [
        "8-channel EMG sensor array",
        "Integrated stimulation electrodes",
        "BLE microcontroller + battery",
        "MDR Class IIa regulatory pathway",
      ],
    },
  ];

  return (
    <section
      id="built"
      className="mx-auto max-w-[1200px] border-t border-border px-[clamp(1.5rem,5vw,4rem)] py-[clamp(4rem,8vw,7rem)]"
    >
      <div className="reveal">
        <div className="mb-4 font-mono text-[11px] font-medium tracking-widest text-hapi-cyan uppercase">
          What's Built
        </div>
        <h2 className="max-w-[20ch] font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] tracking-tight">
          Working software.
          <br />
          Working prototype.
        </h2>
        <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-relaxed text-muted-foreground">
          We didn't come with slides. Every component below is built, deployed, or functional today.
        </p>
      </div>

      <div className="mt-12 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
        {cards.map((card, i) => (
          <div
            key={card.title}
            className="reveal rounded-[14px] border border-border bg-card p-7 transition-colors hover:border-hapi-dim"
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <span
              className={`mb-4 inline-flex items-center gap-1.5 rounded px-2 py-1 font-mono text-[10px] font-medium ${card.statusClass}`}
            >
              <span className="h-[5px] w-[5px] rounded-full bg-current" />
              {card.status}
            </span>
            <h3 className="font-display text-[1.05rem] font-semibold">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
            <ul className="mt-4 flex flex-col gap-1.5 list-none">
              {card.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="mt-0.5 text-hapi-cyan">→</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Team() {
  return (
    <section
      id="team"
      className="mx-auto max-w-[1200px] border-t border-border px-[clamp(1.5rem,5vw,4rem)] py-[clamp(4rem,8vw,7rem)]"
    >
      <div className="reveal">
        <div className="mb-4 font-mono text-[11px] font-medium tracking-widest text-hapi-cyan uppercase">
          Team
        </div>
        <h2 className="max-w-[20ch] font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.15] tracking-tight">
          Built by someone who builds things.
        </h2>
      </div>

      <div className="mt-12 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
        <div className="reveal flex gap-5 rounded-[14px] border border-border bg-card p-8">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-hapi-cyan to-hapi-blue font-display text-base font-bold text-white">
            L
          </div>
          <div>
            <h3 className="font-display text-base font-semibold">Lorik</h3>
            <span className="block font-mono text-xs text-hapi-cyan">Founder</span>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              5 years CNC precision manufacturing. 3 years ReactJS development. Management of
              Mechatronics student. Built the Doctor's Hub, mobile app, backend, and bench prototype
              — alone.
            </p>
          </div>
        </div>

        <div
          className="reveal flex gap-5 rounded-[14px] border border-border bg-card p-8"
          style={{ transitionDelay: "0.1s" }}
        >
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-green-700 font-display text-base font-bold text-white">
            VS
          </div>
          <div>
            <h3 className="font-display text-base font-semibold">Vascular Surgeon</h3>
            <span className="block font-mono text-xs text-hapi-success">Clinical Advisor</span>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Active clinical practice. Guiding clinical evidence strategy, patient protocol design,
              and the MDR clinical evaluation pathway.
            </p>
          </div>
        </div>

        <div
          className="reveal flex gap-5 rounded-[14px] border border-border bg-card p-8"
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 font-display text-base font-bold text-white">
            PhD
          </div>
          <div>
            <h3 className="font-display text-base font-semibold">PhD Mechanical Engineer</h3>
            <span className="block font-mono text-xs text-violet-400">Hardware Advisor</span>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Sleeve hardware architecture, sensor integration strategy, and medical-grade
              manufacturing guidance.
            </p>
          </div>
        </div>
      </div>

      <div
        className="reveal mt-8 flex flex-wrap items-center gap-6 rounded-[14px] border border-border bg-card p-6"
        style={{ transitionDelay: "0.3s" }}
      >
        <div>
          <div className="mb-1.5 font-mono text-[10px] tracking-widest text-hapi-cyan uppercase">
            RECOGNITION
          </div>
          <p className="text-sm font-medium text-foreground">
            Semifinalist — Campus Founders AI Start, Batch 5
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Candidate — TUM Venture Lab Healthcare
          </p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="max-w-full border-t border-border">
      <div className="mx-auto max-w-[1200px] px-[clamp(1.5rem,5vw,4rem)] py-[clamp(4rem,8vw,7rem)]">
        <div className="reveal relative overflow-hidden rounded-[20px] border border-hapi-cyan/15 bg-gradient-to-br from-hapi-cyan/[0.05] to-hapi-blue/[0.05] px-[clamp(2.5rem,5vw,4rem)] py-[clamp(2.5rem,5vw,4rem)] text-center before:absolute before:top-0 before:left-0 before:right-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-hapi-cyan before:to-transparent">
          <div className="mb-4 text-center font-mono text-[11px] font-medium tracking-widest text-hapi-cyan uppercase">
            Get Involved
          </div>
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.5rem)] font-bold leading-tight">
            Investors. Clinicians.
            <br />
            Research partners.
          </h2>
          <p className="mx-auto mt-4 max-w-[50ch] leading-relaxed text-muted-foreground">
            We are looking for clinical co-investigators, research partners, and investors who
            understand that the biggest advances in medicine come from closing the loop between what
            we know and what we can build.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="mailto:loriksh12@gmail.com" className="btn-primary">
              <span>→</span> Send an email
            </a>
          </div>
          <EmailCtaForm />
          <span className="mt-6 block font-mono text-[13px] text-hapi-cyan">
            loriksh12@gmail.com
          </span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-muted px-[clamp(1.5rem,5vw,4rem)] py-8">
      <span className="font-display text-sm font-semibold text-muted-foreground">
        <span className="text-hapi-cyan">HAPI</span> Bionics
      </span>
      <span className="font-mono text-xs text-hapi-dim">
        Prishtina, Kosovo · 2026 · Building the evidence.
      </span>
    </footer>
  );
}

function Index() {
  const containerRef = useReveal();

  return (
    <div
      ref={containerRef}
      className="min-h-screen overflow-x-hidden bg-background text-foreground"
    >
      <Nav />
      <Hero />
      <StatStrip />
      <Problem />
      <hr className="border-0 border-t border-border" />
      <HowItWorks />
      <hr className="border-0 border-t border-border" />
      <Science />
      <hr className="border-0 border-t border-border" />
      <Built />
      <hr className="border-0 border-t border-border" />
      <Team />
      <hr className="border-0 border-t border-border" />
      <Contact />
      <Footer />
    </div>
  );
}
