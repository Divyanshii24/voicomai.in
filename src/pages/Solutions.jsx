import Layout from "../components/Layout";
import { CTA, FeatureCard, PageHero, SectionHeading } from "../components/UI";

const sectors = [
  ["Banking", "Automate secure transaction routing and compliance auditing using localized, highly private small language models."],
  ["Healthcare", "Streamline patient intake and clinical documentation with private retrieval-augmented generation systems."],
  ["Logistics", "Orchestrate supply chain dispatching and route optimization through autonomous multi-agent networks."],
  ["Insurance", "Accelerate claims processing and underwriting with deterministic guardrails protecting customer data."],
];

export default function Solutions() {
  return (
    <Layout>
      <PageHero
        eyebrow="Sovereign Agents"
        title={<>Autonomous Enterprise <em>Workforces</em></>}
        description="Deploy proprietary, self-hosted AI employees and voice agents engineered from the bare metal to automate high-scale operations safely."
        image="/assets/solutions-hero.jpg"
        imageAlt="Secure enterprise AI infrastructure"
        action={{ to: "/technology", label: "View Architecture" }}
      />

      <section className="content-section">
        <SectionHeading
          eyebrow="Core Architectures"
          title="Sovereign AI Systems"
          description="We replace fragile third-party API dependencies with custom-compiled, private model weights trained specifically for enterprise operations."
        />
        <div className="feature-grid">
          <FeatureCard number="SYSTEM.01" title="AI Employees" icon="network">Deploy autonomous digital staff capable of orchestrating complex multi-step workflows within legacy database systems.</FeatureCard>
          <FeatureCard number="SYSTEM.02" title="Voice Agents" icon="zap">Integrate ultra-low latency conversational voice agents trained on custom acoustic models for high-volume operations.</FeatureCard>
          <FeatureCard number="SYSTEM.03" title="Private Models" icon="shield">Host dedicated large and small language models on-premise, ensuring data sovereignty and zero external leakage.</FeatureCard>
        </div>
      </section>

      <section className="split-media">
        <div className="media-frame"><img src="/assets/agents-interface.jpg" alt="Enterprise AI orchestration interface" /></div>
        <div>
          <SectionHeading eyebrow="Engineering Rigor" title="Deterministic Guardrails" />
          <p>Our systems pair stochastic intelligence with strict operational boundaries to ensure predictable execution, preventing hallucinations in high-stakes environments.</p>
          <div className="mini-features">
            <div><strong>Sovereign Security</strong><span>Fully isolated compute environments and local model weight compilation.</span></div>
            <div><strong>IIT-Backed Research</strong><span>Mathematically validated neural architectures engineered for scale.</span></div>
          </div>
        </div>
      </section>

      <section className="content-section sector-section">
        <SectionHeading eyebrow="Regulated Sectors" title="Tailored Industry Deployments" description="Custom weights and secure, on-premise models built for strict sovereign compliance frameworks." />
        <div className="sector-grid">
          {sectors.map(([title, copy], index) => (
            <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>
          ))}
        </div>
      </section>

      <section className="wide-image"><img src="/assets/private-cloud.jpg" alt="Private cloud infrastructure" /></section>
      <CTA title="Deploy your sovereign workforce." description="Engineer private agents around your operational constraints, security perimeter and compliance obligations." button="Explore Enterprise Solutions" />
    </Layout>
  );
}
