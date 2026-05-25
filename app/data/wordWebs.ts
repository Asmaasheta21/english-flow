import { WordWeb } from "../types";

export const wordWebs: WordWeb[] = [
  {
    word: "get",
    meaning: "to receive, obtain, become, or understand",
    arabic: "يحصل على / يفهم / يصبح",
    level: "A1",
    commonPhrases: [
      "get up", "get on", "get off", "get in", "get out",
      "get over", "get along", "get away", "get back", "get rid of"
    ],
    nodes: [
      { word: "obtain", type: "synonym", example: "Where did you obtain that information?" },
      { word: "receive", type: "synonym", example: "I received your email yesterday." },
      { word: "understand", type: "synonym", example: "Do you understand what I mean?" },
      { word: "become", type: "synonym", example: "It's becoming cold outside." },
      { word: "lose", type: "antonym", example: "I don't want to lose this opportunity." },
      { word: "give", type: "antonym", example: "Give me a hand with this." },
      { word: "get along with", type: "collocation", example: "Do you get along with your new roommate?" },
      { word: "get over", type: "collocation", example: "She's still getting over her cold." },
      { word: "get rid of", type: "collocation", example: "We need to get rid of these old boxes." },
      { word: "get the hang of", type: "idiom", example: "Don't worry, you'll get the hang of it soon." },
      { word: "get a life", type: "idiom", example: "Stop working 24/7 — get a life!" },
      { word: "get real", type: "idiom", example: "You think you'll win the lottery? Get real!" },
    ]
  },
  {
    word: "make",
    meaning: "to create, force, earn, or cause",
    arabic: "يصنع / يجبر / يكسب",
    level: "A1",
    commonPhrases: [
      "make up", "make out", "make sure", "make sense", "make fun of",
      "make a decision", "make an effort", "make money", "make friends", "make progress"
    ],
    nodes: [
      { word: "create", type: "synonym", example: "Let's create something amazing together." },
      { word: "force", type: "synonym", example: "Don't force yourself to finish it tonight." },
      { word: "earn", type: "synonym", example: "She earns a good salary." },
      { word: "destroy", type: "antonym", example: "The storm destroyed the crops." },
      { word: "break", type: "antonym", example: "Be careful not to break the glass." },
      { word: "make sense", type: "collocation", example: "This explanation doesn't make sense." },
      { word: "make sure", type: "collocation", example: "Make sure you lock the door." },
      { word: "make up your mind", type: "idiom", example: "Make up your mind — we don't have all day!" },
      { word: "make a mountain out of a molehill", type: "idiom", example: "You're making a mountain out of a molehill — it's not that serious." },
      { word: "make ends meet", type: "idiom", example: "It's hard to make ends meet with one income." },
    ]
  },
  {
    word: "take",
    meaning: "to grab, consume, require, or accept",
    arabic: "يأخذ / يستهلك / يتطلب",
    level: "A1",
    commonPhrases: [
      "take off", "take on", "take up", "take away", "take care of",
      "take a break", "take a look", "take advantage", "take place", "take your time"
    ],
    nodes: [
      { word: "grab", type: "synonym", example: "Grab a seat — the show's about to start." },
      { word: "accept", type: "synonym", example: "I accept your apology." },
      { word: "give", type: "antonym", example: "Give me a moment to think." },
      { word: "refuse", type: "antonym", example: "I refuse to accept these terms." },
      { word: "take your time", type: "collocation", example: "Take your time — there's no rush." },
      { word: "take place", type: "collocation", example: "The meeting will take place on Monday." },
      { word: "take care of", type: "collocation", example: "I'll take care of the paperwork." },
      { word: "take it easy", type: "idiom", example: "Take it easy this weekend — you've earned it." },
      { word: "take it or leave it", type: "idiom", example: "That's my final offer — take it or leave it." },
      { word: "take a rain check", type: "idiom", example: "Can I take a rain check on dinner? I'm exhausted." },
    ]
  },
  {
    word: "look",
    meaning: "to see, appear, search, or face a direction",
    arabic: "ينظر / يبدو / يبحث",
    level: "A1",
    commonPhrases: [
      "look for", "look after", "look forward to", "look into", "look out",
      "look up", "look down on", "look out for", "take a look", "have a look"
    ],
    nodes: [
      { word: "see", type: "synonym", example: "Did you see the news this morning?" },
      { word: "appear", type: "synonym", example: "She appears tired today." },
      { word: "search", type: "synonym", example: "I'm searching for my keys." },
      { word: "ignore", type: "antonym", example: "Don't ignore the warning signs." },
      { word: "look forward to", type: "collocation", example: "I look forward to meeting you." },
      { word: "look into", type: "collocation", example: "I'll look into the issue and get back to you." },
      { word: "look after", type: "collocation", example: "Can you look after my cat while I'm away?" },
      { word: "look on the bright side", type: "idiom", example: "Look on the bright side — at least we learned something." },
      { word: "look down on", type: "idiom", example: "She looks down on people who didn't go to college." },
    ]
  },
  {
    word: "come",
    meaning: "to move toward, happen, or reach",
    arabic: "يأتي / يحدث / يصل",
    level: "A1",
    commonPhrases: [
      "come back", "come up with", "come across", "come on", "come in",
      "come out", "come over", "come true", "come to terms with", "come in handy"
    ],
    nodes: [
      { word: "arrive", type: "synonym", example: "When did you arrive?" },
      { word: "approach", type: "synonym", example: "Winter is approaching fast." },
      { word: "leave", type: "antonym", example: "I have to leave early today." },
      { word: "go", type: "antonym", example: "Let's go to the beach." },
      { word: "come up with", type: "collocation", example: "Can you come up with a better idea?" },
      { word: "come across", type: "collocation", example: "I came across an old photo yesterday." },
      { word: "come true", type: "collocation", example: "All your dreams will come true." },
      { word: "come in handy", type: "idiom", example: "This tool will come in handy later." },
      { word: "come rain or shine", type: "idiom", example: "I'll be there, come rain or shine." },
    ]
  },
  {
    word: "go",
    meaning: "to move, leave, become, or function",
    arabic: "يذهب / يصبح / يعمل",
    level: "A1",
    commonPhrases: [
      "go on", "go out", "go over", "go through", "go away",
      "go back", "go ahead", "go wrong", "go well", "go bankrupt"
    ],
    nodes: [
      { word: "leave", type: "synonym", example: "I need to leave now." },
      { word: "travel", type: "synonym", example: "I love to travel." },
      { word: "stay", type: "antonym", example: "Please stay — the party's just starting." },
      { word: "arrive", type: "antonym", example: "When did you arrive?" },
      { word: "go over", type: "collocation", example: "Let's go over the plan one more time." },
      { word: "go through", type: "collocation", example: "She's going through a tough time." },
      { word: "go ahead", type: "collocation", example: "Go ahead — I'm listening." },
      { word: "go the extra mile", type: "idiom", example: "She always goes the extra mile for her clients." },
      { word: "go with the flow", type: "idiom", example: "I prefer to go with the flow rather than plan everything." },
    ]
  },
  {
    word: "know",
    meaning: "to understand, recognize, or be familiar with",
    arabic: "يعرف / يفهم",
    level: "A1",
    commonPhrases: [
      "know about", "know of", "get to know", "as far as I know",
      "know by heart", "know inside out", "know better", "let someone know"
    ],
    nodes: [
      { word: "understand", type: "synonym", example: "Do you understand the instructions?" },
      { word: "recognize", type: "synonym", example: "I didn't recognize you with the new haircut!" },
      { word: "ignore", type: "antonym", example: "Don't ignore the facts." },
      { word: "forget", type: "antonym", example: "I forgot her name." },
      { word: "know by heart", type: "collocation", example: "I know this poem by heart." },
      { word: "get to know", type: "collocation", example: "I'd love to get to know you better." },
      { word: "know the ropes", type: "idiom", example: "Don't worry — she knows the ropes around here." },
      { word: "know-it-all", type: "idiom", example: "He's such a know-it-all. It's exhausting." },
    ]
  },
  {
    word: "think",
    meaning: "to have an opinion, consider, or believe",
    arabic: "يفكر / يعتقد / يرى",
    level: "A1",
    commonPhrases: [
      "think about", "think of", "think over", "think ahead",
      "think twice", "think out loud", "think big", "think on your feet"
    ],
    nodes: [
      { word: "believe", type: "synonym", example: "I believe we can finish on time." },
      { word: "consider", type: "synonym", example: "Please consider my proposal." },
      { word: "doubt", type: "antonym", example: "I doubt that's true." },
      { word: "ignore", type: "antonym", example: "Don't ignore the warning signs." },
      { word: "think over", type: "collocation", example: "Let me think it over before deciding." },
      { word: "think twice", type: "collocation", example: "Think twice before quitting your job." },
      { word: "think out loud", type: "idiom", example: "Sorry, I'm just thinking out loud." },
      { word: "think on your feet", type: "idiom", example: "In this job, you need to think on your feet." },
    ]
  },
  {
    word: "say",
    meaning: "to speak, express, or state",
    arabic: "يقول / يعبر",
    level: "A1",
    commonPhrases: [
      "say hello", "say goodbye", "say sorry", "say yes/no",
      "say the least", "say no more", "that is to say", "needless to say"
    ],
    nodes: [
      { word: "tell", type: "synonym", example: "Tell me what happened." },
      { word: "state", type: "synonym", example: "Please state your name clearly." },
      { word: "whisper", type: "synonym", example: "She whispered the secret to me." },
      { word: "keep quiet", type: "antonym", example: "Keep quiet — they're sleeping." },
      { word: "say no more", type: "idiom", example: "Say no more — I'm in!" },
      { word: "easier said than done", type: "idiom", example: "Saving money is easier said than done." },
      { word: "have a say", type: "idiom", example: "Everyone should have a say in this decision." },
    ]
  },
  {
    word: "give",
    meaning: "to hand over, provide, or yield",
    arabic: "يعطي / يقدم / يستسلم",
    level: "A1",
    commonPhrases: [
      "give up", "give in", "give away", "give back", "give out",
      "give a hand", "give a call", "give a try", "give credit", "give permission"
    ],
    nodes: [
      { word: "offer", type: "synonym", example: "Can I offer you some coffee?" },
      { word: "provide", type: "synonym", example: "We provide 24/7 support." },
      { word: "take", type: "antonym", example: "Take what you need." },
      { word: "receive", type: "antonym", example: "Did you receive my package?" },
      { word: "give up", type: "collocation", example: "Never give up on your dreams." },
      { word: "give in", type: "collocation", example: "She finally gave in and agreed." },
      { word: "give credit where it's due", type: "idiom", example: "I don't like him, but I give credit where it's due — he's talented." },
    ]
  },
  {
    word: "find",
    meaning: "to discover, locate, or realize",
    arabic: "يجد / يكتشف / يدرك",
    level: "A1",
    commonPhrases: [
      "find out", "find yourself", "find time", "find a way",
      "find fault with", "find common ground", "find peace"
    ],
    nodes: [
      { word: "discover", type: "synonym", example: "We discovered a hidden beach." },
      { word: "locate", type: "synonym", example: "Can you locate the missing file?" },
      { word: "lose", type: "antonym", example: "I don't want to lose you." },
      { word: "hide", type: "antonym", example: "Where did you hide the keys?" },
      { word: "find out", type: "collocation", example: "I'll find out and let you know." },
      { word: "find yourself", type: "collocation", example: "Travel helps you find yourself." },
      { word: "find common ground", type: "idiom", example: "Let's find common ground and move forward." },
    ]
  },
  {
    word: "feel",
    meaning: "to experience emotion, touch, or believe",
    arabic: "يشعر / يلمس / يعتقد",
    level: "A1",
    commonPhrases: [
      "feel like", "feel free", "feel sorry for", "feel at home",
      "feel the pinch", "feel under the weather", "feel on top of the world"
    ],
    nodes: [
      { word: "sense", type: "synonym", example: "I sense some tension in the room." },
      { word: "experience", type: "synonym", example: "I experienced real freedom there." },
      { word: "numb", type: "antonym", example: "My fingers went numb from the cold." },
      { word: "feel free", type: "collocation", example: "Feel free to ask anything." },
      { word: "feel like", type: "collocation", example: "I feel like pizza tonight." },
      { word: "feel under the weather", type: "idiom", example: "I'm feeling under the weather — I might stay home." },
      { word: "feel the pinch", type: "idiom", example: "With inflation, everyone is feeling the pinch." },
    ]
  },
];

export default wordWebs;
