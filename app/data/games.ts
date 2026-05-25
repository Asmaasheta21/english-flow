import { GameQuestion } from "../types";

export const scrambleQuestions: GameQuestion[] = [
  {
    id: 1,
    type: "scramble",
    question: "Build this sentence: 'I look forward to meeting you.'",
    correctAnswer: "I look forward to meeting you",
    words: ["I", "look", "forward", "to", "meeting", "you", "am", "seeing", "the"],
    explanation: "'Look forward to' is a phrasal verb. Note: 'to' here is a preposition, so the verb after it uses -ing.",
    difficulty: "easy"
  },
  {
    id: 2,
    type: "scramble",
    question: "Build this sentence: 'Could you walk me through this?'",
    correctAnswer: "Could you walk me through this",
    words: ["Could", "you", "walk", "me", "through", "this", "help", "with", "explain"],
    explanation: "'Walk someone through something' means to explain step by step.",
    difficulty: "easy"
  },
  {
    id: 3,
    type: "scramble",
    question: "Build this sentence: 'I'm going to have to pass this time.'",
    correctAnswer: "I'm going to have to pass this time",
    words: ["I'm", "going", "to", "have", "pass", "this", "time", "want", "need", "skip"],
    explanation: "'Pass this time' is a polite way to decline without saying 'no' directly.",
    difficulty: "medium"
  },
  {
    id: 4,
    type: "scramble",
    question: "Build this sentence: 'This calls for a celebration!'",
    correctAnswer: "This calls for a celebration",
    words: ["This", "calls", "for", "a", "celebration", "needs", "is", "party", "time"],
    explanation: "'Call for' means to require or demand something.",
    difficulty: "easy"
  },
  {
    id: 5,
    type: "scramble",
    question: "Build this sentence: 'I don't have the bandwidth right now.'",
    correctAnswer: "I don't have the bandwidth right now",
    words: ["I", "don't", "have", "the", "bandwidth", "right", "now", "time", "capacity", "energy"],
    explanation: "'Bandwidth' is modern workplace slang for time/mental capacity.",
    difficulty: "medium"
  },
  {
    id: 6,
    type: "scramble",
    question: "Build this sentence: 'Let's play it by ear.'",
    correctAnswer: "Let's play it by ear",
    words: ["Let's", "play", "it", "by", "ear", "see", "what", "happens", "plan"],
    explanation: "'Play it by ear' means to decide as things happen, without a fixed plan.",
    difficulty: "medium"
  },
  {
    id: 7,
    type: "scramble",
    question: "Build this sentence: 'I see it differently.'",
    correctAnswer: "I see it differently",
    words: ["I", "see", "it", "differently", "think", "disagree", "view", "opinion"],
    explanation: "A polite way to disagree without saying 'you're wrong.'",
    difficulty: "easy"
  },
  {
    id: 8,
    type: "scramble",
    question: "Build this sentence: 'I'm up for anything.'",
    correctAnswer: "I'm up for anything",
    words: ["I'm", "up", "for", "anything", "ready", "whatever", "open", "flexible"],
    explanation: "'Up for' means willing to do something.",
    difficulty: "easy"
  },
  {
    id: 9,
    type: "scramble",
    question: "Build this sentence: 'Could you put me through to billing?'",
    correctAnswer: "Could you put me through to billing",
    words: ["Could", "you", "put", "me", "through", "to", "billing", "transfer", "connect", "department"],
    explanation: "'Put someone through' means to transfer a phone call.",
    difficulty: "medium"
  },
  {
    id: 10,
    type: "scramble",
    question: "Build this sentence: 'It didn't live up to the hype.'",
    correctAnswer: "It didn't live up to the hype",
    words: ["It", "didn't", "live", "up", "to", "the", "hype", "expectations", "meet", "disappoint"],
    explanation: "'Live up to' means to meet expectations.",
    difficulty: "hard"
  },
];

