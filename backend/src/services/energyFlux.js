// services/energyFluxService.js

/**
 * Maps database string categories to frontend camelCase keys.
 * This object serves as the single source of truth for tracking categories.
 */
const CATEGORY_KEY_MAP = {
  Work: "workMeetings",
  Friends: "friends",
  Family: "family",
  Partner: "partner",
};

/**
 * Determines the energy tag based on the raw aggregate score threshold.
 * @param {number} score
 * @returns {string}
 */
export const determineEnergyTag = (score) => {
  if (score <= -5) return "High Drain";
  if (score >= 5) return "Life-Giving";
  return "Neutral";
};

/**
 * Generates an empty baseline state dynamically from the category map config.
 * @returns {Object}
 */
export const createDefaultEnergyFluxState = () => {
  return Object.values(CATEGORY_KEY_MAP).reduce((state, frontendKey) => {
    state[frontendKey] = { score: 0, tag: "Neutral" };
    return state;
  }, {});
};

/**
 * Transforms raw database aggregate rows into the structured frontend payload.
 * @param {Array<{relationship_category: string, total_score: string|number}>} databaseRows
 * @returns {Object}
 */
export const transformInteractionRowsToFlux = (databaseRows) => {
  const energyFlux = createDefaultEnergyFluxState();

  databaseRows.forEach(({ relationship_category, total_score }) => {
    const frontendKey = CATEGORY_KEY_MAP[relationship_category];
    if (!frontendKey) return; // Guard clause for untracked categories

    const score = parseInt(total_score, 10) || 0;

    energyFlux[frontendKey] = {
      score,
      tag: determineEnergyTag(score),
    };
  });

  return energyFlux;
};
