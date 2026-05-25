export interface DailyChallenge {
  id: number;
  day: string; // YYYY-MM-DD
  title: string;
  emoji: string;
  category: "speak" | "write" | "listen" | "think";
  description: string;
  task: string;
  hints: string[];
  example: string;
  xpReward: number;
}

// Generate 30 days of challenges
function generateChallenges(): DailyChallenge[] {
  const challenges: DailyChallenge[] = [
    {
      id: 1, day: "2026-05-25", title: "The Elevator Pitch", emoji: "🎯",
      category: "speak", description: "Practice introducing yourself in 30 seconds.",
      task: "Record yourself introducing who you are, what you do, and what you're excited about — in 30 seconds or less.",
      hints: ["Start with your name and one interesting detail", "Mention what you're currently working on", "End with an open question or invitation"],
      example: "Hi, I'm Sarah. I'm a product designer who obsesses over micro-interactions. Right now I'm redesigning a healthcare app to make it feel less clinical and more human. I'd love to hear about a design that made you smile recently.",
      xpReward: 50
    },
    {
      id: 2, day: "2026-05-26", title: "The Coffee Order", emoji: "☕",
      category: "speak", description: "Order coffee with confidence and personality.",
      task: "Practice ordering your favorite coffee with specific modifications. Say it out loud 3 times.",
      hints: ["Specify size, milk, and extras", "Add a personal touch ('It's my Monday treat')", "Thank the barista by name if possible"],
      example: "Hi! Could I get a medium oat milk latte with an extra shot, please? And if you have any of those almond croissants left, I'd love one too. It's my Monday treat. Thanks!",
      xpReward: 30
    },
    {
      id: 3, day: "2026-05-27", title: "The Difficult Email", emoji: "📧",
      category: "write", description: "Write an email saying no to a request.",
      task: "Write an email declining a meeting invitation or request. Keep it kind but firm. 3-4 sentences max.",
      hints: ["Thank them for thinking of you", "Give a brief, honest reason", "Offer an alternative if appropriate"],
      example: "Thanks for including me in this! Unfortunately, I'm at full capacity this week and won't be able to give this the attention it deserves. Could we revisit this next month? I'd love to contribute properly.",
      xpReward: 40
    },
    {
      id: 4, day: "2026-05-28", title: "The Compliment", emoji: "💫",
      category: "speak", description: "Give someone a genuine, specific compliment.",
      task: "Today, give one person a compliment that references something specific they did. Not just 'you look nice' but 'the way you handled that meeting was masterful.'",
      hints: ["Be specific about what you noticed", "Connect it to their character or effort", "Don't expect anything in return"],
      example: "I want you to know — the way you stayed calm and found a solution during that crisis yesterday? That's not just skill, that's character. I was watching and learning.",
      xpReward: 35
    },
    {
      id: 5, day: "2026-05-29", title: "The Storyteller", emoji: "📖",
      category: "speak", description: "Tell a 60-second story about your week.",
      task: "Tell a 60-second story about something that happened this week. Record it. Make it have a beginning, middle, and a small twist or lesson.",
      hints: ["Start in the middle of the action", "Use one specific detail (what you were wearing, what they said)", "End with what you learned or felt"],
      example: "So there I was, standing in the rain, locked out of my apartment at 11 PM. I had no keys, no umbrella, and 5% phone battery. I sat on the steps and laughed — because what else can you do? A neighbor I'd never met brought me tea. We talked for an hour. I learned her name is Margaret, she's 78, and she makes the best scones. Sometimes being locked out opens doors.",
      xpReward: 50
    },
    {
      id: 6, day: "2026-05-30", title: "The Opinion", emoji: "💡",
      category: "think", description: "Express an opinion on a trending topic.",
      task: "Pick a trending topic (AI, climate, remote work). Write 3 sentences expressing your opinion. Use 'I believe,' 'From my perspective,' or 'What concerns me is.'",
      hints: ["Start with your core belief", "Add one reason or example", "Acknowledge the other side briefly"],
      example: "I believe remote work isn't about location — it's about trust. When companies measure output instead of hours, everyone wins. What concerns me is that some leaders are using 'return to office' to avoid learning how to manage differently.",
      xpReward: 40
    },
    {
      id: 7, day: "2026-05-31", title: "The Apology", emoji: "🙏",
      category: "write", description: "Write a real apology — no 'sorry if you felt.'",
      task: "Think of a small mistake you made recently. Write a genuine apology: what you did, why it mattered, and how you'll prevent it.",
      hints: ["Name the specific action, not just 'what happened'", "Explain the impact without making excuses", "Offer a concrete fix"],
      example: "I'm sorry I missed our call yesterday. I double-booked myself and didn't check my calendar properly. I know your time is valuable, and I wasted it. I've now set calendar reminders 15 minutes before every meeting. Can we reschedule? I'll send three options.",
      xpReward: 45
    },
    {
      id: 8, day: "2026-06-01", title: "The Small Talk", emoji: "🗣️",
      category: "speak", description: "Start a conversation with a stranger (or pretend to).",
      task: "Practice starting a conversation with someone you don't know. Use an observation about the shared environment.",
      hints: ["Comment on something you both see/experience", "Ask an open question", "Be ready to back off if they're not interested"],
      example: "This line is moving slower than my Monday motivation. Have you been here before? Is it always like this?",
      xpReward: 30
    },
    {
      id: 9, day: "2026-06-02", title: "The Negotiation", emoji: "🤝",
      category: "think", description: "Practice negotiating a better deal.",
      task: "Pick something you want (a deadline extension, a discount, a favor). Write out your negotiation script: what you want, why it's fair, and what you offer in return.",
      hints: ["Start with what they gain, not what you need", "Use data or logic, not emotion", "Propose a compromise, not a demand"],
      example: "I want to propose a trial period for the 4-day work week. The data shows 20% higher productivity in similar companies. I'll track our metrics weekly and report back. If results don't improve in 90 days, we revert. You get happier employees and measurable data.",
      xpReward: 50
    },
    {
      id: 10, day: "2026-06-03", title: "The Reflection", emoji: "🪞",
      category: "think", description: "Reflect on your English journey.",
      task: "Write 5 sentences about your English learning journey. What frustrates you? What's improving? What do you want to achieve?",
      hints: ["Be honest about frustrations", "Celebrate small wins", "Set one specific goal"],
      example: "I still freeze when I need to argue a point in meetings. But last week, I successfully asked for a deadline extension without apologizing ten times. My goal: lead one meeting entirely in English by September.",
      xpReward: 35
    },
    {
      id: 11, day: "2026-06-04", title: "The Movie Quote", emoji: "🎬",
      category: "listen", description: "Learn and use a movie expression.",
      task: "Pick one expression from a movie example in English Flow. Use it in a real or imagined conversation today.",
      hints: ["Pick an expression that fits your personality", "Practice it 5 times before using it", "Notice how people react"],
      example: "Using 'I see it differently' from The Office context: 'I see it differently. I think investing in marketing now will pay off more than cutting costs.'",
      xpReward: 30
    },
    {
      id: 12, day: "2026-06-05", title: "The Boundary", emoji: "🚧",
      category: "speak", description: "Set a boundary politely but firmly.",
      task: "Practice setting one boundary today. It can be about your time, your work, or your energy. Say it out loud.",
      hints: ["Use 'I' statements", "Don't over-explain", "Offer an alternative if possible"],
      example: "I don't have the bandwidth for this project right now. I'm committed to finishing the Q3 report first. I can revisit this in October if it's still needed.",
      xpReward: 40
    },
    {
      id: 13, day: "2026-06-06", title: "The Question", emoji: "❓",
      category: "think", description: "Ask a better question.",
      task: "In your next conversation, ask a question that requires more than a yes/no answer. Then ask one follow-up.",
      hints: ["Start with 'How,' 'What,' or 'Why'", "Listen to their answer", "Ask something that shows you were listening"],
      example: "Instead of 'Did you like the trip?' ask 'What moment from the trip surprised you the most?' Then follow up: 'Why did that specific moment stick with you?'",
      xpReward: 35
    },
    {
      id: 14, day: "2026-06-07", title: "The Thank You", emoji: "💌",
      category: "write", description: "Write a thank-you note that isn't generic.",
      task: "Write a thank-you message to someone who helped you recently. Be specific about what they did and how it affected you.",
      hints: ["Name the specific action", "Explain the impact on you", "Mention looking forward to future interactions"],
      example: "Thank you for staying late to walk me through the database schema. I was completely lost, and your patience saved me hours of trial and error. I finally understand how the tables connect. Next time, coffee is on me.",
      xpReward: 35
    },
    {
      id: 15, day: "2026-06-08", title: "The Pitch", emoji: "🚀",
      category: "speak", description: "Pitch an idea in 60 seconds.",
      task: "Pick any idea (work, personal, silly). Pitch it to yourself in the mirror in 60 seconds. Record it.",
      hints: ["Hook them in the first 10 seconds", "Explain the problem, then your solution", "End with a call to action"],
      example: "Every morning, I waste 10 minutes deciding what to wear. What if we had an app that learned your style and pre-selected outfits based on your calendar? Meeting day = power suit. Work from home = cozy but presentable. One tap, done. I'd use this every day. Would you?",
      xpReward: 50
    },
    {
      id: 16, day: "2026-06-09", title: "The Feedback", emoji: "🔄",
      category: "write", description: "Give constructive feedback.",
      task: "Write feedback on someone's work (real or imagined). Use the 'What's working / What I'd love to see' format.",
      hints: ["Start with genuine praise", "Be specific about what needs improvement", "End with confidence in their ability"],
      example: "What's working really well is the color palette — it's fresh and modern. What I'd love to see more of is hierarchy; the headline competes with the image. I know you can nail this — your last project proved you have great instincts for balance.",
      xpReward: 40
    },
    {
      id: 17, day: "2026-06-10", title: "The Cultural Bridge", emoji: "🌍",
      category: "think", description: "Explain something about your culture.",
      task: "Write 3 sentences explaining something from your culture to someone who's never experienced it. Make them feel it.",
      hints: ["Use sensory details (smell, sound, taste)", "Connect it to a universal feeling", "Avoid being defensive or apologetic"],
      example: "In Egypt, Friday lunch isn't just a meal — it's a symphony. The whole family gathers, the table groans under dishes of molokhia and mahshi, and the room fills with overlapping conversations and laughter. It's chaos, but it's the kind of chaos that feels like home.",
      xpReward: 45
    },
    {
      id: 18, day: "2026-06-11", title: "The Complaint", emoji: "📢",
      category: "speak", description: "Complain effectively without being rude.",
      task: "Practice a complaint about a product or service. Be factual, calm, and specific about what you want.",
      hints: ["State facts, not emotions", "Explain the impact", "Ask for a specific resolution"],
      example: "I ordered this laptop on May 1st with guaranteed 3-day delivery. It arrived today, May 15th, with a cracked screen. This delay cost me a week of work. I'd like a replacement expedited at no charge, plus a refund for the shipping fee.",
      xpReward: 40
    },
    {
      id: 19, day: "2026-06-12", title: "The Dream", emoji: "✨",
      category: "think", description: "Describe your dream scenario in English.",
      task: "Write or speak about your ideal day 5 years from now. Where are you? What are you doing? Who's with you?",
      hints: ["Use present tense as if it's happening now", "Include small sensory details", "Don't censor yourself — dream big"],
      example: "It's 2031. I wake up in an apartment with floor-to-ceiling windows. I make coffee, open my laptop, and lead a design review for a product that helps people learn languages. My team is spread across 4 continents. At lunch, I walk to a café and write. In the evening, I cook dinner with friends. I speak English, Arabic, and German fluently. I am calm. I am enough.",
      xpReward: 50
    },
    {
      id: 20, day: "2026-06-13", title: "The Shadow", emoji: "🎙️",
      category: "listen", description: "Shadow a native speaker for 5 minutes.",
      task: "Pick a YouTube video or podcast. Listen to 2 minutes. Pause. Repeat exactly what they said — matching their speed, rhythm, and intonation.",
      hints: ["Don't worry about understanding every word", "Focus on the music of the language", "Record yourself and compare"],
      example: "Shadowing a TED Talk: 'The surprising science of happiness' — repeat the opening 30 seconds until you sound like you're giving the talk yourself.",
      xpReward: 45
    },
    {
      id: 21, day: "2026-06-14", title: "The Rejection", emoji: "🚪",
      category: "write", description: "Handle rejection gracefully.",
      task: "Write a response to a rejection (job, opportunity, invitation). Show grace and leave the door open.",
      hints: ["Thank them for the consideration", "Express genuine disappointment without desperation", "Ask to be considered in the future"],
      example: "Thank you for the transparency. I'm genuinely disappointed — I was excited about the impact we could have made together. If anything changes or a similar role opens up, I'd love to be considered. I respect your decision and wish the team success.",
      xpReward: 40
    },
    {
      id: 22, day: "2026-06-15", title: "The Celebration", emoji: "🎉",
      category: "speak", description: "Celebrate someone's win like it's your own.",
      task: "Today, when someone shares good news, react with genuine excitement. Use their name, reference their effort, and suggest celebrating.",
      hints: ["Use their name", "Reference the effort, not just the result", "Propose a specific celebration"],
      example: "AHMED! You got the promotion! I watched you work 60-hour weeks and still help everyone else. You earned every bit of this. We are getting dinner TONIGHT. Your choice. I'm not taking no for an answer.",
      xpReward: 35
    },
    {
      id: 23, day: "2026-06-16", title: "The Clarification", emoji: "🔍",
      category: "think", description: "Ask for clarification without sounding lost.",
      task: "Practice asking for clarification in one sentence. Use 'Help me understand' or 'What I'm hearing is... is that right?'",
      hints: ["Repeat back what you think they said", "Ask about one specific point", "Show you're engaged, not confused"],
      example: "What I'm hearing is that we're pausing the project until Q2, but the design team should keep working. Is that right? Help me understand the priority shift.",
      xpReward: 30
    },
    {
      id: 24, day: "2026-06-17", title: "The Transition", emoji: "🌉",
      category: "write", description: "Write a smooth transition sentence.",
      task: "Write 3 transition sentences you can use in presentations or essays. Practice saying them confidently.",
      hints: ["Use bridges: 'That brings us to,' 'On a related note,' 'Shifting gears'", "Signal where you're going", "Keep it natural, not robotic"],
      example: "That brings us to the most important question: how do we actually implement this? On a related note, let's look at three companies that tried similar approaches. Shifting gears for a moment — I want to address the concern about budget.",
      xpReward: 30
    },
    {
      id: 25, day: "2026-06-18", title: "The Empathy", emoji: "❤️",
      category: "speak", description: "Respond to someone's struggle with empathy.",
      task: "When someone shares a problem today, respond with empathy — not solutions. Use 'That sounds really hard' or 'I can hear how much this matters to you.'",
      hints: ["Validate their feelings before offering advice", "Use their exact words to show you listened", "Ask if they want advice or just presence"],
      example: "That sounds really hard. I can hear how much this project matters to you, and how frustrating it is to not have support. Do you want my thoughts, or do you just need me to listen right now?",
      xpReward: 40
    },
    {
      id: 26, day: "2026-06-19", title: "The Summary", emoji: "📝",
      category: "think", description: "Summarize a complex idea simply.",
      task: "Pick a complex topic you know well. Explain it in 2 sentences as if you're talking to a 10-year-old.",
      hints: ["Use an analogy", "Avoid jargon completely", "Focus on the 'why,' not the 'how'"],
      example: "Blockchain is like a shared diary that everyone can write in, but no one can erase. It makes cheating impossible because everyone has a copy.",
      xpReward: 40
    },
    {
      id: 27, day: "2026-06-20", title: "The Invitation", emoji: "💌",
      category: "write", description: "Write an invitation people can't refuse.",
      task: "Write an invitation to an event (real or imagined). Make it specific, personal, and low-pressure.",
      hints: ["Mention why you're inviting THEM specifically", "Give them an easy out", "Add one detail that makes it irresistible"],
      example: "I'm hosting a small dinner this Saturday — just 6 people, all interesting, zero small talk. I'm inviting you because your perspective on urban design always makes me think differently. No pressure if you're busy, but there will be homemade tiramisu. Say yes?",
      xpReward: 35
    },
    {
      id: 28, day: "2026-06-21", title: "The Pause", emoji: "⏸️",
      category: "think", description: "Practice the power of silence.",
      task: "In your next conversation, pause for 3 seconds before responding to an important question. Notice how it changes the dynamic.",
      hints: ["Silence shows you're thinking, not stalling", "It gives the other person space to add more", "It makes your eventual answer feel more considered"],
      example: "When asked 'What do you think about this proposal?' — pause. Breathe. Then: 'I've been thinking about the timeline. I'm concerned we don't have enough data to commit to March. Can we discuss a phased approach?'",
      xpReward: 30
    },
    {
      id: 29, day: "2026-06-22", title: "The Metaphor", emoji: "🎨",
      category: "speak", description: "Explain something using a metaphor.",
      task: "Pick a concept at work or in life. Explain it using a metaphor. Practice saying it smoothly.",
      hints: ["Pick a relatable comparison", "Extend the metaphor for 2-3 sentences", "Don't stretch it too far"],
      example: "Managing a team is like conducting an orchestra. Everyone plays a different instrument. My job isn't to play every instrument — it's to make sure we all start and end together, and that no one drowns out the melody.",
      xpReward: 40
    },
    {
      id: 30, day: "2026-06-23", title: "The Full Circle", emoji: "⭕",
      category: "think", description: "Reflect on 30 days of growth.",
      task: "Write about how these 30 days changed your English confidence. What was hardest? What was most surprising? What will you keep doing?",
      hints: ["Be honest about what didn't work", "Celebrate what did", "Commit to one habit for the next 30 days"],
      example: "Day 30. The hardest was setting boundaries — I still apologize too much. The most surprising was how much I enjoyed storytelling. I thought I was boring, but I have stories. The habit I'm keeping: recording myself for 2 minutes every morning. It's awkward, but I can hear myself getting clearer. I'm not fluent yet. But I'm not silent anymore. And that's enough for today.",
      xpReward: 100
    },
  ];

  return challenges;
}

export const dailyChallenges = generateChallenges();

export function getTodayChallenge(): DailyChallenge | null {
  const today = new Date().toISOString().split("T")[0];
  return dailyChallenges.find(c => c.day === today) || dailyChallenges[0];
}

export function getChallengeByDay(day: string): DailyChallenge | null {
  return dailyChallenges.find(c => c.day === day) || null;
}
