import {
  checkRecentHighDrain,
  getDailySocialInteractions,
  getMoodAndEnergy,
  getUserOverview,
} from "./dashboard.service.js";

export const getDashboardData = async (req, res) => {
  try {
    // const clerkId = req.user.clerkId;
    const clerkId = "user_3FtWQ8YmqSNlhmtiEhzlRn8BUC4";

    const { user, dailyOverview } = await getUserOverview(clerkId);
    const { dailyIntelligence } = await getDailySocialInteractions(clerkId);
    const { moodStability, energyFlux } = await getMoodAndEnergy(clerkId);
    const { burnoutRisk } = await checkRecentHighDrain(clerkId, dailyOverview);

    return res.status(200).json({
      user,
      dailyOverview,
      dailyIntelligence,
      moodStability,
      energyFlux,
      burnoutRisk,
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Failed to retrieve analytics dashboard data.",
    });
  }
};
