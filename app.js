/**
 * BE-FORMS VOICE ACADEMY - CORE APPLICATION LOGIC
 * Master 'Be' as a Main Verb (Am, Is, Are, Was, Were)
 * 4 Sentence Types: Positive Statement, Negative Statement, Yes/No Question, Wh- Question
 * Web Speech API (Recognition + Synthesis) & Pedagogical Diagnostic Engine
 */

// ============================================================================
// 1. COMPREHENSIVE VOCABULARY BANK (User's Exact Dataset)
// Loaded from data/word_bank.json with embedded fallback
// ============================================================================
let WORD_BANK = {
  family: {
    parents: ["mother", "father", "husband", "wife", "daughter", "son", "brother", "sister"],
    grandparents: ["grandmother", "grandfather", "grandchildren", "granddaughter", "grandson"],
    inLaws: ["mother-in-law", "father-in-law", "sister-in-law", "brother-in-law", "son-in-law", "daughter-in-law"],
    extended: ["cousin", "uncle", "aunt", "aunty", "nephew", "niece"],
    stages: ["baby", "toddler", "girl", "boy", "teenager", "adult"]
  },
  professions: [
    "teacher", "doctor", "nurse", "engineer", "artist", "painter", "driver", 
    "lawyer", "journalist", "TV anchor", "news reader", "vegetable seller", 
    "businessman", "shopkeeper", "builder", "baker", "beautician", 
    "fashion designer", "chess player", "cricketer", "football player", 
    "singer", "dancer", "actor"
  ],
  adjectives: {
    colors: ["red", "blue", "white", "green", "yellow", "pink", "black", "brown", "purple", "orange"],
    build: ["tall", "short", "overweight", "obese", "stout", "chubby", "slim", "skinny", "lean"],
    dimensions: [
      "big", "small", "little", "wide", "narrow", "deep", "rough", "smooth", 
      "high", "low", "heavy", "light", "shallow", "clean", "dirty", "hot", 
      "cold", "long", "short", "rich", "poor", "loud", "quiet", "thin", 
      "thick", "round", "square", "sharp", "blunt", "tight", "loose", "near", "far"
    ]
  },
  feelings: [
    "calm", "relaxed", "pleased", "cheerful", "happy", "delighted", "lucky", 
    "confident", "proud", "interested", "curious", "surprised", "shocked", 
    "excited", "thrilled", "amazed", "sad", "unhappy", "upset", "miserable", 
    "depressed", "lonely", "disappointed", "unimpressed", "disgusted", "angry", 
    "furious", "frustrated", "annoyed", "irritated", "scared", "frightened", 
    "terrified", "worried", "anxious", "nervous", "stressed", "jealous", 
    "embarrassed", "confused", "tired", "exhausted", "bored", "distracted", "serious"
  ],
  personality: [
    "friendly", "unfriendly", "talkative", "caring", "sensitive", "insensitive", 
    "reasonable", "unreasonable", "kind", "unkind", "secretive", "mature", 
    "immature", "cautious", "generous", "mean", "brave", "funny", "patient", 
    "impatient", "lazy", "polite", "rude", "shy", "arrogant", "intelligent", 
    "nervous", "silly", "selfish", "honest", "dishonest", "supportive", 
    "reliable", "unreliable", "talented"
  ],
  weatherTime: {
    time: ["day", "night", "morning", "afternoon", "evening", "twilight", "dawn", "dusk"],
    seasons: ["spring", "summer", "winter", "rainy season", "autumn"],
    weather: [
      "hot", "scorching hot", "boiling hot", "warm", "cold", "cool", 
      "clear", "cloudy", "dry", "humid", "foggy", "misty", "gusty", "windy"
    ]
  },
  locations: [
    "in the room", "at the hospital", "in the class", "at home", 
    "in the garden", "at the clinic", "in the library", "at the station"
  ]
};

