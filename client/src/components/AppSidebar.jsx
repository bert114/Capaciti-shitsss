import React, { useState } from "react";
import {
  LayoutDashboard,
  Battery,
  Activity,
  Calendar,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { SignOutButton, useUser } from "@clerk/clerk-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "#", active: true },
  { label: "Battery & Energy", icon: Battery, href: "#", badge: "82%" },
  { label: "Analytics", icon: Activity, href: "#" },
  { label: "Schedule", icon: Calendar, href: "#" },
];

const secondaryNavItems = [
  { label: "Settings", icon: Settings, href: "#" },
  { label: "Help & Support", icon: HelpCircle, href: "#" },
];

export const AppSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user } = useUser();

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  return (
    <aside
      className={`app-sidebar ${isCollapsed ? "app-sidebar--collapsed" : ""}`}
    >
      {/* COLLAPSE TOGGLE BUTTON */}
      <button
        className="app-sidebar__toggle"
        onClick={toggleSidebar}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      <div className="app-sidebar__content">
        {/* MAIN NAVIGATION */}
        <nav className="app-sidebar__nav">
          <span className="app-sidebar__section-title">Menu</span>
          <ul className="app-sidebar__list">
            {navItems.map(item => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="app-sidebar__item">
                  <a
                    href={item.href}
                    className={`app-sidebar__link ${
                      item.active ? "app-sidebar__link--active" : ""
                    }`}
                  >
                    <Icon size={20} className="app-sidebar__icon" />
                    <span className="app-sidebar__label">{item.label}</span>
                    {item.badge && (
                      <span className="app-sidebar__badge">{item.badge}</span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* SECONDARY NAVIGATION */}
        <nav className="app-sidebar__nav app-sidebar__nav--secondary">
          <span className="app-sidebar__section-title">General</span>
          <ul className="app-sidebar__list">
            {secondaryNavItems.map(item => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="app-sidebar__item">
                  <a href={item.href} className="app-sidebar__link">
                    <Icon size={20} className="app-sidebar__icon" />
                    <span className="app-sidebar__label">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* FOOTER USER CARD */}
      <div className="app-sidebar__footer">
        <div className="app-sidebar__user">
          <img
            src={user?.imageUrl || "https://via.placeholder.com/36"}
            alt={user?.fullName || "User Avatar"}
            className="app-sidebar__avatar"
          />
          <div className="app-sidebar__user-info">
            <span className="app-sidebar__user-name">
              {user?.fullName || "Jan Albert"}
            </span>
            <span className="app-sidebar__user-email">
              {user?.primaryEmailAddress?.emailAddress || "user@example.com"}
            </span>
          </div>
        </div>

        <SignOutButton>
          <button className="app-sidebar__logout-btn" title="Sign out">
            <LogOut size={18} />
          </button>
        </SignOutButton>
      </div>
    </aside>
  );
};

export default AppSidebar;
