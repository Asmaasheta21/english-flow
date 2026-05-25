# English Flow 🗣️

A comprehensive English speaking confidence platform built with Next.js, TypeScript, and Tailwind CSS.

## The Problem It Solves

> You understand English when you hear it. You know lots of words. But when it's your turn to speak, you freeze. You translate in your head. You can't find the right expression. You lack confidence.

**English Flow fixes this** by teaching you **real expressions for real moments** — with alternatives, movie examples, games, voice practice, AI correction, and a supportive community.

---

## ✨ Features

### 1. 50 Daily Situations (A1 → B2)
Real-life moments like:
- 👋 Greeting someone confidently
- ☕ Ordering coffee like a local
- 💼 Asking for help without sounding helpless
- 📧 Writing a professional email
- 🙅 Saying no politely but firmly
- 😤 Expressing frustration professionally
- 🎉 Reacting to good news genuinely
- 🤝 Introducing yourself in a meeting
- 🚕 Making small talk with a stranger
- 📞 Making a phone call confidently
- 🍽️ At a restaurant
- 🛍️ Shopping
- 💡 Sharing your opinion
- 🎬 Talking about movies
- ⏰ Apologizing for being late
- 🤒 Talking about health
- ✈️ Travel situations
- 🎯 Asking for a raise
- 🎮 Making plans with friends
- 🔥 Handling a compliment gracefully
- 🎯 Pitching an idea to your team
- 📊 Presenting data without boring everyone
- 💔 Comforting someone who's upset
- 🎁 Receiving a gift you don't like
- 🔥 Handling criticism gracefully
- 🤷 Admitting you don't know something
- 📝 Following up after a meeting
- 🎭 Telling a story that keeps people hooked
- 🤝 Negotiating a deadline extension
- 🌟 Leaving a lasting impression at an event
- 💻 Explaining a technical problem simply
- 🍻 Joining a conversation already in progress
- 🎓 Asking for mentorship
- 🏠 Hosting guests at your home
- 📱 Responding to a message when you're busy
- 🎂 Celebrating a milestone meaningfully
- 🚪 Quitting a job professionally
- 🧘 Setting boundaries with family or friends
- 🌐 Leading a meeting when you're not the boss
- 🌙 Ending a conversation gracefully
- 🎨 Giving creative feedback without crushing morale
- 🌍 Asking about someone's culture respectfully
- 🔧 Fixing a mistake you made
- 🎵 Talking about music passionately
- 🚀 Announcing something exciting
- 🧠 Talking about difficult emotions
- 📈 Asking for feedback on your performance
- 🎮 Making an inside joke land
- 🧩 Solving a problem collaboratively
- 🌅 Starting your day with intention

Each situation includes:
- **Base Expression** — the simple version + Arabic translation
- **6 Alternatives** — formal, casual, polite, direct, friendly, professional tones
- **When to use** each one + example sentence
- **Movie Example** — dialogue from Friends, The Office, Devil Wears Prada, The Pursuit of Happyness, Before Sunrise, etc.
- **Practice Exercise** — write your own response + hints + sample answer
- **Related Words** — vocabulary web
- **YouTube Embed** — watch the actual movie scene (where available)

### 2. Word Web (12 Essential Words)
Master high-frequency words with ALL their connections:
- **Synonyms & Antonyms**
- **Collocations**
- **Idioms**
- **Common phrases**
- **Arabic translations**
- **Audio pronunciation**

Words covered: get, make, take, look, come, go, know, think, say, give, find, feel

### 3. Games (3 Modes)
- **Sentence Scramble** — Build sentences from scattered words
- **Context Match** — Pick the best expression for each situation
- **Shadow Speaking** — Listen and repeat like a native

### 4. 30-Day Challenges
Daily exercises across 4 categories:
- **Speak** — Record yourself, practice real scenarios
- **Write** — Emails, apologies, invitations, feedback
- **Listen** — Shadow native speakers from videos/podcasts
- **Think** — Reflect, summarize, express opinions

Each challenge includes: task, hints, example, and XP rewards. Track your streak!

### 5. AI Sentence Correction 🤖
Write your sentence. Get instant feedback on:
- Grammar & style issues
- Tone detection
- Confidence score
- Improved version