// ============================================================================
// 2. CURATED QUESTION TEMPLATE REPOSITORY
// Loaded from data/questions.json with embedded fallback
// ============================================================================
let QUESTION_TEMPLATES = [
  // User's Core Samples
  {
    category: "Jobs & Professions",
    catIcon: "👨‍⚕️",
    baseSentence: "He is a doctor.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement using your voice:",
    expectedAnswers: ["he is not a doctor", "he isn't a doctor", "he's not a doctor"],
    formula: "[Subject] + is + not + a doctor",
    simCorrect: "He is not a doctor.",
    simMistakes: ["He is doctor.", "He not a doctor.", "Is he a doctor?"]
  },
  {
    category: "Jobs & Professions",
    catIcon: "👨‍⚕️",
    baseSentence: "He is a doctor.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Transform this into a Yes/No Question and speak it aloud:",
    expectedAnswers: ["is he a doctor", "is he a doctor?"],
    formula: "Is + [Subject] + a doctor + ?",
    simCorrect: "Is he a doctor?",
    simMistakes: ["He is a doctor?", "Does he a doctor?", "Who is he?"]
  },
  {
    category: "Jobs & Professions",
    catIcon: "👨‍⚕️",
    baseSentence: "He is a doctor.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about who he is or what his profession is:",
    expectedAnswers: ["who is he", "who is he?", "what is he", "what is he?", "what is his job"],
    formula: "Who / What + is + he + ?",
    simCorrect: "Who is he?",
    simMistakes: ["Who he is?", "Is he a doctor?", "Where is he doctor?"]
  },
  {
    category: "Adjectives & Build",
    catIcon: "🏃‍♀️",
    baseSentence: "She is a fast runner.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Turn this into a Negative Statement orally:",
    expectedAnswers: ["she is not a fast runner", "she isn't a fast runner", "she's not a fast runner"],
    formula: "[Subject] + is + not + a fast runner",
    simCorrect: "She is not a fast runner.",
    simMistakes: ["She is fast runner.", "She not fast runner.", "Is she a fast runner?"]
  },
  {
    category: "Adjectives & Build",
    catIcon: "🏃‍♀️",
    baseSentence: "She is a fast runner.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Make a Yes/No Question and speak it clearly:",
    expectedAnswers: ["is she a fast runner", "is she a fast runner?"],
    formula: "Is + she + a fast runner + ?",
    simCorrect: "Is she a fast runner?",
    simMistakes: ["She is a fast runner?", "Does she a fast runner?", "She is fast?"]
  },
  {
    category: "Locations",
    catIcon: "🚪",
    baseSentence: "He is in the room.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about his location (Where):",
    expectedAnswers: ["where is he", "where is he?", "where's he", "where's he?"],
    formula: "Where + is + he + ?",
    simCorrect: "Where is he?",
    simMistakes: ["Where he is?", "Where is in the room?", "Is he in the room?"]
  },
  {
    category: "Locations",
    catIcon: "🏥",
    baseSentence: "She is at the hospital.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement aloud:",
    expectedAnswers: ["she is not at the hospital", "she isn't at the hospital", "she's not at the hospital"],
    formula: "She + is + not + at the hospital",
    simCorrect: "She is not at the hospital.",
    simMistakes: ["She not at the hospital.", "She is at the hospital not.", "Is she at hospital?"]
  },
  {
    category: "Locations",
    catIcon: "🏥",
    baseSentence: "She is at the hospital.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Convert this into a Yes/No Question orally:",
    expectedAnswers: ["is she at the hospital", "is she at the hospital?"],
    formula: "Is + she + at the hospital + ?",
    simCorrect: "Is she at the hospital?",
    simMistakes: ["She is at the hospital?", "Where is she?", "Does she at the hospital?"]
  },
  {
    category: "Adjectives & Wealth",
    catIcon: "🚗",
    baseSentence: "It is a very costly car.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement orally:",
    expectedAnswers: ["it is not a very costly car", "it isn't a very costly car", "it's not a very costly car"],
    formula: "It + is + not + a very costly car",
    simCorrect: "It is not a very costly car.",
    simMistakes: ["It is very costly car.", "It not a very costly car.", "Is it costly?"]
  },
  {
    category: "Feelings & Wealth",
    catIcon: "💰",
    baseSentence: "I am very rich.",
    baseVerb: "am",
    baseTense: "present",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement for this sentence:",
    expectedAnswers: ["i am not very rich", "i'm not very rich"],
    formula: "I + am + not + very rich",
    simCorrect: "I am not very rich.",
    simMistakes: ["I not very rich.", "I am very rich not.", "I aren't rich."]
  },
  {
    category: "Feelings & Wealth",
    catIcon: "💰",
    baseSentence: "I am very rich.",
    baseVerb: "am",
    baseTense: "present",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Make a Yes/No Question inquiring about this state (Are you / Am I):",
    expectedAnswers: ["are you very rich", "are you very rich?", "am i very rich", "am i very rich?"],
    formula: "Are you / Am I + very rich + ?",
    simCorrect: "Are you very rich?",
    simMistakes: ["You are very rich?", "Do you very rich?", "Who is rich?"]
  },
  {
    category: "Personality",
    catIcon: "💛",
    baseSentence: "They are very kind.",
    baseVerb: "are",
    baseTense: "present",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement orally:",
    expectedAnswers: ["they are not very kind", "they aren't very kind", "they're not very kind"],
    formula: "They + are + not + very kind",
    simCorrect: "They are not very kind.",
    simMistakes: ["They not very kind.", "They are very kind not.", "Are they kind?"]
  },
  {
    category: "Personality",
    catIcon: "💛",
    baseSentence: "They are very kind.",
    baseVerb: "are",
    baseTense: "present",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Turn this into a Yes/No Question and speak it aloud:",
    expectedAnswers: ["are they very kind", "are they very kind?"],
    formula: "Are + they + very kind + ?",
    simCorrect: "Are they very kind?",
    simMistakes: ["They are very kind?", "Do they very kind?", "How are they?"]
  },
  {
    category: "Identity & Nationality",
    catIcon: "🇮🇳",
    baseSentence: "We are Indians.",
    baseVerb: "are",
    baseTense: "present",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement using your voice:",
    expectedAnswers: ["we are not indians", "we aren't indians", "we're not indians"],
    formula: "We + are + not + Indians",
    simCorrect: "We are not Indians.",
    simMistakes: ["We not Indians.", "Are we Indians?", "We are Indians not."]
  },
  {
    category: "Age Stages",
    catIcon: "🎂",
    baseSentence: "You are 10 years old.",
    baseVerb: "are",
    baseTense: "present",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Ask a Yes/No Question inquiring about age:",
    expectedAnswers: ["are you 10 years old", "are you 10 years old?", "are you ten years old", "are you ten years old?"],
    formula: "Are + you + 10 years old + ?",
    simCorrect: "Are you 10 years old?",
    simMistakes: ["You are 10 years old?", "How old are you?", "Do you 10 years old?"]
  },
  {
    category: "Age Stages",
    catIcon: "🎂",
    baseSentence: "You are 10 years old.",
    baseVerb: "are",
    baseTense: "present",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about age (How old):",
    expectedAnswers: ["how old are you", "how old are you?", "how old are they", "how old is he"],
    formula: "How old + are + you + ?",
    simCorrect: "How old are you?",
    simMistakes: ["How you are old?", "Are you 10 years old?", "What is your old?"]
  },
  {
    category: "Existential 'There is'",
    catIcon: "🐍",
    baseSentence: "There is a snake in the class.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement orally:",
    expectedAnswers: ["there is not a snake in the class", "there isn't a snake in the class", "there is no snake in the class"],
    formula: "There + is + not + a snake in the class",
    simCorrect: "There is not a snake in the class.",
    simMistakes: ["There not a snake in the class.", "Is there a snake in the class?", "There is snake class."]
  },
  {
    category: "Existential 'There is'",
    catIcon: "🐍",
    baseSentence: "There is a snake in the class.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Invert this into a Yes/No Question and speak it aloud:",
    expectedAnswers: ["is there a snake in the class", "is there a snake in the class?"],
    formula: "Is + there + a snake in the class + ?",
    simCorrect: "Is there a snake in the class?",
    simMistakes: ["There is a snake in the class?", "Does there a snake?", "What is in the class?"]
  },
  {
    category: "Existential 'There is'",
    catIcon: "🐍",
    baseSentence: "There is a snake in the class.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about what is in the class or where the snake is:",
    expectedAnswers: ["what is in the class", "what is in the class?", "what is there in the class", "what is there in the class?", "where is the snake", "where is the snake?"],
    formula: "What + is + in the class + ?  OR  Where + is + the snake + ?",
    simCorrect: "What is in the class?",
    simMistakes: ["What there is?", "Is there a snake?", "Where snake is?"]
  },

  // Past Be-Forms: Was & Were
  {
    category: "Time & Weather",
    catIcon: "☀️",
    baseSentence: "Yesterday was scorching hot.",
    baseVerb: "was",
    baseTense: "past",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement for this past sentence:",
    expectedAnswers: ["yesterday was not scorching hot", "yesterday wasn't scorching hot", "it was not scorching hot yesterday", "it wasn't scorching hot yesterday"],
    formula: "Yesterday + was + not + scorching hot",
    simCorrect: "Yesterday was not scorching hot.",
    simMistakes: ["Yesterday not was scorching hot.", "Was yesterday scorching hot?", "Yesterday is not hot."]
  },
  {
    category: "Time & Weather",
    catIcon: "☀️",
    baseSentence: "Yesterday was scorching hot.",
    baseVerb: "was",
    baseTense: "past",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Make a Yes/No Question in the past tense:",
    expectedAnswers: ["was yesterday scorching hot", "was yesterday scorching hot?", "was it scorching hot yesterday", "was it scorching hot yesterday?"],
    formula: "Was + yesterday + scorching hot + ?",
    simCorrect: "Was yesterday scorching hot?",
    simMistakes: ["Yesterday was scorching hot?", "Did yesterday scorching hot?", "Is yesterday hot?"]
  },
  {
    category: "Time & Weather",
    catIcon: "☀️",
    baseSentence: "Yesterday was scorching hot.",
    baseVerb: "was",
    baseTense: "past",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about yesterday's weather (How was...):",
    expectedAnswers: ["how was the weather yesterday", "how was the weather yesterday?", "how was yesterday", "how was yesterday?"],
    formula: "How + was + the weather yesterday + ?",
    simCorrect: "How was the weather yesterday?",
    simMistakes: ["How yesterday was?", "Was yesterday hot?", "What was weather yesterday?"]
  },
  {
    category: "Feelings & Moods",
    catIcon: "😌",
    baseSentence: "She was very calm and relaxed.",
    baseVerb: "was",
    baseTense: "past",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement using past be-form:",
    expectedAnswers: ["she was not very calm and relaxed", "she wasn't very calm and relaxed"],
    formula: "She + was + not + very calm and relaxed",
    simCorrect: "She was not very calm and relaxed.",
    simMistakes: ["She not was calm.", "She was calm not.", "Was she calm?"]
  },
  {
    category: "Feelings & Moods",
    catIcon: "😌",
    baseSentence: "She was very calm and relaxed.",
    baseVerb: "was",
    baseTense: "past",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Convert this into a Yes/No Question in the past:",
    expectedAnswers: ["was she very calm and relaxed", "was she very calm and relaxed?", "was she calm and relaxed", "was she calm and relaxed?"],
    formula: "Was + she + very calm and relaxed + ?",
    simCorrect: "Was she very calm and relaxed?",
    simMistakes: ["She was very calm and relaxed?", "Did she very calm?", "How was she?"]
  },
  {
    category: "Family & Relations",
    catIcon: "👨‍👩‍👧",
    baseSentence: "My grandparents were very generous.",
    baseVerb: "were",
    baseTense: "past",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement using 'were not / weren't':",
    expectedAnswers: ["my grandparents were not very generous", "my grandparents weren't very generous"],
    formula: "My grandparents + were + not + very generous",
    simCorrect: "My grandparents were not very generous.",
    simMistakes: ["My grandparents was not generous.", "My grandparents not were generous.", "Were they generous?"]
  },
  {
    category: "Family & Relations",
    catIcon: "👨‍👩‍👧",
    baseSentence: "My grandparents were very generous.",
    baseVerb: "were",
    baseTense: "past",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Make a Yes/No Question starting with the past plural be-verb 'Were':",
    expectedAnswers: ["were your grandparents very generous", "were your grandparents very generous?", "were my grandparents very generous", "were my grandparents very generous?"],
    formula: "Were + your grandparents + very generous + ?",
    simCorrect: "Were your grandparents very generous?",
    simMistakes: ["Your grandparents were very generous?", "Did your grandparents generous?", "Who were generous?"]
  },

  // Conversions from Negative to Positive Statement
  {
    category: "Jobs & Professions",
    catIcon: "🎨",
    baseSentence: "Her brother is not an artist.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Convert this into an Affirmative (Positive) Statement:",
    expectedAnswers: ["her brother is an artist", "her brother's an artist"],
    formula: "[Subject] + is + an artist (remove 'not')",
    simCorrect: "Her brother is an artist.",
    simMistakes: ["Her brother is not an artist.", "Is her brother an artist?", "Her brother artist."]
  },
  {
    category: "Personality",
    catIcon: "⭐",
    baseSentence: "The shopkeeper is not polite.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Transform this negative statement into a Positive Statement:",
    expectedAnswers: ["the shopkeeper is polite"],
    formula: "The shopkeeper + is + polite",
    simCorrect: "The shopkeeper is polite.",
    simMistakes: ["The shopkeeper is not polite.", "Is the shopkeeper polite?", "The shopkeeper polite."]
  },
  {
    category: "Weather & Time",
    catIcon: "🌧️",
    baseSentence: "It is a rainy morning.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "yes_no",
    promptInstruction: "Transform this into a Yes/No Question and speak it:",
    expectedAnswers: ["is it a rainy morning", "is it a rainy morning?"],
    formula: "Is + it + a rainy morning + ?",
    simCorrect: "Is it a rainy morning?",
    simMistakes: ["It is a rainy morning?", "Does it a rainy morning?", "How is the morning?"]
  },
  {
    category: "Feelings & Moods",
    catIcon: "😃",
    baseSentence: "The children are excited and thrilled.",
    baseVerb: "are",
    baseTense: "present",
    baseType: "statement",
    targetType: "negative",
    promptInstruction: "Speak the Negative Statement aloud:",
    expectedAnswers: ["the children are not excited and thrilled", "the children aren't excited and thrilled"],
    formula: "The children + are + not + excited and thrilled",
    simCorrect: "The children are not excited and thrilled.",
    simMistakes: ["The children not are excited.", "The children are excited not.", "Are the children excited?"]
  },
  {
    category: "Feelings & Moods",
    catIcon: "😃",
    baseSentence: "The children are excited and thrilled.",
    baseVerb: "are",
    baseTense: "present",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about how the children feel (How are...):",
    expectedAnswers: ["how are the children", "how are the children?", "who is excited and thrilled", "who are excited and thrilled"],
    formula: "How + are + the children + ?",
    simCorrect: "How are the children?",
    simMistakes: ["How the children are?", "Are the children excited?", "What the children?"]
  },
  {
    category: "Jobs & Professions",
    catIcon: "⚖️",
    baseSentence: "His uncle is a talented lawyer.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about what his uncle's profession is or who he is:",
    expectedAnswers: ["what is his uncle", "what is his uncle?", "who is a talented lawyer", "who is a talented lawyer?", "what does his uncle do"],
    formula: "What + is + his uncle + ?  OR  Who + is + a talented lawyer + ?",
    simCorrect: "What is his uncle?",
    simMistakes: ["What his uncle is?", "Is his uncle a lawyer?", "Where is his uncle?"]
  },
  {
    category: "Jobs & Professions",
    catIcon: "👨‍⚕️",
    baseSentence: "He is not a doctor.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Convert this into an Affirmative (Positive) Statement and speak it aloud:",
    expectedAnswers: ["he is a doctor", "he's a doctor"],
    formula: "[Subject] + is + a doctor (remove 'not')",
    simCorrect: "He is a doctor.",
    simMistakes: ["He is not a doctor.", "Is he a doctor?", "He a doctor."]
  },
  {
    category: "Adjectives & Build",
    catIcon: "🏃‍♀️",
    baseSentence: "She is not a fast runner.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Speak the Positive Statement orally:",
    expectedAnswers: ["she is a fast runner", "she's a fast runner"],
    formula: "[Subject] + is + a fast runner",
    simCorrect: "She is a fast runner.",
    simMistakes: ["She is not a fast runner.", "Is she a fast runner?", "She fast runner."]
  },
  {
    category: "Personality",
    catIcon: "💛",
    baseSentence: "They are not very kind.",
    baseVerb: "are",
    baseTense: "present",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Transform into a Positive Statement using your voice:",
    expectedAnswers: ["they are very kind", "they're very kind"],
    formula: "They + are + very kind",
    simCorrect: "They are very kind.",
    simMistakes: ["They are not kind.", "Are they kind?", "They kind."]
  },
  {
    category: "Feelings & Wealth",
    catIcon: "💰",
    baseSentence: "I am not very rich.",
    baseVerb: "am",
    baseTense: "present",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Speak the Positive Statement using your voice:",
    expectedAnswers: ["i am very rich", "i'm very rich"],
    formula: "I + am + very rich",
    simCorrect: "I am very rich.",
    simMistakes: ["I am not very rich.", "Am I rich?", "I very rich."]
  },
  {
    category: "Identity & Nationality",
    catIcon: "🇮🇳",
    baseSentence: "We are not Indians.",
    baseVerb: "are",
    baseTense: "present",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Speak the Positive Statement orally:",
    expectedAnswers: ["we are indians", "we're indians"],
    formula: "We + are + Indians",
    simCorrect: "We are Indians.",
    simMistakes: ["We are not Indians.", "Are we Indians?", "We Indians."]
  },
  {
    category: "Existential 'There is'",
    catIcon: "🐍",
    baseSentence: "There is not a snake in the class.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Turn this into a Positive Statement:",
    expectedAnswers: ["there is a snake in the class"],
    formula: "There + is + a snake in the class",
    simCorrect: "There is a snake in the class.",
    simMistakes: ["There is no snake in the class.", "Is there a snake in the class?", "There not snake."]
  },
  {
    category: "Time & Weather",
    catIcon: "☀️",
    baseSentence: "Yesterday was not scorching hot.",
    baseVerb: "was",
    baseTense: "past",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Speak the Positive Statement in the past tense:",
    expectedAnswers: ["yesterday was scorching hot", "it was scorching hot yesterday"],
    formula: "Yesterday + was + scorching hot",
    simCorrect: "Yesterday was scorching hot.",
    simMistakes: ["Yesterday was not hot.", "Was yesterday hot?", "Yesterday hot."]
  },
  {
    category: "Feelings & Moods",
    catIcon: "😌",
    baseSentence: "She was not calm and relaxed.",
    baseVerb: "was",
    baseTense: "past",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Convert this into a Positive Statement:",
    expectedAnswers: ["she was calm and relaxed", "she was very calm and relaxed"],
    formula: "She + was + calm and relaxed",
    simCorrect: "She was calm and relaxed.",
    simMistakes: ["She was not calm.", "Was she calm?", "She not calm."]
  },
  {
    category: "Family & Relations",
    catIcon: "👨‍👩‍👧",
    baseSentence: "My grandparents were not very generous.",
    baseVerb: "were",
    baseTense: "past",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Speak the Positive Statement using the past plural 'were':",
    expectedAnswers: ["my grandparents were very generous", "my grandparents were generous"],
    formula: "My grandparents + were + very generous",
    simCorrect: "My grandparents were very generous.",
    simMistakes: ["My grandparents were not generous.", "Were they generous?", "My grandparents was generous."]
  },
  {
    category: "Personality",
    catIcon: "🌟",
    baseSentence: "The shopkeeper is not polite.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "negative",
    targetType: "statement",
    promptInstruction: "Speak the Positive Statement aloud:",
    expectedAnswers: ["the shopkeeper is polite"],
    formula: "The shopkeeper + is + polite",
    simCorrect: "The shopkeeper is polite.",
    simMistakes: ["The shopkeeper is not polite.", "Is the shopkeeper polite?", "Shopkeeper polite."]
  },
  {
    category: "Weather & Time",
    catIcon: "🌧️",
    baseSentence: "Is it a rainy morning?",
    baseVerb: "is",
    baseTense: "present",
    baseType: "yes_no",
    targetType: "statement",
    promptInstruction: "Convert this question into a Positive Statement:",
    expectedAnswers: ["it is a rainy morning", "it's a rainy morning"],
    formula: "It + is + a rainy morning",
    simCorrect: "It is a rainy morning.",
    simMistakes: ["Is it a rainy morning?", "It is rainy morning not.", "It a rainy morning."]
  },
  {
    category: "Jobs & Professions",
    catIcon: "👩‍🏫",
    baseSentence: "Is she a supportive teacher?",
    baseVerb: "is",
    baseTense: "present",
    baseType: "yes_no",
    targetType: "statement",
    promptInstruction: "Convert this question into a Positive Statement:",
    expectedAnswers: ["she is a supportive teacher", "she's a supportive teacher"],
    formula: "She + is + a supportive teacher",
    simCorrect: "She is a supportive teacher.",
    simMistakes: ["Is she a teacher?", "She teacher.", "She does a teacher."]
  },
  {
    category: "Locations",
    catIcon: "🏥",
    baseSentence: "She is at the hospital.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about her location (Where):",
    expectedAnswers: ["where is she", "where is she?", "where's she", "where's she?"],
    formula: "Where + is + she + ?",
    simCorrect: "Where is she?",
    simMistakes: ["Where she is?", "Is she at hospital?", "Who is at hospital?"]
  },
  {
    category: "Feelings & Moods",
    catIcon: "😢",
    baseSentence: "He is sad and depressed.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about how he feels or why he feels this way (How / Why):",
    expectedAnswers: ["how is he", "how is he?", "how is he today", "how is he today?", "why is he sad", "why is he sad?", "who is sad"],
    formula: "How / Why + is + he + ?",
    simCorrect: "How is he today?",
    simMistakes: ["How he is?", "Is he sad?", "Why he is sad?"]
  },
  {
    category: "Weather & Time",
    catIcon: "🕰️",
    baseSentence: "He was here in the morning.",
    baseVerb: "was",
    baseTense: "past",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about the time (When was he here):",
    expectedAnswers: ["when was he here", "when was he here?", "where was he", "where was he?"],
    formula: "When + was + he + here + ?",
    simCorrect: "When was he here?",
    simMistakes: ["When he was here?", "Was he here?", "What was he here?"]
  },
  {
    category: "Adjectives & Wealth",
    catIcon: "🚗",
    baseSentence: "It is a very costly car.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about what this object is (What is this / What is it):",
    expectedAnswers: ["what is this", "what is this?", "what is it", "what is it?"],
    formula: "What + is + this / it + ?",
    simCorrect: "What is this?",
    simMistakes: ["What this is?", "Is this a costly car?", "How is car?"]
  },
  {
    category: "Personality",
    catIcon: "🌟",
    baseSentence: "My daughter is honest and talented.",
    baseVerb: "is",
    baseTense: "present",
    baseType: "statement",
    targetType: "wh_question",
    promptInstruction: "Ask a Wh- Question inquiring about who is honest and talented (Who):",
    expectedAnswers: ["who is honest and talented", "who is honest and talented?", "who is talented", "who is talented?"],
    formula: "Who + is + honest and talented + ?",
    simCorrect: "Who is honest and talented?",
    simMistakes: ["Who honest is?", "Is daughter honest?", "What is daughter?"]
  }
];

