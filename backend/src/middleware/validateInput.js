import { validateAndClean } from "../helper/validation.js";

const VALIDATION_SCHEMA = {
  categories: ["Work", "Family", "Friends", "Partner"],
  score: { min: -5, max: 5 },
};

export const validateLogInput = (req, res, next) => {
  const { relationship_category, custom_name, duration_minutes, drain_score } =
    req.body;

  const { relationshipCategory, customName, durationMinutes, drainScore } =
    validateAndClean({
      relationship_category,
      drain_score,
      duration_minutes,
      custom_name,
    });

  // Sanitize and mutate safely for subsequent middleware/controllers
  req.body = {
    ...req.body,
    custom_name: customName,
    duration_minutes: durationMinutes,
    drain_score: drainScore,
  };

  next();
};