export const contextQuestions: GameQuestion[] = [
  {
    id: 1,
    type: "context",
    question: "Choose the best expression for this situation: Your friend just got promoted.",
    correctAnswer: "You deserve it! All those late nights finally paid off.",
    options: [
      "You deserve it! All those late nights finally paid off.",
      "That's nice.",
      "I don't care about your job.",
      "You got lucky."
    ],
    context: "Celebrating good news",
    explanation: "'You deserve it' acknowledges their effort. 'Paid off' means their hard work produced results.",
    difficulty: "easy"
  },
  {
    id: 2,
    type: "context",
    question: "Choose the best expression: You need to ask your boss for a day off tomorrow.",
    correctAnswer: "I need to take a sick day. I'll check my emails in the afternoon if I'm feeling better.",
    options: [
      "I'm not coming tomorrow. Deal with it.",
      "I need to take a sick day. I'll check my emails in the afternoon if I'm feeling better.",
      "I hate this job so I'm staying home.",
      "Tomorrow is my day, not yours."
    ],
    context: "Professional communication",
    explanation: "Professional + shows responsibility ('check emails') = best option.",
    difficulty: "easy"
  },
  {
    id: 3,
    type: "context",
    question: "Choose the best expression: A colleague asks for help but you're overwhelmed.",
    correctAnswer: "I don't have the bandwidth right now, but I'd love to revisit this next month.",
    options: [
      "No. I'm busy.",
      "I don't have the bandwidth right now, but I'd love to revisit this next month.",
      "Why are you always asking me?",
      "Ask someone else."
    ],
    context: "Declining work politely",
    explanation: "'Bandwidth' is professional slang. Adding 'revisit next month' shows you still care.",
    difficulty: "medium"
  },
  {
    id: 4,
    type: "context",
    question: "Choose the best expression: You're at a coffee shop and want to try something new.",
    correctAnswer: "What do you recommend? I'm in the mood for something sweet.",
    options: [
      "Give me your best drink.",
      "What do you recommend? I'm in the mood for something sweet.",
      "I don't know what I want. You choose.",
      "Whatever is cheapest."
    ],
    context: "Social interaction",
    explanation: "Giving context ('in the mood for sweet') helps them recommend better.",
    difficulty: "easy"
  },
  {
    id: 5,
    type: "context",
    question: "Choose the best expression: Your team wants to launch in 2 weeks. You think it needs more testing.",
    correctAnswer: "I love the energy, but from a quality perspective, 2 weeks feels tight. What if we soft launch with 50 users first?",
    options: [
      "This is a terrible idea. We'll fail.",
      "I love the energy, but from a quality perspective, 2 weeks feels tight. What if we soft launch with 50 users first?",
      "You guys are crazy. I'm not participating.",
      "Whatever. Do what you want."
    ],
    context: "Professional disagreement",
    explanation: "Acknowledge enthusiasm first, then express concern, then offer compromise.",
    difficulty: "hard"
  },
  {
    id: 6,
    type: "context",
    question: "Choose the best expression: You meet someone at a party and want to start a conversation.",
    correctAnswer: "What brings you here? I'm here for the design workshop.",
    options: [
      "Who are you?",
      "What brings you here? I'm here for the design workshop.",
      "This party is boring, right?",
      "Do you have money?"
    ],
    context: "Social small talk",
    explanation: "'What brings you here?' is open-ended and gives them something to share.",
    difficulty: "easy"
  },
  {
    id: 7,
    type: "context",
    question: "Choose the best expression: Your food arrived cold at a restaurant.",
    correctAnswer: "I'm afraid this isn't what I expected. The food is cold. Could I get a fresh plate, please?",
    options: [
      "This is disgusting! I want a refund now!",
      "I'm afraid this isn't what I expected. The food is cold. Could I get a fresh plate, please?",
      "Whatever. I'll eat it cold.",
      "Your kitchen is terrible."
    ],
    context: "Customer service",
    explanation: "Calm + specific problem + polite request = best outcome.",
    difficulty: "medium"
  },
  {
    id: 8,
    type: "context",
    question: "Choose the best expression: A friend invites you to a concert but you can't go.",
    correctAnswer: "I'm going to have to pass this time. The lineup is amazing though — take videos for me!",
    options: [
      "Concerts are stupid. No.",
      "I'm going to have to pass this time. The lineup is amazing though — take videos for me!",
      "I hate that band. Find someone else.",
      "Maybe. I'll let you know. (never responds)"
    ],
    context: "Social decline",
    explanation: "'Pass this time' is casual and kind. Adding enthusiasm for their plan softens the decline.",
    difficulty: "easy"
  },
  {
    id: 9,
    type: "context",
    question: "Choose the best expression: You want to ask a senior colleague to review your work.",
    correctAnswer: "I could use a second pair of eyes on this report. Does the tone sound right to you?",
    options: [
      "Read this. Tell me if it's good.",
      "I could use a second pair of eyes on this report. Does the tone sound right to you?",
      "You're old so you know better. Check this.",
      "I don't trust myself. Help."
    ],
    context: "Professional request",
    explanation: "'Second pair of eyes' is humble but not helpless. Asking a specific question shows you thought about it.",
    difficulty: "medium"
  },
  {
    id: 10,
    type: "context",
    question: "Choose the best expression: You're introducing yourself to a new team.",
    correctAnswer: "Hi everyone, I'm the new frontend developer. When I'm not coding, I'm trying to perfect my homemade pizza. Excited to learn from all of you!",
    options: [
      "I'm new. Don't talk to me.",
      "Hi everyone, I'm the new frontend developer. When I'm not coding, I'm trying to perfect my homemade pizza. Excited to learn from all of you!",
      "I'm better than all of you. Watch me.",
      "I don't know why I'm here."
    ],
    context: "Professional introduction",
    explanation: "Name + role + one personal detail + openness = memorable and approachable.",
    difficulty: "easy"
  },
];

