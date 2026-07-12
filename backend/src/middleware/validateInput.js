import { validateAndClean } from "../helper/validation.js";
import { sendError, sendSuccess } from "../utils/response.js";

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

export function validateEnergyInsert(req, res, next) {
  const { current_battery, mood_score } = req.body;

  if (
    current_battery === undefined ||
    current_battery === null ||
    current_battery === "" ||
    mood_score === undefined ||
    mood_score === null ||
    mood_score === ""
  ) {
    return sendError({
      res,
      statusCode: 400,
      message:
        "Validation Error: 'current_battery' and 'mood_score' are required and cannot be empty.",
    });
  }

  next();
}