**Ready for real AI** — just add your OpenAI/Claude API key in `.env.local`

### 6. Speak Practice 🎙️
- Listen to native pronunciation
- Record yourself (Web Speech API)
- Get similarity feedback
- Build a speaking streak
- Practice situations OR common phrases

### 7. Community 💬
- Share your wins and discoveries
- Post tips, questions, and stories
- Like and comment on others' posts
- Filter by category (Tip, Situation, Movie, Challenge, etc.)

### 8. Progress Dashboard 📊
- Situations completed (50 total)
- Words mastered
- Game accuracy
- Day streak
- Voice practice count
- Confidence level
- Achievements system (6 badges)

### 9. Dark Mode 🌙
Toggle between light and dark themes. Your preference saves automatically.

---

## 🛠 Tech Stack

- **Next.js 14** (App Router, Static Export)
- **TypeScript**
- **Tailwind CSS** + Custom Dark Mode
- **Lucide React** (icons)
- **Web Speech API** (voice recognition & synthesis)
- **LocalStorage** (progress persistence — no login needed)
- **Supabase** (config ready for user accounts, community, progress sync)

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) and start speaking with confidence!

---

## 📁 Project Structure

```
app/
├── components/           # Reusable UI components
│   ├── DarkModeToggle.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── SituationCard.tsx
│   ├── ProgressBar.tsx
│   └── YouTubeEmbed.tsx
├── data/                # All content data
│   ├── situations.ts     # 50 real-life situations
│   ├── wordWebs.ts      # 12 word webs
│   ├── games.ts         # 30 game questions
│   └── challenges.ts    # 30 daily challenges
├── hooks/               # Custom React hooks
│   └── useProgress.ts   # Progress management
├── types/               # TypeScript interfaces
├── lib/                 # Utilities
│   └── supabase.ts      # Supabase client + schema
├── situations/          # Situation pages
├── vocabulary/          # Word Web page
├── games/              # Games page
├── challenges/         # Daily Challenges page
├── ai-correction/      # AI Correction page
├── speak/              # Voice practice page
├── community/          # Community page
├── progress/           # Progress dashboard
├── page.tsx           # Home page
├── layout.tsx         # Root layout
└── globals.css        # Global styles + Tailwind + Dark Mode
```

---

## 🔌 Connect Real Services

### AI Correction (OpenAI)
1. Copy `.env.example` to `.env.local`
2. Add your `OPENAI_API_KEY`
3. Replace `mockAICorrection` with a real API call

### Supabase (User Accounts + Sync)
1. Create a Supabase project
2. Run the SQL schema from `app/lib/supabase.ts`
3. Add your credentials to `.env.local`
4. Replace LocalStorage with Supabase calls in `useProgress.ts`

### YouTube Clips
The `YouTubeEmbed` component is ready. Just add `videoId` and `startTime` to any situation's movie example data.

---

## 🎯 Design Philosophy

- **Soft colors, friendly vibe** — coral + teal + amber gradient
- **No overwhelm** — one situation at a time
- **Active learning** — you must write/speak, not just read
- **Real context** — movie examples show how natives actually talk
- **Progressive difficulty** — A1 words → real situations → games → voice → AI
- **Dark mode included** — because night owls deserve nice things

---

## 📅 Roadmap

- [x] 50 situations (A1-B2)
- [x] Word Web with collocations & idioms
- [x] 3 game modes
- [x] 30 daily challenges
- [x] AI correction UI (ready for API)
- [x] Voice practice with Web Speech API
- [x] Community contributions
- [x] Progress dashboard with achievements
- [x] Dark mode
- [ ] Real AI integration (OpenAI/Claude)
- [ ] Supabase backend for user accounts
- [ ] Video clips from movies (YouTube embeds)
- [ ] Pronunciation scoring API
- [ ] Mobile app (React Native / Capacitor)
- [ ] Push notifications for daily challenges
- [ ] Leaderboards
- [ ] More languages (German, French, Spanish flows)

---

Built with ❤️ for people who understand English but struggle to express themselves.

**Start with one situation. End with a voice.** 🗣️
