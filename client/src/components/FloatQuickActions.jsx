import React from "react";
import { MessageCircle, ScanFace } from "lucide-react";
import { dispatchModalTrigger } from "../utils/dashboard.js";

export default function FloatQuickActions() {
  // Utility function to dispatch a clean custom global event

  const actions = [
    {
      label: "Chat",
      onClick: () => dispatchModalTrigger("chat"),
      translateX: "-150px",
      delay: "50ms",
      icon: <MessageCircle />,
    },
    {
      label: "Log Mood",
      onClick: () => dispatchModalTrigger("mood"),
      translateX: "-75px",
      delay: "100ms",
      icon: <ScanFace />,
    },
    {
      label: "History",
      onClick: () => dispatchModalTrigger("history"),
      translateX: "75px",
      delay: "150ms",
      icon: (
        <svg
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      label: "Profile",
      onClick: () => dispatchModalTrigger("profile"),
      translateX: "150px",
      delay: "200ms",
      icon: (
        <svg
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
    },
  ];

  return (
    <nav className="radial-nav-container">
      {/* Main Trigger Button */}
      <button type="button" className="nav-trigger" aria-label="Toggle Menu">
        <svg
          className="icon-trigger"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4v16m8-8H4"
          />
        </svg>
      </button>

      {/* Floating Sub-menu Items Wrapper */}
      <div className="nav-menu-wrapper">
        {actions.map((action, index) => (
          <button
            key={index}
            type="button"
            className="nav-item"
            onClick={action.onClick}
            style={{
              "--translate-x": action.translateX,
              "--delay": action.delay,
            }}
          >
            <div className="icon-box">{action.icon}</div>
            <span className="nav-label">{action.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
