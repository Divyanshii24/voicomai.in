import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function LeadForm({ corporate = false }) {
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <span>ACCESS REQUEST LOGGED</span>
        <h3>Secure channel initialized.</h3>
        <p>Our engineering team will coordinate with your technical leadership shortly.</p>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={submit}>
      <label>Full Name*<input required name="name" autoComplete="name" placeholder="Your name" /></label>
      <label>{corporate ? "Corporate Email*" : "Work Email*"}<input required type="email" name="email" autoComplete="email" placeholder="name@company.com" /></label>
      <label>{corporate ? "Direct Phone" : "Secure Phone"}<input type="tel" name="phone" autoComplete="tel" placeholder="+91 00000 00000" /></label>
      <label className="full">{corporate ? "Infrastructure Requirements*" : "Deployment Requirements*"}<textarea required name="requirements" rows="4" placeholder="Tell us about your use case, scale and infrastructure..." /></label>
      <button className="button full" type="submit">Request Early Access <ArrowRight size={17} /></button>
    </form>
  );
}
