





const CATEGORY_KEY_MAP = {
  Work: "workMeetings",
  Friends: "friends",
  Family: "family",
  Partner: "partner",
};






export const determineEnergyTag = (score) => {
  if (score <= -5) return "High Drain";
  if (score >= 5) return "Life-Giving";
  return "Neutral";
};





export const createDefaultEnergyFluxState = () => {
  return Object.values(CATEGORY_KEY_MAP).reduce((state, frontendKey) => {
    state[frontendKey] = { score: 0, tag: "Neutral" };
    return state;
  }, {});
};






export const transformInteractionRowsToFlux = (databaseRows) => {
  const energyFlux = createDefaultEnergyFluxState();

  databaseRows.forEach(({ relationship_category, total_score }) => {
    const frontendKey = CATEGORY_KEY_MAP[relationship_category];
    if (!frontendKey) return; 

    const score = parseInt(total_score, 10) || 0;

    energyFlux[frontendKey] = {
      score,
      tag: determineEnergyTag(score),
    };
  });

  return energyFlux;
};
