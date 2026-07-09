import { validateAndClean } from "../helper/validation.js";

const VALIDATION_SCHEMA = {
  categories: ["work", "family", "friends", "partner"],
  score: { min: -1, max: 10 },
};

export const validateLogInput = (req, res, next) => {
  const { relationship_category, custom_name, duration_minutes, drain_score } =
    req.body;

  console.log(req.body);

  const { relationshipCategory, customName, durationMinutes, drainScore } =
    validateAndClean({
      relationship_category,
      drain_score,
      duration_minutes,
      custom_name,
      res,
    });

  req.body = {
    ...req.body,
    custom_name: customName,
    duration_minutes: durationMinutes,
    drain_score: drainScore,
  };

  next();
};
