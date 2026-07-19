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

  const workMeetings = energyFlux?.workMeetings || { score: 0, tag: "Neutral" };
  const friends = energyFlux?.friends || { score: 0, tag: "Neutral" };
  const family = energyFlux?.family || { score: 0, tag: "Neutral" };
  const partner = energyFlux?.partner || { score: 0, tag: "Neutral" };

  const getThemeClasses = (tag) => {
    if (tag === "High Drain") return { text: "theme-drain", bg: "bg-drain" };
    if (tag === "Life-Giving") return { text: "theme-charge", bg: "bg-charge" };
    return { text: "theme-neutral", bg: "bg-neutral" };
  };

  return (
    <section className="space-y-gutter">
      <h3 className="headline-lg">Social Interactions</h3>

      <div className="interactions-grid">
        {/* Card 1: Work Meetings */}
        <div className="glass-card">
          <div
            className={`icon-circle ${getThemeClasses(workMeetings.tag).bg} ${getThemeClasses(workMeetings.tag).text}`}
          >
            <Briefcase />
          </div>
          <div
            className={`impact-metric ${getThemeClasses(workMeetings.tag).text}`}
          >
            {workMeetings.score > 0
              ? `+${workMeetings.score}`
              : workMeetings.score}{" "}
            Impact
          </div>
          <span
            className={`status-badge ${getThemeClasses(workMeetings.tag).bg} ${getThemeClasses(workMeetings.tag).text}`}
          >
            {workMeetings.tag}
          </span>
        </div>

        {/* Card 2: Friends */}
        <div className="glass-card">
          <div
            className={`icon-circle ${getThemeClasses(friends.tag).bg} ${getThemeClasses(friends.tag).text}`}
          >
            <UsersIcon />
          </div>
          <div className={`impact-metric ${getThemeClasses(friends.tag).text}`}>
            {friends.score > 0 ? `+${friends.score}` : friends.score} Impact
          </div>
          <span
            className={`status-badge ${getThemeClasses(friends.tag).bg} ${getThemeClasses(friends.tag).text}`}
          >
            {friends.tag}
          </span>
        </div>

        {/* Card 3: Family */}
        <div className="glass-card">
          <div
            className={`icon-circle ${getThemeClasses(family.tag).bg} ${getThemeClasses(family.tag).text}`}
          >
            <Heart />
          </div>
          <div className={`impact-metric ${getThemeClasses(family.tag).text}`}>
            {family.score > 0 ? `+${family.score}` : family.score} Impact
          </div>
          <span
            className={`status-badge ${getThemeClasses(family.tag).bg} ${getThemeClasses(family.tag).text}`}
          >
            {family.tag}
          </span>
        </div>

        {/* Card 4: Partner */}
        <div className="glass-card">
          <div
            className={`icon-circle ${getThemeClasses(partner.tag).bg} ${getThemeClasses(partner.tag).text}`}
          >
            <HeartPlus />
          </div>
          <div className={`impact-metric ${getThemeClasses(partner.tag).text}`}>
            {partner.score > 0 ? `+${partner.score}` : partner.score} Impact
          </div>
          <span
            className={`status-badge ${getThemeClasses(partner.tag).bg} ${getThemeClasses(partner.tag).text}`}
          >
            {partner.tag}
          </span>
        </div>
      </div>
    </section>
  );
};

export default SocialInteractions;
