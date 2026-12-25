"use client";

import { useState } from "react";
import { ArrowRight, Check, MessageCircle, UserRound, ChartNoAxesCombined } from "lucide-react";

const stories = [
  { name: "Gym", person: "Ananya", source: "Trial week · Instagram Reel", question: "Can I try the evening batch in JP Nagar?", reply: "Of course. When would you like to start?", answer: "This Friday after 6. My budget is ₹3,000 a month.", need: "Evening gym membership", budget: "₹3,000 / month", timing: "Friday after 6 pm", action: "Confirm a trial slot in JP Nagar.", sale: "Monthly membership", value: "₹2,800" },
  { name: "Real estate", person: "Arjun", source: "2 BHK launch · Meta ad", question: "Is there a 2 BHK near the metro?", reply: "What budget and moving date should I share with our team?", answer: "Up to ₹85 lakh, moving in June. Can I visit on Sunday?", need: "2 BHK near the metro", budget: "Up to ₹85 lakh", timing: "Sunday visit · June move", action: "Call to arrange a site visit.", sale: "Booking deposit", value: "₹50,000" },
  { name: "Events", person: "Diya", source: "Wedding décor · Website", question: "Do you handle outdoor receptions for 200 guests?", reply: "What date and décor budget do you have in mind?", answer: "14 February. Around ₹1.5 lakh. Can we talk today?", need: "Outdoor reception · 200 guests", budget: "₹1.5 lakh", timing: "14 February", action: "Call today to discuss the venue.", sale: "Décor advance", value: "₹30,000" },
];
const stages = ["WhatsApp", "Handoff", "Sale"];
const icons = [MessageCircle, UserRound, ChartNoAxesCombined];

export function LeadDemo() {
  const [industry, choose] = useState(0);
  const [step, show] = useState(0);
  const lead = stories[industry];
  const Icon = icons[step];
  return (
    <section className="dt-demo" aria-label="Interactive lead example">
      <div className="dt-industries">
        {stories.map((s, i) => <button key={s.name} aria-pressed={industry === i} onClick={() => { choose(i); show(0); }}>{s.name}</button>)}
      </div>
      <div className="dt-window">
        <div className="dt-bar"><Icon size={20} /> {lead.person} <small>Illustrative example</small></div>
        <div className="dt-stages">
          {stages.map((s, i) => <button key={s} aria-pressed={i === step} onClick={() => show(i)}>{i + 1}. {s}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="dt-stage" key={industry + "-" + step}>
            <small>Source · {lead.source}</small>
            {step === 0 ? <>
              <p>{lead.question}</p>
              <p className="dt-reply"><b>DartIt</b>{lead.reply}</p>
              <p>{lead.answer}</p>
            </> : step === 1 ? <>
              <strong>Ready for a call</strong>
              <dl>{[["Needs",lead.need],["Budget",lead.budget],["Timing",lead.timing]].map(([k,v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <span>{lead.action} DartIt pauses when your rep replies.</span>
            </> : <>
              <strong><Check size={21} /> Payment recorded</strong>
              <div className="dt-value">{lead.value}</div>
              <span>{lead.sale} · confirmed by sales</span>
              <span>{industry === 2 ? "This payment stays linked to the website enquiry." : "The payment now appears against the original ad in the sales report."}</span>
            </>}
          </div>
        </div>
        <button className="dt-next" onClick={() => show((step + 1) % 3)}>{["See the sales handoff", "See the recorded sale", "Replay the example"][step]} <ArrowRight size={18} /></button>
      </div>
    </section>
  );
}
