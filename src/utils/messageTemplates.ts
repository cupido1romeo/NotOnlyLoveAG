

export interface MessageTemplate {
  template: string
  variables: string[]
  category: 'icebreaker' | 'interest' | 'compliment' | 'question' | 'location' | 'occupation'
  tone: 'casual' | 'friendly' | 'flirty' | 'playful'
}

// Arabic message templates with personalization variables
export const arabicTemplates: MessageTemplate[] = [
  // Icebreakers
  {
    template: "مرحبا {name}! 👋 سعيد جداً بهذا التطابق معك!",
    variables: ['name'],
    category: 'icebreaker',
    tone: 'friendly'
  },
  {
    template: "أهلاً {name}! ✨ يبدو أن لدينا اهتمامات مشتركة رائعة",
    variables: ['name'],
    category: 'icebreaker',
    tone: 'casual'
  },
  {
    template: "مرحبا! 🌟 لفت انتباهي ملفك الشخصي المميز",
    variables: [],
    category: 'icebreaker',
    tone: 'flirty'
  },
  {
    template: "السلام عليكم {name}! 😃 متحمس للتحدث معك",
    variables: ['name'],
    category: 'icebreaker',
    tone: 'playful'
  },

  // Interest-based messages
  {
    template: "رأيت أنك تحبين {interest}! 💫 أنا أيضاً من المتحمسين لها",
    variables: ['interest'],
    category: 'interest',
    tone: 'friendly'
  },
  {
    template: "لاحظت اهتمامنا المشترك في {interest} 🎯 هل لديك تجارب ممتعة فيها؟",
    variables: ['interest'],
    category: 'interest',
    tone: 'casual'
  },
  {
    template: "واو! نحن نشترك في حب {interest} و {interest2} 🤩 هذا رائع!",
    variables: ['interest', 'interest2'],
    category: 'interest',
    tone: 'playful'
  },
  {
    template: "أحب أن أسمع عن شغفك في {interest} 😍 يبدو أننا سنستمتع بالحديث",
    variables: ['interest'],
    category: 'interest',
    tone: 'flirty'
  },

  // Compliments
  {
    template: "صورك جميلة جداً! 📸 خاصة التي تظهر {interest} فيها",
    variables: ['interest'],
    category: 'compliment',
    tone: 'flirty'
  },
  {
    template: "ابتسامتك معدية! 👋 تشع إيجابية رائعة",
    variables: [],
    category: 'compliment',
    tone: 'friendly'
  },
  {
    template: "أعجبني كيف تصفين نفسك 💭 شخصية مثيرة للاهتمام",
    variables: [],
    category: 'compliment',
    tone: 'casual'
  },

  // Questions
  {
    template: "ما هو أفضل مكان زرته مؤخراً؟ 🗺️ أحب قصص السفر",
    variables: [],
    category: 'question',
    tone: 'casual'
  },
  {
    template: "إذا كان بإمكانك تعلم شيء جديد اليوم، ما سيكون؟ 🤔",
    variables: [],
    category: 'question',
    tone: 'playful'
  },
  {
    template: "أخبريني عن {interest} - كيف بدأ اهتمامك بها؟ ✨",
    variables: ['interest'],
    category: 'question',
    tone: 'friendly'
  },
  {
    template: "ما هي خططك لعطلة نهاية الأسبوع؟ 🎉 أتمنى أن تكون ممتعة!",
    variables: [],
    category: 'question',
    tone: 'casual'
  },

  // Location-based
  {
    template: "رائع أننا في نفس المدينة! 🏙️ هل تعرفين مقاهي جميلة هنا؟",
    variables: [],
    category: 'location',
    tone: 'casual'
  },
  {
    template: "أحب {city} أيضاً! 💖 أين تفضلين قضاء الوقت فيها؟",
    variables: ['city'],
    category: 'location',
    tone: 'friendly'
  },
  {
    template: "بما أننا قريبان جغرافياً 📍 ربما يمكننا استكشاف المدينة معاً يوماً ما",
    variables: [],
    category: 'location',
    tone: 'flirty'
  },

  // Occupation-based
  {
    template: "عملك في {occupation} يبدو مثيراً! 💼 كيف تجدين تجربتك فيه؟",
    variables: ['occupation'],
    category: 'occupation',
    tone: 'friendly'
  },
  {
    template: "مجال {occupation} رائع! 🌟 هل تحبين ما تعملين؟",
    variables: ['occupation'],
    category: 'occupation',
    tone: 'casual'
  }
]

// English message templates
export const englishTemplates: MessageTemplate[] = [
  // Icebreakers
  {
    template: "Hi {name}! 👋 So excited about our match!",
    variables: ['name'],
    category: 'icebreaker',
    tone: 'friendly'
  },
  {
    template: "Hey there! ✨ Love that we have so much in common",
    variables: [],
    category: 'icebreaker',
    tone: 'casual'
  },
  {
    template: "Hello {name}! 🌟 Your profile caught my eye",
    variables: ['name'],
    category: 'icebreaker',
    tone: 'flirty'
  },

  // Interest-based messages
  {
    template: "I saw you love {interest}! 💫 I'm passionate about it too",
    variables: ['interest'],
    category: 'interest',
    tone: 'friendly'
  },
  {
    template: "Amazing that we both enjoy {interest} and {interest2}! 🤩",
    variables: ['interest', 'interest2'],
    category: 'interest',
    tone: 'playful'
  },

  // Questions
  {
    template: "What's the best place you've visited recently? 🗺️ Love travel stories",
    variables: [],
    category: 'question',
    tone: 'casual'
  },
  {
    template: "Tell me about {interest} - how did you get into it? ✨",
    variables: ['interest'],
    category: 'question',
    tone: 'friendly'
  },

  // Location-based
  {
    template: "Great that we're both in {city}! 🏙️ Know any good coffee spots?",
    variables: ['city'],
    category: 'location',
    tone: 'casual'
  },

  // Occupation-based
  {
    template: "Your work in {occupation} sounds fascinating! 💼 How do you like it?",
    variables: ['occupation'],
    category: 'occupation',
    tone: 'friendly'
  }
]

// Time-based greetings
export const timeBasedGreetings = {
  morning: ['صباح الخير', 'صباح النور', 'Good morning'],
  afternoon: ['مساء الخير', 'أهلاً وسهلاً', 'Good afternoon', 'Hello'],
  evening: ['مساء النور', 'مساء الخير', 'Good evening'],
  night: ['ليلة سعيدة', 'مرحبا', 'Hello', 'Hi there']
}

// Emojis by category
export const emojiSets = {
  hearts: ['❤️', '💖', '💗', '💓', '💘', '🥰'],
  happy: ['👋', '😃', '😃', '🙂', '😺', '🌟'],
  flirty: ['😉', '😍', '🥰', '😘', '💋', '🔥'],
  cool: ['😎', '🤩', '✨', '🌟', '💫', '🎯'],
  nature: ['🌸', '🌺', '🌻', '🌹', '🍂', '🌿']
}