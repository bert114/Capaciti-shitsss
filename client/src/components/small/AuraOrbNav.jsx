import React, { useState } from "react";
import { MessageCircle, ScanFace, History, User, Plus } from "lucide-react";
import { dispatchModalTrigger } from "../../utils/dashboard.js";

export default function AuraOrbNav({ openModal }) {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      label: "Chat",
      onClick: () => openModal("chat"),
      translateX: "-150px",
      delay: "50ms",
      icon: <MessageCircle size={20} />,
    },
    {
      label: "Log Mood",
      onClick: () => openModal("mood"),
      translateX: "-75px",
      delay: "100ms",
      icon: <ScanFace size={20} />,
    },
    {
      label: "History",
      onClick: () => dispatchModalTrigger("history"),
      translateX: "75px",
      delay: "150ms",
      icon: <History size={20} />,
    },
    {
      label: "Profile",
      onClick: () => dispatchModalTrigger("profile"),
      translateX: "150px",
      delay: "200ms",
      icon: <User size={20} />,
    },
  ];

  return (
    <nav className={`aura-orb-nav ${isOpen ? "aura-orb-nav--open" : ""}`}>
      {/* Floating Main Trigger Orb */}
      <button
        type="button"
        className="aura-orb-nav__trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Quick Actions"
      >
        <Plus className="aura-orb-nav__trigger-icon" size={24} />
      </button>

      {/* Fan-out Action Items */}
      <div className="aura-orb-nav__menu">
        {actions.map((action, index) => (
          <button
            key={index}
            type="button"
            className="aura-orb-nav__item"
            onClick={() => {
              action.onClick();
              setIsOpen(false);
            }}
            style={{
              "--tx": action.translateX,
              "--delay": action.delay,
            }}
          >
            <div className="aura-orb-nav__icon-box">{action.icon}</div>
            <span className="aura-orb-nav__label">{action.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
