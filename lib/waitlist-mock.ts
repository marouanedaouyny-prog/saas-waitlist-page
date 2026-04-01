export interface WaitlistResponse {
  success: boolean;
  position: number;
  totalWaitlist: number;
  referralCode: string;
  referralCount: number;
  message: string;
}

export interface WaitlistStats {
  activeUsers: number;
  launchDate: string;
  referralMilestones: Array<{
    referrals: number;
    reward: string;
  }>;
}

export interface ApiError {
  message: string;
  status?: number;
}

export const submitToWaitlist = async (email: string, ref?: string): Promise<WaitlistResponse> => {
  try {
    // Validate email
    if (!email || !email.includes('@')) {
      throw new Error('Invalid email address');
    }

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
  } catch (error) {
    console.error('Failed to submit to waitlist:', error);
    throw {
      message: error instanceof Error ? error.message : 'Failed to submit to waitlist. Please try again.',
      status: error instanceof Error && error.message.includes('Invalid email') ? 400 : 500
    } as ApiError;
  }
};

export const mockWaitlistStats: WaitlistStats = {
  activeUsers: 12840,
  launchDate: "April 2024",
  referralMilestones: [
    { referrals: 3, reward: "Early Beta Access" },
    { referrals: 10, reward: "Free for Life" },
    { referrals: 25, reward: "Exclusive Swag Pack" },
  ]
};
