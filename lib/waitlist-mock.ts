export const submitToWaitlist = async (email: string, ref?: string) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    success: true,
    position: 452,
    totalWaitlist: 12840,
    referralCode: "MAROUANE-" + Math.random().toString(36).substr(2, 5).toUpperCase(),
    referralCount: 0,
    message: "Welcome to the inner circle. You're on the list!"
  };
};

export const mockWaitlistStats = {
  activeUsers: 12840,
  launchDate: "April 2024",
  referralMilestones: [
    { referrals: 3, reward: "Early Beta Access" },
    { referrals: 10, reward: "Free for Life" },
    { referrals: 25, reward: "Exclusive Swag Pack" },
  ]
};
