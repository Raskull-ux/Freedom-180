# Freedom 180

Recovery and Fitness App that doubles as a Coach - Next Level Recovery for those who want Privacy and/or would be alone for most of the process.

## Features

- **Recovery Tracking**: Daily check-ins, mood logs, craving tracking, and milestone celebrations
- **Private Community**: Facebook/Nextdoor-style community with privacy controls (private, friends, public)
- **Meal Planning**: Create meal plans, save recipes, generate shopping lists
- **Amazon Affiliate Integration**: Curated product recommendations with affiliate links
- **AI Recovery Coach**: 24/7 AI-powered support and guidance
- **Privacy First**: Granular privacy controls for all content

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Prisma with SQLite (easily switchable to PostgreSQL)
- **Authentication**: NextAuth.js
- **UI Components**: Radix UI
- **State Management**: Zustand
- **Validation**: Zod

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/Freedom-180.git
cd Freedom-180
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

Edit `.env` and add your configuration:
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `AMAZON_ASSOCIATE_TAG`: Your Amazon Associates tag
- `OPENAI_API_KEY`: For AI coach functionality (optional)

4. Initialize the database
```bash
npx prisma db push
```

5. Run the development server
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
Freedom-180/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Protected dashboard pages
│   ├── api/               # API routes
│   └── page.tsx           # Landing page
├── components/            # Reusable components
│   ├── ui/               # UI components
│   └── navigation.tsx    # Main navigation
├── lib/                   # Utility libraries
│   ├── db.ts             # Prisma client
│   ├── auth.ts           # NextAuth configuration
│   └── utils.ts          # Helper functions
├── prisma/               # Database schema
│   └── schema.prisma     # Prisma schema
└── types/                # TypeScript types
```

## Key Features Explained

### Community (Like Nextdoor/Facebook)
- Create posts with privacy controls
- Comment and like functionality
- Filter by privacy level
- Support different post types (milestones, questions, support)

### Meal Planning
- Create weekly meal plans
- Browse recipe library
- Generate shopping lists
- Amazon affiliate links for ingredients

### Recovery Tracking
- Daily check-ins with mood and craving levels
- Track sobriety milestones
- View progress over time
- Set recovery goals

### Amazon Affiliate Integration
- Curated product recommendations
- Categories: Fitness, Nutrition, Wellness, Recovery
- Direct Amazon affiliate links
- Product ratings and reviews

### AI Coach
- 24/7 conversational support
- Quick prompts for common situations
- Privacy-focused (conversations stored locally)
- Customizable responses

## Database Schema

The app uses Prisma with the following main models:
- **User**: User accounts with privacy settings
- **Post**: Community posts with privacy levels
- **Comment/Like**: Engagement features
- **MealPlan/Recipe**: Meal planning system
- **RecoveryLog**: Daily recovery tracking
- **Product**: Amazon affiliate products

## Privacy Features

- Granular privacy controls (private, friends, public)
- User-controlled data sharing
- Secure authentication
- No data sold to third parties

## Amazon Affiliate Setup

1. Sign up for [Amazon Associates](https://affiliate-program.amazon.com/)
2. Get your Associate Tag
3. Add it to `.env` as `AMAZON_ASSOCIATE_TAG`
4. Product links automatically include your affiliate tag

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean
- AWS

For production, switch from SQLite to PostgreSQL:
1. Update `DATABASE_URL` in `.env`
2. Change `provider` in `prisma/schema.prisma` to `postgresql`
3. Run `npx prisma db push`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For support, email support@freedom180.app or join our community.

---

Built with love for those on their recovery journey.
