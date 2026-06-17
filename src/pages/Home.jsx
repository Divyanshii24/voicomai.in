import Layout from "../components/Layout";
import Countdown from "../components/Countdown";
import LeadForm from "../components/LeadForm";
import { CTA, Eyebrow, FeatureCard, PageHero, SectionHeading } from "../components/UI";

export default function Home() {
  return (
    <Layout>
      <PageHero
        eyebrow="Pre-Launch Phase"
        title={<>Sovereign Enterprise <em>AI Infrastructure</em></>}
        description="We engineer custom language models, private voice agents, and multi-agent workforces from the bare metal. No fragile third-party APIs. Only secure, deterministic organizational intelligence."
        image="/assets/home-network.png"
        imageAlt="Technical schematic of an agentic neural network"
        action={{ to: "/contact", label: "Request Early Access" }}
        secondaryAction={{ to: "/technology", label: "Review Architecture" }}
      />

      <section className="launch-strip">
        <div><span>Launching</span><strong>29 June 2026</strong></div>
        <Countdown />
      </section>

      <section className="content-section">
        <SectionHeading
          eyebrow="Core Capabilities"
          title="Proprietary Agentic Workforces"
          description="Replace fragile API wrappers with deep-tech systems engineered for high-scale operations. We train private models tailored to your exact operational constraints."
        />
        <div className="feature-grid">
          <FeatureCard number="SYSTEM.01" title="AI Employees" icon="network">
            Autonomous agents capable of orchestrating complex transactional workflows with deterministic guardrails.
          </FeatureCard>
          <FeatureCard number="SYSTEM.02" title="Voice Intelligence" icon="zap">
            Real-time, low-latency voice agents engineered for secure institutional customer operations.
          </FeatureCard>
          <FeatureCard number="SYSTEM.03" title="Private LLMs & SLMs" icon="shield">
            Custom-compiled model weights hosted on sovereign cloud infrastructure to guarantee absolute data privacy.
          </FeatureCard>
        </div>
      </section>

      <section className="research-section">
        <div className="research-mark"><span>IIT</span><small>BACKED<br />RESEARCH</small></div>
        <div>
          <Eyebrow>IIT-Backed Research</Eyebrow>
          <h2>Sovereign Engineering Standards</h2>
          <h3>Academic Rigor. Enterprise Scale.</h3>
        </div>
        <div className="research-copy">
          <p>We bypass public APIs entirely. By training proprietary small language models and hosting them on secure private clouds, we deliver absolute data sovereignty for highly regulated sectors.</p>
          <p>Born from institutional research, Voicom AI bridges theoretical machine learning and deterministic enterprise execution.</p>
          <strong>Zero data leakage. Zero third-party dependencies.</strong>
        </div>
      </section>

      <section className="form-section">
        <div>
          <Eyebrow>Secure Channel</Eyebrow>
          <h2>Request Institutional Access</h2>
          <p>Secure your position for the June 2026 launch. Our engineering team will coordinate directly with your technical leadership to plan private model deployment.</p>
        </div>
        <LeadForm />
      </section>

      <CTA
        title="Build intelligence your institution owns."
        description="Move beyond rented APIs with private models, deterministic controls and infrastructure deployed inside your perimeter."
      />
    </Layout>
  );
}