// ============================================================================
// 2.5 STANDALONE JSON DATA ARCHITECTURE (ZERO DATABASE)
// Loads from: data/questions.json, data/word_bank.json,
//             data/action_plan.json, data/grammar_rules.json
// ============================================================================
let ACTION_PLAN = null;
let GRAMMAR_RULES = null;
const RAW_JSON_DATA = {
  action_plan: "",
  questions: "",
  word_bank: "",
  grammar_rules: ""
};

const ACTION_PLAN_FALLBACK = {
  title: "7-Day Oral Action Plan for Be-Forms Mastery",
  description: "Daily guided speech roadmap designed to train oral fluency, voice intonation, and reflexive mastery of 'be' as a main verb across all four sentence structures.",
  days: [
    {
      day_number: 1,
      day_title: "Day 1: Present Be-Forms (Am, Is, Are) & Affirmative Statements",
      target_focus: "Subject-verb matching with singular, plural, and self ('I')",
      be_verbs: ["am", "is", "are"],
      oral_action_prompt: "Stand in front of a mirror. Speak 5 positive statements aloud about yourself and family members: 'I am...', 'My father is a...', 'My mother is...', 'My cousins are...' without pausing.",
      pedagogical_tip: "Keep your tongue relaxed. In spoken English, 'am' and 'are' blend smoothly into the subject ('I'm', 'They're')."
    },
    {
      day_number: 2,
      day_title: "Day 2: Past Be-Forms (Was, Were) & Time Words",
      target_focus: "Expressing past states, weather, and feelings with was and were",
      be_verbs: ["was", "were"],
      oral_action_prompt: "Describe yesterday's weather and how you felt using only 'was' and 'were': 'Yesterday was scorching hot. In the morning, I was very calm, but in the afternoon I was exhausted. My friends were cheerful.'",
      pedagogical_tip: "Use 'was' with singular subjects (I, he, she, it) and 'were' with plural subjects (we, you, they)."
    },
    {
      day_number: 3,
      day_title: "Day 3: Negative Statements & Natural Contractions",
      target_focus: "Placing 'not' directly after the Be-verb and mastering natural spoken contractions",
      be_verbs: ["am not", "isn't", "aren't", "wasn't", "weren't"],
      oral_action_prompt: "Take 5 affirmative sentences and convert each into its negative statement aloud without hesitation. Practice both full forms ('is not', 'are not', 'was not') and natural contractions ('isn't', 'aren't', 'wasn't', 'weren'').",
      pedagogical_tip: "Do NOT use 'do not' or 'does not' with be as a main verb! Say 'He is not', never 'He does not be'."
    },
    {
      day_number: 4,
      day_title: "Day 4: Yes/No Question Inversion & Voice Pitch",
      target_focus: "Inverting Subject and Be-verb, rising intonation at question end",
      be_verbs: ["Is...?", "Are...?", "Was...?", "Were...?", "Am I...?"],
      oral_action_prompt: "Train your tongue to invert the verb to the front. Ask 5 Yes/No questions aloud with rising voice intonation: 'Is he a doctor?', 'Are they very kind?', 'Was she at the hospital?', 'Were you in the room?'",
      pedagogical_tip: "In Yes/No questions, your vocal pitch should rise slightly at the end of the sentence."
    },
    {
      day_number: 5,
      day_title: "Day 5: Wh- Questions (Who, What, Where, Why, How, When)",
      target_focus: "Combining Wh-words with Be-forms for questions",
      be_verbs: ["Who is", "What is", "Where is", "Why is", "How are", "When was"],
      oral_action_prompt: "Form 6 oral questions using all question words: 'Who is he?', 'What is this?', 'Where is he?', 'Why is he here?', 'How is he today?', 'When was he here?'. Say each question three times with clear articulation.",
      pedagogical_tip: "In Wh-questions, your pitch gently falls at the end, unlike Yes/No questions."
    },
    {
      day_number: 6,
      day_title: "Day 6: Four-Way Speed Drilling",
      target_focus: "Rapid transformation across all 4 sentence types without stopping",
      be_verbs: ["am", "is", "are", "was", "were"],
      oral_action_prompt: "Take one base person and profession (e.g. 'He' + 'doctor') and speak all 4 forms back-to-back in under 10 seconds: (1) Statement: 'He is a doctor.' (2) Negative: 'He is not a doctor.' (3) Yes/No: 'Is he a doctor?' (4) Wh-Question: 'Who is he?'",
      pedagogical_tip: "Drill this until the transition between statement, negative, and question feels completely automatic."
    },
    {
      day_number: 7,
      day_title: "Day 7: Final Assessment & Fluency Challenge",
      target_focus: "10/10 Score Challenge using only oral voice in the app",
      be_verbs: ["all be-forms"],
      oral_action_prompt: "Open the Be-Forms Voice Academy app and complete two full 10-question practice sets using only your voice. Aim for 90%+ on first-attempt oral responses to earn your 'Master of Be-Forms' certificate badge!",
      pedagogical_tip: "Speak with confidence, enunciate word endings clearly, and listen to the teacher voice for any nuanced adjustments."
    }
  ]
};

