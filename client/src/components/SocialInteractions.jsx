import {
  Briefcase,
  CircleUserIcon,
  FlameKindling,
  Heart,
  HeartPlus,
  Users,
  UsersIcon,
} from "lucide-react";
import React, { useEffect } from "react";
import useDashboardStore from "../store/useDashboardStore";

const SocialInteractions = () => {
  const energyFlux = useDashboardStore((state) => state.energyFlux);

  useEffect(() => {
    console.log(energyFlux);
  }, [energyFlux]);

  // Fallback defaults match the clean backend shape perfectly
  const categories = [
    {
      key: "workMeetings",
      data: energyFlux?.workMeetings || { score: 0, tag: "Neutral" },
      icon: <Briefcase />,
    },
    {
      key: "friends",
      data: energyFlux?.friends || { score: 0, tag: "Neutral" },
      icon: <UsersIcon />,
    },
    {
      key: "family",
      data: energyFlux?.family || { score: 0, tag: "Neutral" },
      icon: <Heart />,
    },
    {
      key: "partner",
      data: energyFlux?.partner || { score: 0, tag: "Neutral" },
      icon: <HeartPlus />,
    },
  ];

  // Map backend tags strictly to your UI styles
  const getThemeClasses = (tag) => {
    if (tag === "High Drain") return { text: "theme-drain", bg: "bg-drain" };
    if (tag === "Life-Giving") return { text: "theme-charge", bg: "bg-charge" };
    return { text: "theme-neutral", bg: "bg-neutral" };
  };

  return (
    <section className="space-y-gutter">
      <h3 className="headline-lg">Social Interactions</h3>

      <div className="interactions-grid">
        {categories.map(({ key, data, icon }) => {
          const { text, bg } = getThemeClasses(data.tag);

          return (
            <div key={key} className="glass-card">
              <div className={`icon-circle ${bg} ${text}`}>{icon}</div>
              <div className={`impact-metric ${text}`}>
                {data.score > 0 ? `+${data.score}` : data.score} Impact
              </div>
              <span className={`status-badge ${bg} ${text}`}>{data.tag}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SocialInteractions;
