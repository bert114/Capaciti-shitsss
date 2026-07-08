import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useLogStore } from "../store/userLogStore.js";
const INITIAL_FORM_STATE = { title: "", description: "" };
function LogForm() {
  const { currentLog, createLog, updateLog, setCurrentLog, isLoading } =
    useLogStore();
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const { title, description } = formData;

  // Sync form state when the active editing log changes
  useEffect(() => {
    setFormData(
      currentLog
        ? { title: currentLog.title, description: currentLog.description }
        : INITIAL_FORM_STATE,
    );
  }, [currentLog]);

  // Generic handler for controlled inputs
  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (currentLog) {
      await updateLog(currentLog.id, formData);
    } else {
      await createLog(formData);
    }

    setFormData(INITIAL_FORM_STATE);
  };

  return (
    <form
      className="log-form"
      onSubmit={handleSubmit}
      aria-labelledby="form-title"
    >
      <h3 id="form-title">
        {currentLog ? "Edit System Log" : "Create New System Log"}
      </h3>

      <div className="form-group">
        <label htmlFor="title">Log Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={title}
          onChange={handleChange}
          required
          aria-required="true"
          disabled={isLoading}
          placeholder="e.g., Database connection timeout"
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={description}
          onChange={handleChange}
          required
          aria-required="true"
          disabled={isLoading}
          placeholder="Provide detailed logs or steps to reproduce..."
        />
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isLoading} aria-busy={isLoading}>
          {isLoading ? "Saving..." : currentLog ? "Update Log" : "Save Log"}
        </button>

        {currentLog && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setCurrentLog(null)}
            disabled={isLoading}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default LogForm;