const GRAMMAR_RULES_FALLBACK = {
  title: "Grammar Rules & Matrix for 'Be' as Main Verb",
  description: "Formulas and agreement matrix for using am, is, are, was, were as main verbs."
};

async function loadAllDataFromJSON() {
  try {
    const fetchWithTimeout = (url, timeout = 1000) => {
      return Promise.race([
        fetch(url),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), timeout))
      ]);
    };

    const [qRes, wbRes, apRes, grRes] = await Promise.all([
      fetchWithTimeout('./data/questions.json').catch(() => null),
      fetchWithTimeout('./data/word_bank.json').catch(() => null),
      fetchWithTimeout('./data/action_plan.json').catch(() => null),
      fetchWithTimeout('./data/grammar_rules.json').catch(() => null)
    ]);

    if (qRes && qRes.ok) {
      const qText = await qRes.text();
      RAW_JSON_DATA['questions'] = qText;
      const qData = JSON.parse(qText);
      if (qData.questions && qData.questions.length > 0) {
        QUESTION_TEMPLATES = qData.questions;
      }
    }

    if (wbRes && wbRes.ok) {
      const wbText = await wbRes.text();
      RAW_JSON_DATA['word_bank'] = wbText;
      const wbData = JSON.parse(wbText);
      if (wbData) {
        WORD_BANK = {
          family: wbData.family_and_relations || WORD_BANK.family,
          professions: wbData.jobs_and_professions || WORD_BANK.professions,
          adjectives: wbData.adjectives || WORD_BANK.adjectives,
          feelings: wbData.feelings_and_moods || WORD_BANK.feelings,
          personality: wbData.personality || WORD_BANK.personality,
          weatherTime: {
            time: wbData.time_and_weather?.time_of_day || WORD_BANK.weatherTime.time,
            seasons: wbData.time_and_weather?.seasons || WORD_BANK.weatherTime.seasons,
            weather: wbData.time_and_weather?.weather_descriptors || WORD_BANK.weatherTime.weather
          },
          locations: wbData.prepositional_locations || WORD_BANK.locations
        };
      }
    }

    if (apRes && apRes.ok) {
      const apText = await apRes.text();
      RAW_JSON_DATA['action_plan'] = apText;
      ACTION_PLAN = JSON.parse(apText);
    }

    if (grRes && grRes.ok) {
      const grText = await grRes.text();
      RAW_JSON_DATA['grammar_rules'] = grText;
      GRAMMAR_RULES = JSON.parse(grText);
    }
  } catch (err) {
    console.info("Using embedded default datasets. JSON files are available in ./data/.", err);
  }

  // Populate raw caches if not populated by fetch (e.g. local file:// protocol)
  if (!RAW_JSON_DATA['action_plan']) {
    RAW_JSON_DATA['action_plan'] = JSON.stringify(ACTION_PLAN_FALLBACK, null, 2);
    ACTION_PLAN = ACTION_PLAN_FALLBACK;
  }
  if (!RAW_JSON_DATA['questions']) {
    RAW_JSON_DATA['questions'] = JSON.stringify({ title: "Questions Repository", questions: QUESTION_TEMPLATES }, null, 2);
  }
  if (!RAW_JSON_DATA['word_bank']) {
    RAW_JSON_DATA['word_bank'] = JSON.stringify(WORD_BANK, null, 2);
  }
  if (!RAW_JSON_DATA['grammar_rules']) {
    RAW_JSON_DATA['grammar_rules'] = JSON.stringify(GRAMMAR_RULES_FALLBACK, null, 2);
    GRAMMAR_RULES = GRAMMAR_RULES_FALLBACK;
  }
}

// ============================================================================
// 3. APPLICATION STATE
// ============================================================================
const state = {
  currentQuestionIndex: 0,
  totalQuestions: 10,
  activeQuestions: [], // Shuffled 10 questions for current practice
  currentSpokenText: "",
  attemptsOnCurrent: 1,
  firstTryCorrectCount: 0,
  totalScore: 0,
  isRecording: false,
  recognition: null,
  audioCtx: null,
  analyser: null,
  mediaStream: null,
  animationFrameId: null,
  ttsEnabled: true,
  history: [] // Records all 10 responses for final assessment
};

// ============================================================================
// 4. SOUND SYNTHESIZER (Web Audio API - 100% Offline & Reliable)
// ============================================================================
class SoundEffects {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
  }

  playSuccess() {
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();

      // Uplifting 3-note harmonic chime (C5 -> E5 -> G5)
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + i * 0.12);

        gain.gain.setValueAtTime(0.001, this.ctx.currentTime + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.2, this.ctx.currentTime + i * 0.12 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + i * 0.12 + 0.45);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(this.ctx.currentTime + i * 0.12);
        osc.stop(this.ctx.currentTime + i * 0.12 + 0.5);
      });
    } catch (e) {
      console.warn("Audio chime prevented:", e);
    }
  }

  playTryAgain() {
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();

      // Gentle, encouraging dual tone (Eb4 -> Bb3)
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(311.13, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(233.08, this.ctx.currentTime + 0.25);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.15, this.ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime);
      osc.stop(this.ctx.currentTime + 0.38);
    } catch (e) {
      console.warn("Audio feedback error:", e);
    }
  }
}

const sfx = new SoundEffects();

