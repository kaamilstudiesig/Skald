import Link from "next/link";
import { ArrowRight } from "lucide-react";

const examples: Record<string, string> = {
  home: "A gym ad brings in a WhatsApp message at 10 pm. DartIt asks about preferred timings and budget, then sends the coach a trial request. When the member joins, the team records the payment against the original ad.",
  "meta-ads": "Two reels bring in enquiries. Which one sold memberships? DartIt connects each tracked WhatsApp lead to its ad. When your team records a sale, you can compare the revenue from both reels.",
  "google-ads": "Someone clicks your search ad and asks about a site visit through WhatsApp. DartIt collects their location, budget and timeline so your sales rep can call with relevant options.",
  "website-development": "A guest taps WhatsApp on your website to ask about a stay. DartIt gathers dates, group size and budget. Your reservations team can check availability and confirm the booking.",
  "social-media": "A follower sees a wedding reel and messages you on WhatsApp. DartIt gathers the date, guest count and venue before your planner takes over.",
  "google-business-profile": "A customer finds your studio on Maps and messages you on WhatsApp. DartIt asks which class and time they prefer, then passes the request to your team.",
  seo: "A visitor finds your service page through search and starts a WhatsApp chat. DartIt captures their requirements and gives your team a short brief for the follow-up call.",
};

export function LeadStory({ source = "home" }: { source?: string }) {
  if (!examples[source]) return null;
  return (
    <section data-snap className="sk-screen tone-steel sk-lead" aria-labelledby="lead-story-title">
      <div className="sk-wrap sk-split">
        <div>
          <p className="sk-kicker">After the enquiry</p>
          <h2 id="lead-story-title" className="sk-h2">The lead is in. What happens next?</h2>
        </div>
        <div>
          <p className="sk-lede">{examples[source]}</p>
          <Link href="/dartit" className="sk-link">See DartIt in action <ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
