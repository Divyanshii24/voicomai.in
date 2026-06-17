import { ArrowRight, Check, Cpu, Network, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const iconMap = { cpu: Cpu, network: Network, shield: ShieldCheck, zap: Zap };

export function Eyebrow({ children }) {
  return <p className="eyebrow"><span />{children}</p>;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
  action,
  secondaryAction,
  compact = false,
}) {
  return (
    <section className={compact ? "page-hero compact" : "page-hero"}>
      <div className="hero-copy">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p className="hero-description">{description}</p>
        {(action || secondaryAction) && (
          <div className="hero-actions">
            {action && <Link className="button" to={action.to}>{action.label}<ArrowRight size={17} /></Link>}
            {secondaryAction && <Link className="text-link" to={secondaryAction.to}>{secondaryAction.label}<ArrowRight size={15} /></Link>}
          </div>
        )}
      </div>
      {image && (
        <div className="hero-visual">
          <div className="visual-grid" />
          <img src={image} alt={imageAlt} />
          <div className="visual-status"><span /> SYSTEMS NOMINAL</div>
        </div>
      )}
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={`section-heading ${align}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function FeatureCard({ number, title, children, icon = "cpu" }) {
  const Icon = iconMap[icon] || Cpu;
  return (
    <article className="feature-card">
      <div className="feature-meta"><span>{number}</span><Icon size={22} /></div>
      <h3>{title}</h3>
      <p>{children}</p>
      <div className="card-line" />
    </article>
  );
}

export function Bullet({ children }) {
  return <li><Check size={15} />{children}</li>;
}

export function CTA({ eyebrow = "Secure Channel", title, description, button = "Request Early Access" }) {
  return (
    <section className="cta-panel">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <Link className="button" to="/contact">{button}<ArrowRight size={17} /></Link>
    </section>
  );
}