// ============================================================================
// 5. TEXT-TO-SPEECH (TEACHER VOICE)
// ============================================================================
function speakText(text, rate = 0.95) {
  if (!state.ttsEnabled || !window.speechSynthesis) return;
  window.speechSynthesis.cancel(); // Stop any pending speech

  const cleanText = text.replace(/[💡🎙️🔊✨⭐🏆]/g, '').trim();
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.rate = rate;
  utterance.pitch = 1.05;
  utterance.lang = "en-US";

  // Pick a pleasant natural English voice if available
  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find(v => (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Samantha")) && v.lang.startsWith("en"));
  if (preferredVoice) utterance.voice = preferredVoice;

  window.speechSynthesis.speak(utterance);
}

// ============================================================================
// 6. CONFETTI CELEBRATION GENERATOR
// ============================================================================
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ["#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6"];

  for (let i = 0; i < 75; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height * 0.45,
      r: Math.random() * 6 + 4,
      d: Math.random() * 75,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 1.2) * 14,
      gravity: 0.35,
      opacity: 1
    });
  }

  let animationFrame;
  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.opacity -= 0.015;

      if (p.opacity > 0) {
        alive = true;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fill();
      }
    });

    if (alive) {
      animationFrame = requestAnimationFrame(render);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(animationFrame);
    }
  }
  render();
}

// ============================================================================
// 7. SPEECH RECOGNITION (WEB SPEECH API)
// ============================================================================
function setupSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    console.warn("SpeechRecognition not natively supported in this browser; fallback enabled.");
    updateMicStatus("Speech recognition is supported in Chrome/Edge. You can type or use test buttons below.", false);
    return;
  }

  state.recognition = new SpeechRecognition();
  state.recognition.continuous = false;
  state.recognition.interimResults = true;
  state.recognition.lang = "en-US";

  state.recognition.onstart = () => {
    state.isRecording = true;
    updateMicUI(true);
    updateMicStatus("Listening... Please speak your sentence now", true);
    startWaveformSimulation();
  };

  state.recognition.onresult = (event) => {
    let interimTranscript = "";
    let finalTranscript = "";

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        finalTranscript += event.results[i][0].transcript;
      } else {
        interimTranscript += event.results[i][0].transcript;
      }
    }

    const currentText = finalTranscript || interimTranscript;
    if (currentText.trim()) {
      setSpokenText(currentText.trim());
    }
  };

  state.recognition.onerror = (event) => {
    console.warn("Speech Recognition notice:", event.error);
    stopRecordingUI();
    if (event.error === "not-allowed" || event.error === "permission-denied") {
      updateMicStatus("Microphone access is blocked. Please enable mic permissions or type your answer.", false);
    } else if (event.error === "no-speech") {
      updateMicStatus("No speech detected. Click the mic again and speak clearly.", false);
    } else {
      updateMicStatus("Listening paused. Tap the mic to try speaking again.", false);
    }
  };

  state.recognition.onend = () => {
    stopRecordingUI();
  };
}

function toggleVoiceRecording() {
  if (state.isRecording) {
    if (state.recognition) {
      state.recognition.stop();
    }
    stopRecordingUI();
  } else {
    if (state.recognition) {
      try {
        state.recognition.start();
      } catch (e) {
        console.warn("Mic already running or starting:", e);
      }
    } else {
      // Fallback message
      updateMicStatus("Browser speech engine unavailable. You can use the Quick Test buttons or type your response.", false);
    }
  }
}

function updateMicUI(isRecording) {
  const halo = document.getElementById("mic-halo");
  const area = document.querySelector(".oral-practice-area");
  if (isRecording) {
    halo.classList.add("active");
    if (area) area.classList.add("recording");
  } else {
    halo.classList.remove("active");
    if (area) area.classList.remove("recording");
  }
}

function stopRecordingUI() {
  state.isRecording = false;
  updateMicUI(false);
  stopWaveform();
  
  if (state.currentSpokenText) {
    updateMicStatus("Audio captured! Click 'Check Oral Answer' below or edit if needed.", false);
    document.getElementById("btn-submit-answer").disabled = false;
  } else {
    updateMicStatus("Click the microphone and speak your answer", false);
  }
}

function updateMicStatus(message, isRecording = false) {
  const label = document.getElementById("mic-status-text");
  if (label) {
    label.textContent = message;
    if (isRecording) {
      label.classList.add("recording");
    } else {
      label.classList.remove("recording");
    }
  }
}

function setSpokenText(text) {
  state.currentSpokenText = text;
  const display = document.getElementById("transcript-display");
  const submitBtn = document.getElementById("btn-submit-answer");
  const manualInput = document.getElementById("manual-text-input");

  if (display) {
    display.innerHTML = `<span>&ldquo;${text}&rdquo;</span>`;
  }
  if (manualInput) {
    manualInput.value = text;
  }
  if (submitBtn) {
    submitBtn.disabled = false;
  }
}

