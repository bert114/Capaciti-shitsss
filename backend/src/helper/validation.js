const VALIDATION_SCHEMA = {
  categories: ["work", "family", "friends", "partner"],
  score: { min: -5, max: 5 },
};

const isValidCategory = (category) =>
  VALIDATION_SCHEMA.categories.includes(category);

const isValidString = (value) =>
  typeof value === "string" && value.trim() !== "";

const isValidInteger = (value) =>
  Number.isInteger(Number(value)) && !isNaN(parseInt(value, 10));

const isInRange = (value, min, max) => value >= min && value <= max;

export { isValidCategory, isValidInteger, isValidString, isInRange };

export const validateAndClean = ({
  res,
  relationship_category,
  custom_name,
  duration_minutes,
  drain_score,
}) => {
  if (!isValidCategory(relationship_category)) {
    return res.status(400).json({
      error: `Invalid category. Must be one of: ${VALIDATION_SCHEMA.categories.join(", ")}`,
    });
  }

  if (!isValidString(custom_name)) {
    return res.status(400).json({
      error: "Specific name or label context is required.",
    });
  }

  const normalizedDuration = parseInt(duration_minutes, 10);
  if (!isValidInteger(duration_minutes) || normalizedDuration <= 0) {
    return res.status(400).json({
      error: "Duration must be a positive number of minutes.",
    });
  }

  const normalizedScore = parseInt(drain_score, 10);
  if (
    !isValidInteger(drain_score) ||
    !isInRange(
      normalizedScore,
      VALIDATION_SCHEMA.score.min,
      VALIDATION_SCHEMA.score.max,
    )
  ) {
    return res.status(400).json({
      error: `Drain score must be an integer between ${VALIDATION_SCHEMA.score.min} (exhausted) and +${VALIDATION_SCHEMA.score.max} (recharged).`,
    });
  }

  return {
    relationshipCategory: relationship_category,
    customName: custom_name.trim(),
    durationMinutes: normalizedDuration,
    drainScore: normalizedScore,
  };
};
