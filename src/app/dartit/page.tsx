import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { FreeScroll } from "@/components/sk/free-scroll";
import { CONTACT } from "@/content/site";
import { LeadDemo } from "./demo";
import "./dartit.css";

export const metadata = {
  title: "DartIt | WhatsApp lead management and sales tracking",
  description: "Qualify WhatsApp enquiries, hand buyers to sales and connect confirmed payments to the campaigns that brought them in.",
  alternates: { canonical: "/dartit" },
};
const demo = CONTACT.whatsapp + "?text=" + encodeURIComponent("Hi, I’d like a DartIt demo for my business. Can we walk through a lead from enquiry to sale?");
const features = [
  ["Reply while they’re interested.", "A customer messages from an ad, website or QR code. DartIt answers using your business details and asks about their needs, budget and timing, one question at a time."],
  ["Give sales a clear next step.", "Hot, warm and cold labels help your team prioritise. A ready buyer goes to an available rep with a short brief. If nobody replies in five minutes, the manager gets an alert."],
  ["See which ads brought in sales.", "Your rep records a visit, a sale with its amount, or a lost enquiry with its reason. DartIt links confirmed sales to tracked ads so you can compare revenue and cost per customer."],
];
const questions = [
  ["Can we keep our CRM?", "Yes. DartIt can sync lead details and sales updates with supported CRMs including Zoho CRM, HubSpot, Salesforce and Freshsales. You can also start with the built-in sales board."],
  ["When does a person take over?", "Discount requests, complaints and requests for a person go to your team. Once a salesperson replies, DartIt stops answering. Won and lost leads stop receiving follow-ups."],
  ["How does Meta get the sale?", "With the integration configured, DartIt can send a qualified-lead event and later a confirmed purchase with its actual value through Meta’s Conversions API. Your team or CRM confirms the sale."],
  ["Can an agency use it for multiple clients?", "Yes. Agencies can manage separate client workspaces from one login and prepare weekly reports showing the sales attributed to each campaign."],
  ["What do we need to get started?", "Bring your WhatsApp number, business hours, pricing, offers and team list. We’ll review your Meta account and CRM setup, agree on handoff rules and test enquiries with you before launch."],
];
export default function DartItPage() {
  return <div className="dt-page">
    <FreeScroll />
    <div className="dt-width">
      <header className="dt-header">
        <Image src="/brand/dartit.svg" width={156} height={39} alt="DartIt" unoptimized />
        <Link href="/"><ArrowLeft size={16} /> Back to Skald</Link>
      </header>
      <div className="dt-hero">
        <div>
          <div className="dt-label">WhatsApp lead management</div>
          <h1>Get more sales from the <em>leads you already have.</em></h1>
          <p>DartIt replies in seconds, finds out who’s ready to buy and gives your team the details to close the sale. Then you can see which ads paid off.</p>
          <a className="dt-button" href={demo}>Request a demo <ArrowUpRight size={20}/></a>
          <a className="dt-how" href="#process">How it works ↓</a>
        </div>
        <LeadDemo />
      </div>
      <section id="process" className="dt-block">
        <div className="dt-label">How it works</div>
        <h2>From first message to <em>confirmed sale.</em></h2>
        <div className="dt-columns">{features.map(([title, body], i) => <article key={title}><b>0{i + 1}</b><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section className="dt-block dt-report">
        <div>
          <div className="dt-label">Sales by ad · Sample report</div>
          <h2>Which ad would you <em>run again?</em></h2>
          <p>Both gym ads cost ₹5,000. The trial reel brought in twice as many leads. The membership ad sold twice as many plans.</p>
        </div>
        <table>
          <caption>Illustrative gym campaign · ₹2,800 per membership</caption>
          <thead><tr><th scope="col">Ad</th><th scope="col">Leads</th><th scope="col">Sales</th><th scope="col">Revenue</th></tr></thead>
          <tbody>
            <tr><th scope="row">Trial reel</th><td>80</td><td>4</td><td>₹11,200</td></tr>
            <tr><th scope="row">Membership</th><td>40</td><td>8</td><td>₹22,400</td></tr>
          </tbody>
        </table>
      </section>
      <section className="dt-block dt-faq">
        <div><div className="dt-label">Setup & integrations</div><h2>Working with <em>your team.</em></h2></div>
        <div>{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <section className="dt-close">
        <h2>Bring us a lead scenario.</h2>
        <p>We’ll show you who gets the enquiry, what they see and how to record the sale.</p>
        <a className="dt-button" href={demo}>Talk to DartIt on WhatsApp <ArrowUpRight size={18} /></a>
      </section>
      <footer className="dt-header"><Link href="/">Skald Media ↗</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></footer>
    </div>
  </div>;
}