// ============================================================================
// 8. WAVEFORM ANIMATION (Audio Visualizer)
// ============================================================================
function startWaveformSimulation() {
  const canvas = document.getElementById("waveform-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  
  let phase = 0;
  function draw() {
    if (!state.isRecording) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#4f46e5";
    ctx.beginPath();
    
    const sliceWidth = canvas.width / 40;
    let x = 0;
    
    for (let i = 0; i < 40; i++) {
      const v = Math.sin(i * 0.3 + phase) * 12 * Math.sin(phase * 1.5);
      const y = (canvas.height / 2) + v;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      x += sliceWidth;
    }
    ctx.stroke();
    phase += 0.15;
    state.animationFrameId = requestAnimationFrame(draw);
  }
  draw();
}

function stopWaveform() {
  if (state.animationFrameId) {
    cancelAnimationFrame(state.animationFrameId);
  }
  const canvas = document.getElementById("waveform-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw calm flat center line
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(10, canvas.height / 2);
    ctx.lineTo(canvas.width - 10, canvas.height / 2);
    ctx.stroke();
  }
}

// ============================================================================
// 9. STRING NORMALIZATION & GRAMMATICAL MATCHING
// ============================================================================
function normalizeSentence(str) {
  if (!str) return "";
  return str
    .toLowerCase()
    .trim()
    // normalize contractions
    .replace(/n['’]t\b/g, " not")
    .replace(/['’]re\b/g, " are")
    .replace(/['’]s\b/g, " is")
    .replace(/['’]m\b/g, " am")
    .replace(/['’]ve\b/g, " have")
    // homophones / speech recognition normalization
    .replace(/\bour\b/g, "are")
    .replace(/\bthere\b/g, "there")
    .replace(/\btheir\b/g, "there")
    // strip punctuation
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
    // collapse whitespaces
    .replace(/\s+/g, " ")
    .trim();
}

// ============================================================================
// 10. INTELLIGENT PEDAGOGICAL DIAGNOSTIC ENGINE (MISTAKE LOCATOR)
// Pinpoints exact linguistic mistake and generates encouraging feedback
// ============================================================================
function diagnoseMistake(spokenText, question) {
  const normSpoken = normalizeSentence(spokenText);
  const wordsSpoken = normSpoken.split(" ");
  const targetType = question.targetType;
  const beVerb = question.baseVerb.toLowerCase();

  const isNeg = targetType === "negative";
  const isYN = targetType === "yes_no";
  const isWh = targetType === "wh_question";
  const isPos = targetType === "statement";

  let pinpoint = "";
  let ruleTip = "";

  // 1. Check for Negative Statement
  if (isNeg) {
    const hasNot = wordsSpoken.includes("not") || wordsSpoken.includes("no");
    if (!hasNot) {
      pinpoint = "Missing Negation Word ('not')";
      ruleTip = `In negative statements with the be-verb '${beVerb}', remember to place <strong>'not'</strong> immediately after the verb. Structure: <em>[Subject] + ${beVerb} + <strong>not</strong> + [Complement]</em>.`;
      return { pinpoint, ruleTip };
    }
  }

  // 2. Check for Yes/No Question
  if (isYN) {
    const firstWord = wordsSpoken[0] || "";
    const beVerbs = ["is", "am", "are", "was", "were"];
    if (!beVerbs.includes(firstWord)) {
      pinpoint = "Word Order Inversion Needed";
      ruleTip = `To ask a Yes/No question, invert the order: start your question with the Be-verb (<strong>${beVerb.toUpperCase()}</strong>) followed by the subject. For example: <em>'${question.formula}'</em>.`;
      return { pinpoint, ruleTip };
    }
  }

  // 3. Check for Wh- Question
  if (isWh) {
    const firstWord = wordsSpoken[0] || "";
    const whWords = ["who", "what", "where", "why", "when", "how"];
    if (!whWords.includes(firstWord)) {
      pinpoint = "Missing Question Word (Wh- / How)";
      ruleTip = `A Wh- question must start with a question word such as <strong>Who, What, Where, Why, When,</strong> or <strong>How</strong>, followed immediately by the Be-verb: <em>[Wh-word] + [is/are/was/were] + [Subject]...?</em>`;
      return { pinpoint, ruleTip };
    }
    const secondWord = wordsSpoken[1] || "";
    const beVerbs = ["is", "am", "are", "was", "were"];
    if (!beVerbs.includes(secondWord)) {
      pinpoint = "Be-verb Position in Wh-Question";
      ruleTip = `In Wh- questions, place the Be-verb right after the question word: <em>${firstWord.toUpperCase()} + <strong>${beVerb}</strong> + [Subject]...?</em>`;
      return { pinpoint, ruleTip };
    }
  }

  // 4. Check for Positive Statement
  if (isPos) {
    if (wordsSpoken.includes("not")) {
      pinpoint = "Negation Word Still Present";
      ruleTip = `To make a positive statement, remove <strong>'not'</strong> from the sentence!`;
      return { pinpoint, ruleTip };
    }
  }

  // 5. Subject-Verb Agreement / Form Mismatch
  const beVerbs = ["is", "am", "are", "was", "were"];
  const usedVerbs = wordsSpoken.filter(w => beVerbs.includes(w));
  if (usedVerbs.length === 0) {
    pinpoint = "Missing Be-Verb";
    ruleTip = `Every sentence needs a main verb! Make sure to include <strong>'${beVerb}'</strong> as the main verb.`;
    return { pinpoint, ruleTip };
  } else if (!usedVerbs.includes(beVerb) && !question.expectedAnswers.some(ans => normalizeSentence(ans).split(" ").includes(usedVerbs[0]))) {
    pinpoint = `Be-Verb Agreement Mismatch (${usedVerbs[0]} vs ${beVerb})`;
    ruleTip = `Check subject-verb agreement: the subject requires the form <strong>'${beVerb}'</strong> rather than '${usedVerbs[0]}'.`;
    return { pinpoint, ruleTip };
  }

  // General vocabulary / word order slip
  return {
    pinpoint: "Slight Word Order or Vocabulary Variation",
    ruleTip: `You are very close! Compare your words with the expected pattern: <em>${question.formula}</em>.`
  };
}

// ============================================================================
// 11. CHECK LEARNER'S ORAL ANSWER
// ============================================================================
function checkOralAnswer() {
  const currentQ = state.activeQuestions[state.currentQuestionIndex];
  const spoken = state.currentSpokenText.trim();
  if (!spoken) return;

  const normalizedSpoken = normalizeSentence(spoken);
  const normalizedTargets = currentQ.expectedAnswers.map(normalizeSentence);

  // Check if spoken sentence matches any valid variation
  const isCorrect = normalizedTargets.includes(normalizedSpoken) || 
    normalizedTargets.some(t => {
      // Allow minor speech recognition leniency (e.g. omitting trailing punctuation, articles)
      const diffLength = Math.abs(t.length - normalizedSpoken.length);
      return (t.includes(normalizedSpoken) || normalizedSpoken.includes(t)) && diffLength <= 4;
    });

  const feedbackPanel = document.getElementById("feedback-panel");
  const footerNav = document.getElementById("card-footer-nav");
  const attemptsInfo = document.getElementById("attempts-info");
  feedbackPanel.classList.remove("hidden");
  footerNav.classList.remove("hidden");

  if (isCorrect) {
    handleCorrectAnswer(currentQ, spoken, feedbackPanel);
  } else {
    handleMistakeAnswer(currentQ, spoken, feedbackPanel);
  }

  if (attemptsInfo) {
    attemptsInfo.innerHTML = `Attempts on this question: <strong>${state.attemptsOnCurrent}</strong>`;
  }
}

// Appreciation on Correct Answer
function handleCorrectAnswer(question, spoken, panel) {
  panel.className = "feedback-panel success";
  sfx.playSuccess();
  launchConfetti();

  // If first try, award points and increment streak
  let pointsEarned = 10;
  if (state.attemptsOnCurrent === 1) {
    state.firstTryCorrectCount++;
    pointsEarned = 10;
  } else if (state.attemptsOnCurrent === 2) {
    pointsEarned = 8;
  } else {
    pointsEarned = 6;
  }
  state.totalScore += pointsEarned;
  updateScoreTracker();

  // Highlight step dot
  const dot = document.getElementById(`dot-${state.currentQuestionIndex}`);
  if (dot) {
    dot.className = state.attemptsOnCurrent === 1 ? "step-dot completed" : "step-dot retry";
  }

  // Praises array for variety
  const praises = [
    "Spot on! Brilliant oral delivery!",
    "Outstanding! You used the Be-form perfectly!",
    "Superb! Accurate structure and pronunciation!",
    "Excellent! That was flawless spoken English!",
    "Wonderful! You have mastered this sentence form!"
  ];
  const chosenPraise = praises[Math.floor(Math.random() * praises.length)];

  panel.innerHTML = `
    <div class="praise-header">
      <div class="praise-icon">⭐</div>
      <div>
        <h4 class="praise-title">${chosenPraise}</h4>
        <p class="praise-sub">You earned <strong>+${pointsEarned} points</strong> on this transformation.</p>
      </div>
    </div>
    <div class="praise-breakdown">
      <strong>Your spoken answer:</strong> &ldquo;${spoken}&rdquo;<br>
      <strong>Rule Applied:</strong> ${question.formula}
    </div>
  `;

  speakText(`${chosenPraise} You said: ${spoken}`);

  // Record for history
  recordHistory(question, spoken, true);

  // Disable submit, highlight next
  document.getElementById("btn-submit-answer").disabled = true;
  const nextBtn = document.getElementById("btn-next-question");
  if (nextBtn) {
    nextBtn.focus();
  }
}

// Pedagogical Guidance & Mistake Locator on Wrong Answer
function handleMistakeAnswer(question, spoken, panel) {
  panel.className = "feedback-panel mistake";
  sfx.playTryAgain();
  state.attemptsOnCurrent++;

  const diagnostic = diagnoseMistake(spoken, question);

  panel.innerHTML = `
    <div class="coach-header">
      <div class="coach-icon">💡</div>
      <div>
        <h4 class="coach-title">Good Effort! Let's Locate the Mistake:</h4>
        <p class="coach-sub">Mistakes are how we learn. Here is exactly what to adjust:</p>
      </div>
    </div>

    <div class="diagnostic-card">
      <div class="diff-row">
        <span class="diff-label">What you spoke:</span>
        <span class="diff-spoken">&ldquo;${spoken}&rdquo;</span>
      </div>
      <div class="diff-row">
        <span class="diff-label">Target structure:</span>
        <span class="diff-target">&ldquo;${question.expectedAnswers[0]}&rdquo;</span>
      </div>

      <div class="mistake-pinpoint">
        <div class="pinpoint-badge">🔍 Key Area: ${diagnostic.pinpoint}</div>
        <p>${diagnostic.ruleTip}</p>
      </div>
    </div>

    <div class="encouragement-footer">
      <span class="encourage-text">You can do this! Try speaking again orally:</span>
      <button id="btn-coach-retry" class="try-again-btn">
        <span>🎙️ Try Again (Speak)</span>
      </button>
    </div>
  `;

  speakText(`Almost there! ${diagnostic.pinpoint}. ${diagnostic.ruleTip.replace(/<[^>]+>/g, '')}`);

  // Bind coach retry button
  document.getElementById("btn-coach-retry").addEventListener("click", () => {
    resetSpokenInput();
    toggleVoiceRecording();
  });
}

function recordHistory(question, spoken, isSuccess) {
  state.history[state.currentQuestionIndex] = {
    index: state.currentQuestionIndex + 1,
    baseSentence: question.baseSentence,
    targetType: getDisplayTargetType(question.targetType),
    spokenText: spoken,
    expectedText: question.expectedAnswers[0],
    isSuccess: isSuccess,
    attempts: state.attemptsOnCurrent
  };
}

function getDisplayTargetType(type) {
  switch (type) {
    case "negative": return "Negative Statement";
    case "yes_no": return "Yes/No Question";
    case "wh_question": return "Wh- Question";
    case "statement": return "Positive Statement";
    default: return type;
  }
}

// ============================================================================
// 12. QUESTION LOADING & PROGRESSION
// ============================================================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generates a balanced 10-question practice set where:
 * - Positive Statement has at least 2 questions
 * - Negative Statement has at least 2 questions
 * - Yes/No Question has at least 2 questions
 * - Wh- Question has at least 2 questions
 * - The remaining 2 questions are chosen randomly from any type
 * - The complete 10 questions are shuffled completely randomly so they appear mixed
 */
function generateBalanced10Questions(allQuestions) {
  const statements = allQuestions.filter(q => q.targetType === "statement");
  const negatives = allQuestions.filter(q => q.targetType === "negative");
  const yesNos = allQuestions.filter(q => q.targetType === "yes_no");
  const whQuestions = allQuestions.filter(q => q.targetType === "wh_question");

  const shuffledStatements = shuffleArray(statements);
  const shuffledNegatives = shuffleArray(negatives);
  const shuffledYesNos = shuffleArray(yesNos);
  const shuffledWhs = shuffleArray(whQuestions);

  // Guarantee AT LEAST 2 of EACH of the four types (4 types * 2 = 8 questions guaranteed)
  const guaranteed = [
    shuffledStatements.pop(),
    shuffledStatements.pop(),
    shuffledNegatives.pop(),
    shuffledNegatives.pop(),
    shuffledYesNos.pop(),
    shuffledYesNos.pop(),
    shuffledWhs.pop(),
    shuffledWhs.pop()
  ].filter(Boolean);

  // Pool all remaining unselected questions
  const remainingPool = shuffleArray([
    ...shuffledStatements,
    ...shuffledNegatives,
    ...shuffledYesNos,
    ...shuffledWhs
  ]);

  // Pick remaining 2 questions to reach exactly 10
  while (guaranteed.length < 10 && remainingPool.length > 0) {
    guaranteed.push(remainingPool.pop());
  }

  // Shuffle the final 10 questions completely so they appear in a truly random, mixed order
  return shuffleArray(guaranteed);
}

function startNewPracticeSession() {
  state.currentQuestionIndex = 0;
  state.attemptsOnCurrent = 1;
  state.firstTryCorrectCount = 0;
  state.totalScore = 0;
  state.history = [];

  // Generate balanced set of 10 questions (at least 2 positive, 2 negative, 2 yes/no, 2 wh, randomized)
  state.activeQuestions = generateBalanced10Questions(QUESTION_TEMPLATES);

  // UI Resets
  document.getElementById("results-card").classList.add("hidden");
  document.getElementById("practice-card").classList.remove("hidden");
  document.getElementById("session-tracker").classList.remove("hidden");

  buildStepDots();
  loadQuestion(0);
  updateScoreTracker();
}

function buildStepDots() {
  const container = document.getElementById("step-dots");
  container.innerHTML = "";
  for (let i = 0; i < state.totalQuestions; i++) {
    const dot = document.createElement("div");
    dot.className = i === 0 ? "step-dot active" : "step-dot";
    dot.id = `dot-${i}`;
    dot.textContent = i + 1;
    container.appendChild(dot);
  }
}

function loadQuestion(index) {
  state.currentQuestionIndex = index;
  state.attemptsOnCurrent = 1;
  resetSpokenInput();

  const q = state.activeQuestions[index];

  // Update indicators
  document.getElementById("question-indicator").textContent = `Question ${index + 1} of ${state.totalQuestions}`;
  document.getElementById("progress-fill").style.width = `${((index + 1) / state.totalQuestions) * 100}%`;

  // Step dots
  for (let i = 0; i < state.totalQuestions; i++) {
    const dot = document.getElementById(`dot-${i}`);
    if (dot) {
      if (i === index) dot.classList.add("active");
      else dot.classList.remove("active");
    }
  }

  // Badges
  document.getElementById("cat-icon").textContent = q.catIcon;
  document.getElementById("cat-title").textContent = q.category;
  document.getElementById("target-type-title").textContent = getDisplayTargetType(q.targetType);

  // Instructions & Base Sentence
  document.getElementById("challenge-instruction").innerHTML = `
    Listen to the sentence below, then speak its <span class="highlight-target">${getDisplayTargetType(q.targetType)}</span> using your voice.
  `;
  document.getElementById("base-sentence-text").innerHTML = highlightBeVerb(q.baseSentence, q.baseVerb);
  document.getElementById("base-type-info").innerHTML = `
    Original: <strong>${getDisplayTargetType(q.baseType)}</strong> &bull; Main Verb: <span class="be-highlight">${q.baseVerb}</span> (${q.baseTense} tense)
  `;

  // Formula & Hint
  document.getElementById("hint-formula-text").innerHTML = `<strong>Formula:</strong> ${q.formula}`;
  document.getElementById("hint-example-text").innerHTML = `Example variation: &ldquo;${q.expectedAnswers[0]}&rdquo;`;

  // Quick Simulation Test Buttons (for quick testing with 1 click)
  buildSimulationButtons(q);

  // Hide feedback & next nav
  document.getElementById("feedback-panel").classList.add("hidden");
  document.getElementById("card-footer-nav").classList.add("hidden");

  // Optional: Read base sentence aloud if TTS is enabled
  if (state.ttsEnabled && index === 0) {
    speakText(`Question 1: ${q.baseSentence}. Speak the ${getDisplayTargetType(q.targetType)}.`);
  }
}

function highlightBeVerb(sentence, verb) {
  const regex = new RegExp(`\\b(${verb})\\b`, 'i');
  return sentence.replace(regex, `<span class="be-highlight">$1</span>`);
}

function buildSimulationButtons(q) {
  const container = document.getElementById("sim-buttons-container");
  container.innerHTML = "";

  // 1. Correct test button
  const correctBtn = document.createElement("button");
  correctBtn.className = "sim-btn sim-correct";
  correctBtn.textContent = `🎯 Speak Correct: "${q.simCorrect}"`;
  correctBtn.title = "Simulates speaking the correct sentence";
  correctBtn.addEventListener("click", () => {
    setSpokenText(q.simCorrect);
    speakText(q.simCorrect);
  });
  container.appendChild(correctBtn);

  // 2. Mistake test buttons (to demonstrate mistake locator)
  if (q.simMistakes && q.simMistakes.length > 0) {
    const mistake = q.simMistakes[0];
    const mistakeBtn = document.createElement("button");
    mistakeBtn.className = "sim-btn sim-mistake";
    mistakeBtn.textContent = `⚠️ Speak Mistake: "${mistake}"`;
    mistakeBtn.title = "Simulates speaking a common mistake to test the diagnostic coach";
    mistakeBtn.addEventListener("click", () => {
      setSpokenText(mistake);
      speakText(mistake);
    });
    container.appendChild(mistakeBtn);
  }
}

function resetSpokenInput() {
  state.currentSpokenText = "";
  const display = document.getElementById("transcript-display");
  if (display) {
    display.innerHTML = `<span class="placeholder-text">Your spoken words will appear here in real-time...</span>`;
  }
  const manualInput = document.getElementById("manual-text-input");
  if (manualInput) manualInput.value = "";

  const submitBtn = document.getElementById("btn-submit-answer");
  if (submitBtn) submitBtn.disabled = true;

  updateMicStatus("Click the microphone and speak your answer", false);
}

function updateScoreTracker() {
  document.getElementById("live-score").textContent = `${state.totalScore} / 100`;
  document.getElementById("correct-count").textContent = state.firstTryCorrectCount;
}

function proceedToNextQuestion() {
  // If not answered yet, record as skipped or current
  if (!state.history[state.currentQuestionIndex]) {
    const q = state.activeQuestions[state.currentQuestionIndex];
    recordHistory(q, state.currentSpokenText || "(No oral answer recorded)", false);
  }

  if (state.currentQuestionIndex < state.totalQuestions - 1) {
    loadQuestion(state.currentQuestionIndex + 1);
  } else {
    showSessionAssessment();
  }
}

// ============================================================================
// 13. SESSION ASSESSMENT & RESULTS REPORT
// ============================================================================
function showSessionAssessment() {
  document.getElementById("practice-card").classList.add("hidden");
  document.getElementById("session-tracker").classList.add("hidden");
  const resultsCard = document.getElementById("results-card");
  resultsCard.classList.remove("hidden");

  // Calculate percentage
  const scorePercent = state.totalScore;
  document.getElementById("final-score-val").textContent = `${scorePercent}%`;
  document.getElementById("metric-first-try").textContent = `${state.firstTryCorrectCount} / 10`;

  // Radial progress conic gradient
  const circle = document.getElementById("score-circle");
  if (circle) {
    circle.style.background = `conic-gradient(var(--primary) ${scorePercent * 3.6}deg, #e2e8f0 0deg)`;
  }

  // Tier and stars
  let stars = "⭐⭐⭐⭐⭐";
  let tier = "Grammar Master 🏆";
  let fluency = "High Fluency 🚀";
  let trophy = "🏆";
  let teacherRemark = "";

  if (scorePercent >= 90) {
    stars = "⭐⭐⭐⭐⭐";
    tier = "Master of Be-Forms 🌟";
    fluency = "Fluent & Natural 🗣️";
    trophy = "🏆";
    teacherRemark = "Outstanding achievement! You demonstrated effortless oral command over 'be' as a main verb across all four sentence transformations (statements, negatives, yes/no questions, and wh-questions). Your grasp of subject-verb agreement and inversion is rock solid. Keep speaking English aloud every day!";
  } else if (scorePercent >= 75) {
    stars = "⭐⭐⭐⭐";
    tier = "Grammar Champion 🥈";
    fluency = "Good Fluency 💡";
    trophy = "🥈";
    teacherRemark = "Great work! You have a solid grasp of how 'am, is, are, was, were' function as main verbs. With just a tiny bit more practice on rapid question inversion and negative contractions (isn't, aren't, wasn't), your spoken fluency will be unbeatable!";
  } else if (scorePercent >= 50) {
    stars = "⭐⭐⭐";
    tier = "Steady Practitioner 🌱";
    fluency = "Developing 📈";
    trophy = "🌱";
    teacherRemark = "Commendable effort! You are making good progress with your spoken English. Remember the two golden formulas: (1) for negative sentences, insert 'not' directly after the be-verb; (2) for Yes/No questions, move the be-verb to the very start of the sentence. Keep practicing!";
  } else {
    stars = "⭐⭐";
    tier = "Determined Explorer 🚀";
    fluency = "Needs Practice 🎧";
    trophy = "💪";
    teacherRemark = "You made a courageous start by practicing aloud! Speaking out loud takes practice. Take a moment to review the 'Grammar Rules' guide and 7-day action plan, then take another practice set. Consistent oral repetition will make these forms second nature!";
  }

  document.getElementById("score-stars").textContent = stars;
  document.getElementById("metric-tier").textContent = tier;
  document.getElementById("metric-fluency").textContent = fluency;
  document.getElementById("trophy-badge").textContent = trophy;
  document.getElementById("teacher-remark-body").textContent = teacherRemark;

  // Build Breakdown Table
  const tbody = document.getElementById("breakdown-table-body");
  tbody.innerHTML = "";

  state.history.forEach((h, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${i + 1}</strong></td>
      <td>${h.baseSentence}</td>
      <td><span class="category-badge">${h.targetType}</span></td>
      <td><strong>&ldquo;${h.spokenText}&rdquo;</strong></td>
      <td><span class="diff-target">&ldquo;${h.expectedText}&rdquo;</span></td>
      <td>
        <span class="table-status-badge ${h.attempts === 1 ? 'perfect' : 'retry'}">
          ${h.attempts === 1 ? 'Perfect (1st Try)' : `${h.attempts} Attempts`}
        </span>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Speech read-out of assessment
  speakText(`Practice Session Complete! Your score is ${scorePercent} percent. ${teacherRemark}`);
}

// ============================================================================
// 14. MODALS & WORD BANK EXPLORER
// ============================================================================
function setupModals() {
  // Open buttons
  document.getElementById("btn-action-plan").addEventListener("click", () => {
    openModal("modal-action-plan");
    renderActionPlanModal();
  });
  document.getElementById("btn-grammar-guide").addEventListener("click", () => openModal("modal-grammar-guide"));
  document.getElementById("btn-word-bank").addEventListener("click", () => {
    openModal("modal-word-bank");
    renderWordBank("family");
  });
  const jsonBtn = document.getElementById("btn-json-data");
  if (jsonBtn) {
    jsonBtn.addEventListener("click", () => {
      openModal("modal-json-data");
      showJSONTab("action_plan");
    });
  }

  // Footer triggers
  document.getElementById("footer-btn-rules").addEventListener("click", () => openModal("modal-grammar-guide"));
  document.getElementById("footer-btn-plan").addEventListener("click", () => openModal("modal-action-plan"));
  document.getElementById("footer-btn-words").addEventListener("click", () => {
    openModal("modal-word-bank");
    renderWordBank("family");
  });

  // Close buttons
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const modalId = btn.getAttribute("data-close");
      closeModal(modalId);
    });
  });

  // Close on backdrop click
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.classList.add("hidden");
      }
    });
  });

  // Word Bank Tabs
  document.querySelectorAll(".bank-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".bank-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const tabName = tab.getAttribute("data-tab");
      renderWordBank(tabName);
    });
  });
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("hidden");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add("hidden");
}

function renderWordBank(tabName) {
  const container = document.getElementById("bank-tab-content");
  container.innerHTML = "";

  if (tabName === "family") {
    container.innerHTML = `
      <div class="bank-category-group">
        <h5 class="bank-group-title">Parents & Immediate Family:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.family.parents.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
      <div class="bank-category-group">
        <h5 class="bank-group-title">Grandparents & Descendants:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.family.grandparents.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
      <div class="bank-category-group">
        <h5 class="bank-group-title">In-Laws:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.family.inLaws.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
      <div class="bank-category-group">
        <h5 class="bank-group-title">Extended Relatives:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.family.extended.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
      <div class="bank-category-group">
        <h5 class="bank-group-title">Age Stages:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.family.stages.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
    `;
  } else if (tabName === "jobs") {
    container.innerHTML = `
      <div class="bank-category-group">
        <h5 class="bank-group-title">All Jobs & Professions:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.professions.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
    `;
  } else if (tabName === "adjectives") {
    container.innerHTML = `
      <div class="bank-category-group">
        <h5 class="bank-group-title">Colors:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.adjectives.colors.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
      <div class="bank-category-group">
        <h5 class="bank-group-title">Build & Physique:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.adjectives.build.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
      <div class="bank-category-group">
        <h5 class="bank-group-title">Dimensions, Textures & Conditions:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.adjectives.dimensions.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
    `;
  } else if (tabName === "feelings") {
    container.innerHTML = `
      <div class="bank-category-group">
        <h5 class="bank-group-title">Feelings & Moods (Calm, Cheerful, Anxious, Surprised...):</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.feelings.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
    `;
  } else if (tabName === "personality") {
    container.innerHTML = `
      <div class="bank-category-group">
        <h5 class="bank-group-title">Personality Describing Words:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.personality.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
    `;
  } else if (tabName === "weather") {
    container.innerHTML = `
      <div class="bank-category-group">
        <h5 class="bank-group-title">Times of Day:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.weatherTime.time.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
      <div class="bank-category-group">
        <h5 class="bank-group-title">Seasons:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.weatherTime.seasons.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
      <div class="bank-category-group">
        <h5 class="bank-group-title">Weather Conditions:</h5>
        <div class="word-chips-grid">
          ${WORD_BANK.weatherTime.weather.map(w => `<span class="word-chip">${w}</span>`).join("")}
        </div>
      </div>
    `;
  }
}

// ============================================================================
// 14.5 JSON DATA VIEWER & DYNAMIC MODAL RENDERERS
// ============================================================================
function setupJSONViewer() {
  document.querySelectorAll(".json-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".json-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const key = tab.getAttribute("data-json");
      showJSONTab(key);
    });
  });

  const copyBtn = document.getElementById("btn-copy-json");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const code = document.getElementById("json-code-display").textContent;
      navigator.clipboard.writeText(code).then(() => {
        copyBtn.textContent = "✅ Copied!";
        setTimeout(() => { copyBtn.textContent = "📋 Copy JSON"; }, 2000);
      });
    });
  }
}

