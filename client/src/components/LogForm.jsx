import React, { useState, useEffect } from "react";
import { dispatchModalTrigger } from "../utils/dashboard.js";
import CloseBtn from "./CloseBtn.jsx";
const TARGET_MODAL_NAME = "minimal-modal";

const MinimalModal = ({ children }) => {
  return (
    <div
      className="modal-overlay"
      onClick={() => dispatchModalTrigger("close")}
    >
      <div
        className="minimal-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        <CloseBtn />

        <div style={{ color: "#6b7280", textAlign: "center" }}>{children}</div>
      </div>
    </div>
  );
};

export default MinimalModal;
