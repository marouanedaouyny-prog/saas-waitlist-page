# SaaS Waitlist Page

A beautiful, conversion-optimized waitlist landing page with viral referral mechanics to grow your audience before launch.

![SaaS Waitlist Page Demo](./demo.png)

## ✨ Features

- **High-Converting Design:** Clean, modern landing page optimized for signups
- **Viral Referral System:** Users get unique referral codes to share
- **Gamified Milestones:** Reward users for referring friends
- **Real-Time Stats:** Live counter showing waitlist growth
- **Email Validation:** Client and server-side email validation
- **TypeScript Support:** Full type safety with interfaces and error handling
- **Modern UI:** Built with Next.js 14, Tailwind CSS, and Framer Motion animations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Navigate to the project directory:
   ```bash
   cd saas-waitlist-page
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Features Breakdown

### Waitlist Signup
- Email input with validation
- Unique referral code generation
- Position in queue display
- Welcome email (optional integration)

### Referral Dashboard
- Personal referral code
- Referral count tracking
- Progress to rewards
- Share buttons (Twitter, LinkedIn, Email)

### Reward Milestones
```
3 Referrals   → Early Beta Access
10 Referrals  → Free for Life
25 Referrals  → Exclusive Swag Pack
50 Referrals  → Lifetime Premium + Consultation
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Modern icon library
- **Framer Motion** - Smooth animations
- **React Confetti** - Celebration effects

### Backend (Optional)
- **Supabase** - Database and auth
- **Resend** - Email notifications
- **Vercel Analytics** - Conversion tracking

## 📁 Project Structure

```
saas-waitlist-page/
├── app/                 # Next.js App Router pages
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Landing page
│   ├── success/        # Thank you page with referral
│   └── globals.css     # Global styles
├── components/         # Reusable React components
│   ├── Hero.tsx        # Hero section
│   ├── WaitlistForm.tsx # Signup form
│   ├── ReferralCard.tsx # Referral dashboard
│   └── Milestones.tsx  # Reward milestones
├── lib/                # Utility functions and types
│   ├── waitlist-mock.ts # Mock API with error handling
│   └── utils.ts        # Helper functions
├── .env.example        # Environment variables template
├── LICENSE
└── README.md
```

## 🔌 Database Integration Guide

To connect to a real database:

### Option 1: Supabase

1. **Install Supabase:**
```bash
npm install @supabase/supabase-js
```

2. **Add to `.env.local`:**
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

3. **Create Supabase client in `lib/supabase.ts`:**
```typescript
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

4. **Update waitlist submission:**
```typescript
export const submitToWaitlist = async (email: string, ref?: string) => {
  try {
    const { data, error } = await supabase
      .from('waitlist')
      .insert([{ email, referral_code: ref }])
      .select()
      .single();
    
    if (error) throw error;
    
    return {
      success: true,
      position: data.position,
      referralCode: data.referral_code,
      message: "Welcome to the inner circle!"
    };
  } catch (error) {
    console.error('Failed to submit to waitlist:', error);
    throw {
      message: 'Failed to submit to waitlist. Please try again.',
      status: 500
    } as ApiError;
  }
};
```

### Option 2: PostgreSQL with Prisma

1. **Schema:**
```prisma
model Waitlist {
  id            String   @id @default(cuid())
  email         String   @unique
  referralCode  String   @unique
  referredBy    String?
  position      Int
  referralCount Int      @default(0)
  createdAt     DateTime @default(now())
}
```

## 📊 API Response Schema

```typescript
interface WaitlistResponse {
  success: boolean;
  position: number;        // Queue position
  totalWaitlist: number;   // Total signups
  referralCode: string;    // Unique referral code
  referralCount: number;   // Number of successful referrals
  message: string;
}
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to match your brand:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
      }
    }
  }
}
```

### Copy
Edit `app/page.tsx` to customize:
- Hero headline
- Value proposition
- Reward milestones
- FAQ section

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

```bash
# Or use Vercel CLI
vercel deploy --prod
```

## 📈 Marketing Integrations

### Google Analytics
```typescript
// Track signup conversion
gtag('event', 'signup', {
  event_category: 'waitlist',
  event_label: 'Waitlist Signup'
});
```

### Meta Pixel
```typescript
// Track lead generation
fbq('track', 'Lead');
```

### Email Marketing
- **ConvertKit:** Add subscribers to email sequence
- **Mailchimp:** Create waitlist audience
- **Beehiiv:** Build newsletter audience

## 🎯 Use Cases

- **Pre-Launch:** Build anticipation before product launch
- **Product Hunt:** Drive traffic to waitlist
- **Beta Testing:** Recruit early adopters
- **Lead Generation:** Capture interested users
- **SaaS Products:** Validate demand

## 🔄 Future Enhancements

- [ ] Admin dashboard for managing waitlist
- [ ] Email verification
- [ ] Automated referral tracking
- [ ] Social proof notifications
- [ ] A/B testing for conversion
- [ ] Multi-language support
- [ ] Custom domain support
- [ ] Analytics dashboard

## 🤝 Contributing

This is a portfolio project. Feel free to fork and customize for your needs.

## 📄 License

MIT License - See [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

- UI components from [Lucide Icons](https://lucide.dev/)
- Animations by [Framer Motion](https://www.framer.com/motion/)
- Inspired by leading SaaS waitlist pages