function showJSONTab(key) {
  const nameLabel = document.getElementById("json-file-name");
  const codePre = document.getElementById("json-code-display");
  if (!nameLabel || !codePre) return;

  const fileMap = {
    action_plan: "data/action_plan.json (Includes Daily Oral Prompts)",
    questions: "data/questions.json (Question Templates, Formulas, Expected Answers)",
    word_bank: "data/word_bank.json (Complete Word Bank Categories)",
    grammar_rules: "data/grammar_rules.json (Formulas & Subject-Verb Matrix)"
  };

  nameLabel.textContent = `File: ${fileMap[key] || key}`;
  codePre.textContent = RAW_JSON_DATA[key] || "(Loading JSON file...)";
}

function renderActionPlanModal() {
  const container = document.querySelector("#modal-action-plan .plan-timeline");
  if (!container || !ACTION_PLAN || !ACTION_PLAN.days) return;

  container.innerHTML = ACTION_PLAN.days.map(d => `
    <div class="plan-step">
      <div class="step-num">Day ${d.day_number}</div>
      <div class="step-details">
        <h4>${d.day_title}</h4>
        <p><strong>Target Focus:</strong> ${d.target_focus}</p>
        <div class="prompt-box-inline">
          <strong>Oral Action Prompt:</strong> &ldquo;${d.oral_action_prompt}&rdquo;
        </div>
        <p style="margin-top: 0.45rem; font-size: 0.8rem; color: #64748b;">
          💡 <em>Pedagogical Tip:</em> ${d.pedagogical_tip}
        </p>
      </div>
    </div>
  `).join("");
}

