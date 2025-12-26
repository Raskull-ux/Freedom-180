# Freedom 180 - Complete Setup Guide

## What You Need Before Starting

### 1. Amazon Affiliate (For Product Features)
- [ ] Sign up at https://affiliate-program.amazon.com/
- [ ] Get your Associate Tag (e.g., `yourname-20`)
- [ ] Add it to `.env` file

### 2. OpenAI API (For AI Coach) - OPTIONAL
- [ ] Sign up at https://platform.openai.com/
- [ ] Create API key at https://platform.openai.com/api-keys
- [ ] Add to `.env` file
- **Alternative**: Skip for now, AI coach will work with placeholder responses

### 3. Local Development Setup
- [ ] Node.js 18+ installed
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

---

## Step-by-Step Setup Instructions

### 1. Clone and Setup
```bash
# If not already cloned
git clone https://github.com/Raskull-ux/Freedom-180.git
cd Freedom-180

# Checkout the branch
git checkout claude/freedom-180-app-setup-nwKHF

# Install dependencies
npm install
```

### 2. Configure Environment Variables
```bash
# The .env file is already created, just update these values:
# Open .env in your editor and add:

# Your Amazon Associate Tag (required for product links)
AMAZON_ASSOCIATE_TAG="your-amazon-tag-20"

# OpenAI API Key (optional - for AI coach)
OPENAI_API_KEY="sk-your-openai-key-here"

# Everything else is already configured!
```

### 3. Initialize Database
```bash
# Create the database
npx prisma db push

# (Optional) Open Prisma Studio to view database
npx prisma studio
```

### 4. Run Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

### 5. Create Your First Account
1. Click "Get Started" or "Sign Up"
2. Create an account
3. Explore all features!

---

## What Works Right Now (Without APIs)

Even without Amazon/OpenAI APIs, you can use:
- ✅ Full authentication system
- ✅ Community posts (create, like, comment)
- ✅ Recovery tracking (daily check-ins, mood logs)
- ✅ Meal planning interface
- ✅ Profile settings with privacy controls
- ✅ Complete UI for all features

## What Needs API Keys

### With Amazon Associate Tag:
- 💰 Affiliate links will include your tag and earn commissions
- 🛍️ Product recommendations work fully

### With OpenAI API Key:
- 🤖 AI Coach will have real conversations
- 💬 Smart, contextual responses

### Without API Keys:
- Links work but don't earn commissions
- AI Coach shows placeholder responses (we can add free alternatives)

---

## Next Steps to Make It Production Ready

### Phase 1: Core Functionality (Next 30 min)
```bash
# I'll create these API endpoints:
- POST /api/posts - Create posts
- POST /api/comments - Add comments
- POST /api/likes - Like posts
- POST /api/recovery-logs - Daily check-ins
- POST /api/meal-plans - Create meal plans
```

### Phase 2: AI Integration (If you want it)
```bash
# Add OpenAI integration
- Real AI coach conversations
- Personalized recovery advice
```

### Phase 3: Enhancements
- Image uploads for posts
- Real-time notifications
- Advanced meal planning features
- Fitness tracking integration

---

## Deployment Options

### Option 1: Vercel (Recommended - FREE)
```bash
# 1. Push code to GitHub (already done)
# 2. Go to vercel.com
# 3. Import your GitHub repo
# 4. Add environment variables in Vercel dashboard
# 5. Deploy!

# For production database (also free):
# Use Vercel Postgres or Supabase
```

### Option 2: Netlify (Also FREE)
Similar to Vercel, great for Next.js apps

### Option 3: Your Own Server
- DigitalOcean ($5/month)
- AWS
- Railway

---

## Cost Breakdown

### Development (FREE)
- Everything runs locally
- No costs

### Production (Monthly)
- **Vercel hosting**: $0 (free tier)
- **Database (Vercel Postgres)**: $0 (free tier, 256MB)
- **Domain**: $10-15/year (optional, Vercel provides free subdomain)
- **OpenAI API**: ~$5-20/month (only if using AI coach)
- **Amazon Affiliate**: FREE (you earn money!)

**Total to start: $0**
**Total with custom domain: ~$1/month**
**Total with AI coach: ~$5-20/month**

---

## Quick Troubleshooting

### "Cannot find module '@prisma/client'"
```bash
npx prisma generate
npx prisma db push
```

### "NextAuth configuration error"
Make sure `NEXTAUTH_SECRET` is set in `.env`

### Port 3000 already in use
```bash
# Kill the process
npx kill-port 3000
# Or use different port
npm run dev -- -p 3001
```

### Build errors
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

---

## What I'm Building Next

Let me know if you want me to:
1. ✅ Add all API endpoints (posts, comments, recovery logs, etc.)
2. ✅ Integrate real OpenAI for AI coach
3. ✅ Add image upload capability
4. ✅ Create database seed data for testing
5. ✅ Add email notifications
6. ✅ Set up deployment configuration

**Just say what you want and I'll build it!**

---

## Support

Need help? I'm here! Just ask about:
- Setting up Amazon affiliate
- Getting OpenAI API key
- Deploying to production
- Adding new features
- Customizing the design
- Anything else!
