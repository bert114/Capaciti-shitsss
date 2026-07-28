import React from "react";
import { Briefcase, Users, HeartHandshake, Heart } from "lucide-react";
import { useDashboardStore } from "../../features/dashboard/dashboard.store";
import { useEffect } from "react";

const DEFAULT_ENERGY_FLUX = [
  { relationship: "Work", score: -6, tag: "High Drain" },
  { relationship: "Friends", score: 6, tag: "Life-Giving" },
  { relationship: "Family", score: 1, tag: "Neutral" },
  { relationship: "Partner", score: 8, tag: "Life-Giving" },
];

const CATEGORY_CONFIG = [
  { matchKey: "work", label: "Work Meetings", icon: Briefcase },
  { matchKey: "friends", label: "Friends", icon: Users },
  { matchKey: "family", label: "Family", icon: HeartHandshake },
  { matchKey: "partner", label: "Partner", icon: Heart },
];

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

const EnergyFlux = () => {
  const data = useDashboardStore((state) => state.data?.energyFlux?.trend);

  useEffect(() => {
    console.log(data);
  }, [data]);

  const fluxArray =
    Array.isArray(data) && data.length > 0 ? data : DEFAULT_ENERGY_FLUX;

  return (
    <section className="energy-flux-card">
      <div className="energy-flux-card__header">
        <div className="energy-flux-card__title-group">
          <h3 className="energy-flux-card__title">Social Interaction </h3>
          <span className="energy-flux-card__subtitle">
            Net energy impact by relationship
          </span>
        </div>
      </div>

      <div className="energy-flux-card__grid">
        {CATEGORY_CONFIG.map(({ matchKey, label, icon: Icon }) => {
          const item = fluxArray.find((entry) =>
            entry.relationship?.toLowerCase().startsWith(matchKey),
          ) || { score: 0, tag: "Neutral" };

          const badgeClass = getTagModifier(item.tag);
          const formattedScore =
            item.score > 0 ? `+${item.score}` : `${item.score}`;

          return (
            <div key={matchKey} className="energy-flux-card__item">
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