// ============================================================================
// 15. EVENT LISTENERS & INITIALIZATION
// ============================================================================
document.addEventListener("DOMContentLoaded", async () => {
  await loadAllDataFromJSON();
  setupSpeechRecognition();
  setupModals();
  setupJSONViewer();
  renderActionPlanModal();

  // Mic Button Click
  const micBtn = document.getElementById("btn-mic");
  if (micBtn) {
    micBtn.addEventListener("click", () => {
      toggleVoiceRecording();
    });
  }

  // Submit Answer Click
  const submitBtn = document.getElementById("btn-submit-answer");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      checkOralAnswer();
    });
  }

  // Clear Voice / Reset
  const clearBtn = document.getElementById("btn-clear-voice");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      resetSpokenInput();
    });
  }

  // Next Question Button
  const nextBtn = document.getElementById("btn-next-question");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      proceedToNextQuestion();
    });
  }

  // Restart 10 Questions Session
  const restartBtn = document.getElementById("btn-restart-session");
  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      startNewPracticeSession();
    });
  }

  // Read Aloud Base Sentence
  const listenBaseBtn = document.getElementById("btn-listen-base");
  if (listenBaseBtn) {
    listenBaseBtn.addEventListener("click", () => {
      const q = state.activeQuestions[state.currentQuestionIndex];
      if (q) speakText(q.baseSentence);
    });
  }

  // Read Aloud Report
  const readReportBtn = document.getElementById("btn-read-aloud-report");
  if (readReportBtn) {
    readReportBtn.addEventListener("click", () => {
      const remark = document.getElementById("teacher-remark-body").textContent;
      speakText(`Performance Report: ${remark}`);
    });
  }

  // Hint Accordion Toggle
  const hintToggleBtn = document.getElementById("btn-toggle-hint");
  if (hintToggleBtn) {
    hintToggleBtn.addEventListener("click", () => {
      const hintContent = document.getElementById("hint-content");
      hintContent.classList.toggle("hidden");
    });
  }

  // Toggle Voice TTS sound
  const voiceToggleBtn = document.getElementById("btn-toggle-voice");
  if (voiceToggleBtn) {
    voiceToggleBtn.addEventListener("click", () => {
      state.ttsEnabled = !state.ttsEnabled;
      document.getElementById("voice-icon").textContent = state.ttsEnabled ? "🔊" : "🔇";
      if (!state.ttsEnabled && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    });
  }

  // Manual Edit Fallback Toggle
  const editTextBtn = document.getElementById("btn-edit-text");
  const manualWrap = document.getElementById("manual-input-wrap");
  const applyManualBtn = document.getElementById("btn-apply-manual");
  const manualInput = document.getElementById("manual-text-input");

  if (editTextBtn && manualWrap) {
    editTextBtn.addEventListener("click", () => {
      manualWrap.classList.toggle("hidden");
      if (!manualWrap.classList.contains("hidden")) {
        manualInput.focus();
      }
    });
  }

  if (applyManualBtn && manualInput) {
    applyManualBtn.addEventListener("click", () => {
      if (manualInput.value.trim()) {
        setSpokenText(manualInput.value.trim());
        manualWrap.classList.add("hidden");
      }
    });

    manualInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && manualInput.value.trim()) {
        setSpokenText(manualInput.value.trim());
        manualWrap.classList.add("hidden");
      }
    });
  }

  // Start initial practice session
  startNewPracticeSession();
});
