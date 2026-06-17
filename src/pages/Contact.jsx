import Layout from "../components/Layout";
import Countdown from "../components/Countdown";
import LeadForm from "../components/LeadForm";
import { Eyebrow } from "../components/UI";

export default function Contact() {
  return (
    <Layout>
      <section className="contact-hero">
        <div className="contact-copy">
          <Eyebrow>Launch Countdown</Eyebrow>
          <h1>Sovereign AI <em>Infrastructure</em></h1>
          <p>Voicom AI compiles custom weights and trains private models directly on bare metal. Secure your priority deployment slot ahead of our automated systems launch on June 29, 2026.</p>
          <Countdown />
          <small>Secure priority queuing prior to formal network ignition.</small>
        </div>
        <div className="contact-image"><img src="/assets/secure-server.jpg" alt="Secure server mainframe" /></div>
      </section>

      <section className="access-section">
        <div>
          <Eyebrow>Priority Deployment</Eyebrow>
          <h2>Establish sovereign organizational intelligence.</h2>
          <p>Our proprietary architecture bypasses fragile third-party APIs to deliver secure, self-hosted intelligence. We are accepting limited institutional partners for the initial deployment phase.</p>
          <div className="access-note"><span>01</span><p>Private infrastructure discovery and compliance mapping</p></div>
          <div className="access-note"><span>02</span><p>Custom model and deterministic guardrail specification</p></div>
          <div className="access-note"><span>03</span><p>Sovereign deployment and controlled production launch</p></div>
        </div>
        <div className="form-card">
          <span className="form-code">SECURE FORM // VAI-ACCESS</span>
          <LeadForm corporate />
        </div>
      </section>

      <section className="engineering-band">
        <Eyebrow>IIT-Backed Engineering</Eyebrow>
        <h2>Request Private Access</h2>
        <p>Connect directly with our engineering leadership to discuss deterministic guardrails, custom model weights and private infrastructure integration.</p>
        <a href="mailto:intelligence@voicom.ai">intelligence@voicom.ai</a>
      </section>
    </Layout>
  );
}
