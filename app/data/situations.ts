import { SituationCard } from "../types";

export const situations: SituationCard[] = [
  {
    id: 1,
    category: "Social",
    emoji: "👋",
    situation: "Greeting someone confidently",
    context: "You meet a friend, a colleague, or a stranger. You want to sound natural, not robotic.",
    baseExpression: "Hi, how are you?",
    baseArabic: "أهلاً، إزيك؟",
    alternatives: [
      { expression: "Hey! What's up?", tone: "casual", whenToUse: "With close friends", example: "Hey! What's up? I haven't seen you in ages!" },
      { expression: "How's it going?", tone: "friendly", whenToUse: "Casual social or work settings", example: "How's it going? Did you finish that project?" },
      { expression: "Good to see you!", tone: "polite", whenToUse: "When you haven't seen someone in a while", example: "Good to see you! It's been too long." },
      { expression: "How have you been?", tone: "polite", whenToUse: "When catching up after some time", example: "How have you been? I heard you moved to a new city." },
      { expression: "What's new?", tone: "casual", whenToUse: "Starting a light conversation", example: "What's new? Anything exciting happening?" },
      { expression: "Lovely to meet you.", tone: "formal", whenToUse: "First meeting, professional context", example: "Lovely to meet you. I've heard great things about your work." },
    ],
    movieExample: {
      movie: "Friends",
      scene: "Joey greets someone at Central Perk",
      dialogue: ["Joey: Hey! How you doin'?", "Rachel: I'm good! How are you?", "Joey: Can't complain. Actually, I could, but who listens?"],
      note: "Joey's 'How you doin'?' is iconic — confident, casual, and memorable. Tone makes the difference."
    },
    practice: {
      prompt: "You just bumped into an old classmate at a café. Start the conversation naturally.",
      hints: ["Use their name if you remember it", "Show genuine interest", "Ask an open question"],
      sampleAnswer: "Oh wow, Sarah! It's so good to see you. How have you been? I heard you started a new job — how's that going?"
    },
    relatedWords: ["catch up", "bump into", "run into", "recognize", "familiar"]
  },
  {
    id: 2,
    category: "Social",
    emoji: "☕",
    situation: "Ordering coffee like a local",
    context: "You're at a coffee shop. You want to sound natural, not like you're reading from a textbook.",
    baseExpression: "Can I have a coffee, please?",
    baseArabic: "ممكن آخد قهوة لو سمحت؟",
    alternatives: [
      { expression: "Could I get a latte, please?", tone: "polite", whenToUse: "Standard polite order", example: "Could I get a latte, please? With oat milk if you have it." },
      { expression: "I'll have the cappuccino.", tone: "direct", whenToUse: "When you know exactly what you want", example: "I'll have the cappuccino. Make it a large one." },
      { expression: "Do you do decaf?", tone: "casual", whenToUse: "Asking about options before ordering", example: "Do you do decaf? I'd love an espresso but without the caffeine kick." },
      { expression: "What do you recommend?", tone: "friendly", whenToUse: "When you're unsure or want to try something new", example: "What do you recommend? I'm in the mood for something sweet." },
      { expression: "The usual, thanks.", tone: "casual", whenToUse: "When you're a regular customer", example: "The usual, thanks. And add a croissant today." },
      { expression: "May I have an iced Americano to go?", tone: "formal", whenToUse: "Professional or upscale setting", example: "May I have an iced Americano to go, please? No sugar." },
    ],
    movieExample: {
      movie: "You've Got Mail",
      scene: "Kathleen orders at a coffee shop",
      dialogue: ["Kathleen: Tall decaf cappuccino.", "Barista: Tall decaf cappuccino.", "Kathleen: No, you know what? I'll have a tall decaf cafe latte. With an A."],
      note: "Changing your mind mid-order is totally normal. 'Actually, I'll have...' is a lifesaver phrase."
    },
    practice: {
      prompt: "You're at a new coffee shop. Order your favorite drink and ask if they have any pastries.",
      hints: ["Start with a greeting", "Specify size and milk if needed", "Ask about extras naturally"],
      sampleAnswer: "Hi there! Could I get a medium cappuccino with almond milk, please? And do you have any fresh croissants?"
    },
    relatedWords: ["to go", "for here", "extra shot", "oat milk", "pastry", "regular"]
  },
  {
    id: 3,
    category: "Work",
    emoji: "💼",
    situation: "Asking for help at work without sounding helpless",
    context: "You're stuck on a task. You need help but don't want to seem incompetent.",
    baseExpression: "Can you help me?",
    baseArabic: "ممكن تساعدني؟",
    alternatives: [
      { expression: "Could you walk me through this?", tone: "polite", whenToUse: "When you need explanation, not just an answer", example: "Could you walk me through this reporting tool? I want to understand it properly." },
      { expression: "I'm stuck on this — do you have a minute?", tone: "friendly", whenToUse: "When approaching a colleague informally", example: "I'm stuck on this spreadsheet — do you have a minute to take a look?" },
      { expression: "I'd appreciate your input on this.", tone: "formal", whenToUse: "When asking a senior or manager", example: "I'd appreciate your input on this proposal before I send it to the client." },
      { expression: "Can I bounce an idea off you?", tone: "casual", whenToUse: "When you want feedback, not rescue", example: "Can I bounce an idea off you? I want to make sure I'm on the right track." },
      { expression: "Where would you start with this?", tone: "polite", whenToUse: "When you want guidance, not a solution", example: "Where would you start with this analysis? I'm a bit overwhelmed by the data." },
      { expression: "I could use a second pair of eyes.", tone: "friendly", whenToUse: "When asking for review/proofreading", example: "I could use a second pair of eyes on this email. Does the tone sound right?" },
    ],
    movieExample: {
      movie: "The Devil Wears Prada",
      scene: "Andy asks Nigel for advice",
      dialogue: ["Andy: Nigel? I need your help.", "Nigel: What do you need?", "Andy: I don't know what I'm doing. I don't know what I'm doing here or why I'm here.", "Nigel: You have some serious guts asking me for help after what you pulled."],
      note: "Andy's 'I don't know what I'm doing' is honest but risky. Better: 'I want to make sure I handle this correctly.'"
    },
    practice: {
      prompt: "You're new at work and don't understand the filing system. Ask a colleague for help without sounding lost.",
      hints: ["Show you've tried first", "Be specific about what you need", "Offer to take notes so you won't ask again"],
      sampleAnswer: "Hey, I've been trying to figure out the filing system, but I want to make sure I'm doing it right. Could you walk me through it once? I'll take notes so I won't need to ask again."
    },
    relatedWords: ["overwhelmed", "clarify", "guidance", "feedback", "stuck", "on the right track"]
  },
  {
    id: 4,
    category: "Work",
    emoji: "📧",
    situation: "Writing a professional email that doesn't sound stiff",
    context: "You need to email your boss, a client, or a colleague. You want to be professional but human.",
    baseExpression: "I am writing to inform you...",
    baseArabic: "أكتب لإبلاغك...",
    alternatives: [
      { expression: "Just following up on...", tone: "casual", whenToUse: "Gentle reminder", example: "Just following up on the report we discussed last week." },
      { expression: "I wanted to touch base about...", tone: "friendly", whenToUse: "Starting a conversation on an ongoing topic", example: "I wanted to touch base about the project timeline." },
      { expression: "Quick question regarding...", tone: "direct", whenToUse: "When you need a fast answer", example: "Quick question regarding the budget — are we still on track?" },
      { expression: "I hope you're doing well. I wanted to reach out about...", tone: "polite", whenToUse: "Warm but professional opening", example: "I hope you're doing well. I wanted to reach out about the proposal we submitted." },
      { expression: "Per my last email...", tone: "direct", whenToUse: "When someone ignored your previous message (use carefully!)", example: "Per my last email, the deadline is this Friday. Let me know if you need anything." },
      { expression: "Thanks for getting back to me.", tone: "polite", whenToUse: "Replying to someone's response", example: "Thanks for getting back to me. I've attached the updated files." },
    ],
    movieExample: {
      movie: "The Intern",
      scene: "Ben writes an email to Jules",
      dialogue: ["Ben (voiceover): 'Dear Jules. I'm not great at this, but I'll give it a shot. You are doing an amazing job. Don't let anyone tell you different.'"],
      note: "Ben's email is warm, personal, and honest. Even in professional contexts, a little humanity goes a long way."
    },
    practice: {
      prompt: "You need to email your team to say the meeting is postponed. Write it in 2 different tones: casual and formal.",
      hints: ["Casual: Keep it short and friendly", "Formal: Give a brief reason and apology", "Both: Suggest a new time or ask for availability"],
      sampleAnswer: "Casual: Hey team! Heads up — today's meeting is pushed to Thursday at 2pm. Same link. See you then! Formal: Dear team, I wanted to inform you that today's meeting has been rescheduled to Thursday at 2pm due to an unexpected conflict. Please let me know if this time doesn't work for you."
    },
    relatedWords: ["follow up", "touch base", "reach out", "heads up", "reschedule", "regarding"]
  },
  {
    id: 5,
    category: "Social",
    emoji: "🙅",
    situation: "Saying no politely but firmly",
    context: "Someone asks you for something you can't or don't want to do. You need to decline without damaging the relationship.",
    baseExpression: "No, I can't.",
    baseArabic: "لا، مش قادر.",
    alternatives: [
      { expression: "I wish I could, but...", tone: "polite", whenToUse: "Softening the blow", example: "I wish I could, but I'm completely booked this week." },
      { expression: "That doesn't work for me, unfortunately.", tone: "direct", whenToUse: "When you need to be clear", example: "That doesn't work for me, unfortunately. I'm already committed to another project." },
      { expression: "I'm going to have to pass this time.", tone: "casual", whenToUse: "Social invitations", example: "I'm going to have to pass this time. Maybe next weekend?" },
      { expression: "I don't have the bandwidth right now.", tone: "professional", whenToUse: "Work context", example: "I don't have the bandwidth right now, but I'd love to revisit this next month." },
      { expression: "Can I get back to you on that?", tone: "polite", whenToUse: "When you need time to think", example: "Can I get back to you on that? I need to check my schedule first." },
      { expression: "I appreciate the offer, but I'll decline.", tone: "formal", whenToUse: "Professional or formal social settings", example: "I appreciate the offer, but I'll decline. Best of luck with the event!" },
    ],
    movieExample: {
      movie: "The Office (US)",
      scene: "Michael tries to say no to Jan",
      dialogue: ["Michael: No.", "Jan: No?", "Michael: I can't. I can't do it. I can't... I'm sorry. I can't.", "Jan: Michael...", "Michael: No, Jan. No. I am saying no."],
      note: "Michael's 'no' is awkward because he over-explains. The best 'no' is short, kind, and doesn't over-apologize."
    },
    practice: {
      prompt: "Your friend asks you to help them move this weekend, but you're exhausted. Decline kindly and offer an alternative.",
      hints: ["Acknowledge their need", "Be honest but brief about your reason", "Offer another way to help"],
      sampleAnswer: "I'd love to help, but I'm completely wiped out this weekend — I really need to recharge. How about I bring you dinner on Monday instead? Moving day food!"
    },
    relatedWords: ["decline", "unfortunately", "bandwidth", "pass", "recharge", "alternative"]
  },
  {
    id: 6,
    category: "Social",
    emoji: "😤",
    situation: "Expressing frustration without being rude",
    context: "Something went wrong — a late delivery, a mistake, a broken promise. You want to express it, not explode.",
    baseExpression: "I'm angry.",
    baseArabic: "أنا زعلان.",
    alternatives: [
      { expression: "I'm not happy about this.", tone: "direct", whenToUse: "Clear but controlled", example: "I'm not happy about this. We agreed on a different timeline." },
      { expression: "This is really frustrating.", tone: "polite", whenToUse: "When you want to express emotion without attacking", example: "This is really frustrating. I've been waiting for a response for three days." },
      { expression: "I expected better.", tone: "direct", whenToUse: "When standards weren't met", example: "I expected better from your team. This isn't the quality we discussed." },
      { expression: "I'm disappointed that...", tone: "polite", whenToUse: "When a promise was broken", example: "I'm disappointed that the report wasn't submitted on time." },
      { expression: "This isn't what I signed up for.", tone: "casual", whenToUse: "When reality doesn't match expectations", example: "This isn't what I signed up for. The job description was very different." },
      { expression: "I need to talk to you about something that's been bothering me.", tone: "polite", whenToUse: "Opening a difficult conversation", example: "I need to talk to you about something that's been bothering me. Can we grab coffee?" },
    ],
    movieExample: {
      movie: "The Pursuit of Happyness",
      scene: "Chris confronts the taxi driver",
      dialogue: ["Chris: Hey! Hey! Hey! Don't you ever take my son away from me again.", "Driver: Hey, I was just doing my job.", "Chris: You got a problem with your meter? You got a problem with your meter?"],
      note: "Chris escalates because his child is involved. In daily life, 'I'm frustrated because...' works better than yelling."
    },
    practice: {
      prompt: "Your food delivery is 45 minutes late and cold. Call the restaurant and express your frustration professionally.",
      hints: ["State the facts calmly", "Explain the impact", "Ask for a fair solution"],
      sampleAnswer: "Hi, I ordered an hour ago and my food just arrived cold. I'm frustrated because I paid for a hot meal and waited much longer than expected. I'd appreciate a replacement or a refund, please."
    },
    relatedWords: ["frustrated", "disappointed", "expected", "bothering", "unacceptable", "unfortunately"]
  },
  {
    id: 7,
    category: "Social",
    emoji: "🎉",
    situation: "Reacting to good news genuinely",
    context: "Someone tells you great news. 'Congratulations' is fine, but you can do so much better.",
    baseExpression: "Congratulations!",
    baseArabic: "مبروك!",
    alternatives: [
      { expression: "That's amazing! I'm so happy for you!", tone: "friendly", whenToUse: "Close friends and family", example: "That's amazing! I'm so happy for you! You worked so hard for this." },
      { expression: "You deserve it!", tone: "casual", whenToUse: "When someone achieved something through effort", example: "You deserve it! All those late nights finally paid off." },
      { expression: "What fantastic news!", tone: "polite", whenToUse: "Professional or less close relationships", example: "What fantastic news! I'm thrilled to hear about your promotion." },
      { expression: "I knew you could do it!", tone: "friendly", whenToUse: "When you believed in them", example: "I knew you could do it! I never doubted you for a second." },
      { expression: "This calls for a celebration!", tone: "casual", whenToUse: "When you want to make plans", example: "This calls for a celebration! Drinks on me tonight?" },
      { expression: "I'm thrilled to hear that.", tone: "formal", whenToUse: "Professional settings", example: "I'm thrilled to hear that. Your hard work has truly paid off." },
    ],
    movieExample: {
      movie: "Legally Blonde",
      scene: "Elle celebrates with her friends",
      dialogue: ["Elle: Oh my God!", "Friend: What?", "Elle: I got in! I got into Harvard!", "Friend: Oh my God! That's amazing!"],
      note: "Genuine excitement is contagious. Adding specific details ('I know you worked hard') makes it more meaningful."
    },
    practice: {
      prompt: "Your best friend just got engaged. Send them a voice message (or write it) reacting with genuine excitement.",
      hints: ["Use their name", "Mention something specific about their relationship", "Offer to help with wedding planning"],
      sampleAnswer: "OH MY GOD, SARAH! I'm literally screaming! I knew Alex was going to propose — the way they look at you! I'm so happy for you both. I'm already planning the bachelorette party in my head. Call me immediately!"
    },
    relatedWords: ["thrilled", "deserve", "celebration", "proud", "fantastic", "incredible"]
  },
  {
    id: 8,
    category: "Work",
    emoji: "🤝",
    situation: "Introducing yourself in a meeting",
    context: "New team, new client, or new project. First impressions matter.",
    baseExpression: "My name is... I work as...",
    baseArabic: "اسمي... أنا بشتغل...",
    alternatives: [
      { expression: "I'll kick things off with a quick intro.", tone: "casual", whenToUse: "Leading a meeting or workshop", example: "I'll kick things off with a quick intro. I'm the new UX designer on this project." },
      { expression: "For those who don't know me yet...", tone: "friendly", whenToUse: "When some people already know you", example: "For those who don't know me yet, I'm the one who sends way too many Slack messages." },
      { expression: "I lead the [team] here at [company].", tone: "professional", whenToUse: "Senior roles", example: "I lead the marketing team here at BrightTech. I've been with the company for three years." },
      { expression: "I'm the person behind [specific work].", tone: "casual", whenToUse: "When your work speaks for you", example: "I'm the person behind last quarter's campaign. Happy to finally put a face to the emails." },
      { expression: "I joined [company] to [mission].", tone: "professional", whenToUse: "When you want to share your purpose", example: "I joined BrightTech to help build products that actually help people." },
      { expression: "Feel free to interrupt me anytime.", tone: "friendly", whenToUse: "When presenting or leading", example: "Feel free to interrupt me anytime. I love questions — they make me think harder." },
    ],
    movieExample: {
      movie: "The Social Network",
      scene: "Sean Parker introduces himself",
      dialogue: ["Sean: Sean Parker. Founded Napster. At 19, I changed the music industry. At 25, I'm going to change the world.", "Mark: He's not a member of the club.", "Sean: No, but I know a club you should join."],
      note: "Sean's intro is bold and memorable. In real life, you don't need to be that dramatic — just be specific about what you do."
    },
    practice: {
      prompt: "You're joining a new project team with 8 people. Introduce yourself in 3 sentences that make people remember you.",
      hints: ["Say your name and role", "Add one interesting personal detail", "End with openness to collaborate"],
      sampleAnswer: "Hi everyone, I'm Ahmed, the new frontend developer. When I'm not coding, I'm probably trying to perfect my homemade pizza recipe — still a work in progress. I'm excited to learn from all of you, so please share your best practices with me!"
    },
    relatedWords: ["kick off", "lead", "join", "collaborate", "background", "expertise"]
  },
  {
    id: 9,
    category: "Social",
    emoji: "🚕",
    situation: "Making small talk with a stranger",
    context: "Taxi, elevator, waiting room, queue. Awkward silence? Not anymore.",
    baseExpression: "Nice weather today.",
    baseArabic: "الجو حلو النهارده.",
    alternatives: [
      { expression: "Is it always this busy here?", tone: "casual", whenToUse: "Observing the environment", example: "Is it always this busy here? I just moved to the neighborhood." },
      { expression: "What brings you here?", tone: "friendly", whenToUse: "Events, conferences, social gatherings", example: "What brings you here? I'm here for the design workshop." },
      { expression: "How's your day going so far?", tone: "friendly", whenToUse: "Service interactions or brief encounters", example: "How's your day going so far? I bet you've seen some interesting characters today." },
      { expression: "I love your [item]! Where did you get it?", tone: "casual", whenToUse: "When you genuinely like something they're wearing/holding", example: "I love your bag! Where did you get it? I've been looking for something similar." },
      { expression: "This [place/event] is great, isn't it?", tone: "friendly", whenToUse: "Shared experience", example: "This concert is amazing, isn't it? I've been waiting months for this!" },
      { expression: "Do you come here often?", tone: "casual", whenToUse: "Casual social settings (can be flirty or friendly)", example: "Do you come here often? I'm trying to find my new regular spot." },
    ],
    movieExample: {
      movie: "Before Sunrise",
      scene: "Jesse and Céline meet on a train",
      dialogue: ["Jesse: You know, I was thinking about that question you asked me. About why people don't talk on trains.", "Céline: Yeah?", "Jesse: I think it's because they don't want to say something stupid."],
      note: "The best small talk starts with an observation or question about the shared moment. Be curious, not rehearsed."
    },
    practice: {
      prompt: "You're stuck in an elevator with a neighbor for 2 minutes. Start a conversation that might lead to an actual friendship.",
      hints: ["Use the shared space as a starter", "Ask something that requires more than yes/no", "Follow up with genuine interest"],
      sampleAnswer: "Hey, I think we're neighbors! I'm in 4B. I keep seeing you with the cutest dog — what's their name? I've been thinking about getting one but I'm worried about the apartment size."
    },
    relatedWords: ["awkward", "observation", "genuine", "curious", "shared", "neighborhood"]
  },
  {
    id: 10,
    category: "Work",
    emoji: "📞",
    situation: "Making a phone call confidently",
    context: "Calling a company, a doctor, a client. Phone anxiety is real — let's fix it.",
    baseExpression: "Hello, I want to...",
    baseArabic: "ألو، أنا عايز...",
    alternatives: [
      { expression: "Hi, I'm calling about...", tone: "direct", whenToUse: "Getting straight to the point", example: "Hi, I'm calling about the apartment listing on your website. Is it still available?" },
      { expression: "Could you put me through to [person/department]?", tone: "polite", whenToUse: "When you need to be transferred", example: "Could you put me through to the billing department, please?" },
      { expression: "I'm returning a missed call from this number.", tone: "casual", whenToUse: "When they called you first", example: "I'm returning a missed call from this number. Who am I speaking with?" },
      { expression: "I was wondering if you could help me with...", tone: "polite", whenToUse: "When asking for assistance", example: "I was wondering if you could help me with rescheduling my appointment." },
      { expression: "Let me know if I'm calling at a bad time.", tone: "friendly", whenToUse: "When you're unsure about timing", example: "Let me know if I'm calling at a bad time. I can call back later if needed." },
      { expression: "I'll keep this brief.", tone: "professional", whenToUse: "When you respect their time", example: "I'll keep this brief. I just need two minutes of your time to confirm the delivery address." },
    ],
    movieExample: {
      movie: "The Wolf of Wall Street",
      scene: "Jordan Belfort's cold calls",
      dialogue: ["Jordan: Hello, John. How are you doing today?", "John: Who is this?", "Jordan: My name is Jordan Belfort. I'm the founder of Stratton Oakmont."],
      note: "Jordan's confidence is extreme, but the structure is solid: greeting → name → purpose. You don't need to be aggressive — just clear."
    },
    practice: {
      prompt: "You need to call your bank because there's a strange charge on your card. Make the call confidently.",
      hints: ["Have your account number ready", "State the problem clearly and calmly", "Ask specific questions about next steps"],
      sampleAnswer: "Hi, this is [Name]. I'm calling because I noticed a charge of $200 on my card from a merchant I don't recognize. The transaction date was May 20th. Can you help me dispute this and check if my card is compromised?"
    },
    relatedWords: ["transfer", "available", "returning", "confirm", "dispute", "compromised"]
  },
  {
    id: 11,
    category: "Social",
    emoji: "🍽️",
    situation: "At a restaurant — ordering, complaining, complimenting",
    context: "Dining out should be enjoyable. Know how to handle every part of it.",
    baseExpression: "I want this food.",
    baseArabic: "أنا عايز الأكل ده.",
    alternatives: [
      { expression: "Could we get a table for two?", tone: "polite", whenToUse: "Arriving without a reservation", example: "Could we get a table for two, please? We don't have a reservation." },
      { expression: "What do you recommend?", tone: "friendly", whenToUse: "When you're open to suggestions", example: "What do you recommend? I'm in the mood for seafood but I'm not sure what to choose." },
      { expression: "I'm allergic to [item]. Could you make sure it's not in my dish?", tone: "direct", whenToUse: "Health concerns", example: "I'm allergic to nuts. Could you make sure there's no cross-contamination?" },
      { expression: "This is delicious! Please pass my compliments to the chef.", tone: "polite", whenToUse: "When food is exceptional", example: "This is delicious! Please pass my compliments to the chef. The seasoning is perfect." },
      { expression: "I'm afraid this isn't what I ordered.", tone: "polite", whenToUse: "Wrong order", example: "I'm afraid this isn't what I ordered. I asked for the pasta without cream." },
      { expression: "Could we have the check, please?", tone: "polite", whenToUse: "Asking for the bill", example: "Could we have the check, please? And could you split it?" },
    ],
    movieExample: {
      movie: "When Harry Met Sally",
      scene: "Sally's complicated order",
      dialogue: ["Sally: I'd like the chef salad, please, with the oil and vinegar on the side. And the apple pie a la mode. But I'd like the pie heated. And I don't want the ice cream on top, I want it on the side.", "Harry: Women are insane."],
      note: "Sally's order is extreme but clear. Being specific is good — just don't be unreasonable. 'On the side' and 'without' are your best friends."
    },
    practice: {
      prompt: "You're at a fancy restaurant. Order a steak medium-rare, ask for the sauce on the side, and request a wine recommendation.",
      hints: ["Be specific about cooking preference", "Use 'on the side' for modifications", "Ask the server's opinion — it builds rapport"],
      sampleAnswer: "I'd like the ribeye, medium-rare, please. Could I get the peppercorn sauce on the side? And what wine would you pair with this? I usually prefer red but I'm open to suggestions."
    },
    relatedWords: ["recommendation", "allergic", "compliments", "split", "reservation", "medium-rare"]
  },
  {
    id: 12,
    category: "Social",
    emoji: "🛍️",
    situation: "Shopping — asking, comparing, negotiating",
    context: "Clothes, electronics, anything. Don't just point — communicate.",
    baseExpression: "How much is this?",
    baseArabic: "ده بكام؟",
    alternatives: [
      { expression: "Do you have this in a [size/color]?", tone: "polite", whenToUse: "When the displayed item isn't quite right", example: "Do you have this in a medium? The large is a bit loose on me." },
      { expression: "Is this the final price or is there a discount?", tone: "direct", whenToUse: "When you want to negotiate", example: "Is this the final price? I'm buying two items — is there a bundle discount?" },
      { expression: "I'm just browsing, thanks.", tone: "casual", whenToUse: "When staff is pushy", example: "I'm just browsing, thanks. I'll let you know if I need help." },
      { expression: "Could you hold this for me? I'll be back in 10 minutes.", tone: "polite", whenToUse: "When you need to think or compare", example: "Could you hold this for me? I want to check one more store before deciding." },
      { expression: "What's your return policy?", tone: "direct", whenToUse: "Before buying something expensive", example: "What's your return policy? I want to make sure I can exchange it if it doesn't fit." },
      { expression: "I'll take it!", tone: "casual", whenToUse: "When you've decided", example: "I'll take it! Can you gift-wrap it? It's for my sister's birthday." },
    ],
    movieExample: {
      movie: "Pretty Woman",
      scene: "Vivian goes shopping",
      dialogue: ["Vivian: I was in here yesterday. You wouldn't wait on me.", "Shop assistant: Oh, you work on commission, right?", "Vivian: Big mistake. Big. Huge."],
      note: "Vivian's comeback is iconic, but in real life, 'I'd like to see what else you have' works better than burning bridges."
    },
    practice: {
      prompt: "You're buying a laptop. Ask about specs, compare two models, and negotiate the price or ask for free accessories.",
      hints: ["Ask specific tech questions (RAM, battery, storage)", "Compare directly: 'What's the difference between X and Y?'", "Ask for value-adds if price is fixed"],
      sampleAnswer: "What's the difference between this model and the Pro version? I need something with at least 16GB RAM for video editing. Also, is the price negotiable? If not, could you throw in a laptop bag or extended warranty?"
    },
    relatedWords: ["browsing", "negotiate", "discount", "return policy", "gift-wrap", "bundle"]
  },
  {
    id: 13,
    category: "Work",
    emoji: "💡",
    situation: "Sharing your opinion in a discussion",
    context: "Meeting, class, or group chat. Your voice matters — express it.",
    baseExpression: "I think...",
    baseArabic: "أنا شايف...",
    alternatives: [
      { expression: "From my perspective...", tone: "professional", whenToUse: "When you want to sound objective", example: "From my perspective, the timeline is too aggressive. We might need another week." },
      { expression: "If I may add...", tone: "polite", whenToUse: "When jumping into an ongoing conversation", example: "If I may add, we should also consider the user experience before finalizing the design." },
      { expression: "I see it differently.", tone: "direct", whenToUse: "When respectfully disagreeing", example: "I see it differently. I think investing in marketing now will pay off more than cutting costs." },
      { expression: "Here's what I'm thinking...", tone: "casual", whenToUse: "Brainstorming sessions", example: "Here's what I'm thinking — what if we flip the entire approach and start with the customer journey?" },
      { expression: "To play devil's advocate...", tone: "professional", whenToUse: "When challenging an idea to strengthen it", example: "To play devil's advocate — what if this feature actually confuses users instead of helping them?" },
      { expression: "I'm leaning towards...", tone: "friendly", whenToUse: "When you have a preference but aren't 100% sure", example: "I'm leaning towards option B, but I'd love to hear what everyone else thinks." },
    ],
    movieExample: {
      movie: "12 Angry Men",
      scene: "Juror 8 challenges the group",
      dialogue: ["Juror 8: I just want to talk.", "Juror 3: What's there to talk about?", "Juror 8: I don't know. I just... I just want to talk for a while. Look, this boy's been kicked around all his life."],
      note: "Juror 8 doesn't attack — he invites. 'I just want to talk' disarms opposition. In debates, curiosity beats confrontation."
    },
    practice: {
      prompt: "Your team wants to launch a product in 2 weeks. You think it needs more testing. Express your concern without sounding negative.",
      hints: ["Acknowledge the team's enthusiasm first", "Frame it as risk management, not criticism", "Suggest a compromise"],
      sampleAnswer: "I love the energy around this launch — it's exciting. From a quality perspective, I'm worried that 2 weeks might not give us enough time to catch critical bugs. What if we do a soft launch with 50 users first? That way we launch on time but with a safety net."
    },
    relatedWords: ["perspective", "devil's advocate", "leaning", "objective", "compromise", "brainstorming"]
  },
  {
    id: 14,
    category: "Social",
    emoji: "🎬",
    situation: "Talking about movies, shows, or books",
    context: "Casual conversation. Everyone watches something — make your opinion interesting.",
    baseExpression: "I liked it.",
    baseArabic: "عجبني.",
    alternatives: [
      { expression: "It kept me on the edge of my seat.", tone: "casual", whenToUse: "Thrilling content", example: "It kept me on the edge of my seat. I literally couldn't look away." },
      { expression: "The character development was incredible.", tone: "professional", whenToUse: "When discussing quality storytelling", example: "The character development was incredible. You could see the transformation in every scene." },
      { expression: "I binge-watched the whole season in one night.", tone: "casual", whenToUse: "When something is addictive", example: "I binge-watched the whole season in one night. That's how good it was." },
      { expression: "It didn't live up to the hype for me.", tone: "direct", whenToUse: "When expectations weren't met", example: "It didn't live up to the hype for me. The trailer was better than the movie." },
      { expression: "I appreciated how they handled [topic].", tone: "polite", whenToUse: "When discussing sensitive themes", example: "I appreciated how they handled grief. It felt real, not forced." },
      { expression: "I'd recommend it to anyone who...", tone: "friendly", whenToUse: "When recommending with context", example: "I'd recommend it to anyone who loves mind-bending plots. It's not for casual viewers." },
    ],
    movieExample: {
      movie: "The Office (US)",
      scene: "Michael reviews a movie",
      dialogue: ["Michael: I watched The Devil Wears Prada. It was... okay.", "Pam: Just okay?", "Michael: It was great. I loved it. Meryl Streep is a goddess."],
      note: "Michael downplays then gushes. In real life, being specific about WHY you liked something is more interesting than just saying 'it was good.'"
    },
    practice: {
      prompt: "Your friend asks about a series you just finished. Give a recommendation that makes them want to watch it tonight.",
      hints: ["Start with a hook — one sentence that captures the vibe", "Mention one specific thing (plot twist, acting, cinematography)", "Tell them who it's perfect for"],
      sampleAnswer: "You need to watch 'Dark' immediately. It's a German sci-fi thriller about time travel, but it's really about family secrets. The plot twists are insane — I had to pause and just stare at the wall. Perfect for you because you love stuff that makes you think."
    },
    relatedWords: ["binge-watch", "character development", "hype", "recommend", "cinematography", "plot twist"]
  },
  {
    id: 15,
    category: "Work",
    emoji: "⏰",
    situation: "Apologizing for being late",
    context: "Life happens. How you handle it shows your professionalism.",
    baseExpression: "Sorry I'm late.",
    baseArabic: "آسف على التأخير.",
    alternatives: [
      { expression: "I apologize for the delay. Here's what happened...", tone: "formal", whenToUse: "Professional settings with explanation", example: "I apologize for the delay. There was an accident on the highway that blocked traffic for 30 minutes." },
      { expression: "Thanks for waiting. I got held up by...", tone: "friendly", whenToUse: "Casual or semi-formal", example: "Thanks for waiting. I got held up by a last-minute call that I couldn't ignore." },
      { expression: "I owe you an apology for being late.", tone: "polite", whenToUse: "When you really messed up", example: "I owe you an apology for being late. I completely misjudged the traffic." },
      { expression: "I won't let this happen again.", tone: "direct", whenToUse: "When you want to show accountability", example: "I won't let this happen again. I've set three alarms and I'm leaving 20 minutes earlier from now on." },
      { expression: "Can we reschedule? Something urgent came up.", tone: "polite", whenToUse: "When you're going to be very late", example: "Can we reschedule? Something urgent came up with a client and I need to handle it immediately." },
      { expression: "I know your time is valuable. I'll make this quick.", tone: "professional", whenToUse: "When you arrive late but need to proceed", example: "I know your time is valuable. I'll make this quick and we can follow up by email if we run out of time." },
    ],
    movieExample: {
      movie: "The Intern",
      scene: "Ben arrives late but handles it gracefully",
      dialogue: ["Ben: I'm sorry I'm late. The subway had delays.", "Jules: It's fine. You're the intern.", "Ben: Still, I respect your time. I'll stay late to make up for it."],
      note: "Ben apologizes briefly, then offers a solution. 'I'll stay late' turns a negative into a positive. Action beats apology."
    },
    practice: {
      prompt: "You're 20 minutes late to an important client meeting because of a family emergency. Apologize professionally and regain control.",
      hints: ["Apologize once, sincerely", "Brief explanation (don't overshare)", "Pivot immediately to the meeting content"],
      sampleAnswer: "I sincerely apologize for being late. I had a family emergency that required immediate attention. I appreciate your patience. Let's dive in — I want to make sure we cover everything you need in the time we have left."
    },
    relatedWords: ["delay", "held up", "accountability", "reschedule", "urgent", "pivot"]
  },
  {
    id: 16,
    category: "Social",
    emoji: "🤒",
    situation: "Talking about health — doctor, pharmacy, calling in sick",
    context: "You need to describe symptoms, ask questions, or explain why you can't work.",
    baseExpression: "I am sick.",
    baseArabic: "أنا مريض.",
    alternatives: [
      { expression: "I'm not feeling well today.", tone: "polite", whenToUse: "Calling in sick", example: "I'm not feeling well today. I think I need to take the day off to recover." },
      { expression: "I've been experiencing [symptom] since [time].", tone: "direct", whenToUse: "Describing symptoms to a doctor", example: "I've been experiencing chest pain since yesterday evening. It gets worse when I breathe deeply." },
      { expression: "Is this medication safe to take with [other medication]?", tone: "polite", whenToUse: "Pharmacy questions", example: "Is this safe to take with my blood pressure medication?" },
      { expression: "I'd like a second opinion.", tone: "direct", whenToUse: "When you're unsure about a diagnosis", example: "I'd like a second opinion. This treatment plan doesn't feel right for my symptoms." },
      { expression: "How long should I expect to feel like this?", tone: "polite", whenToUse: "When recovering", example: "How long should I expect to feel like this? I have an important event next week." },
      { expression: "I need to take a sick day.", tone: "casual", whenToUse: "Informing your manager", example: "I need to take a sick day. I'll check my emails in the afternoon if I'm feeling better." },
    ],
    movieExample: {
      movie: "Grey's Anatomy",
      scene: "Patient describes symptoms",
      dialogue: ["Patient: It started as a dull ache. Now it's sharp, like someone's stabbing me.", "Doctor: When did it change?", "Patient: About two hours ago. After I ate."],
      note: "Specific descriptions ('dull ache' vs 'sharp pain') help doctors diagnose. Use sensory words: throbbing, burning, stabbing, dull."
    },
    practice: {
      prompt: "You have a terrible headache and need to go to the pharmacy. Ask for the right medication and explain your symptoms clearly.",
      hints: ["Describe the pain type (throbbing, sharp, dull)", "Mention duration and triggers", "Ask about side effects and dosage"],
      sampleAnswer: "Hi, I have a throbbing headache that's been going on for 6 hours. It's worse when I move around. I think it's a migraine — I get them sometimes. What do you recommend? And is it safe to take with food? I haven't eaten yet."
    },
    relatedWords: ["symptoms", "throbbing", "dull", "sharp", "diagnosis", "dosage"]
  },
  {
    id: 17,
    category: "Social",
    emoji: "✈️",
    situation: "Travel — airport, hotel, asking for directions",
    context: "Exploring a new place. Be confident even when you're lost.",
    baseExpression: "Where is...?",
    baseArabic: "فين...؟",
    alternatives: [
      { expression: "Could you point me toward...?", tone: "polite", whenToUse: "Asking for directions", example: "Could you point me toward the nearest subway station?" },
      { expression: "I'd like to check in, please.", tone: "polite", whenToUse: "Hotel arrival", example: "I'd like to check in, please. I have a reservation under the name Smith." },
      { expression: "Is there a [facility] nearby?", tone: "friendly", whenToUse: "Finding amenities", example: "Is there a pharmacy nearby? I need to pick up a prescription." },
      { expression: "My flight has been delayed/cancelled. What are my options?", tone: "direct", whenToUse: "Airport problems", example: "My flight has been cancelled. What are my options for rebooking?" },
      { expression: "I'd like to upgrade my room, if possible.", tone: "polite", whenToUse: "Hotel requests", example: "I'd like to upgrade my room, if possible. I'm celebrating my anniversary." },
      { expression: "Could you recommend a local [restaurant/attraction]?", tone: "friendly", whenToUse: "Getting local tips", example: "Could you recommend a local restaurant? I want authentic food, not tourist traps." },
    ],
    movieExample: {
      movie: "Lost in Translation",
      scene: "Bob at the hotel",
      dialogue: ["Bob: I'd like a club sandwich.", "Staff: Club sandwich?", "Bob: And an American coffee.", "Staff: American coffee?", "Bob: Yeah."],
      note: "Bob keeps it simple because of the language barrier. When traveling, simple + polite + patient = survival."
    },
    practice: {
      prompt: "You just landed in a new city. Ask the hotel concierge for dinner recommendations and how to get there.",
      hints: ["Specify what you're in the mood for", "Ask about distance and transport", "Request a reservation if needed"],
      sampleAnswer: "Hi! I'm looking for a great dinner spot — preferably local cuisine, not too touristy. Something within walking distance or a short taxi ride. Could you recommend a place and maybe call ahead for a reservation? It's for two people around 8pm."
    },
    relatedWords: ["check in", "rebooking", "upgrade", "nearby", "recommendation", "prescription"]
  },
  {
    id: 18,
    category: "Work",
    emoji: "🎯",
    situation: "Asking for a raise or promotion",
    context: "You know your worth. Time to communicate it.",
    baseExpression: "I want more money.",
    baseArabic: "أنا عايز فلوس أكتر.",
    alternatives: [
      { expression: "I'd like to discuss my compensation.", tone: "professional", whenToUse: "Opening the conversation", example: "I'd like to discuss my compensation. I've taken on significant new responsibilities this year." },
      { expression: "Based on my contributions, I believe an adjustment is warranted.", tone: "formal", whenToUse: "When you have data to back it up", example: "Based on my contributions — increasing sales by 30% — I believe a salary adjustment is warranted." },
      { expression: "What would it take for me to reach the next level?", tone: "polite", whenToUse: "When asking about growth path", example: "What would it take for me to reach the next level? I want to understand the gap." },
      { expression: "I've been offered another position, but I'd prefer to stay here.", tone: "direct", whenToUse: "When you have leverage", example: "I've been offered another position, but I'd prefer to stay here. Can we discuss matching the offer?" },
      { expression: "I want to grow with this company.", tone: "friendly", whenToUse: "When framing it as mutual benefit", example: "I want to grow with this company. An investment in my development benefits us both." },
      { expression: "Could we schedule a time to talk about my career progression?", tone: "polite", whenToUse: "Setting up the conversation", example: "Could we schedule 30 minutes this week to talk about my career progression?" },
    ],
    movieExample: {
      movie: "The Devil Wears Prada",
      scene: "Andy asks for better opportunities",
      dialogue: ["Andy: I don't know what else I could do. If there's something I'm doing wrong, I'd like to hear it.", "Miranda: You want to know what you're doing wrong?", "Andy: Yes.", "Miranda: You don't take risks. You don't push boundaries."],
      note: "Andy's approach is vulnerable but strong. Asking 'what am I doing wrong?' shows growth mindset. Combine it with 'here's what I've done right.'"
    },
    practice: {
      prompt: "You've been at your company 2 years, exceeded all targets, and trained 3 new hires. Ask for a raise.",
      hints: ["Lead with achievements (numbers if possible)", "Research market rates", "Ask for a specific number or range"],
      sampleAnswer: "I've been reflecting on my growth here. In the past year, I exceeded my sales target by 40% and trained three new team members who are now fully independent. Based on market rates for this role, I'd like to discuss adjusting my salary to $X. I'm committed to continuing this momentum."
    },
    relatedWords: ["compensation", "adjustment", "contributions", "leverage", "progression", "momentum"]
  },
  {
    id: 19,
    category: "Social",
    emoji: "🎮",
    situation: "Making plans with friends",
    context: "Coordinating schedules, choosing activities, handling cancellations.",
    baseExpression: "Let's go out.",
    baseArabic: "يلا نخرج.",
    alternatives: [
      { expression: "Are you free [day]? I was thinking we could...", tone: "friendly", whenToUse: "Initiating plans", example: "Are you free Saturday? I was thinking we could check out that new art exhibition." },
      { expression: "I'm up for anything. What are you in the mood for?", tone: "casual", whenToUse: "When you're flexible", example: "I'm up for anything. What are you in the mood for? Food, movie, or just walking around?" },
      { expression: "I need to rain check — something came up.", tone: "casual", whenToUse: "Cancelling last minute", example: "I need to rain check — something came up with my family. Can we do next weekend instead?" },
      { expression: "Let's play it by ear.", tone: "casual", whenToUse: "When you don't want to commit firmly", example: "Let's play it by ear. If the weather's good, we'll go to the park. If not, movie marathon at my place." },
      { expression: "I'm down for whatever the group wants.", tone: "friendly", whenToUse: "Group decisions", example: "I'm down for whatever the group wants. Just tell me where and when." },
      { expression: "Shall we make a reservation?", tone: "polite", whenToUse: "When planning something that needs booking", example: "Shall we make a reservation? That restaurant gets packed on Fridays." },
    ],
    movieExample: {
      movie: "How I Met Your Mother",
      scene: "The gang plans their night",
      dialogue: ["Barney: Suit up! We're going out tonight!", "Ted: It's Tuesday.", "Barney: Exactly! No lines, no crowds, no excuses."],
      note: "Barney's enthusiasm is contagious. When making plans, energy matters. 'I've been dying to try this place' beats 'wanna go somewhere?'"
    },
    practice: {
      prompt: "You want to organize a group dinner for 5 friends. Coordinate the plan in a group chat.",
      hints: ["Suggest 2-3 options (restaurant + backup)", "Ask about dietary restrictions", "Set a deadline for confirming"],
      sampleAnswer: "Hey everyone! Let's do dinner this Friday. I'm thinking Italian — either Marco's or Bella Vita. Any dietary restrictions I should know about? Please confirm by Wednesday so I can book a table. Can't wait to see you all!"
    },
    relatedWords: ["rain check", "play it by ear", "reservation", "dietary restrictions", "confirm", "flexible"]
  },
  {
    id: 20,
    category: "Social",
    emoji: "🔥",
    situation: "Handling a compliment — accepting it gracefully",
    context: "Someone praises you. Don't deflect — own it.",
    baseExpression: "No, no, I'm not that good.",
    baseArabic: "لا لا، مش كده.",
    alternatives: [
      { expression: "Thank you! That means a lot.", tone: "polite", whenToUse: "Standard, warm acceptance", example: "Thank you! That means a lot coming from you." },
      { expression: "I really appreciate you saying that.", tone: "friendly", whenToUse: "When the compliment is meaningful", example: "I really appreciate you saying that. I've been working hard on it." },
      { expression: "I'm glad you noticed!", tone: "casual", whenToUse: "When you want to acknowledge their attention", example: "I'm glad you noticed! I was hoping the changes would be visible." },
      { expression: "It was a team effort, but thank you.", tone: "professional", whenToUse: "When you want to share credit", example: "It was a team effort, but thank you. Everyone really pulled together." },
      { expression: "That just made my day.", tone: "casual", whenToUse: "When you're genuinely touched", example: "That just made my day. I needed to hear that." },
      { expression: "I've been trying to improve, so that's great to hear.", tone: "polite", whenToUse: "When the compliment is about growth", example: "I've been trying to improve my public speaking, so that's great to hear." },
    ],
    movieExample: {
      movie: "The Devil Wears Prada",
      scene: "Nigel compliments Andy",
      dialogue: ["Nigel: You look great.", "Andy: Thanks. I had a lot of help.", "Nigel: You did. But you also listened. That's rare."],
      note: "Andy almost deflects ('I had a lot of help') but Nigel pushes her to accept. Practice: say 'thank you' first, then add context if you must."
    },
    practice: {
      prompt: "Your boss emails the whole team praising your presentation. Reply to the email accepting the compliment professionally.",
      hints: ["Thank them publicly", "Mention one specific thing you focused on", "Invite future collaboration"],
      sampleAnswer: "Thank you so much! I spent a lot of time refining the data visualization to make it clearer for everyone. I'm glad it resonated. Looking forward to presenting the next phase — and I'd love any feedback to keep improving."
    },
    relatedWords: ["appreciate", "noticed", "team effort", "made my day", "resonated", "feedback"]
  },

  {
    id: 21,
    category: "Work",
    emoji: "🎯",
    situation: "Pitching an idea to your team",
    context: "You have a new idea at work. You need to present it clearly and get people excited.",
    baseExpression: "I have an idea.",
    baseArabic: "عندي فكرة.",
    alternatives: [
      { expression: "Hear me out on this...", tone: "casual", whenToUse: "When you want attention before presenting", example: "Hear me out on this — what if we flipped the entire workflow?" },
      { expression: "I've been thinking about a different approach.", tone: "professional", whenToUse: "When suggesting a change to existing plans", example: "I've been thinking about a different approach to our onboarding process." },
      { expression: "What if we tried...?", tone: "friendly", whenToUse: "Soft suggestion in brainstorming", example: "What if we tried a subscription model instead of one-time payments?" },
      { expression: "I see an opportunity here.", tone: "professional", whenToUse: "When framing an idea as business potential", example: "I see an opportunity here to capture a market we’ve been ignoring." },
      { expression: "Picture this...", tone: "casual", whenToUse: "Storytelling-style pitch", example: "Picture this: a customer opens our app and everything they need is one tap away." },
      { expression: "The data suggests we should consider...", tone: "formal", whenToUse: "Data-driven proposal", example: "The data suggests we should consider expanding into the Asian market next quarter." },
    ],
    movieExample: {
      movie: "The Social Network",
      scene: "Mark pitches Facebook to Eduardo",
      dialogue: ["Mark: I need you.", "Eduardo: I'm here.", "Mark: No, I need you. I need the algorithm. I need the CFO. I need your father's lawyer."],
      note: "Mark's pitch is direct and personal. He doesn't explain the idea — he explains why HE needs the other person."
    },
    practice: {
      prompt: "You want to suggest your team switch to a 4-day work week. Pitch the idea to your manager with data and empathy.",
      hints: ["Start with the benefit to the company, not just employees", "Mention a trial period to reduce risk", "Address the concern about productivity directly"],
      sampleAnswer: "I've been researching productivity trends, and the data is compelling: companies with 4-day weeks report higher output and lower burnout. I'd love to propose a 3-month trial with clear KPIs. If it doesn't work, we revert — but if it does, we become a destination employer."
    },
    relatedWords: ["pitch", "approach", "opportunity", "trial", "KPI", "burnout"]
  },
  {
    id: 22,
    category: "Work",
    emoji: "📊",
    situation: "Presenting data without boring everyone",
    context: "You have numbers to share. You want people to actually listen and understand.",
    baseExpression: "The numbers show...",
    baseArabic: "الأرقام بتقول...",
    alternatives: [
      { expression: "Here's the story the data tells us...", tone: "professional", whenToUse: "When you want to narrative-frame data", example: "Here's the story the data tells us: our users love the product but hate the checkout process." },
      { expression: "The big picture is...", tone: "casual", whenToUse: "Summarizing complex data simply", example: "The big picture is we're growing 20% month-over-month but our churn is catching up." },
      { expression: "If you look at this trend...", tone: "professional", whenToUse: "Walking people through a chart", example: "If you look at this trend, you'll see engagement spikes every Thursday." },
      { expression: "What jumps out immediately is...", tone: "direct", whenToUse: "Highlighting a surprising finding", example: "What jumps out immediately is that 80% of our support tickets are about the same feature." },
      { expression: "To put this in perspective...", tone: "professional", whenToUse: "Making numbers relatable", example: "To put this in perspective, that's more users than the population of Iceland." },
      { expression: "The bottom line is...", tone: "direct", whenToUse: "When people want the conclusion, not the journey", example: "The bottom line is we need to invest in retention or all this growth is wasted." },
    ],
    movieExample: {
      movie: "Moneyball",
      scene: "Peter explains the data to scouts",
      dialogue: ["Peter: Your goal shouldn't be to buy players. Your goal should be to buy wins.", "Scout: Same thing.", "Peter: No. To buy wins, you buy runs. We need to change the way we think."],
      note: "Peter reframes the data. Instead of 'here are stats,' he says 'here's what the stats mean for our decisions.'"
    },
    practice: {
      prompt: "Your team meeting is in 5 minutes. You need to explain that sales dropped 15% last month but customer satisfaction is at an all-time high. Frame it positively but honestly.",
      hints: ["Lead with the positive to maintain morale", "Explain the 'why' behind the drop", "End with a clear action plan"],
      sampleAnswer: "I want to share some mixed but ultimately encouraging news. Our NPS score hit 72 — the highest ever. However, sales dropped 15% because our competitor launched a discount campaign. The good news? Our customers love us more than ever. Let's discuss a targeted promotion to win back the price-sensitive segment without devaluing our brand."
    },
    relatedWords: ["trend", "churn", "retention", "engagement", "perspective", "bottom line"]
  },
  {
    id: 23,
    category: "Social",
    emoji: "💔",
    situation: "Comforting someone who's upset",
    context: "A friend or colleague is going through something hard. You want to be there without saying the wrong thing.",
    baseExpression: "Don't be sad.",
    baseArabic: "متزعلش.",
    alternatives: [
      { expression: "I'm here for you. Whatever you need.", tone: "friendly", whenToUse: "When you want to offer support without pressure", example: "I'm here for you. Whatever you need — even if it's just sitting in silence." },
      { expression: "That sounds really hard. I'm sorry you're going through this.", tone: "polite", whenToUse: "When you want to validate their feelings", example: "That sounds really hard. I'm sorry you're going through this. You don't have to talk about it if you don't want to." },
      { expression: "I can't imagine how you feel, but I'm not going anywhere.", tone: "friendly", whenToUse: "When you haven't experienced the same thing", example: "I can't imagine how you feel, but I'm not going anywhere. I'll check in tomorrow too." },
      { expression: "Take all the time you need. I'll handle things here.", tone: "professional", whenToUse: "Work context when someone needs space", example: "Take all the time you need. I'll handle things here. Just let me know when you're ready to talk." },
      { expression: "You don't have to be strong right now.", tone: "friendly", whenToUse: "When someone is trying to hold it together", example: "You don't have to be strong right now. It's okay to fall apart — I'll be here when you pick up the pieces." },
      { expression: "Is there anything practical I can do?", tone: "polite", whenToUse: "When you want to help but don't know how", example: "Is there anything practical I can do? Pick up groceries, walk your dog, sit with you?" },
    ],
    movieExample: {
      movie: "Good Will Hunting",
      scene: "Sean tells Will 'It's not your fault'",
      dialogue: ["Sean: It's not your fault.", "Will: I know.", "Sean: It's not your fault.", "Will: I know.", "Sean: No. It's not your fault."],
      note: "Sean doesn't offer advice or try to fix anything. He just sits with Will's pain. Sometimes presence is the only answer."
    },
    practice: {
      prompt: "Your colleague just found out they didn't get the promotion they worked 2 years for. They're trying not to cry at their desk. What do you say?",
      hints: ["Don't say 'everything happens for a reason'", "Validate their effort — not just the outcome", "Offer a specific, low-pressure gesture"],
      sampleAnswer: "Hey. I heard about the promotion. I know how hard you worked for it, and I want you to know that effort mattered — even if the outcome didn't go your way. If you want to grab coffee and vent, I'm free at 3. If you want to be alone, I totally get that too."
    },
    relatedWords: ["validate", "presence", "support", "pressure", "effort", "outcome"]
  },
  {
    id: 24,
    category: "Social",
    emoji: "🎁",
    situation: "Receiving a gift you don't like",
    context: "Someone gave you something you hate. You need to be grateful without being fake.",
    baseExpression: "Thank you.",
    baseArabic: "شكرًا.",
    alternatives: [
      { expression: "You didn't have to! That's so thoughtful.", tone: "polite", whenToUse: "When you want to emphasize their effort", example: "You didn't have to! That's so thoughtful. I can tell you put real effort into this." },
      { expression: "I love that you remembered I like [related thing]!", tone: "friendly", whenToUse: "Pivoting to their thoughtfulness", example: "I love that you remembered I like art! This style is so unique." },
      { expression: "This is so unexpected — thank you for surprising me!", tone: "casual", whenToUse: "When the surprise is better than the gift", example: "This is so unexpected — thank you for surprising me! You really caught me off guard." },
      { expression: "I'll think of you every time I use this.", tone: "polite", whenToUse: "When you want to connect the gift to the giver", example: "I'll think of you every time I use this. That's the best part of any gift." },
      { expression: "You always know how to make me feel special.", tone: "friendly", whenToUse: "When the gesture matters more than the item", example: "You always know how to make me feel special. It's not about the gift — it's that you thought of me." },
      { expression: "Can I be honest? I'm not sure this is my style, but I absolutely love that you thought of me.", tone: "direct", whenToUse: "With very close friends who value honesty", example: "Can I be honest? I'm not sure this is my style, but I absolutely love that you thought of me. Want to exchange it together?" },
    ],
    movieExample: {
      movie: "The Office (US)",
      scene: "Michael gives Oscar a scarecrow",
      dialogue: ["Michael: It's a scarecrow!", "Oscar: Oh... wow.", "Michael: I know! Because you love crows!", "Oscar: I don't love crows."],
      note: "Oscar's 'Oh... wow' is the universal code for 'I hate this.' In real life, focus on the thought, not the item."
    },
    practice: {
      prompt: "Your aunt knitted you a sweater that's... not your style at all. She's watching you open it. React genuinely but kindly.",
      hints: ["Comment on the effort (hours of knitting)", "Find one detail you genuinely appreciate", "Connect it to her personality"],
      sampleAnswer: "Auntie, you made this yourself? I can't believe the detail in the stitching — you must have spent weeks on this. I love the color you chose; it's so you. I'm going to wear this on our next family dinner so everyone can see your work. Thank you."
    },
    relatedWords: ["thoughtful", "unexpected", "gesture", "effort", "honest", "appreciate"]
  },
  {
    id: 25,
    category: "Work",
    emoji: "🔥",
    situation: "Handling criticism gracefully",
    context: "Someone just critiqued your work. Your ego is bruised. Now what?",
    baseExpression: "You're wrong.",
    baseArabic: "إنت غلطان.",
    alternatives: [
      { expression: "That's fair. I hadn't considered that angle.", tone: "professional", whenToUse: "When the criticism has merit", example: "That's fair. I hadn't considered that angle. Let me revise the section." },
      { expression: "Help me understand — what would you have done differently?", tone: "polite", whenToUse: "When you want to learn from the feedback", example: "Help me understand — what would you have done differently? I want to learn from this." },
      { expression: "I appreciate you being direct. I needed to hear that.", tone: "professional", whenToUse: "When the criticism is harsh but true", example: "I appreciate you being direct. I needed to hear that. I'll fix it today." },
      { expression: "I see your point. Can I push back on one aspect?", tone: "polite", whenToUse: "When you agree partially but want to defend one part", example: "I see your point on the timeline. Can I push back on one aspect? The research phase actually can't be rushed." },
      { expression: "Ouch. But you're not wrong.", tone: "casual", whenToUse: "With close colleagues you trust", example: "Ouch. But you're not wrong. I was rushing and it shows. Thanks for calling it out." },
      { expression: "Let's find a solution together.", tone: "professional", whenToUse: "When you want to shift from blame to fix", example: "Let's find a solution together. The deadline is tight, so what's the fastest way to get this right?" },
    ],
    movieExample: {
      movie: "The Devil Wears Prada",
      scene: "Miranda critiques Andy's work",
      dialogue: ["Miranda: You have no style or sense of fashion.", "Andy: Well... I think that depends on—", "Miranda: No, no. That wasn't a question."],
      note: "Andy's instinct is to defend. Miranda shuts it down. In real life, 'Tell me more' beats 'But actually' every time."
    },
    practice: {
      prompt: "Your manager emails you saying your report 'lacks depth and seems rushed.' Reply professionally and show accountability.",
      hints: ["Don't defend or make excuses", "Acknowledge specifically what went wrong", "Propose a concrete fix with a timeline"],
      sampleAnswer: "Thank you for the honest feedback — you're right. I prioritized speed over depth, and the analysis suffered. I'll redo the competitive analysis section with more data points and send an updated version by Thursday EOD. Would you like me to schedule 15 minutes to walk through it once it's ready?"
    },
    relatedWords: ["feedback", "accountability", "revise", "push back", "angle", "merit"]
  },
  {
    id: 26,
    category: "Social",
    emoji: "🤷",
    situation: "Admitting you don't know something",
    context: "Someone asks you a question and you're clueless. Confidence is admitting ignorance.",
    baseExpression: "I don't know.",
    baseArabic: "مش عارف.",
    alternatives: [
      { expression: "I don't have the answer right now, but I'll find out.", tone: "professional", whenToUse: "When you want to show responsibility", example: "I don't have the answer right now, but I'll find out and get back to you by end of day." },
      { expression: "That's outside my expertise, but I know who to ask.", tone: "polite", whenToUse: "When you can redirect to an expert", example: "That's outside my expertise, but I know who to ask. Let me connect you with our data team." },
      { expression: "I'm actually not sure — what do you think?", tone: "friendly", whenToUse: "When you want to turn it into a conversation", example: "I'm actually not sure — what do you think? I value your perspective on this." },
      { expression: "I haven't looked into that yet. Let me do some research.", tone: "professional", whenToUse: "When you need time to learn", example: "I haven't looked into that yet. Let me do some research and circle back tomorrow." },
      { expression: "Good question. I wish I knew!", tone: "casual", whenToUse: "Social settings", example: "Good question. I wish I knew! The universe is full of mysteries." },
      { expression: "I used to think I knew, but now I'm not so sure.", tone: "polite", whenToUse: "When your previous understanding was challenged", example: "I used to think I knew, but now I'm not so sure. This new information complicates things." },
    ],
    movieExample: {
      movie: "The Big Short",
      scene: "Mark admits he doesn't understand",
      dialogue: ["Mark: I'm not sure I understand.", "Jared: That's because you're not a banker.", "Mark: No. It's because you're not explaining it clearly."],
      note: "Mark's 'I'm not sure I understand' is powerful because he follows up by demanding clarity. Not knowing + curiosity > pretending to know."
    },
    practice: {
      prompt: "In a meeting, your CEO asks you a technical question about blockchain — a topic you know nothing about. Everyone is looking at you.",
      hints: ["Don't fake knowledge — it always backfires", "Pivot to what you DO know", "Offer a concrete follow-up"],
      sampleAnswer: "I don't have deep expertise in blockchain implementation yet, but I understand the strategic implications for our supply chain. I'd like to bring in our tech lead to give you a detailed technical breakdown. Can I schedule that for tomorrow?"
    },
    relatedWords: ["expertise", "research", "clarity", "implications", "perspective", "accountability"]
  },
  {
    id: 27,
    category: "Work",
    emoji: "📝",
    situation: "Following up after a meeting",
    context: "The meeting ended. Now you need to send a follow-up that actually moves things forward.",
    baseExpression: "Thanks for the meeting.",
    baseArabic: "شكرًا على الاجتماع.",
    alternatives: [
      { expression: "As discussed, here are the next steps...", tone: "professional", whenToUse: "When you want to document action items", example: "As discussed, here are the next steps: I'll handle the vendor research, and you'll review the budget by Friday." },
      { expression: "Quick recap of what we decided...", tone: "casual", whenToUse: "Informal team follow-up", example: "Quick recap of what we decided: we're going with option B, launching in March, and need design mockups by next week." },
      { expression: "I wanted to circle back on [specific point]...", tone: "professional", whenToUse: "When one item needs more attention", example: "I wanted to circle back on the pricing discussion. I've run the numbers and we can offer a 10% discount without hurting margins." },
      { expression: "Does this align with what you had in mind?", tone: "polite", whenToUse: "When sharing notes for confirmation", example: "Does this align with what you had in mind? I want to make sure I captured everything correctly before we proceed." },
      { expression: "Let's keep the momentum going.", tone: "friendly", whenToUse: "When you want to energize the team", example: "Let's keep the momentum going. I've created a shared doc with all action items and owners. Let's crush this!" },
      { expression: "I'll send a calendar invite for our next check-in.", tone: "professional", whenToUse: "When scheduling the next meeting", example: "I'll send a calendar invite for our next check-in. In the meantime, please review the attached proposal." },
    ],
    movieExample: {
      movie: "The Intern",
      scene: "Ben sends a follow-up email",
      dialogue: ["Ben (voiceover): 'I know I'm old enough to be your father, but I'm also your intern. So I wanted to follow up on our conversation.'"],
      note: "Ben's follow-up is warm but purposeful. He references a specific conversation and proposes a next step."
    },
    practice: {
      prompt: "You just had a 45-minute brainstorming session with 4 people. Ideas were flying everywhere. Send a follow-up email that captures decisions and assigns owners.",
      hints: ["List decisions made (not just ideas discussed)", "Assign specific owners to each action item", "Set deadlines for every task"],
      sampleAnswer: "Hi team, great session today! Here's what we decided: (1) We'll pivot to the subscription model — Sarah to research competitors by Wednesday. (2) New landing page copy — Ahmed to draft by Friday. (3) Pricing strategy — I'll present options at Monday's standup. Please reply to confirm your deadlines work. Let's do this!"
    },
    relatedWords: ["recap", "momentum", "align", "check-in", "action items", "owners"]
  },
  {
    id: 28,
    category: "Social",
    emoji: "🎭",
    situation: "Telling a story that keeps people hooked",
    context: "You're at dinner or a party. You want to tell a story people actually want to hear.",
    baseExpression: "Something happened to me.",
    baseArabic: "حصلي حاجة.",
    alternatives: [
      { expression: "You won't believe what happened to me yesterday.", tone: "casual", whenToUse: "Opening with intrigue", example: "You won't believe what happened to me yesterday. I got on the wrong train and ended up in a completely different city." },
      { expression: "So there I was, standing in front of...", tone: "casual", whenToUse: "Setting a vivid scene", example: "So there I was, standing in front of 200 people, and my slide deck just... disappeared." },
      { expression: "The craziest part was...", tone: "casual", whenToUse: "Building to the climax", example: "The craziest part was when the taxi driver turned out to be my long-lost cousin." },
      { expression: "I thought I was doomed, but then...", tone: "casual", whenToUse: "Creating tension then release", example: "I thought I was doomed, but then this stranger stepped in and saved the entire presentation." },
      { expression: "And that's how I learned never to...", tone: "casual", whenToUse: "Ending with a lesson", example: "And that's how I learned never to trust autocorrect with important emails." },
      { expression: "The moral of the story? Always double-check.", tone: "friendly", whenToUse: "Wrapping up with a punchline", example: "The moral of the story? Always double-check the address before you send a cake to your ex." },
    ],
    movieExample: {
      movie: "Forrest Gump",
      scene: "Forrest tells his life story",
      dialogue: ["Forrest: My mama always said life was like a box of chocolates. You never know what you're gonna get.", "Stranger: I could tell that.", "Forrest: I'm not a smart man, but I know what love is."],
      note: "Forrest's stories are simple but specific. 'My mama always said' gives every story a frame. Find your frame."
    },
    practice: {
      prompt: "Tell a 60-second story about the worst job interview you ever had (real or imagined). Make it funny and relatable.",
      hints: ["Start in the middle of the action", "Use specific details (what you were wearing, what they said)", "End with what you learned"],
      sampleAnswer: "So there I was, 22 years old, wearing my dad's oversized suit, sitting across from a CEO who hadn't looked up from his phone in 5 minutes. I panicked and blurted out: 'I can type 100 words per minute!' He finally looked up and said, 'This is a swimming coach position.' And that's how I learned to always read the job description. Twice."
    },
    relatedWords: ["intrigue", "climax", "tension", "moral", "frame", "vivid"]
  },
  {
    id: 29,
    category: "Work",
    emoji: "🤝",
    situation: "Negotiating a deadline extension",
    context: "You can't deliver on time. You need more time without looking incompetent.",
    baseExpression: "I need more time.",
    baseArabic: "أنا محتاج وقت أكتر.",
    alternatives: [
      { expression: "To deliver the quality this deserves, I need [X] more days.", tone: "professional", whenToUse: "When you want to frame it as quality concern", example: "To deliver the quality this deserves, I need two more days for testing." },
      { expression: "Can we revisit the timeline? Here's what I'm facing...", tone: "polite", whenToUse: "When you want to explain the blocker", example: "Can we revisit the timeline? Here's what I'm facing: the API documentation is incomplete, and I don't want to guess." },
      { expression: "I want to be transparent — this is at risk.", tone: "direct", whenToUse: "When you need to flag a problem early", example: "I want to be transparent — this is at risk if we don't adjust the scope or extend by a week." },
      { expression: "What would you prioritize if we can't do everything?", tone: "polite", whenToUse: "When you want to renegotiate scope instead of time", example: "What would you prioritize if we can't do everything? I'd rather deliver three features perfectly than five features poorly." },
      { expression: "I underestimated this. Here's my revised estimate.", tone: "direct", whenToUse: "When you made a mistake and own it", example: "I underestimated this. Here's my revised estimate: 5 more days. I know that's not ideal, but it's honest." },
      { expression: "If we push the deadline, I can also add [extra value].", tone: "professional", whenToUse: "When you want to sweeten the deal", example: "If we push the deadline by 3 days, I can also add the analytics dashboard we discussed." },
    ],
    movieExample: {
      movie: "The Martian",
      scene: "Mark asks NASA for more time",
      dialogue: ["Mark: I need more time.", "NASA: You don't have it.", "Mark: Then I need more potatoes. And more duct tape. And more hope."],
      note: "Mark doesn't just ask — he explains what he needs and why. When negotiating, bring solutions, not just problems."
    },
    practice: {
      prompt: "Your client wants the website live in 3 days. You know it needs at least 8 days for quality. Negotiate.",
      hints: ["Acknowledge their urgency first", "Explain the specific risk of rushing", "Offer a phased launch as compromise"],
      sampleAnswer: "I completely understand the urgency — the product launch is critical. However, pushing live in 3 days means skipping QA, which puts us at risk of bugs on launch day. I'd recommend a soft launch: core features go live in 3 days, advanced features follow in 5. That way we hit your deadline without sacrificing quality. What do you think?"
    },
    relatedWords: ["timeline", "blocker", "scope", "prioritize", "underestimated", "phased"]
  },
  {
    id: 30,
    category: "Social",
    emoji: "🌟",
    situation: "Leaving a lasting impression at an event",
    context: "Networking event, party, or conference. You want people to remember you.",
    baseExpression: "Nice to meet you.",
    baseArabic: "تشرفت بمعرفتك.",
    alternatives: [
      { expression: "I really enjoyed our conversation about [topic]. Let's stay in touch!", tone: "friendly", whenToUse: "When you discussed something specific", example: "I really enjoyed our conversation about sustainable design. Let's stay in touch — I'd love to hear how your project develops." },
      { expression: "You gave me a lot to think about. Thank you for that.", tone: "polite", whenToUse: "When someone challenged your thinking", example: "You gave me a lot to think about. Thank you for that. I'll email you once I've processed it all." },
      { expression: "I'm going to follow up on that book you mentioned.", tone: "friendly", whenToUse: "When they recommended something", example: "I'm going to follow up on that book you mentioned. Let's compare notes in a month?" },
      { expression: "Let's find a reason to work together.", tone: "professional", whenToUse: "When you see business potential", example: "Let's find a reason to work together. Our companies are solving similar problems from different angles." },
      { expression: "You just made this event worth attending.", tone: "casual", whenToUse: "When the conversation was the highlight", example: "You just made this event worth attending. I was ready to leave an hour ago!" },
      { expression: "I don't say this often, but you're brilliant at what you do.", tone: "direct", whenToUse: "When you genuinely admire someone's work", example: "I don't say this often, but you're brilliant at what you do. The way you handled that Q&A was masterful." },
    ],
    movieExample: {
      movie: "The Pursuit of Happyness",
      scene: "Chris makes an impression at the interview",
      dialogue: ["Chris: I was arrested for traffic tickets.", "Interviewer: What?", "Chris: I ran. But I couldn't put the toothpaste back in the tube.", "Interviewer: (laughs) Chris, you're an interesting guy."],
      note: "Chris is honest, unexpected, and memorable. In networking, being 'interesting' beats being 'perfect.'"
    },
    practice: {
      prompt: "You just met a potential mentor at a conference. You have 2 minutes before they leave. Make yourself unforgettable.",
      hints: ["Reference something specific they said or wrote", "Share one bold opinion that aligns with their work", "Propose a low-commitment next step"],
      sampleAnswer: "Dr. Chen, I read your paper on neural networks in healthcare — it changed how I think about diagnostics. I actually disagree with one point: I think the patient data privacy issue is solvable with federated learning. I'd love to hear your thoughts over a 15-minute coffee next week. Would you be open to that?"
    },
    relatedWords: ["networking", "memorable", "follow up", "potential", "align", "masterful"]
  },
  {
    id: 31,
    category: "Work",
    emoji: "💻",
    situation: "Explaining a technical problem to non-technical people",
    context: "Your boss/client doesn't code. But they need to understand why the server crashed.",
    baseExpression: "It's broken.",
    baseArabic: "إنه بايظ.",
    alternatives: [
      { expression: "Think of it like a traffic jam...", tone: "friendly", whenToUse: "Using analogies", example: "Think of it like a traffic jam: too many requests tried to use the same road at once, and everything gridlocked." },
      { expression: "The short version is...", tone: "direct", whenToUse: "When they want the TL;DR", example: "The short version is: our database can't handle the user growth. We need to upgrade the infrastructure." },
      { expression: "Here's what happened, and here's what it means for you...", tone: "professional", whenToUse: "When you want to connect tech to business impact", example: "Here's what happened: the payment gateway timed out. Here's what it means for you: we lost about 50 transactions in 10 minutes." },
      { expression: "Imagine your brain trying to remember 10,000 phone numbers at once.", tone: "casual", whenToUse: "Explaining memory/CPU issues", example: "Imagine your brain trying to remember 10,000 phone numbers at once. That's what our server was doing. It panicked." },
      { expression: "The good news is it's fixable. The bad news is it takes time.", tone: "friendly", whenToUse: "When you need to manage expectations", example: "The good news is it's fixable. The bad news is it takes about 4 hours to deploy the fix safely." },
      { expression: "I can walk you through the details, or I can just tell you when it'll be fixed.", tone: "polite", whenToUse: "When offering level of detail options", example: "I can walk you through the technical details, or I can just tell you it'll be fixed by 6 PM. Which do you prefer?" },
    ],
    movieExample: {
      movie: "The Imitation Game",
      scene: "Alan explains Enigma to the team",
      dialogue: ["Alan: It's a machine. It thinks. It thinks faster than we can.", "Commander: It thinks?", "Alan: Yes. And we need to build a machine that thinks faster than their machine."],
      note: "Alan uses simple analogies for complex concepts. 'It thinks' is technically wrong but communicationally perfect."
    },
    practice: {
      prompt: "Your CEO asks why the app is slow. The real reason is database indexing. Explain it in 2 sentences.",
      hints: ["Use a relatable analogy", "Connect it to user experience or money", "Avoid jargon completely"],
      sampleAnswer: "Think of our database like a library where all the books are piled randomly. Finding one book takes forever. We need to organize the shelves — that's 'indexing' — and it'll make everything 10x faster for users."
    },
    relatedWords: ["analogy", "infrastructure", "gridlock", "deploy", "indexing", "expectations"]
  },
  {
    id: 32,
    category: "Social",
    emoji: "🍻",
    situation: "Joining a conversation already in progress",
    context: "Two people are talking. You want to jump in without being awkward.",
    baseExpression: "What are you talking about?",
    baseArabic: "بتتكلموا في إيه؟",
    alternatives: [
      { expression: "I couldn't help but overhear — are you talking about [topic]?", tone: "polite", whenToUse: "When you genuinely heard something interesting", example: "I couldn't help but overhear — are you talking about the new museum exhibit? I've been dying to go!" },
      { expression: "Sorry to jump in, but I have a thought on that...", tone: "polite", whenToUse: "When you have something valuable to add", example: "Sorry to jump in, but I have a thought on that — I actually tried that restaurant last week." },
      { expression: "Mind if I join? This sounds way more interesting than what I was doing.", tone: "casual", whenToUse: "Social settings with friends", example: "Mind if I join? This sounds way more interesting than my conversation about tax returns." },
      { expression: "I don't mean to interrupt, but...", tone: "polite", whenToUse: "When interrupting is necessary", example: "I don't mean to interrupt, but I think I can help with that question." },
      { expression: "You guys look like you're solving world problems. Room for one more?", tone: "casual", whenToUse: "Light-hearted social entry", example: "You guys look like you're solving world problems. Room for one more philosopher?" },
      { expression: "I have zero context, but I'm intrigued. What's the story?", tone: "friendly", whenToUse: "When you want them to fill you in", example: "I have zero context, but I'm intrigued. What's the story? I want the full drama." },
    ],
    movieExample: {
      movie: "When Harry Met Sally",
      scene: "Harry joins Sally's conversation",
      dialogue: ["Harry: I couldn't help but notice — you're both wrong.", "Sally: Excuse me?", "Harry: Women and men can't be friends. That's what you're discussing, right?"],
      note: "Harry's entry is bold and opinionated. It works because he's confident, but in real life, 'I couldn't help but overhear' is safer."
    },
    practice: {
      prompt: "You're at a networking event. Two people are discussing AI regulation — your field. You want to join naturally.",
      hints: ["Reference a specific point you heard", "Add value immediately — don't just listen", "Introduce yourself in one sentence"],
      sampleAnswer: "I couldn't help but overhear your point about EU AI Act compliance — I just finished a project navigating exactly that. The documentation requirements are brutal but manageable. I'm Ahmed, by the way — I work in AI policy. What brings you two to this event?"
    },
    relatedWords: ["overhear", "interrupt", "context", "intrigued", "philosopher", "compliance"]
  },
  {
    id: 33,
    category: "Work",
    emoji: "🎓",
    situation: "Asking for mentorship or guidance",
    context: "You admire someone. You want them to mentor you without being presumptuous.",
    baseExpression: "Can you teach me?",
    baseArabic: "ممكن تعلمني؟",
    alternatives: [
      { expression: "I really admire how you [specific skill]. Would you be open to coffee?", tone: "polite", whenToUse: "When you have a specific reason to admire them", example: "I really admire how you handle difficult client conversations. Would you be open to coffee? I'd love to learn from your approach." },
      { expression: "I'm at a crossroads in my career. Your perspective would mean a lot.", tone: "polite", whenToUse: "When seeking career advice", example: "I'm at a crossroads in my career. Your perspective would mean a lot — you've navigated this industry so gracefully." },
      { expression: "Would you be willing to let me shadow you for a day?", tone: "professional", whenToUse: "When you want to observe their work", example: "Would you be willing to let me shadow you for a day? I'm trying to improve my presentation skills." },
      { expression: "I read your article on [topic]. It changed my approach. Can I ask you one question?", tone: "polite", whenToUse: "When their content impacted you", example: "I read your article on leadership. It changed my approach. Can I ask you one question about handling team conflict?" },
      { expression: "I'm building something and I'd love your gut reaction.", tone: "friendly", whenToUse: "When you want feedback on your work", example: "I'm building something and I'd love your gut reaction. No pressure — just 5 minutes of your honest opinion." },
      { expression: "I don't want to waste your time, but 15 minutes of your advice would save me months.", tone: "polite", whenToUse: "When you're respectful of their time", example: "I don't want to waste your time, but 15 minutes of your advice would save me months of trial and error." },
    ],
    movieExample: {
      movie: "The Intern",
      scene: "Ben asks Jules for a chance",
      dialogue: ["Ben: I'm looking for a challenge. Something to get me up in the morning.", "Jules: You're 70. What challenge do you want?", "Ben: The same one you have. To matter."],
      note: "Ben doesn't ask to be taught — he asks to contribute. 'I want to matter' is a mentorship request disguised as an offer."
    },
    practice: {
      prompt: "You want a senior designer at your company to mentor you. You've never spoken to them. Send a Slack message.",
      hints: ["Compliment a SPECIFIC piece of their work", "Be specific about what you want to learn", "Make it easy for them to say yes (low time commitment)"],
      sampleAnswer: "Hi Sarah — I’ve been studying the rebrand you led last year. The way you balanced user feedback with brand vision was masterful. I’m early in my design career and trying to develop that judgment. Would you be open to a 20-minute coffee chat sometime? I’d love to hear how you navigate those tradeoffs. No pressure at all!"
    },
    relatedWords: ["admire", "shadow", "perspective", "gut reaction", "tradeoffs", "judgment"]
  },
  {
    id: 34,
    category: "Social",
    emoji: "🏠",
    situation: "Hosting guests at your home",
    context: "People are coming over. You want them to feel welcome and comfortable.",
    baseExpression: "Come in.",
    baseArabic: "تفضل.",
    alternatives: [
      { expression: "Make yourself at home — literally everything is yours.", tone: "casual", whenToUse: "Close friends", example: "Make yourself at home — literally everything is yours. Fridge, WiFi password, my Netflix account." },
      { expression: "I'm so glad you could make it.", tone: "friendly", whenToUse: "When people traveled or adjusted schedules", example: "I'm so glad you could make it. I know traffic was terrible today." },
      { expression: "Can I get you something to drink?", tone: "polite", whenToUse: "Standard hospitality", example: "Can I get you something to drink? I have coffee, tea, or something stronger if it's been that kind of week." },
      { expression: "Shoes on or off? I have no rules, just allergies to dust.", tone: "casual", whenToUse: "Breaking the ice with humor", example: "Shoes on or off? I have no rules, just allergies to dust. Do what makes you happy." },
      { expression: "Dinner will be ready in 20 minutes. Help yourself to appetizers.", tone: "polite", whenToUse: "When hosting a meal", example: "Dinner will be ready in 20 minutes. Help yourself to appetizers — the hummus is homemade." },
      { expression: "I want you to feel like this is your space too.", tone: "friendly", whenToUse: "When hosting someone who might feel awkward", example: "I want you to feel like this is your space too. If you need anything, just shout." },
    ],
    movieExample: {
      movie: "Notting Hill",
      scene: "William invites Anna into his home",
      dialogue: ["William: Come in. Mind the rabbits.", "Anna: You have rabbits?", "William: No, just the one. His name is Honey. He's not really mine — he just lives here."],
      note: "William's 'Mind the rabbits' is charming because it's specific and slightly weird. Specific details make guests feel like they're entering a real home, not a showroom."
    },
    practice: {
      prompt: "You're hosting a dinner party for 6 people — some friends, some new acquaintances. Welcome them as they arrive.",
      hints: ["Greet each person individually if possible", "Offer a drink immediately", "Introduce people to each other with a conversation starter"],
      sampleAnswer: "Hey! I'm so glad you're here. Come in, come in — it's freezing out there. Can I get you a drink? We have wine, this amazing cider, or sparkling water. Oh, have you met David? He's the one who cycles across Europe for fun — ask him about the time he got chased by a goat in Norway."
    },
    relatedWords: ["hospitality", "appetizers", "acquaintances", "charming", "specific", "showroom"]
  },
  {
    id: 35,
    category: "Work",
    emoji: "📱",
    situation: "Responding to a message when you're busy",
    context: "Someone texts/Slacks you. You can't respond properly now. Don't ghost them.",
    baseExpression: "I'm busy.",
    baseArabic: "أنا مشغول.",
    alternatives: [
      { expression: "In the middle of something — can I get back to you in [time]?", tone: "friendly", whenToUse: "When you want to set expectations", example: "In the middle of something — can I get back to you in an hour?" },
      { expression: "Saw this. Need to focus for [X] minutes, then I'll reply properly.", tone: "casual", whenToUse: "When you want to acknowledge without engaging", example: "Saw this. Need to focus for 30 minutes, then I'll reply properly. Don't want to give you a half-baked answer." },
      { expression: "Quick note: I'm heads-down on [project] until [time].", tone: "professional", whenToUse: "When setting boundaries at work", example: "Quick note: I'm heads-down on the report until 3 PM. If it's urgent, call me. Otherwise, I'll catch up then." },
      { expression: "Can't talk now but [specific time] works perfectly.", tone: "polite", whenToUse: "When you want to propose an alternative", example: "Can't talk now but 4 PM works perfectly. I'll have the data you need by then too." },
      { expression: "I'm alive, just buried. Will surface soon.", tone: "casual", whenToUse: "With close friends/colleagues", example: "I'm alive, just buried. Will surface soon and give you the attention you deserve." },
      { expression: "This deserves more than a rushed reply. Can we pause until [time]?", tone: "polite", whenToUse: "When the topic is important", example: "This deserves more than a rushed reply. Can we pause until tonight? I want to give you a thoughtful response." },
    ],
    movieExample: {
      movie: "The Social Network",
      scene: "Mark ignores messages while coding",
      dialogue: ["Eduardo: Mark?", "Mark: (typing furiously)", "Eduardo: Mark!", "Mark: I'm working!", "Eduardo: It's 3 AM!", "Mark: And I'm still working."],
      note: "Mark's 'I'm working' is blunt. In real life, adding a timeframe ('I'll reply at 5') shows respect for the other person."
    },
    practice: {
      prompt: "Your friend keeps texting you about weekend plans while you're in a critical work meeting. Reply without being rude.",
      hints: ["Acknowledge their message briefly", "Explain your situation in one phrase", "Promise a real response with a specific time"],
      sampleAnswer: "Hey! Saw your messages about the weekend — excited to plan it! I'm in back-to-back meetings until 6 PM, but I'll call you right after with full attention. Don't make any decisions without me! 😄"
    },
    relatedWords: ["boundaries", "heads-down", "urgent", "rushed", "thoughtful", "surface"]
  },
  {
    id: 36,
    category: "Social",
    emoji: "🎂",
    situation: "Celebrating a milestone (birthday, anniversary, achievement)",
    context: "Someone you care about hit a milestone. Make it meaningful, not generic.",
    baseExpression: "Happy birthday!",
    baseArabic: "عيد ميلاد سعيد!",
    alternatives: [
      { expression: "[X] years of you making the world better. Here's to [X] more.", tone: "friendly", whenToUse: "Birthdays with impact emphasis", example: "30 years of you making the world better. Here's to 30 more." },
      { expression: "I remember when you [specific memory]. Look at you now.", tone: "friendly", whenToUse: "When you've known them a while", example: "I remember when you were terrified of public speaking. Look at you now — keynoting conferences." },
      { expression: "This milestone is just proof of what I've always known about you.", tone: "polite", whenToUse: "When celebrating an achievement", example: "This promotion is just proof of what I've always known about you — you're built for leadership." },
      { expression: "The world got better the day you were born. Seriously.", tone: "casual", whenToUse: "Close friends/family", example: "The world got better the day you were born. Seriously. I can't imagine life without you in it." },
      { expression: "You've earned every bit of this success.", tone: "professional", whenToUse: "Work achievements", example: "You've earned every bit of this success. I've watched you work for this for three years." },
      { expression: "Let's celebrate properly. My treat.", tone: "casual", whenToUse: "When offering to organize the celebration", example: "Let's celebrate properly. My treat. Pick any restaurant you want — no budget." },
    ],
    movieExample: {
      movie: "The Pursuit of Happyness",
      scene: "Chris celebrates with his son",
      dialogue: ["Chris: Hey! Guess what?", "Christopher: What?", "Chris: I got us a place! We're going home!", "Christopher: Really?", "Chris: Yeah!"],
      note: "Chris doesn't say 'happy day' — he shares the specific joy. Milestones are about shared moments, not generic phrases."
    },
    practice: {
      prompt: "Your best friend just finished their PhD after 5 hard years. Write a celebration message that's not generic.",
      hints: ["Reference a specific struggle they overcame", "Acknowledge the sacrifice (social life, sleep, sanity)", "Connect their achievement to their character"],
      sampleAnswer: "Dr. [Name]. FIVE YEARS. I watched you cry over statistics, survive on instant noodles, and question your entire existence at 3 AM. And you STILL showed up every single day. That's not intelligence — that's grit. The world doesn't know yet how lucky it is to have you. But it will. I'm so proud I get to call you my friend. 🎓"
    },
    relatedWords: ["milestone", "grit", "sacrifice", "keynote", "promotion", "treat"]
  },
  {
    id: 37,
    category: "Work",
    emoji: "🚪",
    situation: "Quitting a job professionally",
    context: "You're leaving. You want to burn bridges... into beautiful memories, not ashes.",
    baseExpression: "I quit.",
    baseArabic: "أنا باستقيل.",
    alternatives: [
      { expression: "I've decided to pursue a new opportunity.", tone: "professional", whenToUse: "Standard resignation", example: "I've decided to pursue a new opportunity. This wasn't an easy decision — I've learned so much here." },
      { expression: "I want to be transparent — I've been offered a role I can't refuse.", tone: "direct", whenToUse: "When you have a specific reason", example: "I want to be transparent — I've been offered a role that aligns with my long-term goals in a way I can't ignore." },
      { expression: "This team has shaped my career. Leaving is bittersweet.", tone: "polite", whenToUse: "When you genuinely loved the team", example: "This team has shaped my career. Leaving is bittersweet, but I know you'll continue to do amazing things." },
      { expression: "My last day will be [date]. I'm committed to a smooth handover.", tone: "professional", whenToUse: "When setting timeline and expectations", example: "My last day will be June 30th. I'm committed to a smooth handover and documenting everything I've worked on." },
      { expression: "I hope our paths cross again — professionally or personally.", tone: "friendly", whenToUse: "When you want to maintain the relationship", example: "I hope our paths cross again — professionally or personally. You've been more than colleagues; you've been friends." },
      { expression: "I owe this company a lot. Thank you for the trust.", tone: "polite", whenToUse: "When expressing gratitude", example: "I owe this company a lot. Thank you for the trust, the challenges, and the growth." },
    ],
    movieExample: {
      movie: "Jerry Maguire",
      scene: "Jerry quits his job",
      dialogue: ["Jerry: Who's coming with me?", "Jerry: I will not rest until I have you holding a coke, wearing your own shoe, playing a Sega game..."],
      note: "Jerry's quit is dramatic and cinematic. In real life, calm + grateful + specific timeline = professional respect."
    },
    practice: {
      prompt: "You're resigning from a company you love because of a better offer. Write the resignation conversation with your manager.",
      hints: ["Lead with gratitude, not the new offer", "Give more notice than required if possible", "Offer to train your replacement"],
      sampleAnswer: "I need to share something difficult. I've been offered a role that's too aligned with my goals to pass up. My last day will be July 15th — I'm giving extra notice because I want to ensure a proper handover. More importantly, I want to thank you. You took a chance on me when I was inexperienced, and that changed my career. I hope I can repay that someday."
    },
    relatedWords: ["resignation", "handover", "bittersweet", "opportunity", "gratitude", "timeline"]
  },
  {
    id: 38,
    category: "Social",
    emoji: "🧘",
    situation: "Setting boundaries with family or friends",
    context: "Someone you love is overstepping. You need to protect your space without destroying the relationship.",
    baseExpression: "Leave me alone.",
    baseArabic: "سيبني في حالي.",
    alternatives: [
      { expression: "I love you, but I need some space right now.", tone: "friendly", whenToUse: "When the relationship is close", example: "I love you, but I need some space right now. It's not about you — I just need to recharge." },
      { expression: "I'm not available for that conversation today.", tone: "direct", whenToUse: "When someone is pushing a topic", example: "I'm not available for that conversation today. Can we revisit it next week when I'm in a better headspace?" },
      { expression: "I want to be there for you, but I need to be there for myself first.", tone: "polite", whenToUse: "When someone is emotionally draining", example: "I want to be there for you, but I need to be there for myself first. I'm running on empty." },
      { expression: "This is a hard boundary for me. I hope you can respect it.", tone: "direct", whenToUse: "When previous requests were ignored", example: "This is a hard boundary for me. I hope you can respect it. I need weekends completely work-free." },
      { expression: "Let's find a rhythm that works for both of us.", tone: "friendly", whenToUse: "When negotiating frequency of contact", example: "Let's find a rhythm that works for both of us. How about we check in once a week instead of daily?" },
      { expression: "I need to protect my peace right now. That includes limiting certain conversations.", tone: "polite", whenToUse: "When you need emotional distance", example: "I need to protect my peace right now. That includes limiting conversations about [topic]. I hope you understand." },
    ],
    movieExample: {
      movie: "The Family Stone",
      scene: "Meredith sets a boundary",
      dialogue: ["Meredith: I need you to not do that.", "Mother: Do what?", "Meredith: Judge me. I need you to not judge me for one night."],
      note: "Meredith's boundary is specific: 'Don't judge me.' Vague boundaries ('be nice') fail. Specific boundaries ('don't comment on my career') work."
    },
    practice: {
      prompt: "Your mother calls you 3 times a day and gets upset when you don't answer immediately. Set a gentle but firm boundary.",
      hints: ["Validate her love and concern first", "Propose a specific alternative (one scheduled call)", "Don't apologize for needing space"],
      sampleAnswer: "Mom, I know you call because you love me and worry — and that means everything. But I'm struggling to focus at work with multiple calls during the day. Can we try one call at 7 PM every day? I'll be fully present then, and you'll have my complete attention. If it's ever an emergency, text me 'urgent' and I'll call back immediately. Does that work?"
    },
    relatedWords: ["boundary", "recharge", "headspace", "rhythm", "peace", "validate"]
  },
  {
    id: 39,
    category: "Work",
    emoji: "🌐",
    situation: "Leading a meeting when you're not the boss",
    context: "You need to drive a meeting without formal authority. Influence, not power.",
    baseExpression: "Let's start the meeting.",
    baseArabic: "يلا نبدأ الاجتماع.",
    alternatives: [
      { expression: "Let's make sure we leave with clear decisions today.", tone: "professional", whenToUse: "Setting the tone for action", example: "Let's make sure we leave with clear decisions today. We have 30 minutes and three topics." },
      { expression: "Who wants to kick us off?", tone: "casual", whenToUse: "When you want participation from the start", example: "Who wants to kick us off? Sarah, you had the most context on this — mind starting?" },
      { expression: "Before we dive in, does anyone need to leave early?", tone: "polite", whenToUse: "When managing time respectfully", example: "Before we dive in, does anyone need to leave early? I want to make sure we cover your items first." },
      { expression: "I want to challenge us to think bigger on this one.", tone: "professional", whenToUse: "When you want to elevate the conversation", example: "I want to challenge us to think bigger on this one. Let's not just fix the bug — let's prevent the next ten." },
      { expression: "Let's park that idea and come back to it.", tone: "professional", whenToUse: "When managing tangents", example: "Let's park that idea and come back to it. It's good, but we need to finish the budget discussion first." },
      { expression: "Can someone play devil's advocate for a moment?", tone: "friendly", whenToUse: "When you want to stress-test an idea", example: "Can someone play devil's advocate for a moment? I want to make sure we've considered the risks." },
    ],
    movieExample: {
      movie: "The Intern",
      scene: "Ben leads a meeting subtly",
      dialogue: ["Ben: I have a few thoughts. But first, Jules, what do you think?", "Jules: I think we should go with the blue one.", "Ben: Then let's go with the blue one."],
      note: "Ben doesn't take over — he empowers Jules. Leading without authority means making others feel like it's their idea."
    },
    practice: {
      prompt: "Your team meeting is going in circles about a minor design detail. You need to refocus without being bossy.",
      hints: ["Acknowledge the importance of the detail", "Connect it to the bigger goal", "Propose a time-boxed decision"],
      sampleAnswer: "I love that we all care about the button color — it shows we care about details. But let's remember: our goal today is to approve the entire user flow. How about we give the button color 5 more minutes, then Matt makes the final call? We need to move on to the checkout flow or we'll run out of time. Deal?"
    },
    relatedWords: ["influence", "authority", "participation", "tangents", "advocate", "time-boxed"]
  },
  {
    id: 40,
    category: "Social",
    emoji: "🌙",
    situation: "Ending a conversation gracefully",
    context: "The conversation has run its course. You want to leave without being rude.",
    baseExpression: "I have to go.",
    baseArabic: "أنا لازم أمشي.",
    alternatives: [
      { expression: "This has been wonderful, but I promised myself I'd be in bed by [time].", tone: "friendly", whenToUse: "Social events", example: "This has been wonderful, but I promised myself I'd be in bed by midnight. I'm getting old!" },
      { expression: "I want to respect your time — shall we wrap up?", tone: "polite", whenToUse: "Professional meetings", example: "I want to respect your time — shall we wrap up? I know you have a packed schedule." },
      { expression: "I have a hard stop at [time], but this was great.", tone: "professional", whenToUse: "When you have another commitment", example: "I have a hard stop at 3, but this was great. Let's pick up the remaining items over email." },
      { expression: "Let's do this again soon — but I should let you get back to your evening.", tone: "friendly", whenToUse: "When you've been talking a while", example: "Let's do this again soon — but I should let you get back to your evening. I know you have an early morning." },
      { expression: "I'm going to steal a bathroom break and gracefully disappear.", tone: "casual", whenToUse: "Parties or large social events", example: "I'm going to steal a bathroom break and gracefully disappear. Thank you for a lovely night!" },
      { expression: "Before I go — one last thing I want you to know...", tone: "friendly", whenToUse: "When you want to leave on a meaningful note", example: "Before I go — one last thing I want you to know: your advice last month changed everything for me. Thank you." },
    ],
    movieExample: {
      movie: "Before Sunrise",
      scene: "Jesse and Céline say goodbye",
      dialogue: ["Jesse: I know this is crazy. But I feel like I know you.", "Céline: I know. Me too.", "Jesse: Let's not exchange numbers. Let's not write. Let's just remember this.", "Céline: Okay."],
      note: "Their goodbye is perfect because it's specific to their connection. 'Let's just remember this' is more powerful than 'nice meeting you.'"
    },
    practice: {
      prompt: "You've been talking to someone at a conference for 20 minutes. You want to network with others but leave them feeling good.",
      hints: ["Reference something specific from your conversation", "Offer a concrete next step", "Compliment them genuinely"],
      sampleAnswer: "This conversation has been the highlight of my day — your perspective on AI ethics is exactly what I needed to hear. I don't want to monopolize you since everyone here wants to talk to you! Can we exchange LinkedIn and continue this over coffee next week? I'd love to hear more about your research."
    },
    relatedWords: ["graceful", "wrap up", "hard stop", "monopolize", "meaningful", "highlight"]
  },
  {
    id: 41,
    category: "Work",
    emoji: "🎨",
    situation: "Giving creative feedback without crushing morale",
    context: "Someone showed you their work. It's not great. How do you help them improve without destroying their confidence?",
    baseExpression: "I don't like it.",
    baseArabic: "مش عاجبني.",
    alternatives: [
      { expression: "What's working really well is... What I'd love to see more of is...", tone: "professional", whenToUse: "The classic feedback sandwich", example: "What's working really well is the color palette — it's bold and fresh. What I'd love to see more of is hierarchy; the headline is getting lost." },
      { expression: "I can see what you were going for. Have you considered...?", tone: "polite", whenToUse: "When you want to suggest without dismissing", example: "I can see what you were going for — a minimalist feel. Have you considered adding one focal point so the eye knows where to land?" },
      { expression: "This is 80% there. The last 20% is...", tone: "friendly", whenToUse: "When the work is mostly good", example: "This is 80% there. The last 20% is tightening the messaging so it speaks directly to the user's pain point." },
      { expression: "Let me ask you this: what were you most excited about in this version?", tone: "friendly", whenToUse: "When you want to understand their intention first", example: "Let me ask you this: what were you most excited about in this version? I want to make sure I don't accidentally kill the best part." },
      { expression: "If we had to ship this today, what would keep you up at night?", tone: "professional", whenToUse: "When you want them to self-identify issues", example: "If we had to ship this today, what would keep you up at night? Let's fix that first." },
      { expression: "I think the concept is strong. The execution needs one more pass.", tone: "professional", whenToUse: "When separating idea from implementation", example: "I think the concept is strong. The execution needs one more pass — specifically on the spacing and typography." },
    ],
    movieExample: {
      movie: "Ratatouille",
      scene: "Anton Ego reviews the food",
      dialogue: ["Anton: In many ways, the work of a critic is easy. We risk very little, yet enjoy a position over those who offer up their work.", "Anton: But the bitter truth we critics must face is that, in the grand scheme of things, the average piece of junk is probably more meaningful than our criticism designating it so."],
      note: "Ego is brutally honest but ultimately fair. In real feedback, separate the person from the work: 'You are talented. This draft needs work.'"
    },
    practice: {
      prompt: "Your junior designer submitted a landing page that's cluttered and off-brand. Give feedback that makes them want to revise, not quit.",
      hints: ["Start with one genuine compliment about their effort", "Use 'I' statements, not 'you' statements", "End with confidence in their ability to fix it"],
      sampleAnswer: "I can tell you put a lot of thought into this — the user flow is actually really logical. What I'm noticing is that the page feels busy because every element is competing for attention. What if we gave the headline more breathing room and moved the testimonials below the fold? I know you can nail this — your last project proved you understand white space beautifully."
    },
    relatedWords: ["morale", "hierarchy", "focal point", "execution", "intention", "white space"]
  },
  {
    id: 42,
    category: "Social",
    emoji: "🧳",
    situation: "Asking someone about their culture respectfully",
    context: "You meet someone from a different background. You're curious but don't want to be offensive.",
    baseExpression: "Where are you really from?",
    baseArabic: "إنت منين أصلًا؟",
    alternatives: [
      { expression: "I'd love to learn more about your background. What's something you wish more people knew?", tone: "polite", whenToUse: "When you want to learn, not label", example: "I'd love to learn more about your background. What's something you wish more people knew about your culture?" },
      { expression: "Your perspective feels different from what I'm used to. Where did you grow up?", tone: "friendly", whenToUse: "When their viewpoint intrigues you", example: "Your perspective feels different from what I'm used to. Where did you grow up? I want to understand the lens you're seeing through." },
      { expression: "I'm embarrassed to admit I don't know much about [country]. What's one thing I should learn?", tone: "polite", whenToUse: "When you want to be humble", example: "I'm embarrassed to admit I don't know much about Nepal. What's one thing I should learn?" },
      { expression: "That name is beautiful. Does it have a meaning?", tone: "friendly", whenToUse: "When their name sparks curiosity", example: "That name is beautiful. Does it have a meaning? I love learning about names from different languages." },
      { expression: "I don't want to assume — would you rather I ask or not ask about your heritage?", tone: "polite", whenToUse: "When you're unsure if the topic is welcome", example: "I don't want to assume — would you rather I ask or not ask about your heritage? I respect your boundaries." },
      { expression: "The food from your region is incredible. Is there a dish that reminds you of home?", tone: "friendly", whenToUse: "When food is a safe cultural bridge", example: "The food from your region is incredible. Is there a dish that reminds you of home? I'd love to try making it." },
    ],
    movieExample: {
      movie: "The Big Sick",
      scene: "Emily asks Kumail about his culture",
      dialogue: ["Emily: So, arranged marriage?", "Kumail: It's not as bad as it sounds.", "Emily: It sounds terrible.", "Kumail: It's... complicated. There's love in it, just a different timeline."],
      note: "Kumail doesn't get defensive. He explains with patience. When someone asks about your culture with genuine curiosity, meet them with generosity."
    },
    practice: {
      prompt: "You just met someone wearing a hijab at a work event. You're curious but don't want to be inappropriate. Start a respectful conversation.",
      hints: ["Compliment a choice, not just an identity", "Ask about their experience, not their doctrine", "Share something about yourself to balance the exchange"],
      sampleAnswer: "I love the color of your hijab — it matches your eyes perfectly. If you don't mind me asking, do you choose colors based on mood, or is there a tradition behind it? I'm always fascinated by how people express identity through style. I, on the other hand, just wear whatever doesn't have coffee stains."
    },
    relatedWords: ["heritage", "perspective", "boundaries", "generosity", "identity", "curiosity"]
  },
  {
    id: 43,
    category: "Work",
    emoji: "🔧",
    situation: "Fixing a mistake you made",
    context: "You messed up. Now you need to fix it and rebuild trust.",
    baseExpression: "It was my fault.",
    baseArabic: "ده غلطتي.",
    alternatives: [
      { expression: "I own this. Here's what happened and here's how I'm fixing it.", tone: "direct", whenToUse: "When you want to show accountability immediately", example: "I own this. I sent the wrong file to the client. Here's how I'm fixing it: I'm calling them now with the correct version and a discount." },
      { expression: "I made an error in judgment. The lesson I'm taking from this is...", tone: "professional", whenToUse: "When you want to show growth", example: "I made an error in judgment by not double-checking the numbers. The lesson I'm taking from this is to always have a second pair of eyes on client-facing data." },
      { expression: "This is on me. What can I do to make it right?", tone: "polite", whenToUse: "When you want to offer repair", example: "This is on me. What can I do to make it right? I'm prepared to work late or redo the entire presentation if needed." },
      { expression: "I underestimated the complexity. I won't make that assumption again.", tone: "professional", whenToUse: "When the mistake was about assumptions", example: "I underestimated the complexity of the integration. I won't make that assumption again without consulting the engineering team first." },
      { expression: "I dropped the ball. I'm picking it up now.", tone: "casual", whenToUse: "With close colleagues", example: "I dropped the ball on the deadline. I'm picking it up now — expect my update in 2 hours." },
      { expression: "I want to apologize and be transparent about what went wrong.", tone: "formal", whenToUse: "When addressing a group or senior leadership", example: "I want to apologize and be transparent about what went wrong. The bug was introduced in my last commit, and I've reverted it." },
    ],
    movieExample: {
      movie: "The Intern",
      scene: "Ben admits a mistake to Jules",
      dialogue: ["Ben: I made a mistake.", "Jules: What?", "Ben: I gave you advice you didn't ask for. I'm sorry."],
      note: "Ben apologizes specifically. 'I gave you advice you didn't ask for' is more powerful than 'I'm sorry if you were offended.'"
    },
    practice: {
      prompt: "You accidentally sent an internal email criticizing a client... to the client. The client just replied '???.'. What do you do?",
      hints: ["Respond immediately — don't wait for your boss to find out", "Apologize without making excuses", "Offer a concrete remedy that costs you something"],
      sampleAnswer: "I am deeply sorry — that email was intended for internal discussion only, and sending it to you was inexcusable. There is no excuse. I take full responsibility. I'd like to apologize in person over a call at your earliest convenience, and I've already spoken to my manager about this. We are prepared to offer a service credit and my personal commitment to ensuring this project exceeds your expectations. Again, I am truly sorry."
    },
    relatedWords: ["accountability", "judgment", "assumption", "transparent", "revert", "commitment"]
  },
  {
    id: 44,
    category: "Social",
    emoji: "🎵",
    situation: "Talking about music, art, or hobbies passionately",
    context: "Someone asks what you do for fun. Don't say 'nothing' — share your passion.",
    baseExpression: "I like music.",
    baseArabic: "بحب المزيكا.",
    alternatives: [
      { expression: "I'm obsessed with [genre/artist] right now. Have you heard [song]?", tone: "casual", whenToUse: "When you want to share a specific recommendation", example: "I'm obsessed with Japanese city pop right now. Have you heard Mariya Takeuchi's 'Plastic Love'? It's from 1984 but it sounds like the future." },
      { expression: "Music is how I process life. Right now I'm processing a lot of [artist].", tone: "friendly", whenToUse: "When you want to be vulnerable", example: "Music is how I process life. Right now I'm processing a lot of Joni Mitchell — her honesty is uncomfortable in the best way." },
      { expression: "I don't just listen — I analyze. Ask me about the production on [album].", tone: "casual", whenToUse: "When you're deep into the technical side", example: "I don't just listen — I analyze. Ask me about the production on Random Access Memories. The way they layered analog synths is masterful." },
      { expression: "I have terrible taste by mainstream standards, but I stand by it.", tone: "casual", whenToUse: "When your taste is unconventional", example: "I have terrible taste by mainstream standards, but I stand by it. I will defend 2000s pop punk until I die." },
      { expression: "I used to play [instrument]. I miss it every day.", tone: "friendly", whenToUse: "When you want to share a former passion", example: "I used to play cello. I miss it every day — there's nothing like the vibration of the wood against your chest." },
      { expression: "I'm currently learning [skill]. It's humbling and addictive.", tone: "friendly", whenToUse: "When you're in the middle of learning", example: "I'm currently learning pottery. It's humbling and addictive — you think you control the clay, but the clay teaches you patience." },
    ],
    movieExample: {
      movie: "Almost Famous",
      scene: "William interviews Stillwater about music",
      dialogue: ["Russell: We take it too far. That's what we do.", "William: Why?", "Russell: Because we're uncool. And the only true currency in this bankrupt world is what you share with someone else when you're uncool."],
      note: "Russell's answer is poetic because it's personal. When someone asks about your hobbies, share the 'why,' not just the 'what.'"
    },
    practice: {
      prompt: "Someone at a party asks 'So what do you do for fun?' Your real answer is 'I watch YouTube and sleep.' Make it interesting.",
      hints: ["Pick one specific thing you actually enjoy", "Add a surprising detail or opinion", "Invite them into the conversation"],
      sampleAnswer: "Honestly? I'm a documentary addict. I just watched one about people who live on boats in London — apparently there's a whole floating community I knew nothing about. I love learning about subcultures. What about you — any weird rabbit holes you've fallen into lately?"
    },
    relatedWords: ["obsessed", "process", "production", "unconventional", "humbling", "subcultures"]
  },
  {
    id: 45,
    category: "Work",
    emoji: "🚀",
    situation: "Announcing something exciting to your team",
    context: "Good news! A launch, a win, a new hire. Make it feel big.",
    baseExpression: "We have good news.",
    baseArabic: "عندنا أخبار حلوة.",
    alternatives: [
      { expression: "I have news that made me scream into a pillow this morning.", tone: "casual", whenToUse: "When the news is personal and huge", example: "I have news that made me scream into a pillow this morning. We got the Series A. We're funded." },
      { expression: "This team just accomplished something I wasn't sure was possible.", tone: "professional", whenToUse: "When you want to credit the team", example: "This team just accomplished something I wasn't sure was possible. We shipped on time, under budget, and above quality." },
      { expression: "Remember when we said 'wouldn't it be crazy if...'? Well, it happened.", tone: "friendly", whenToUse: "When referencing a past dream", example: "Remember when we said 'wouldn't it be crazy if we hit 1 million users'? Well, it happened. Yesterday." },
      { expression: "I need everyone to stop working for 30 seconds and absorb this.", tone: "direct", whenToUse: "When people are heads-down and need to celebrate", example: "I need everyone to stop working for 30 seconds and absorb this. Our NPS went from 32 to 71. In one quarter." },
      { expression: "We didn't just hit the goal. We redefined what the goal should have been.", tone: "professional", whenToUse: "When you massively exceeded expectations", example: "We didn't just hit the goal. We redefined what the goal should have been. $2M revenue when we projected $800K." },
      { expression: "Pop the champagne — virtual or real. This is a win.", tone: "casual", whenToUse: "When you want to encourage celebration", example: "Pop the champagne — virtual or real. This is a win. And it's YOUR win. I just get to announce it." },
    ],
    movieExample: {
      movie: "The Social Network",
      scene: "Sean announces the millionth user",
      dialogue: ["Sean: You know what? Forget the million. Here's to the billion!", "Everyone: Cheers!", "Sean: You guys are gonna be billionaires!"],
      note: "Sean's announcement is hyperbolic but infectious. When sharing wins, energy is contagious. Don't downplay — amplify."
    },
    practice: {
      prompt: "Your small startup just landed its first enterprise client — a Fortune 500 company. Announce it to your 8-person team.",
      hints: ["Make it personal — mention specific people's contributions", "Connect it to the company's mission", "Set up the next challenge so the energy continues"],
      sampleAnswer: "Team. Stop everything. Remember 6 months ago when we were eating instant noodles in Ahmed's garage, wondering if anyone would ever pay for this? Well, [Fortune 500] just signed a $200K contract. SARAH — your demo made them cry. AHMED — your infrastructure handled their security review flawlessly. This isn't luck. This is proof that garage dreams become boardroom realities. Now: how do we make them our biggest success story? Let's talk."
    },
    relatedWords: ["funded", "shipped", "exceeded", "momentum", "infrastructure", "realities"]
  },
  {
    id: 46,
    category: "Social",
    emoji: "🌧️",
    situation: "Talking about difficult emotions",
    context: "You're sad, anxious, or overwhelmed. You want to express it without being dramatic.",
    baseExpression: "I'm sad.",
    baseArabic: "أنا زعلان.",
    alternatives: [
      { expression: "I'm in a weird headspace right now.", tone: "casual", whenToUse: "When you don't want to label the emotion", example: "I'm in a weird headspace right now. Nothing specific happened — I just feel off." },
      { expression: "I'm carrying more than I can hold at the moment.", tone: "friendly", whenToUse: "When you're overwhelmed", example: "I'm carrying more than I can hold at the moment. Work, family, health — it's all piling up." },
      { expression: "I don't need solutions. I just need someone to know.", tone: "polite", whenToUse: "When you want to be heard, not fixed", example: "I don't need solutions. I just need someone to know I'm struggling. That helps more than you think." },
      { expression: "My anxiety is loud today. I'm doing my best to turn down the volume.", tone: "friendly", whenToUse: "When describing anxiety specifically", example: "My anxiety is loud today. I'm doing my best to turn down the volume. Some days are harder than others." },
      { expression: "I'm grieving something I can't fully explain.", tone: "polite", whenToUse: "When the sadness is ambiguous", example: "I'm grieving something I can't fully explain. Maybe it's a phase of life ending. Maybe it's just Tuesday." },
      { expression: "I'm not okay, and I'm not ready to talk about why. But I wanted you to know.", tone: "direct", whenToUse: "When you need space but want connection", example: "I'm not okay, and I'm not ready to talk about why. But I wanted you to know because you're important to me." },
    ],
    movieExample: {
      movie: "Inside Out",
      scene: "Joy finally lets Sadness take over",
      dialogue: ["Joy: Sadness, it's okay. Let it out.", "Sadness: (cries)", "Joy: Sometimes you need to feel sad to move forward."],
      note: "Joy's realization is the heart of the movie: sadness isn't the enemy. When talking about emotions, specificity ('my anxiety is loud') beats vagueness ('I'm stressed')."
    },
    practice: {
      prompt: "You're having a bad mental health day but committed to a dinner with friends. You want to go but need them to know you're not fully present.",
      hints: ["Don't cancel — just set expectations", "Use a metaphor if direct words feel too heavy", "Thank them in advance for understanding"],
      sampleAnswer: "Hey, I'm still coming tonight, but I want to be honest — I'm in a fog today. My brain feels like it's running on 20% battery. I'll be there and I'll enjoy your company, but if I'm quieter than usual, it's not you. It's just... weather inside my head. Thanks for understanding. See you at 8."
    },
    relatedWords: ["headspace", "overwhelmed", "grieving", "anxiety", "fog", "weather"]
  },
  {
    id: 47,
    category: "Work",
    emoji: "📈",
    situation: "Asking for feedback on your performance",
    context: "You want to grow. You need honest input. But people often avoid giving real feedback.",
    baseExpression: "How am I doing?",
    baseArabic: "أنا عملتي إزاي؟",
    alternatives: [
      { expression: "What's one thing I could be doing better that I'm not aware of?", tone: "professional", whenToUse: "When you want blind spots revealed", example: "What's one thing I could be doing better that I'm not aware of? I want the feedback no one wants to give." },
      { expression: "If you were in my role, what's the first thing you'd change?", tone: "polite", whenToUse: "When you want actionable advice", example: "If you were in my role, what's the first thing you'd change? I'm looking for priorities, not compliments." },
      { expression: "I feel like I'm plateauing. What would push me to the next level?", tone: "friendly", whenToUse: "When you sense stagnation", example: "I feel like I'm plateauing. What would push me to the next level? I'm ready for uncomfortable growth." },
      { expression: "Be brutally honest. I can take it, and I need it.", tone: "direct", whenToUse: "When you have a trusted relationship", example: "Be brutally honest. I can take it, and I need it. My feelings aren't fragile — my career is." },
      { expression: "What's the gap between where I am and where you think I could be?", tone: "professional", whenToUse: "When framing it as potential", example: "What's the gap between where I am and where you think I could be? I want to build a roadmap." },
      { expression: "I'm specifically worried about [skill]. Am I right to worry?", tone: "polite", whenToUse: "When you have a specific concern", example: "I'm specifically worried about my presentation skills. Am I right to worry? Or am I being too hard on myself?" },
    ],
    movieExample: {
      movie: "Whiplash",
      scene: "Andrew asks Fletcher for feedback",
      dialogue: ["Andrew: Was I rushing?", "Fletcher: Yes.", "Andrew: Was I dragging?", "Fletcher: Rushing.", "Andrew: I don't know what to do.", "Fletcher: That's your problem."],
      note: "Fletcher is abusive, but the structure is useful: ask specific questions, not 'how am I doing?' Specificity gets specific answers."
    },
    practice: {
      prompt: "You want your manager to tell you honestly if you're promotion-ready. Ask in a way that makes them give real input, not polite encouragement.",
      hints: ["Frame it as a gap analysis, not a validation request", "Ask for one specific skill to develop", "Offer to check in again in 3 months"],
      sampleAnswer: "I want to be promotion-ready within 12 months. Can you help me understand the gap between where I am and what that role requires? I'm not looking for encouragement — I want the honest gaps, even if they're uncomfortable. Specifically, what's the ONE skill I should focus on first? I'd love to check back in 3 months to see if I've moved the needle."
    },
    relatedWords: ["blind spots", "plateauing", "roadmap", "gap", "needle", "uncomfortable"]
  },
  {
    id: 48,
    category: "Social",
    emoji: "🎮",
    situation: "Making an inside joke land with new people",
    context: "Your group has inside jokes. Someone new is here. Include them without explaining the entire history.",
    baseExpression: "You wouldn't understand.",
    baseArabic: "مش هتفهم.",
    alternatives: [
      { expression: "Okay, long story short — we have this thing where...", tone: "casual", whenToUse: "When you want to give minimal context", example: "Okay, long story short — we have this thing where every time someone says 'synergy,' we all drink. Don't ask." },
      { expression: "That requires 3 years of context. I'll tell you later.", tone: "friendly", whenToUse: "When the joke is too complex to explain now", example: "That requires 3 years of context. I'll tell you later — it's worth the wait, I promise." },
      { expression: "You're about to witness something weird. Just go with it.", tone: "casual", whenToUse: "When setting expectations for group behavior", example: "You're about to witness something weird. Just go with it. We all pretend to be offended when someone orders pineapple pizza." },
      { expression: "That joke is a membership card. You'll earn it eventually.", tone: "friendly", whenToUse: "When welcoming someone into the group's culture", example: "That joke is a membership card. You'll earn it eventually. For now, just laugh when we laugh and you'll figure it out." },
      { expression: "I wish I could explain, but it's 70% trauma and 30% humor.", tone: "casual", whenToUse: "When the joke comes from shared difficult experiences", example: "I wish I could explain, but it's 70% trauma and 30% humor. We're all broken here. Welcome." },
      { expression: "Ask me about that after two drinks.", tone: "casual", whenToUse: "When alcohol lowers explanation barriers", example: "Ask me about that after two drinks. The story involves a karaoke machine, a police officer, and a misunderstanding about a cat." },
    ],
    movieExample: {
      movie: "The Office (US)",
      scene: "Jim explains Dwight to a new employee",
      dialogue: ["Jim: Dwight is... special.", "New employee: What do you mean?", "Jim: You'll see. Just... don't take anything personally. And never touch his desk."],
      note: "Jim doesn't explain 7 seasons of Dwight's quirks. He gives one rule and lets experience do the rest."
    },
    practice: {
      prompt: "Your college friend group has a 10-year-old inside joke about a misspelled tattoo. A new partner of a group member is at dinner. They hear the joke and look confused.",
      hints: ["Give them ONE sentence of context", "Invite them to ask questions", "Make them feel included, not excluded"],
      sampleAnswer: "Okay, 10 years ago, Mike got a tattoo that was supposed to say 'strength' but the artist spelled it 'strenth.' We've never let him forget it. It's not mean — it's love. Ask him to show you later; the story is incredible. What's your group's weirdest inside joke?"
    },
    relatedWords: ["context", "membership", "trauma", "karaoke", "misunderstanding", "excluded"]
  },
  {
    id: 49,
    category: "Work",
    emoji: "🧩",
    situation: "Solving a problem collaboratively",
    context: "There's a problem. Everyone is pointing fingers. You want to fix it together.",
    baseExpression: "Whose fault is this?",
    baseArabic: "ده غلط مين؟",
    alternatives: [
      { expression: "Let's pause the blame and focus on the fix. What's the fastest path forward?", tone: "direct", whenToUse: "When tension is high and you need to redirect", example: "Let's pause the blame and focus on the fix. What's the fastest path forward? We can do post-mortems later." },
      { expression: "I think we're all partly responsible. What matters is what we do next.", tone: "professional", whenToUse: "When responsibility is shared", example: "I think we're all partly responsible — me included. What matters is what we do next. I have an idea." },
      { expression: "This is a system problem, not a people problem.", tone: "professional", whenToUse: "When the issue is structural", example: "This is a system problem, not a people problem. Our process allowed this to slip through. Let's fix the process." },
      { expression: "Who has the most context on what broke? Let's start there.", tone: "polite", whenToUse: "When you need expertise, not blame", example: "Who has the most context on what broke? Let's start there. No judgment — just information." },
      { expression: "We have [X] hours to fix this. What's our war room plan?", tone: "direct", whenToUse: "When time is critical", example: "We have 4 hours to fix this. What's our war room plan? I need owners for frontend, backend, and communication." },
      { expression: "Let's write down what we know, what we don't know, and what we need to find out.", tone: "professional", whenToUse: "When chaos needs structure", example: "Let's write down what we know, what we don't know, and what we need to find out. That'll give us a map instead of panic." },
    ],
    movieExample: {
      movie: "Apollo 13",
      scene: "Gene Kranz leads the crisis",
      dialogue: ["Gene: Let's look at this from the standpoint of status. What do we got on the spacecraft that's good?", "Engineer: Not much, Gene."],
      note: "Gene asks 'what's good?' in the middle of disaster. Reframing from 'what's broken' to 'what works' is leadership."
    },
    practice: {
      prompt: "Your team just discovered a bug that affected 200 customers. Everyone is in a Slack channel blaming each other. Write the message that stops the blame and starts the fix.",
      hints: ["Acknowledge the severity without panic", "Propose an immediate action structure", "Take some blame yourself if applicable"],
      sampleAnswer: "Team. We have a customer-impacting bug. This is serious, but solvable. I'm calling a 15-minute war room in Conference Room B at 2:15. Before that, I need: (1) @sarah to identify the exact commit that introduced this, (2) @mike to draft the customer communication, (3) me to coordinate the rollback. We'll do a proper post-mortem tomorrow with no blame — today, we fix. See you in 10."
    },
    relatedWords: ["blame", "post-mortem", "system", "war room", "rollback", "coordinate"]
  },
  {
    id: 50,
    category: "Social",
    emoji: "🌅",
    situation: "Starting your day with intention (morning routines, habits)",
    context: "Someone asks about your morning routine. Make it sound like you have your life together (even if you don't).",
    baseExpression: "I wake up and go to work.",
    baseArabic: "بصحى وبروح الشغل.",
    alternatives: [
      { expression: "I start my day with [small habit] before the world gets loud.", tone: "friendly", whenToUse: "When you have a grounding routine", example: "I start my day with 10 minutes of silence before the world gets loud. No phone, no music, just coffee and breathing." },
      { expression: "My morning is sacred. I protect it like a meeting with the CEO.", tone: "casual", whenToUse: "When you prioritize mornings", example: "My morning is sacred. I protect it like a meeting with the CEO. That means no emails before 9 AM." },
      { expression: "I'm not a morning person, but I'm a 'get up and move' person.", tone: "casual", whenToUse: "When you don't fit the '5 AM club' stereotype", example: "I'm not a morning person, but I'm a 'get up and move' person. A 20-minute walk wakes me up better than any alarm." },
      { expression: "I have a non-negotiable: [habit]. Everything else is flexible.", tone: "friendly", whenToUse: "When you have one anchor habit", example: "I have a non-negotiable: journaling. Three pages, no matter what. Everything else in my morning is flexible." },
      { expression: "My routine is boring, but boring is what keeps me sane.", tone: "casual", whenToUse: "When your routine is simple", example: "My routine is boring: same breakfast, same playlist, same walk. But boring is what keeps me sane in a chaotic job." },
      { expression: "I used to rush mornings. Now I stretch them. The difference is everything.", tone: "friendly", whenToUse: "When you've changed your approach", example: "I used to rush mornings. Now I stretch them — wake up earlier, move slower. The difference in my mood is everything." },
    ],
    movieExample: {
      movie: "The Devil Wears Prada",
      scene: "Miranda's morning routine",
      dialogue: ["Narrator: Miranda Priestly's demands were legendary. Her morning routine was precise. The coffee from Starbucks at exactly 7:15."],
      note: "Miranda's routine is extreme, but the principle is solid: routines reduce decision fatigue. Even small rituals matter."
    },
    practice: {
      prompt: "Your friend asks how you stay productive. You don't have a fancy routine — you just drink coffee and try not to check Instagram. Make it sound intentional.",
      hints: ["Reframe 'coffee' as a ritual", "Add one tiny mindful detail", "Connect it to a bigger value"],
      sampleAnswer: "Honestly? My 'routine' is just one cup of coffee in silence. No phone, no news, no inputs. I call it my 'buffer zone' — 10 minutes where I let my brain wake up before the world dumps information on it. It's not fancy, but it reminds me that I control the pace of my day. Everything after that is just... responding."
    },
    relatedWords: ["intention", "sacred", "non-negotiable", "buffer", "decision fatigue", "ritual"]
  },
  {
    id: 51,
    category: "Work",
    emoji: "🎯",
    situation: "Persuading stakeholders to change direction",
    context: "The team wants to stick to a failing plan. You need to convince leadership to pivot without making anyone defensive.",
    baseExpression: "I think we should do something else.",
    baseArabic: "أعتقد إننا لازم نعمل حاجة تانية.",
    alternatives: [
      { expression: "The data suggests we may be optimizing the wrong path.", tone: "professional", whenToUse: "When you have evidence to back the pivot", example: "The data suggests we may be optimizing the wrong path. Our user retention dropped 20% since we introduced the new feature." },
      { expression: "What if we reframed this as a learning opportunity?", tone: "polite", whenToUse: "When you want to depersonalize the failure", example: "What if we reframed this as a learning opportunity? We now know what doesn't work, which is valuable information." },
      { expression: "I want to challenge us to think bigger on this one.", tone: "professional", whenToUse: "When elevating the conversation beyond the current plan", example: "I want to challenge us to think bigger. Instead of fixing this feature, what if we solved the underlying user need differently?" },
      { expression: "I see the merit in what we've built, but the market is telling us something different.", tone: "polite", whenToUse: "When acknowledging effort before suggesting change", example: "I see the merit in what we've built, but the market is telling us something different. Users want simplicity, not more features." },
      { expression: "Let's be intellectually honest — this isn't working.", tone: "direct", whenToUse: "With trusted colleagues who value candor", example: "Let's be intellectually honest — this isn't working. The sooner we admit it, the sooner we build something that does." },
      { expression: "I'd like to propose a controlled experiment rather than a full pivot.", tone: "professional", whenToUse: "When you need to reduce perceived risk", example: "I'd like to propose a controlled experiment. Let's test the new approach with 5% of users for two weeks before committing." },
    ],
    movieExample: {
      movie: "Moneyball",
      scene: "Billy Beane challenges traditional scouting",
      dialogue: ["Billy: The problem we're trying to solve is that there are rich teams and there are poor teams.", "Billy: Then there's fifty feet of crap, and then there's us.", "Billy: It's an unfair game. And now we've been gutted. We're organ donors for the rich."],
      note: "Billy doesn't attack people — he attacks the system. 'The problem we're trying to solve' frames disagreement as shared problem-solving."
    },
    practice: {
      prompt: "Your team has spent 6 months on a feature that users hate. Write a 3-sentence message to your manager proposing a pivot without throwing the team under the bus.",
      hints: ["Lead with user data, not opinion", "Acknowledge the team's effort", "Propose a low-risk next step"],
      sampleAnswer: "Our beta feedback shows only 8% of users find the dashboard useful — the rest say it's overwhelming. The team built exactly what we spec'd; the issue is that we spec'd the wrong thing. I'd like to propose a 2-week design sprint focused on the one metric users actually care about: time-to-insight."
    },
    relatedWords: ["pivot", "reframe", "experiment", "intellectually honest", "merit", "optimize"]
  },
  {
    id: 52,
    category: "Work",
    emoji: "📧",
    situation: "Writing a diplomatic disagreement email",
    context: "You strongly disagree with a decision but need to maintain the relationship. Your email must be firm, respectful, and solution-oriented.",
    baseExpression: "I don't agree with this.",
    baseArabic: "مش موافق على كده.",
    alternatives: [
      { expression: "I see this differently and want to share my perspective.", tone: "polite", whenToUse: "Opening a respectful disagreement", example: "I see this differently and want to share my perspective. I believe the short-term gain may create long-term liability." },
      { expression: "I want to play devil's advocate for a moment.", tone: "professional", whenToUse: "When you want to stress-test an idea without attacking", example: "I want to play devil's advocate for a moment. What happens to our support team if 10,000 users encounter this bug on day one?" },
      { expression: "I respect the decision, but I need to flag a risk that keeps me up at night.", tone: "polite", whenToUse: "When you want to escalate concern without undermining authority", example: "I respect the decision, but I need to flag a risk that keeps me up at night: our security review never covered this integration." },
      { expression: "I think we're solving the wrong problem beautifully.", tone: "direct", whenToUse: "When the execution is good but the strategy is off", example: "I think we're solving the wrong problem beautifully. The onboarding flow is flawless — but users don't abandon because of onboarding." },
      { expression: "Could we stress-test this assumption before committing?", tone: "professional", whenToUse: "When you want to pause without blocking", example: "Could we stress-test this assumption before committing? I'm concerned we're betting on user behavior that our research doesn't support." },
      { expression: "I want to be a good partner here, which means being honest even when it's uncomfortable.", tone: "polite", whenToUse: "When trust is high and you need to deliver hard truth", example: "I want to be a good partner here, which means being honest even when it's uncomfortable. I don't think this timeline is achievable without sacrificing quality." },
    ],
    movieExample: {
      movie: "The Social Network",
      scene: "Eduardo challenges the dilution of his shares",
      dialogue: ["Eduardo: You set me up.", "Mark: You're going to blame me because you were the business head of the company?", "Eduardo: You set me up!", "Mark: Your best friend is suing you for six hundred million dollars."],
      note: "Eduardo's disagreement becomes personal because he leads with accusation. Better: 'I want to understand the math behind this dilution before we move forward.'"
    },
    practice: {
      prompt: "Your client wants to launch a product you believe is unsafe. Write an email that protects your professional integrity without burning the relationship.",
      hints: ["Separate the person from the decision", "Offer an alternative path", "Document your concern professionally"],
      sampleAnswer: "I want to flag a concern before we proceed. In my professional assessment, the current build doesn't meet the safety standards we agreed on in our contract. I'm not comfortable signing off in its current state. However, I believe we can get there in 10 days with the fixes I outlined in the attached doc. I'm available for a call today to walk through it together."
    },
    relatedWords: ["devil's advocate", "stress-test", "liability", "perspective", "flag", "assumption"]
  },
  {
    id: 53,
    category: "Work",
    emoji: "🗣️",
    situation: "Explaining a complex idea to a non-expert",
    context: "You need to explain something technical to someone who doesn't have your background. Clarity is kindness.",
    baseExpression: "It's complicated.",
    baseArabic: "ده معقد.",
    alternatives: [
      { expression: "Think of it like a traffic jam...", tone: "friendly", whenToUse: "Using analogies to bridge knowledge gaps", example: "Think of it like a traffic jam: too many requests tried to use the same road at once, and everything gridlocked." },
      { expression: "The short version is...", tone: "direct", whenToUse: "When they want the TL;DR", example: "The short version is: our database can't handle the user growth. We need to upgrade the infrastructure." },
      { expression: "Here's what happened, and here's what it means for you...", tone: "professional", whenToUse: "Connecting technical details to business impact", example: "Here's what happened: the payment gateway timed out. Here's what it means for you: we lost about 50 transactions in 10 minutes." },
      { expression: "Imagine your brain trying to remember 10,000 phone numbers at once.", tone: "casual", whenToUse: "Explaining memory/CPU issues", example: "Imagine your brain trying to remember 10,000 phone numbers at once. That's what our server was doing. It panicked." },
      { expression: "The good news is it's fixable. The bad news is it takes time.", tone: "friendly", whenToUse: "Managing expectations after explaining complexity", example: "The good news is it's fixable. The bad news is it takes about 4 hours to deploy the fix safely." },
      { expression: "I can walk you through the details, or I can just tell you when it'll be fixed.", tone: "polite", whenToUse: "Offering level of detail options", example: "I can walk you through the technical details, or I can just tell you it'll be fixed by 6 PM. Which do you prefer?" },
    ],
    movieExample: {
      movie: "The Imitation Game",
      scene: "Alan explains Enigma to the team",
      dialogue: ["Alan: It's a machine. It thinks. It thinks faster than we can.", "Commander: It thinks?", "Alan: Yes. And we need to build a machine that thinks faster than their machine."],
      note: "Alan uses simple analogies for complex concepts. 'It thinks' is technically wrong but communicationally perfect."
    },
    practice: {
      prompt: "Your CEO asks why the app is slow. The real reason is database indexing. Explain it in 2 sentences.",
      hints: ["Use a relatable analogy", "Connect it to user experience or money", "Avoid jargon completely"],
      sampleAnswer: "Think of our database like a library where all the books are piled randomly. Finding one book takes forever. We need to organize the shelves — that's 'indexing' — and it'll make everything 10x faster for users."
    },
    relatedWords: ["analogy", "infrastructure", "gridlock", "deploy", "indexing", "expectations"]
  },
  {
    id: 54,
    category: "Work",
    emoji: "💼",
    situation: "Nailing a high-stakes interview answer",
    context: "You're in an interview for your dream role. You need to sound competent, self-aware, and memorable.",
    baseExpression: "I am good at this job.",
    baseArabic: "أنا كويس في الشغلانة دي.",
    alternatives: [
      { expression: "The problem I enjoy solving most is...", tone: "professional", whenToUse: "Answering 'Why should we hire you?' with specificity", example: "The problem I enjoy solving most is translating between technical teams and business stakeholders. I speak both languages." },
      { expression: "My superpower is pattern recognition. I see connections others miss.", tone: "direct", whenToUse: "When you want to stand out with confidence", example: "My superpower is pattern recognition. In my last role, I spotted a churn signal three months before the data team did." },
      { expression: "I'm not the smartest person in the room, but I'm the most curious.", tone: "friendly", whenToUse: "When humility and hunger are valued", example: "I'm not the smartest person in the room, but I'm the most curious. I ask the questions everyone else is afraid to ask." },
      { expression: "What excites me about this role is the opportunity to...", tone: "professional", whenToUse: "Connecting your motivation to their mission", example: "What excites me about this role is the opportunity to build products that actually help people learn — not just monetize attention." },
      { expression: "My biggest failure taught me that...", tone: "polite", whenToUse: "Turning weakness questions into strength stories", example: "My biggest failure taught me that speed without direction is just expensive motion. Now I always align on the 'why' before the 'how.'" },
      { expression: "I want to work here because your approach to X is the opposite of what I've seen elsewhere.", tone: "professional", whenToUse: "Showing deep research and genuine interest", example: "I want to work here because your approach to user research is the opposite of what I've seen elsewhere. You actually talk to users before building." },
    ],
    movieExample: {
      movie: "The Pursuit of Happyness",
      scene: "Chris makes an impression at the interview",
      dialogue: ["Chris: I was arrested for traffic tickets.", "Interviewer: What?", "Chris: I ran. But I couldn't put the toothpaste back in the tube.", "Interviewer: (laughs) Chris, you're an interesting guy."],
      note: "Chris is honest, unexpected, and memorable. In interviews, being 'interesting' beats being 'perfect.'"
    },
    practice: {
      prompt: "The interviewer asks: 'Tell me about a time you failed.' Give an answer that makes them want to hire you more.",
      hints: ["Pick a real failure, not a humblebrag", "Show what you learned with specific changed behavior", "Connect it to how you'd handle this role"],
      sampleAnswer: "Two years ago, I launched a feature without user testing because I was overconfident. It bombed. Zero adoption. I learned that my instincts are a starting point, not a conclusion. Since then, I've interviewed at least 5 users before every launch. At this company, that discipline would mean I respect your user-centered process instead of overriding it."
    },
    relatedWords: ["pattern recognition", "curiosity", "alignment", "humility", "memorable", "instincts"]
  },
  {
    id: 55,
    category: "Work",
    emoji: "📊",
    situation: "Presenting data to leadership",
    context: "You have numbers to share. You want people to actually listen, understand, and act.",
    baseExpression: "The numbers show...",
    baseArabic: "الأرقام بتقول...",
    alternatives: [
      { expression: "Here's the story the data tells us...", tone: "professional", whenToUse: "When you want to narrative-frame data", example: "Here's the story the data tells us: our users love the product but hate the checkout process." },
      { expression: "The big picture is...", tone: "casual", whenToUse: "Summarizing complex data simply", example: "The big picture is we're growing 20% month-over-month but our churn is catching up." },
      { expression: "What jumps out immediately is...", tone: "direct", whenToUse: "Highlighting a surprising finding", example: "What jumps out immediately is that 80% of our support tickets are about the same feature." },
      { expression: "To put this in perspective...", tone: "professional", whenToUse: "Making numbers relatable", example: "To put this in perspective, that's more users than the population of Iceland." },
      { expression: "The bottom line is...", tone: "direct", whenToUse: "When people want the conclusion, not the journey", example: "The bottom line is we need to invest in retention or all this growth is wasted." },
      { expression: "If we only remember one thing from this presentation, it should be...", tone: "professional", whenToUse: "Closing with a memorable takeaway", example: "If we only remember one thing from this presentation, it should be: our best users come from referrals, not ads." },
    ],
    movieExample: {
      movie: "Moneyball",
      scene: "Peter explains the data to scouts",
      dialogue: ["Peter: Your goal shouldn't be to buy players. Your goal should be to buy wins.", "Scout: Same thing.", "Peter: No. To buy wins, you buy runs. We need to change the way we think."],
      note: "Peter reframes the data. Instead of 'here are stats,' he says 'here's what the stats mean for our decisions.'"
    },
    practice: {
      prompt: "Your team meeting is in 5 minutes. You need to explain that sales dropped 15% last month but customer satisfaction is at an all-time high. Frame it positively but honestly.",
      hints: ["Lead with the positive to maintain morale", "Explain the 'why' behind the drop", "End with a clear action plan"],
      sampleAnswer: "I want to share some mixed but ultimately encouraging news. Our NPS score hit 72 — the highest ever. However, sales dropped 15% because our competitor launched a discount campaign. The good news? Our customers love us more than ever. Let's discuss a targeted promotion to win back the price-sensitive segment without devaluing our brand."
    },
    relatedWords: ["narrative", "churn", "retention", "perspective", "bottom line", "takeaway"]
  },
];

export default situations;
