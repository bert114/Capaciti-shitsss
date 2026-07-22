import React from "react";
import { Briefcase, Users, HeartHandshake, Heart } from "lucide-react";

// DEFAULT MOCK FALLBACK DATA
const DEFAULT_ENERGY_FLUX = {
  workMeetings: { score: -6, tag: "High Drain" },
  friends: { score: 6, tag: "Life-Giving" },
  family: { score: 1, tag: "Neutral" },
  partner: { score: 8, tag: "Life-Giving" },
};

// Config mapping DB keys to human labels, icons, and display ordering
const CATEGORY_CONFIG = [
  { key: "workMeetings", label: "Work Meetings", icon: Briefcase },
  { key: "friends", label: "Friends", icon: Users },
  { key: "family", label: "Family", icon: HeartHandshake },
  { key: "partner", label: "Partner", icon: Heart },
];

// Helper to determine styling modifier based on tag string
const getTagModifier = (tag = "Neutral") => {
  switch (tag.toLowerCase()) {
    case "high drain":
      return "energy-flux__badge--drain";
    case "life-giving":
      return "energy-flux__badge--life";
    case "neutral":
    default:
      return "energy-flux__badge--neutral";
  }
};

const EnergyFlux = ({ data = DEFAULT_ENERGY_FLUX }) => {
  // Safe extraction with default object fallback
  const fluxData =
    data && typeof data === "object" ? data : DEFAULT_ENERGY_FLUX;

  return (
    <section className="energy-flux-card">
      <div className="energy-flux-card__header">
        <div className="energy-flux-card__title-group">
          <h3 className="energy-flux-card__title">Social Energy Flux</h3>
          <span className="energy-flux-card__subtitle">
            Net energy impact by relationship
          </span>
        </div>
      </div>

      <div className="energy-flux-card__grid">
        {CATEGORY_CONFIG.map(({ key, label, icon: Icon }) => {
          const item = fluxData[key] || { score: 0, tag: "Neutral" };
          const badgeClass = getTagModifier(item.tag);
          const formattedScore =
            item.score > 0 ? `+${item.score}` : `${item.score}`;

          return (
            <div key={key} className="energy-flux-card__item">
              <div className="energy-flux-card__item-left">
                <span className="energy-flux-card__icon-wrapper">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div className="energy-flux-card__info">
                  <span className="energy-flux-card__item-label">{label}</span>
                  <span className={`energy-flux__badge ${badgeClass}`}>
                    {item.tag}
                  </span>
                </div>
              </div>

              <div className="energy-flux-card__score-group">
                <span
                  className={`energy-flux-card__score ${
                    item.score < 0
                      ? "energy-flux-card__score--negative"
                      : item.score > 0
                        ? "energy-flux-card__score--positive"
                        : ""
                  }`}
                >
                  {formattedScore}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default EnergyFlux;
