import Layout from "../components/Layout";
import { Bullet, CTA, FeatureCard, PageHero, SectionHeading } from "../components/UI";

export default function Technology() {
  return (
    <Layout>
      <PageHero
        eyebrow="System Architecture / Core Spec"
        title={<>Sovereign Enterprise <em>AI Infrastructure</em></>}
        description="Our core architecture executes entirely within your virtual private cloud, preventing data leakage and ensuring complete regulatory compliance for institutional operations."
        image="/assets/architecture-diagram.jpg"
        imageAlt="Isometric sovereign AI system architecture diagram"
        action={{ to: "/contact", label: "Request Technical Spec" }}
        compact
      />

      <section className="spec-bar">
        <div><span>Version</span><strong>VAI-CORE-v1.2</strong></div>
        <div><span>Environment</span><strong>Private / On-Prem</strong></div>
        <div><span>External APIs</span><strong>None</strong></div>
        <div><span>Control</span><strong>Deterministic</strong></div>
      </section>

      <section className="content-section">
        <SectionHeading
          eyebrow="Deterministic Control"
          title="Architectural Guardrails"
          description="We wrap stochastic language models in strict mathematical constraints to guarantee predictable, repeatable outputs for transaction-heavy enterprise environments."
        />
        <div className="feature-grid">
          <FeatureCard number="PILLAR 01" title="Private Weights" icon="cpu">We train custom small language models from the ground up, ensuring proprietary data is never exposed to public APIs.</FeatureCard>
          <FeatureCard number="PILLAR 02" title="Deterministic Routing" icon="network">Our orchestration layer enforces strict logical paths, eliminating hallucinations and securing transaction integrity.</FeatureCard>
          <FeatureCard number="PILLAR 03" title="Sovereign Cloud" icon="shield">Deployments are containerized inside your secure perimeter, maintaining compliance across regulated jurisdictions.</FeatureCard>
        </div>
      </section>

      <section className="schematic-section">
        <SectionHeading eyebrow="System Schematic" title="Multi-Agent Orchestration" description="A high-fidelity blueprint of our sovereign RAG pipeline and agentic execution layer." />
        <div className="architecture-flow">
          <div><span>01</span><strong>Institutional Data</strong><small>Encrypted ingestion</small></div>
          <i />
          <div><span>02</span><strong>Private Retrieval</strong><small>Sovereign vector store</small></div>
          <i />
          <div><span>03</span><strong>Agentic Routing</strong><small>Deterministic controls</small></div>
          <i />
          <div><span>04</span><strong>Secure Execution</strong><small>Auditable output</small></div>
        </div>
      </section>

      <section className="latency-section">
        <div><span className="metric">&lt;100<span>ms</span></span><small>INFERENCE LATENCY</small></div>
        <div>
          <SectionHeading eyebrow="Latency Spec" title="Sub-100ms Inference" />
          <p>By running optimized SLMs directly on bare-metal infrastructure, we bypass public network overhead to deliver real-time voice and agentic intelligence.</p>
          <ul className="check-list">
            <Bullet>Local inference with no public network hops</Bullet>
            <Bullet>Optimized model quantization and routing</Bullet>
            <Bullet>Real-time institutional voice operations</Bullet>
          </ul>
        </div>
      </section>

      <CTA title="Review the architecture with our engineers." description="Map your data perimeter, latency requirements and compliance obligations to a sovereign deployment plan." button="Request Technical Spec" />
    </Layout>
  );
}
