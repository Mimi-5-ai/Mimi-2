import { useState } from "react";
import theme from "../styles/theme";
import { services } from "../data/servicesData";
import AnimSection from "./AnimSection";
import SectionHeader from "./SectionHeader";

export default function Services({ onServiceOpen }) {
  const [hoveredService, setHoveredService] = useState(null);

  return (
    <AnimSection id="services" style={{ paddingTop: 36 }}>
      <SectionHeader eyebrow="حلول تناسب احتياجك" title="باقاتنا المميزة" />
      <div className="service-grid">
        {services.map((s, i) => (
          <div
            key={i}
            className="service-card"
            onMouseEnter={() => setHoveredService(i)}
            onMouseLeave={() => setHoveredService(null)}
            style={{
              background: "white", borderRadius: 20,
              boxShadow: hoveredService === i ? "0 12px 32px rgba(45,106,79,0.15)" : "0 2px 12px rgba(0,0,0,0.06)",
              position: "relative", overflow: "hidden",
              transition: "all 0.3s",
              transform: hoveredService === i ? "translateY(-4px)" : "none",
            }}
          >
            {/* شريط ملوّن عند hover */}
            <div style={{
              position: "absolute", top: 0, right: 0, left: 0, height: 4,
              background: hoveredService === i ? theme.greenLight : "transparent",
              transition: "background 0.3s", borderRadius: "20px 20px 0 0",
            }} />

            <div className="service-card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div>
                <span style={{
                  display: "inline-block",
                  background: s.badgeColor,
                  color: "white",
                  borderRadius: 20,
                  padding: "3px 9px",
                  fontSize: 10,
                  fontWeight: 700,
                  marginBottom: 6,
                }}>
                  {s.badge}
                </span>
                <h3 style={{ fontSize: 18, fontWeight: 800 }}>
                  {s.title}
                </h3>
              </div>
              <div className="service-price" style={{ textAlign: "left", flexShrink: 0 }}>
                <div style={{ fontSize: 11, color: theme.gray, textDecoration: "line-through" }}>{s.oldPrice} ر.س</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: theme.green }}>{s.price} <span style={{ fontSize: 12 }}>ر.س</span></div>
              </div>
            </div>

            <p style={{ color: theme.gray, fontSize: 12, lineHeight: 1.7, marginBottom: 12 }}>
              {s.desc}
            </p>

            <ul style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              listStyle: "none",
              marginBottom: 14,
            }}>
              {s.features.slice(0, 3).map((feature) => (
                <li key={feature} style={{
                  background: theme.cream,
                  color: theme.green,
                  borderRadius: 8,
                  padding: "4px 8px",
                  fontSize: 10,
                  fontWeight: 700,
                }}>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="service-actions">
              <button
                type="button"
                onClick={() => onServiceOpen(s)}
                style={{ background: theme.greenPale, color: theme.green, border: "none", borderRadius: 12, fontFamily: "'Cairo', sans-serif", fontWeight: 700, cursor: "pointer" }}
              >
                التفاصيل ←
              </button>
            </div>
          </div>
        ))}
      </div>
    </AnimSection>
  );
}