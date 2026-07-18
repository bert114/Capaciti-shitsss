import React from "react";
import { X } from "lucide-react";
import { dispatchModalTrigger } from "../utils/dashboard.js";

function CloseBtn() {
  return (
    <button
      type="button"
      className="modal-close-trigger"
      onClick={() => dispatchModalTrigger("close")}
      aria-label="Close modal"
    >
      <X />
    </button>
  );
}

export default CloseBtn;
