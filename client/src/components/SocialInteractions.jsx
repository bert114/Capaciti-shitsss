import { Briefcase, CircleUserIcon, Users } from "lucide-react";
import React from "react";

const SocialInteractions = () => {
  const interactions = [
    {
      title: "Work",
      icon: <Briefcase />,
      sessions: 4,
      impact: -12,
      badgeText: "HIGH DRAIN",
      type: "drain",
    },
    {
      title: "Family",
      icon: <CircleUserIcon />,
      sessions: 2,
      impact: 15,
      badgeText: "LIFE-GIVING",
      type: "charge",
    },
    {
      title: "Friends",
      icon: <Users />,
      sessions: 1,
      impact: 8,
      badgeText: "LIFE-GIVING",
      type: "charge",
    },
  ];

  return (
    <section className="space-y-gutter">
      <h3 className="headline-lg">Social Interactions</h3>

      <div className="interactions-grid">
        {interactions.map((item, index) => {
          const isDrain = item.type === "drain";
          const themeClass = isDrain ? "theme-drain" : "theme-charge";
          const bgClass = isDrain ? "bg-drain" : "bg-charge";

          return (
            <div key={index} className="glass-card">
              <div className={`icon-circle ${bgClass} ${themeClass}`}>
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>

              <p className="label-caps">{item.title}</p>
              <p className="card-count">{item.sessions} Sessions</p>

              <div className={`impact-metric ${themeClass}`}>
                <span>
                  {item.impact > 0 ? `+${item.impact}` : item.impact} Impact
                </span>
              </div>

              <span className={`status-badge ${bgClass} ${themeClass}`}>
                {item.badgeText}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SocialInteractions;