export const shadowQuestions: GameQuestion[] = [
  {
    id: 1,
    type: "shadow",
    question: "Listen and repeat: 'I look forward to meeting you.'",
    correctAnswer: "I look forward to meeting you",
    explanation: "Practice the intonation: 'look FORward TO meeting YOU.' Stress falls on the key words.",
    difficulty: "easy"
  },
  {
    id: 2,
    type: "shadow",
    question: "Listen and repeat: 'Could you walk me through this?'",
    correctAnswer: "Could you walk me through this",
    explanation: "'Walk me through' — your voice should rise slightly on 'through' to show it's a question.",
    difficulty: "easy"
  },
  {
    id: 3,
    type: "shadow",
    question: "Listen and repeat: 'I don't have the bandwidth right now.'",
    correctAnswer: "I don't have the bandwidth right now",
    explanation: "'Bandwidth' — stress on BAND. This is casual professional English.",
    difficulty: "medium"
  },
  {
    id: 4,
    type: "shadow",
    question: "Listen and repeat: 'This calls for a celebration!'",
    correctAnswer: "This calls for a celebration",
    explanation: "Exclamation! Your voice should rise with excitement on 'celebration!'",
    difficulty: "easy"
  },
  {
    id: 5,
    type: "shadow",
    question: "Listen and repeat: 'I'm going to have to pass this time.'",
    correctAnswer: "I'm going to have to pass this time",
    explanation: "Polite decline. Keep your tone soft and apologetic on 'pass this time.'",
    difficulty: "medium"
  },
  {
    id: 6,
    type: "shadow",
    question: "Listen and repeat: 'I see it differently.'",
    correctAnswer: "I see it differently",
    explanation: "Disagreeing politely. Stress on 'DIFFerently' to emphasize your alternative view.",
    difficulty: "easy"
  },
  {
    id: 7,
    type: "shadow",
    question: "Listen and repeat: 'Let's play it by ear.'",
    correctAnswer: "Let's play it by ear",
    explanation: "Casual and relaxed. Your tone should be easy-going — like you're suggesting something fun.",
    difficulty: "medium"
  },
  {
    id: 8,
    type: "shadow",
    question: "Listen and repeat: 'I'm up for anything.'",
    correctAnswer: "I'm up for anything",
    explanation: "Friendly and open. Stress on 'UP' and 'ANYthing' to show enthusiasm.",
    difficulty: "easy"
  },
  {
    id: 9,
    type: "shadow",
    question: "Listen and repeat: 'Could you put me through to billing?'",
    correctAnswer: "Could you put me through to billing",
    explanation: "Phone English. 'Put me THROUGH' — stress on through. Keep it polite but clear.",
    difficulty: "medium"
  },
  {
    id: 10,
    type: "shadow",
    question: "Listen and repeat: 'It didn't live up to the hype.'",
    correctAnswer: "It didn't live up to the hype",
    explanation: "Expressing disappointment. Your voice should drop slightly on 'hype' to show letdown.",
    difficulty: "hard"
  },
];

export default { scrambleQuestions, contextQuestions, shadowQuestions };
