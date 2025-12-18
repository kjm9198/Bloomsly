// Comprehensive lesson content for the learning platform
// Full content for Classes 1-3 in both English and CS tracks

export type LessonType = 'theory' | 'exercise' | 'quiz';

export interface TheoryContent {
  markdown: string;
}

export interface Exercise {
  id: string;
  type: 'fill-blank' | 'multiple-choice' | 'code' | 'matching' | 'ordering';
  question: string;
  context?: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  points: number;
  explanation?: string;
}

export interface LessonData {
  id: string;
  classId: string;
  order: number;
  title: string;
  description: string;
  type: LessonType;
  estimatedMinutes: number;
  xpReward: number;
  content?: TheoryContent;
  exercises?: Exercise[];
  quiz?: {
    questions: QuizQuestion[];
    passingScore: number; // percentage
    timeLimit?: number; // minutes
  };
}

// XP rewards by lesson type
export const XP_REWARDS = {
  theory: 50,
  exercise: 50,
  quiz: 25,
  finalQuiz: 100,
  perfectBonus: 20,
  firstTimeBonus: 10,
};

// ============================================
// ENGLISH CLASS 1: English Essentials
// ============================================

const englishClass1Lessons: LessonData[] = [
  {
    id: 'eng-1-1',
    classId: 'eng-1',
    order: 1,
    title: 'Introduction to English',
    description: 'Welcome to your English learning journey',
    type: 'theory',
    estimatedMinutes: 8,
    xpReward: 50,
    content: {
      markdown: `
# Welcome to English Learning! 🎉

Congratulations on taking the first step toward mastering English! This course will guide you through the fundamentals of the English language.

## What You'll Learn in This Course

Throughout this class, you'll discover:

- **The English Alphabet** - All 26 letters and their sounds
- **Basic Pronunciation** - How to speak clearly and be understood
- **Common Greetings** - Essential phrases for everyday conversations
- **Numbers & Counting** - From 1 to 100 and beyond
- **Basic Sentence Structure** - How to form simple sentences

## Why Learn English?

English is one of the most widely spoken languages in the world:

- 🌍 **1.5 billion speakers** worldwide
- 💼 **Business language** in most international companies
- 🌐 **Internet language** - Most online content is in English
- ✈️ **Travel essential** - Spoken in over 50 countries

## Your Learning Path

Each lesson will include:

1. **Theory** - Learn new concepts with clear explanations
2. **Practice** - Interactive exercises to reinforce learning
3. **Quizzes** - Test your understanding and earn XP!

## Tips for Success

> "The secret to learning a new language is practice, practice, practice!"

- Study a little every day (even 15 minutes helps!)
- Don't be afraid to make mistakes
- Practice speaking out loud
- Review what you've learned regularly

**Ready to begin? Let's start with the basics!** 🚀
      `
    }
  },
  {
    id: 'eng-1-2',
    classId: 'eng-1',
    order: 2,
    title: 'The Alphabet & Sounds',
    description: 'Master the 26 letters and their pronunciations',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'eng-1-2-ex1',
        type: 'multiple-choice',
        question: 'How many letters are in the English alphabet?',
        options: ['24', '25', '26', '27'],
        correctAnswer: '26',
        explanation: 'The English alphabet has 26 letters: A-Z.',
        hint: 'Think about the letters from A to Z'
      },
      {
        id: 'eng-1-2-ex2',
        type: 'multiple-choice',
        question: 'Which letters are vowels?',
        options: ['A, B, C, D, E', 'A, E, I, O, U', 'B, C, D, F, G', 'X, Y, Z'],
        correctAnswer: 'A, E, I, O, U',
        explanation: 'The vowels in English are A, E, I, O, U. All other letters are consonants.',
        hint: 'Vowels are the "singing" letters'
      },
      {
        id: 'eng-1-2-ex3',
        type: 'fill-blank',
        question: 'The first letter of the alphabet is ___.',
        correctAnswer: 'A',
        explanation: 'A is the first letter of the English alphabet.',
        hint: 'It\'s also the first letter in "Apple"'
      },
      {
        id: 'eng-1-2-ex4',
        type: 'multiple-choice',
        question: 'Which word starts with the letter "B"?',
        options: ['Apple', 'Cat', 'Ball', 'Dog'],
        correctAnswer: 'Ball',
        explanation: '"Ball" starts with the letter B. B makes a "buh" sound.',
      },
      {
        id: 'eng-1-2-ex5',
        type: 'ordering',
        question: 'Put these letters in alphabetical order: D, B, A, C',
        correctAnswer: ['A', 'B', 'C', 'D'],
        explanation: 'The correct alphabetical order is A, B, C, D.',
      }
    ]
  },
  {
    id: 'eng-1-3',
    classId: 'eng-1',
    order: 3,
    title: 'Common Greetings',
    description: 'Learn essential phrases for everyday conversations',
    type: 'theory',
    estimatedMinutes: 8,
    xpReward: 50,
    content: {
      markdown: `
# Common English Greetings 👋

Knowing how to greet people is essential for any conversation. Let's learn the most common greetings!

## Formal Greetings (Professional/Polite)

Use these with teachers, bosses, or people you don't know well:

| Greeting | When to Use | Response |
|----------|-------------|----------|
| Good morning | Before 12 PM | Good morning |
| Good afternoon | 12 PM - 6 PM | Good afternoon |
| Good evening | After 6 PM | Good evening |
| Hello | Any time | Hello |
| How do you do? | First meeting (formal) | How do you do? |

## Informal Greetings (Friends/Family)

Use these with friends and people you know well:

- **Hi!** - Simple and friendly
- **Hey!** - Very casual
- **What's up?** - Casual, asking how they are
- **How's it going?** - Asking about their day

## Responding to "How are you?"

When someone asks "How are you?", you can say:

✅ **Positive responses:**
- "I'm fine, thank you!"
- "I'm doing well, thanks!"
- "Great, thanks for asking!"

😐 **Neutral responses:**
- "Not bad."
- "I'm okay."
- "So-so."

## Saying Goodbye

| Formal | Informal |
|--------|----------|
| Goodbye | Bye! |
| Have a nice day | See you! |
| It was nice meeting you | Later! |
| Take care | Catch you later! |

## Practice Conversation

> **Person A:** Hello! How are you?
> 
> **Person B:** Hi! I'm fine, thank you. And you?
> 
> **Person A:** I'm doing well, thanks!

**Remember:** Always smile when greeting someone! 😊
      `
    }
  },
  {
    id: 'eng-1-4',
    classId: 'eng-1',
    order: 4,
    title: 'Greetings Practice',
    description: 'Practice using greetings in different situations',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'eng-1-4-ex1',
        type: 'multiple-choice',
        question: 'It\'s 9 AM. What is the best greeting?',
        options: ['Good evening', 'Good afternoon', 'Good morning', 'Good night'],
        correctAnswer: 'Good morning',
        explanation: 'Use "Good morning" before 12 PM (noon).',
      },
      {
        id: 'eng-1-4-ex2',
        type: 'fill-blank',
        question: 'A: "Hello! How are you?" B: "I\'m ___, thank you!"',
        correctAnswer: 'fine',
        explanation: '"I\'m fine, thank you" is a common response to "How are you?"',
        hint: 'A common 4-letter word meaning "good"'
      },
      {
        id: 'eng-1-4-ex3',
        type: 'multiple-choice',
        question: 'Which greeting is INFORMAL?',
        options: ['Good afternoon', 'How do you do?', 'Hey!', 'Good evening'],
        correctAnswer: 'Hey!',
        explanation: '"Hey!" is informal and used with friends. The others are more formal.',
      },
      {
        id: 'eng-1-4-ex4',
        type: 'matching',
        question: 'Match the greeting to the response:',
        context: 'Greeting: "How are you?"',
        options: ['Goodbye', 'I\'m fine, thanks', 'Good morning', 'Yes'],
        correctAnswer: 'I\'m fine, thanks',
        explanation: 'When asked "How are you?", respond with how you\'re feeling.',
      },
      {
        id: 'eng-1-4-ex5',
        type: 'multiple-choice',
        question: 'You\'re leaving work. What do you say?',
        options: ['Hello!', 'Good morning!', 'Goodbye! Have a nice day!', 'How are you?'],
        correctAnswer: 'Goodbye! Have a nice day!',
        explanation: 'When leaving, use a farewell like "Goodbye" or "Have a nice day".',
      }
    ]
  },
  {
    id: 'eng-1-5',
    classId: 'eng-1',
    order: 5,
    title: 'Numbers 1-20',
    description: 'Learn to count and use numbers in English',
    type: 'theory',
    estimatedMinutes: 8,
    xpReward: 50,
    content: {
      markdown: `
# Numbers in English: 1-20 🔢

Learning numbers is essential for everyday life. Let's master 1-20!

## Numbers 1-10

| Number | Word | Pronunciation |
|--------|------|---------------|
| 1 | One | /wʌn/ |
| 2 | Two | /tuː/ |
| 3 | Three | /θriː/ |
| 4 | Four | /fɔːr/ |
| 5 | Five | /faɪv/ |
| 6 | Six | /sɪks/ |
| 7 | Seven | /ˈsevən/ |
| 8 | Eight | /eɪt/ |
| 9 | Nine | /naɪn/ |
| 10 | Ten | /ten/ |

## Numbers 11-20

| Number | Word | Pattern |
|--------|------|---------|
| 11 | Eleven | Special |
| 12 | Twelve | Special |
| 13 | Thirteen | Three + teen |
| 14 | Fourteen | Four + teen |
| 15 | Fifteen | Five + teen |
| 16 | Sixteen | Six + teen |
| 17 | Seventeen | Seven + teen |
| 18 | Eighteen | Eight + teen |
| 19 | Nineteen | Nine + teen |
| 20 | Twenty | Special |

## Pattern Alert! 🧠

Notice that numbers 13-19 follow a pattern:
- They all end in **"-teen"**
- The beginning is similar to 3-9

**Examples:**
- Three → Thir**teen**
- Four → Four**teen**
- Six → Six**teen**

## Using Numbers

**Age:** "I am fifteen years old."

**Phone:** "My number is 555-1234."

**Time:** "It's ten o'clock."

**Money:** "That costs five dollars."

## Memory Trick 💡

Try counting objects around you in English:
- One book, two pens, three windows...
- Practice every day and you'll remember them easily!
      `
    }
  },
  {
    id: 'eng-1-6',
    classId: 'eng-1',
    order: 6,
    title: 'Numbers Practice',
    description: 'Practice counting and using numbers',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'eng-1-6-ex1',
        type: 'fill-blank',
        question: 'Write the number in words: 7 = ___',
        correctAnswer: 'seven',
        explanation: '7 is written as "seven" in English.',
      },
      {
        id: 'eng-1-6-ex2',
        type: 'multiple-choice',
        question: 'What comes after "twelve"?',
        options: ['Eleven', 'Thirteen', 'Twenty', 'Ten'],
        correctAnswer: 'Thirteen',
        explanation: 'The sequence is: eleven (11), twelve (12), thirteen (13).',
      },
      {
        id: 'eng-1-6-ex3',
        type: 'fill-blank',
        question: 'Write the number: 15 = ___',
        correctAnswer: 'fifteen',
        explanation: '15 is "fifteen" - it follows the "-teen" pattern.',
      },
      {
        id: 'eng-1-6-ex4',
        type: 'multiple-choice',
        question: 'Which number is "eighteen"?',
        options: ['8', '18', '80', '88'],
        correctAnswer: '18',
        explanation: '"Eighteen" means 18. "Eight" alone is 8.',
      },
      {
        id: 'eng-1-6-ex5',
        type: 'ordering',
        question: 'Put in order from smallest to largest: fifteen, three, twenty, nine',
        correctAnswer: ['three', 'nine', 'fifteen', 'twenty'],
        explanation: 'Three (3) < Nine (9) < Fifteen (15) < Twenty (20)',
      }
    ]
  },
  {
    id: 'eng-1-7',
    classId: 'eng-1',
    order: 7,
    title: 'Class 1 Final Quiz',
    description: 'Test your knowledge of English basics',
    type: 'quiz',
    estimatedMinutes: 10,
    xpReward: 100,
    quiz: {
      questions: [
        {
          id: 'eng-1-quiz-1',
          question: 'How many letters are in the English alphabet?',
          options: ['24', '25', '26', '27'],
          correctAnswer: '26',
          points: 10,
        },
        {
          id: 'eng-1-quiz-2',
          question: 'Which of these is a vowel?',
          options: ['B', 'E', 'K', 'P'],
          correctAnswer: 'E',
          points: 10,
        },
        {
          id: 'eng-1-quiz-3',
          question: 'What is the correct response to "How are you?"',
          options: ['Goodbye', 'I\'m fine, thanks', 'Good morning', 'See you later'],
          correctAnswer: 'I\'m fine, thanks',
          points: 10,
        },
        {
          id: 'eng-1-quiz-4',
          question: 'It\'s 3 PM. What greeting should you use?',
          options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'],
          correctAnswer: 'Good afternoon',
          points: 10,
        },
        {
          id: 'eng-1-quiz-5',
          question: 'What number is "seventeen"?',
          options: ['7', '70', '17', '77'],
          correctAnswer: '17',
          points: 10,
        },
        {
          id: 'eng-1-quiz-6',
          question: 'Which greeting is most FORMAL?',
          options: ['Hey!', 'What\'s up?', 'Good morning, sir', 'Hi there'],
          correctAnswer: 'Good morning, sir',
          points: 10,
        },
        {
          id: 'eng-1-quiz-7',
          question: 'What comes after "nineteen"?',
          options: ['Twenty', 'Eighteen', 'Thirty', 'Ten'],
          correctAnswer: 'Twenty',
          points: 10,
        },
        {
          id: 'eng-1-quiz-8',
          question: 'Fill in the blank: "A, E, I, O, ___" (vowels)',
          options: ['B', 'U', 'Y', 'W'],
          correctAnswer: 'U',
          points: 10,
        },
        {
          id: 'eng-1-quiz-9',
          question: 'When leaving, you can say:',
          options: ['Hello!', 'How are you?', 'Goodbye!', 'Good morning!'],
          correctAnswer: 'Goodbye!',
          points: 10,
        },
        {
          id: 'eng-1-quiz-10',
          question: 'What number is "twelve"?',
          options: ['2', '12', '20', '22'],
          correctAnswer: '12',
          points: 10,
        }
      ],
      passingScore: 60,
      timeLimit: 15
    }
  }
];

// ============================================
// ENGLISH CLASS 2: Word Power
// ============================================

const englishClass2Lessons: LessonData[] = [
  {
    id: 'eng-2-1',
    classId: 'eng-2',
    order: 1,
    title: 'Family Vocabulary',
    description: 'Learn words for family members and relationships',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Family Vocabulary 👨‍👩‍👧‍👦

Learning family words helps you talk about the people you love!

## Immediate Family

| English | Meaning | Example |
|---------|---------|---------|
| Mother / Mom | Female parent | "My mom is a teacher." |
| Father / Dad | Male parent | "My dad works at a hospital." |
| Sister | Female sibling | "I have one sister." |
| Brother | Male sibling | "My brother is older than me." |
| Parents | Mother and father | "My parents live in New York." |

## Extended Family

| English | Meaning |
|---------|---------|
| Grandmother / Grandma | Mother's or father's mother |
| Grandfather / Grandpa | Mother's or father's father |
| Grandparents | Grandmother and grandfather |
| Aunt | Parent's sister |
| Uncle | Parent's brother |
| Cousin | Aunt's or uncle's child |

## Marriage & Relationships

| English | Meaning |
|---------|---------|
| Husband | Married man |
| Wife | Married woman |
| Son | Male child |
| Daughter | Female child |
| Children / Kids | Sons and daughters |

## Family Tree Example

\`\`\`
        Grandparents
       /            \\
    Father    +    Mother
              |
    +---------+---------+
    |         |         |
  Sister     YOU      Brother
\`\`\`

## Useful Phrases

- "How many siblings do you have?"
- "I have two brothers and one sister."
- "My grandmother is 75 years old."
- "I live with my parents."

## Cultural Note 🌍

In English, we often use **casual names** for family:
- Mother → Mom, Mommy, Mum (British)
- Father → Dad, Daddy, Papa
- Grandmother → Grandma, Nana, Gran
- Grandfather → Grandpa, Papa, Gramps
      `
    }
  },
  {
    id: 'eng-2-2',
    classId: 'eng-2',
    order: 2,
    title: 'Family Practice',
    description: 'Practice using family vocabulary',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'eng-2-2-ex1',
        type: 'multiple-choice',
        question: 'Your mother\'s mother is your ___.',
        options: ['Aunt', 'Sister', 'Grandmother', 'Cousin'],
        correctAnswer: 'Grandmother',
        explanation: 'Your grandmother is your parent\'s mother.',
      },
      {
        id: 'eng-2-2-ex2',
        type: 'fill-blank',
        question: 'My father\'s brother is my ___.',
        correctAnswer: 'uncle',
        explanation: 'Your parent\'s brother is your uncle.',
      },
      {
        id: 'eng-2-2-ex3',
        type: 'multiple-choice',
        question: 'What is a casual name for "mother"?',
        options: ['Aunt', 'Mom', 'Grandma', 'Sister'],
        correctAnswer: 'Mom',
        explanation: '"Mom" is a casual/informal way to say "mother".',
      },
      {
        id: 'eng-2-2-ex4',
        type: 'multiple-choice',
        question: 'Your aunt\'s child is your ___.',
        options: ['Brother', 'Cousin', 'Uncle', 'Nephew'],
        correctAnswer: 'Cousin',
        explanation: 'Your aunt\'s or uncle\'s child is your cousin.',
      },
      {
        id: 'eng-2-2-ex5',
        type: 'fill-blank',
        question: 'A married woman is called a ___.',
        correctAnswer: 'wife',
        explanation: 'A married woman is a wife; a married man is a husband.',
      }
    ]
  },
  {
    id: 'eng-2-3',
    classId: 'eng-2',
    order: 3,
    title: 'Food & Drinks',
    description: 'Essential vocabulary for food and beverages',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Food & Drinks Vocabulary 🍎🥤

Knowing food words helps you order at restaurants, shop for groceries, and talk about your favorite meals!

## Fruits 🍇

| English | Description |
|---------|-------------|
| Apple | Red or green, crunchy |
| Banana | Yellow, sweet, curved |
| Orange | Orange color, citrus |
| Grapes | Small, grow in bunches |
| Strawberry | Red, heart-shaped |

## Vegetables 🥕

| English | Description |
|---------|-------------|
| Carrot | Orange, long |
| Tomato | Red, round |
| Potato | Brown, starchy |
| Onion | Makes you cry! |
| Broccoli | Green, tree-shaped |

## Common Foods 🍞

| English | Description |
|---------|-------------|
| Bread | Made from flour |
| Rice | White grains |
| Chicken | White meat |
| Fish | From the sea |
| Egg | From chickens |
| Cheese | Made from milk |

## Drinks 🥤

| English | Description |
|---------|-------------|
| Water | H₂O! |
| Milk | White, from cows |
| Juice | From fruits |
| Coffee | Hot, caffeinated |
| Tea | Hot, from leaves |

## Meals of the Day

- **Breakfast** - Morning meal (eggs, toast, cereal)
- **Lunch** - Midday meal (sandwich, salad)
- **Dinner** - Evening meal (main meal)
- **Snack** - Small food between meals

## Useful Phrases

> "I'm hungry." - You want food
> 
> "I'm thirsty." - You want a drink
> 
> "Can I have some water, please?"
> 
> "What's for dinner?"

## Taste Words

- **Sweet** - like sugar 🍬
- **Sour** - like lemon 🍋
- **Salty** - like chips 🧂
- **Spicy** - like hot peppers 🌶️
- **Bitter** - like coffee ☕
      `
    }
  },
  {
    id: 'eng-2-4',
    classId: 'eng-2',
    order: 4,
    title: 'Food Practice',
    description: 'Practice food and drink vocabulary',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'eng-2-4-ex1',
        type: 'multiple-choice',
        question: 'Which one is a fruit?',
        options: ['Carrot', 'Potato', 'Apple', 'Onion'],
        correctAnswer: 'Apple',
        explanation: 'An apple is a fruit. The others are vegetables.',
      },
      {
        id: 'eng-2-4-ex2',
        type: 'fill-blank',
        question: 'The morning meal is called ___.',
        correctAnswer: 'breakfast',
        explanation: 'Breakfast is the first meal of the day, eaten in the morning.',
      },
      {
        id: 'eng-2-4-ex3',
        type: 'multiple-choice',
        question: 'Lemons taste ___.',
        options: ['Sweet', 'Sour', 'Salty', 'Spicy'],
        correctAnswer: 'Sour',
        explanation: 'Lemons have a sour, acidic taste.',
      },
      {
        id: 'eng-2-4-ex4',
        type: 'matching',
        question: 'What do you say when you want something to drink?',
        options: ['I\'m hungry', 'I\'m thirsty', 'I\'m tired', 'I\'m cold'],
        correctAnswer: 'I\'m thirsty',
        explanation: 'Say "I\'m thirsty" when you want a drink, and "I\'m hungry" when you want food.',
      },
      {
        id: 'eng-2-4-ex5',
        type: 'multiple-choice',
        question: 'Which drink is made from leaves?',
        options: ['Coffee', 'Milk', 'Tea', 'Juice'],
        correctAnswer: 'Tea',
        explanation: 'Tea is made by steeping tea leaves in hot water.',
      }
    ]
  },
  {
    id: 'eng-2-5',
    classId: 'eng-2',
    order: 5,
    title: 'Colors & Descriptions',
    description: 'Learn color words and how to describe things',
    type: 'theory',
    estimatedMinutes: 8,
    xpReward: 50,
    content: {
      markdown: `
# Colors & Descriptions 🌈

Colors help us describe the world around us!

## Basic Colors

| Color | Example |
|-------|---------|
| 🔴 Red | Fire trucks, apples |
| 🟠 Orange | Oranges, carrots |
| 🟡 Yellow | Sun, bananas |
| 🟢 Green | Grass, trees |
| 🔵 Blue | Sky, ocean |
| 🟣 Purple | Grapes, lavender |
| ⚫ Black | Night, coal |
| ⚪ White | Snow, clouds |
| 🟤 Brown | Chocolate, wood |
| 🩷 Pink | Flowers, flamingos |
| 🩶 Gray | Elephants, clouds |

## Describing with Colors

Colors are **adjectives** - they describe nouns!

**Pattern: Color + Noun**

- "A **red** car"
- "The **blue** sky"
- "**Green** grass"

## Light and Dark

You can modify colors:

- **Light** blue (like the sky)
- **Dark** blue (like the ocean)
- **Bright** red (very strong red)
- **Pale** pink (soft, light pink)

## Common Color Expressions

| Expression | Meaning |
|------------|---------|
| "Black and white" | Very clear, simple |
| "Green thumb" | Good at gardening |
| "Feeling blue" | Feeling sad |
| "Red hot" | Very hot or popular |
| "Golden opportunity" | Great chance |

## Questions about Color

> "What color is it?"
> 
> "It's blue."
> 
> "What's your favorite color?"
> 
> "My favorite color is green."
      `
    }
  },
  {
    id: 'eng-2-6',
    classId: 'eng-2',
    order: 6,
    title: 'Colors & Vocabulary Quiz',
    description: 'Mid-class quiz on vocabulary',
    type: 'quiz',
    estimatedMinutes: 8,
    xpReward: 25,
    quiz: {
      questions: [
        {
          id: 'eng-2-quiz-1',
          question: 'What color is grass?',
          options: ['Blue', 'Red', 'Green', 'Yellow'],
          correctAnswer: 'Green',
          points: 10,
        },
        {
          id: 'eng-2-quiz-2',
          question: 'Your mother\'s sister is your ___.',
          options: ['Grandmother', 'Aunt', 'Cousin', 'Sister'],
          correctAnswer: 'Aunt',
          points: 10,
        },
        {
          id: 'eng-2-quiz-3',
          question: 'Which is a vegetable?',
          options: ['Apple', 'Banana', 'Carrot', 'Orange'],
          correctAnswer: 'Carrot',
          points: 10,
        },
        {
          id: 'eng-2-quiz-4',
          question: '"Feeling blue" means feeling ___.',
          options: ['Happy', 'Sad', 'Angry', 'Tired'],
          correctAnswer: 'Sad',
          points: 10,
        },
        {
          id: 'eng-2-quiz-5',
          question: 'The evening meal is called ___.',
          options: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
          correctAnswer: 'Dinner',
          points: 10,
        }
      ],
      passingScore: 60,
      timeLimit: 10
    }
  },
  {
    id: 'eng-2-7',
    classId: 'eng-2',
    order: 7,
    title: 'Class 2 Final Quiz',
    description: 'Comprehensive quiz on Word Power',
    type: 'quiz',
    estimatedMinutes: 12,
    xpReward: 100,
    quiz: {
      questions: [
        {
          id: 'eng-2-final-1',
          question: 'Your father\'s father is your ___.',
          options: ['Uncle', 'Cousin', 'Grandfather', 'Brother'],
          correctAnswer: 'Grandfather',
          points: 10,
        },
        {
          id: 'eng-2-final-2',
          question: 'Which word means "husband and wife"?',
          options: ['Parents', 'Siblings', 'Couple', 'Children'],
          correctAnswer: 'Couple',
          points: 10,
        },
        {
          id: 'eng-2-final-3',
          question: 'Which fruit is yellow and curved?',
          options: ['Apple', 'Banana', 'Strawberry', 'Grape'],
          correctAnswer: 'Banana',
          points: 10,
        },
        {
          id: 'eng-2-final-4',
          question: 'Coffee tastes ___.',
          options: ['Sweet', 'Sour', 'Salty', 'Bitter'],
          correctAnswer: 'Bitter',
          points: 10,
        },
        {
          id: 'eng-2-final-5',
          question: 'What color is the sun?',
          options: ['Blue', 'Yellow', 'Green', 'Purple'],
          correctAnswer: 'Yellow',
          points: 10,
        },
        {
          id: 'eng-2-final-6',
          question: '"Light blue" is lighter than "dark blue".',
          options: ['True', 'False'],
          correctAnswer: 'True',
          points: 10,
        },
        {
          id: 'eng-2-final-7',
          question: 'Which is a drink?',
          options: ['Bread', 'Cheese', 'Tea', 'Egg'],
          correctAnswer: 'Tea',
          points: 10,
        },
        {
          id: 'eng-2-final-8',
          question: 'Your aunt\'s son is your ___.',
          options: ['Brother', 'Uncle', 'Cousin', 'Nephew'],
          correctAnswer: 'Cousin',
          points: 10,
        },
        {
          id: 'eng-2-final-9',
          question: 'The opposite of "sweet" in taste is often ___.',
          options: ['Sour', 'Hot', 'Cold', 'Wet'],
          correctAnswer: 'Sour',
          points: 10,
        },
        {
          id: 'eng-2-final-10',
          question: 'What color is chocolate?',
          options: ['White', 'Black', 'Brown', 'Red'],
          correctAnswer: 'Brown',
          points: 10,
        }
      ],
      passingScore: 60,
      timeLimit: 15
    }
  }
];

// ============================================
// ENGLISH CLASS 3: Grammar Fundamentals
// ============================================

const englishClass3Lessons: LessonData[] = [
  {
    id: 'eng-3-1',
    classId: 'eng-3',
    order: 1,
    title: 'Nouns - Naming Words',
    description: 'Learn about nouns and how to identify them',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Nouns: Naming Words 📛

A **noun** is a word that names a person, place, thing, or idea.

## Types of Nouns

### 1. Common Nouns
General names for people, places, or things.

- **People:** teacher, doctor, boy, girl
- **Places:** school, city, park, store
- **Things:** book, car, phone, table

### 2. Proper Nouns (Always Capitalized!)

Specific names:
- **People:** John, Mary, Dr. Smith
- **Places:** New York, France, Amazon River
- **Things:** iPhone, Toyota, Netflix

## Singular vs Plural

| Singular (1) | Plural (2+) | Rule |
|--------------|-------------|------|
| cat | cat**s** | Add -s |
| box | box**es** | Add -es (x, s, sh, ch) |
| baby | bab**ies** | Change y to -ies |
| child | **children** | Irregular |
| man | **men** | Irregular |

## Common Irregular Plurals

| Singular | Plural |
|----------|--------|
| man | men |
| woman | women |
| child | children |
| tooth | teeth |
| foot | feet |
| person | people |

## Finding Nouns in Sentences

> "The **dog** chased the **ball** in the **park**."

Ask yourself: "What is it?" or "Who is it?"

## Practice Tip 💡

Look around you right now. Everything you can name is a noun!
- The screen you're looking at
- The room you're in
- Your name
      `
    }
  },
  {
    id: 'eng-3-2',
    classId: 'eng-3',
    order: 2,
    title: 'Nouns Practice',
    description: 'Practice identifying and using nouns',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'eng-3-2-ex1',
        type: 'multiple-choice',
        question: 'Which word is a noun?',
        options: ['Run', 'Beautiful', 'School', 'Quickly'],
        correctAnswer: 'School',
        explanation: '"School" is a noun (a place). "Run" is a verb, "beautiful" is an adjective, "quickly" is an adverb.',
      },
      {
        id: 'eng-3-2-ex2',
        type: 'fill-blank',
        question: 'What is the plural of "child"?',
        correctAnswer: 'children',
        explanation: '"Child" has an irregular plural: "children".',
      },
      {
        id: 'eng-3-2-ex3',
        type: 'multiple-choice',
        question: 'Which is a PROPER noun?',
        options: ['city', 'Paris', 'book', 'teacher'],
        correctAnswer: 'Paris',
        explanation: 'Paris is a proper noun (specific city name). Proper nouns are capitalized.',
      },
      {
        id: 'eng-3-2-ex4',
        type: 'fill-blank',
        question: 'What is the plural of "box"?',
        correctAnswer: 'boxes',
        explanation: 'Words ending in x, s, sh, ch add "-es" for plural.',
      },
      {
        id: 'eng-3-2-ex5',
        type: 'multiple-choice',
        question: 'In "The teacher gave books to students," how many nouns are there?',
        options: ['1', '2', '3', '4'],
        correctAnswer: '3',
        explanation: 'Teacher, books, and students are all nouns.',
      }
    ]
  },
  {
    id: 'eng-3-3',
    classId: 'eng-3',
    order: 3,
    title: 'Verbs - Action Words',
    description: 'Learn about verbs and how they show action',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Verbs: Action Words 🏃

A **verb** is a word that shows action or state of being.

## Action Verbs

Words that show what someone or something DOES:

| Verb | Example |
|------|---------|
| run | She **runs** fast. |
| eat | I **eat** breakfast. |
| write | He **writes** stories. |
| jump | The cat **jumps** high. |
| speak | They **speak** English. |

## State of Being Verbs

Words that show what something IS:

| Verb | Example |
|------|---------|
| is/are | She **is** happy. |
| am | I **am** a student. |
| was/were | They **were** tired. |
| seem | You **seem** nice. |
| become | He **became** a doctor. |

## Verb Tenses

Verbs change to show WHEN something happens:

### Present Tense (Now)
- I **walk** to school.
- She **walks** to school. (add -s for he/she/it)

### Past Tense (Before)
- I **walked** to school yesterday.
- She **walked** to school yesterday.

### Future Tense (Later)
- I **will walk** to school tomorrow.
- She **will walk** to school tomorrow.

## Regular vs Irregular Verbs

**Regular verbs** add -ed for past tense:
- walk → walked
- play → played
- want → wanted

**Irregular verbs** change completely:
| Present | Past |
|---------|------|
| go | went |
| eat | ate |
| see | saw |
| come | came |
| have | had |

## Finding Verbs

Ask: "What is happening?" or "What is the action?"

> "The bird **flies** in the sky."
> 
> Action: flies ✓
      `
    }
  },
  {
    id: 'eng-3-4',
    classId: 'eng-3',
    order: 4,
    title: 'Verbs Practice',
    description: 'Practice using verbs correctly',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'eng-3-4-ex1',
        type: 'multiple-choice',
        question: 'Which word is a verb?',
        options: ['Happy', 'Run', 'School', 'Blue'],
        correctAnswer: 'Run',
        explanation: '"Run" is an action verb. "Happy" and "blue" are adjectives, "school" is a noun.',
      },
      {
        id: 'eng-3-4-ex2',
        type: 'fill-blank',
        question: 'What is the past tense of "go"?',
        correctAnswer: 'went',
        explanation: '"Go" is irregular: go → went → gone',
      },
      {
        id: 'eng-3-4-ex3',
        type: 'multiple-choice',
        question: '"She ___ to the store yesterday." Choose the correct verb.',
        options: ['go', 'goes', 'went', 'going'],
        correctAnswer: 'went',
        explanation: '"Yesterday" indicates past tense. The past tense of "go" is "went".',
      },
      {
        id: 'eng-3-4-ex4',
        type: 'fill-blank',
        question: 'Add -ed to make past tense: play → ___',
        correctAnswer: 'played',
        explanation: 'Regular verbs add -ed for past tense: play → played',
      },
      {
        id: 'eng-3-4-ex5',
        type: 'multiple-choice',
        question: 'Which sentence uses future tense?',
        options: [
          'I eat breakfast.',
          'I ate breakfast.',
          'I will eat breakfast.',
          'I am eating breakfast.'
        ],
        correctAnswer: 'I will eat breakfast.',
        explanation: 'Future tense uses "will" + base verb to show something that will happen later.',
      }
    ]
  },
  {
    id: 'eng-3-5',
    classId: 'eng-3',
    order: 5,
    title: 'Adjectives & Adverbs',
    description: 'Words that describe nouns and verbs',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Adjectives & Adverbs 🎨

## Adjectives - Describe Nouns

An **adjective** describes a noun (person, place, or thing).

### Common Adjectives

| Category | Examples |
|----------|----------|
| Size | big, small, tall, short |
| Color | red, blue, green, yellow |
| Feeling | happy, sad, angry, tired |
| Quality | good, bad, beautiful, ugly |
| Age | young, old, new, ancient |

### Adjective Position

Adjectives usually come BEFORE the noun:
- "A **big** dog"
- "The **red** car"
- "A **happy** child"

Or after "is/am/are":
- "The dog is **big**."
- "The car is **red**."

## Adverbs - Describe Verbs

An **adverb** describes a verb (action).

Many adverbs end in **-ly**:

| Adjective | Adverb |
|-----------|--------|
| quick | quick**ly** |
| slow | slow**ly** |
| happy | happi**ly** |
| careful | careful**ly** |

### Examples

- She runs **quickly**. (How does she run?)
- He speaks **quietly**. (How does he speak?)
- They work **hard**. (How do they work?)

## Comparison Chart

| Type | Describes | Question | Example |
|------|-----------|----------|---------|
| Adjective | Noun | What kind? | **tall** man |
| Adverb | Verb | How? | runs **quickly** |

## Comparing Things

### Adjectives
- tall → tall**er** → tall**est**
- big → bigg**er** → bigg**est**
- beautiful → **more** beautiful → **most** beautiful

### Adverbs
- fast → fast**er** → fast**est**
- carefully → **more** carefully → **most** carefully
      `
    }
  },
  {
    id: 'eng-3-6',
    classId: 'eng-3',
    order: 6,
    title: 'Adjectives & Adverbs Practice',
    description: 'Practice with describing words',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'eng-3-6-ex1',
        type: 'multiple-choice',
        question: 'In "The happy dog played," which word is the adjective?',
        options: ['The', 'happy', 'dog', 'played'],
        correctAnswer: 'happy',
        explanation: '"Happy" describes the dog (noun), so it\'s an adjective.',
      },
      {
        id: 'eng-3-6-ex2',
        type: 'fill-blank',
        question: 'Change to adverb: slow → ___',
        correctAnswer: 'slowly',
        explanation: 'Most adjectives become adverbs by adding -ly: slow → slowly',
      },
      {
        id: 'eng-3-6-ex3',
        type: 'multiple-choice',
        question: '"She sings beautifully." Which word is the adverb?',
        options: ['She', 'sings', 'beautifully'],
        correctAnswer: 'beautifully',
        explanation: '"Beautifully" describes how she sings (the verb), so it\'s an adverb.',
      },
      {
        id: 'eng-3-6-ex4',
        type: 'multiple-choice',
        question: 'What is the comparative form of "big"?',
        options: ['biger', 'bigger', 'more big', 'biggest'],
        correctAnswer: 'bigger',
        explanation: 'Short adjectives double the consonant and add -er: big → bigger',
      },
      {
        id: 'eng-3-6-ex5',
        type: 'fill-blank',
        question: 'The superlative of "tall" is ___.',
        correctAnswer: 'tallest',
        explanation: 'Superlative (most) is formed with -est: tall → tallest',
      }
    ]
  },
  {
    id: 'eng-3-7',
    classId: 'eng-3',
    order: 7,
    title: 'Class 3 Final Quiz',
    description: 'Test your grammar knowledge',
    type: 'quiz',
    estimatedMinutes: 15,
    xpReward: 100,
    quiz: {
      questions: [
        {
          id: 'eng-3-final-1',
          question: 'Which word is a NOUN?',
          options: ['Run', 'Happy', 'Computer', 'Quickly'],
          correctAnswer: 'Computer',
          points: 10,
        },
        {
          id: 'eng-3-final-2',
          question: 'What is the plural of "tooth"?',
          options: ['Tooths', 'Toothes', 'Teeth', 'Teeths'],
          correctAnswer: 'Teeth',
          points: 10,
        },
        {
          id: 'eng-3-final-3',
          question: 'Which word is a VERB?',
          options: ['Beautiful', 'School', 'Quickly', 'Speak'],
          correctAnswer: 'Speak',
          points: 10,
        },
        {
          id: 'eng-3-final-4',
          question: 'What is the past tense of "eat"?',
          options: ['Eated', 'Ate', 'Eaten', 'Eating'],
          correctAnswer: 'Ate',
          points: 10,
        },
        {
          id: 'eng-3-final-5',
          question: 'In "The tall boy runs fast," which is an ADJECTIVE?',
          options: ['The', 'tall', 'runs', 'fast'],
          correctAnswer: 'tall',
          points: 10,
        },
        {
          id: 'eng-3-final-6',
          question: 'Change to adverb: careful → ___',
          options: ['carefuler', 'carefully', 'carefulest', 'more careful'],
          correctAnswer: 'carefully',
          points: 10,
        },
        {
          id: 'eng-3-final-7',
          question: 'Which is a PROPER noun?',
          options: ['city', 'dog', 'London', 'teacher'],
          correctAnswer: 'London',
          points: 10,
        },
        {
          id: 'eng-3-final-8',
          question: '"She will go tomorrow" uses which tense?',
          options: ['Past', 'Present', 'Future', 'None'],
          correctAnswer: 'Future',
          points: 10,
        },
        {
          id: 'eng-3-final-9',
          question: 'What is the comparative of "beautiful"?',
          options: ['beautifuler', 'more beautiful', 'beautifulest', 'most beautiful'],
          correctAnswer: 'more beautiful',
          points: 10,
        },
        {
          id: 'eng-3-final-10',
          question: 'In "He runs quickly," the adverb is:',
          options: ['He', 'runs', 'quickly'],
          correctAnswer: 'quickly',
          points: 10,
        }
      ],
      passingScore: 60,
      timeLimit: 15
    }
  }
];

// ============================================
// CS CLASS 1: Introduction to Programming
// ============================================

const csClass1Lessons: LessonData[] = [
  {
    id: 'cs-1-1',
    classId: 'cs-1',
    order: 1,
    title: 'What is Programming?',
    description: 'Discover the world of coding and what programmers do',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# What is Programming? 💻

Welcome to the exciting world of programming!

## What is a Computer Program?

A **program** is a set of instructions that tells a computer what to do.

Think of it like a recipe:
- A recipe tells you how to make a cake 🎂
- A program tells a computer how to perform a task 💻

## What Do Programmers Do?

Programmers (also called developers or coders) write instructions that computers follow.

**Things made by programmers:**
- 🎮 Video games
- 📱 Mobile apps
- 🌐 Websites
- 🤖 AI assistants
- 🚗 Self-driving cars

## Programming Languages

Just like humans have languages (English, Spanish, Japanese), computers have programming languages!

| Language | Used For |
|----------|----------|
| Python | AI, data science, beginners |
| JavaScript | Websites, apps |
| Java | Android apps, business software |
| C++ | Games, operating systems |
| Swift | iPhone apps |

## How Computers Think

Computers are very literal - they do EXACTLY what you tell them!

\`\`\`
Human: "Make me a sandwich"
Computer: "Error: What type? What ingredients? In what order?"
\`\`\`

You have to be very specific:
\`\`\`
1. Get two slices of bread
2. Put peanut butter on one slice
3. Put jelly on the other slice
4. Put the slices together
\`\`\`

## Why Learn Programming?

- 🧠 **Problem-solving skills** - Think logically
- 💰 **Great careers** - High-paying jobs
- 🎨 **Creativity** - Build anything you imagine
- 🌍 **Change the world** - Create solutions to problems

## What We'll Learn

In this course, you'll learn:
1. How to think like a programmer
2. Basic concepts (variables, loops, conditions)
3. How to write simple programs
4. Problem-solving techniques

**Let's start your coding journey!** 🚀
      `
    }
  },
  {
    id: 'cs-1-2',
    classId: 'cs-1',
    order: 2,
    title: 'Your First Code',
    description: 'Write your first lines of code',
    type: 'exercise',
    estimatedMinutes: 12,
    xpReward: 50,
    exercises: [
      {
        id: 'cs-1-2-ex1',
        type: 'multiple-choice',
        question: 'What is a computer program?',
        options: [
          'A type of computer',
          'A set of instructions for a computer',
          'A computer game',
          'A computer virus'
        ],
        correctAnswer: 'A set of instructions for a computer',
        explanation: 'A program is a set of instructions that tells a computer what to do.',
      },
      {
        id: 'cs-1-2-ex2',
        type: 'multiple-choice',
        question: 'What does print("Hello") do in most programming languages?',
        options: [
          'Prints a document',
          'Displays "Hello" on screen',
          'Sends an email',
          'Creates a file'
        ],
        correctAnswer: 'Displays "Hello" on screen',
        explanation: 'The print() function displays text on the screen.',
      },
      {
        id: 'cs-1-2-ex3',
        type: 'fill-blank',
        question: 'To display text on screen, we use the ___ function.',
        correctAnswer: 'print',
        explanation: 'print() is the function used to display output.',
        hint: 'Think about what printers do...'
      },
      {
        id: 'cs-1-2-ex4',
        type: 'multiple-choice',
        question: 'Which language is best for beginners?',
        options: ['Assembly', 'Python', 'C++', 'Machine Code'],
        correctAnswer: 'Python',
        explanation: 'Python is known for being beginner-friendly with simple, readable syntax.',
      },
      {
        id: 'cs-1-2-ex5',
        type: 'code',
        question: 'What will this code display? print("I love coding!")',
        options: ['print("I love coding!")', 'I love coding!', 'Error', 'Nothing'],
        correctAnswer: 'I love coding!',
        explanation: 'print() displays what\'s inside the parentheses, without the quotes.',
      }
    ]
  },
  {
    id: 'cs-1-3',
    classId: 'cs-1',
    order: 3,
    title: 'Variables Explained',
    description: 'Learn how to store and use data',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Variables: Storing Data 📦

A **variable** is like a labeled box that stores information.

## What is a Variable?

Think of a variable as a container:

\`\`\`
┌─────────────┐
│  "John"     │  ← This is the VALUE (what's inside)
└─────────────┘
     name        ← This is the VARIABLE NAME (the label)
\`\`\`

## Creating Variables

In most programming languages:

\`\`\`python
name = "John"       # Text (string)
age = 15            # Number (integer)
height = 5.8        # Decimal (float)
is_student = True   # Yes/No (boolean)
\`\`\`

## Variable Naming Rules

✅ **Good names:**
- \`student_name\`
- \`totalScore\`
- \`age\`
- \`count1\`

❌ **Bad names (errors!):**
- \`1count\` (can't start with number)
- \`my name\` (no spaces)
- \`class\` (reserved word)

## Using Variables

\`\`\`python
# Store values
name = "Alice"
score = 100

# Use them
print(name)           # Output: Alice
print(score)          # Output: 100
print(name, score)    # Output: Alice 100
\`\`\`

## Changing Variables

Variables can change (that's why they're called "variable"!):

\`\`\`python
score = 10
print(score)    # Output: 10

score = 20      # Changed!
print(score)    # Output: 20
\`\`\`

## Data Types

| Type | Example | Description |
|------|---------|-------------|
| String | "Hello" | Text |
| Integer | 42 | Whole numbers |
| Float | 3.14 | Decimals |
| Boolean | True/False | Yes or No |

## Why Use Variables?

1. **Store data** - Remember information
2. **Reuse values** - Use the same value many times
3. **Make changes easy** - Change once, updates everywhere
      `
    }
  },
  {
    id: 'cs-1-4',
    classId: 'cs-1',
    order: 4,
    title: 'Variables Practice',
    description: 'Practice creating and using variables',
    type: 'exercise',
    estimatedMinutes: 12,
    xpReward: 50,
    exercises: [
      {
        id: 'cs-1-4-ex1',
        type: 'multiple-choice',
        question: 'What is a variable?',
        options: [
          'A type of computer',
          'A container that stores data',
          'A programming language',
          'A computer game'
        ],
        correctAnswer: 'A container that stores data',
        explanation: 'A variable stores data that your program can use and change.',
      },
      {
        id: 'cs-1-4-ex2',
        type: 'multiple-choice',
        question: 'Which is a valid variable name?',
        options: ['1score', 'my score', 'player_name', 'class'],
        correctAnswer: 'player_name',
        explanation: 'Variable names can\'t start with numbers, have spaces, or use reserved words.',
      },
      {
        id: 'cs-1-4-ex3',
        type: 'fill-blank',
        question: 'Text data like "Hello" is called a ___.',
        correctAnswer: 'string',
        explanation: 'A string is a data type for text, wrapped in quotes.',
        hint: 'Think of a string of characters...'
      },
      {
        id: 'cs-1-4-ex4',
        type: 'multiple-choice',
        question: 'What will print(x) display if x = 5?',
        options: ['x', '5', '"5"', 'x = 5'],
        correctAnswer: '5',
        explanation: 'print(x) displays the VALUE stored in x, which is 5.',
      },
      {
        id: 'cs-1-4-ex5',
        type: 'multiple-choice',
        question: 'What data type is True or False?',
        options: ['String', 'Integer', 'Float', 'Boolean'],
        correctAnswer: 'Boolean',
        explanation: 'Boolean data type represents True or False values.',
      }
    ]
  },
  {
    id: 'cs-1-5',
    classId: 'cs-1',
    order: 5,
    title: 'Input and Output',
    description: 'Learn how programs communicate with users',
    type: 'theory',
    estimatedMinutes: 8,
    xpReward: 50,
    content: {
      markdown: `
# Input and Output (I/O) 🔄

Programs need to communicate with users!

## Output - Showing Information

**Output** is what the program shows to the user.

\`\`\`python
print("Hello, World!")     # Simple text
print(42)                  # Numbers
print("Score:", 100)       # Multiple items
\`\`\`

## Input - Getting Information

**Input** is what the user gives to the program.

\`\`\`python
name = input("What is your name? ")
print("Hello,", name)
\`\`\`

**What happens:**
1. Program asks: "What is your name?"
2. User types: "Alice"
3. Program stores "Alice" in \`name\`
4. Program outputs: "Hello, Alice"

## Putting It Together

\`\`\`python
# Get user's name
name = input("Enter your name: ")

# Get user's age
age = input("Enter your age: ")

# Show a message
print("Hello", name + "!")
print("You are", age, "years old.")
\`\`\`

## Important Notes

⚠️ \`input()\` always returns a **string**!

\`\`\`python
age = input("Your age: ")   # User types: 15
# age is "15" (string), not 15 (number)!

# To use as number:
age = int(input("Your age: "))
\`\`\`

## I/O Flow

\`\`\`
┌──────────┐         ┌─────────┐         ┌──────────┐
│   User   │ input() │ Program │ print() │  Screen  │
│ (types)  │ ──────> │         │ ──────> │ (shows)  │
└──────────┘         └─────────┘         └──────────┘
\`\`\`
      `
    }
  },
  {
    id: 'cs-1-6',
    classId: 'cs-1',
    order: 6,
    title: 'I/O Practice',
    description: 'Practice with input and output',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'cs-1-6-ex1',
        type: 'multiple-choice',
        question: 'What function displays text on screen?',
        options: ['input()', 'print()', 'show()', 'display()'],
        correctAnswer: 'print()',
        explanation: 'print() is used to output/display information.',
      },
      {
        id: 'cs-1-6-ex2',
        type: 'fill-blank',
        question: 'To get data from the user, we use the ___ function.',
        correctAnswer: 'input',
        explanation: 'input() asks the user to type something.',
      },
      {
        id: 'cs-1-6-ex3',
        type: 'multiple-choice',
        question: 'What does input() always return?',
        options: ['Number', 'String', 'Boolean', 'List'],
        correctAnswer: 'String',
        explanation: 'input() always returns a string, even if the user types numbers.',
      },
      {
        id: 'cs-1-6-ex4',
        type: 'multiple-choice',
        question: 'To convert "15" to the number 15, use:',
        options: ['str("15")', 'int("15")', 'num("15")', 'float("15")'],
        correctAnswer: 'int("15")',
        explanation: 'int() converts a string to an integer (whole number).',
      },
      {
        id: 'cs-1-6-ex5',
        type: 'code',
        question: 'What will this display?\nname = "Alex"\nprint("Hi", name)',
        options: ['Hi name', 'Hi Alex', '"Hi" "Alex"', 'Error'],
        correctAnswer: 'Hi Alex',
        explanation: 'print() shows "Hi" followed by the value of name, which is "Alex".',
      }
    ]
  },
  {
    id: 'cs-1-7',
    classId: 'cs-1',
    order: 7,
    title: 'Class 1 Final Quiz',
    description: 'Test your programming basics',
    type: 'quiz',
    estimatedMinutes: 12,
    xpReward: 100,
    quiz: {
      questions: [
        {
          id: 'cs-1-quiz-1',
          question: 'What is a computer program?',
          options: [
            'A type of hardware',
            'A set of instructions',
            'An operating system',
            'A computer virus'
          ],
          correctAnswer: 'A set of instructions',
          points: 10,
        },
        {
          id: 'cs-1-quiz-2',
          question: 'Which programming language is best for beginners?',
          options: ['Assembly', 'Python', 'C++', 'Machine Code'],
          correctAnswer: 'Python',
          points: 10,
        },
        {
          id: 'cs-1-quiz-3',
          question: 'What does print() do?',
          options: [
            'Prints a document',
            'Gets input from user',
            'Displays output on screen',
            'Creates a file'
          ],
          correctAnswer: 'Displays output on screen',
          points: 10,
        },
        {
          id: 'cs-1-quiz-4',
          question: 'A variable is like a:',
          options: ['Calculator', 'Labeled box that stores data', 'Computer screen', 'Keyboard'],
          correctAnswer: 'Labeled box that stores data',
          points: 10,
        },
        {
          id: 'cs-1-quiz-5',
          question: 'Which variable name is INVALID?',
          options: ['my_name', 'count1', '1count', 'playerScore'],
          correctAnswer: '1count',
          points: 10,
        },
        {
          id: 'cs-1-quiz-6',
          question: '"Hello" is what data type?',
          options: ['Integer', 'Float', 'String', 'Boolean'],
          correctAnswer: 'String',
          points: 10,
        },
        {
          id: 'cs-1-quiz-7',
          question: 'True and False are what data type?',
          options: ['String', 'Integer', 'Float', 'Boolean'],
          correctAnswer: 'Boolean',
          points: 10,
        },
        {
          id: 'cs-1-quiz-8',
          question: 'input() always returns a:',
          options: ['Number', 'String', 'Boolean', 'List'],
          correctAnswer: 'String',
          points: 10,
        },
        {
          id: 'cs-1-quiz-9',
          question: 'To convert "10" to the number 10:',
          options: ['str("10")', 'int("10")', 'num("10")', 'text("10")'],
          correctAnswer: 'int("10")',
          points: 10,
        },
        {
          id: 'cs-1-quiz-10',
          question: 'If x = 5, what does print(x) show?',
          options: ['x', '5', '"5"', 'x = 5'],
          correctAnswer: '5',
          points: 10,
        }
      ],
      passingScore: 60,
      timeLimit: 15
    }
  }
];

// ============================================
// CS CLASS 2: Variables & Data Types
// ============================================

const csClass2Lessons: LessonData[] = [
  {
    id: 'cs-2-1',
    classId: 'cs-2',
    order: 1,
    title: 'Data Types Deep Dive',
    description: 'Understand different types of data',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Data Types Deep Dive 📊

Every piece of data in programming has a **type**. Understanding types is crucial!

## The Main Data Types

### 1. Strings (Text)
Text wrapped in quotes:

\`\`\`python
name = "Alice"
message = 'Hello, World!'
empty = ""
\`\`\`

You can use single (') or double (") quotes.

### 2. Integers (Whole Numbers)
Numbers without decimals:

\`\`\`python
age = 25
score = 100
negative = -10
zero = 0
\`\`\`

### 3. Floats (Decimal Numbers)
Numbers with decimal points:

\`\`\`python
price = 19.99
pi = 3.14159
temperature = -2.5
\`\`\`

### 4. Booleans (True/False)
Only two values:

\`\`\`python
is_sunny = True
is_raining = False
game_over = True
\`\`\`

## Why Types Matter

Different types behave differently:

\`\`\`python
# With numbers (addition)
5 + 3 = 8

# With strings (concatenation)
"5" + "3" = "53"
\`\`\`

## Checking Types

Use \`type()\` to see what type something is:

\`\`\`python
print(type(42))       # <class 'int'>
print(type(3.14))     # <class 'float'>
print(type("hello"))  # <class 'str'>
print(type(True))     # <class 'bool'>
\`\`\`

## Type Conversion

Change one type to another:

| Function | Converts to | Example |
|----------|-------------|---------|
| int() | Integer | int("5") → 5 |
| float() | Float | float("3.14") → 3.14 |
| str() | String | str(42) → "42" |
| bool() | Boolean | bool(1) → True |
      `
    }
  },
  {
    id: 'cs-2-2',
    classId: 'cs-2',
    order: 2,
    title: 'Working with Numbers',
    description: 'Math operations and number manipulation',
    type: 'exercise',
    estimatedMinutes: 12,
    xpReward: 50,
    exercises: [
      {
        id: 'cs-2-2-ex1',
        type: 'multiple-choice',
        question: 'What is the result of 10 + 5 * 2?',
        options: ['30', '20', '25', '15'],
        correctAnswer: '20',
        explanation: 'Multiplication comes before addition: 5 * 2 = 10, then 10 + 10 = 20.',
      },
      {
        id: 'cs-2-2-ex2',
        type: 'fill-blank',
        question: '15 / 3 = ___',
        correctAnswer: '5',
        explanation: '15 divided by 3 equals 5.',
      },
      {
        id: 'cs-2-2-ex3',
        type: 'multiple-choice',
        question: 'What does 17 % 5 (modulo) return?',
        options: ['3', '2', '3.4', '12'],
        correctAnswer: '2',
        explanation: 'Modulo returns the remainder. 17 ÷ 5 = 3 remainder 2.',
      },
      {
        id: 'cs-2-2-ex4',
        type: 'multiple-choice',
        question: 'What is 2 ** 3 (exponent)?',
        options: ['6', '8', '5', '23'],
        correctAnswer: '8',
        explanation: '2 ** 3 means 2³ = 2 × 2 × 2 = 8.',
      },
      {
        id: 'cs-2-2-ex5',
        type: 'fill-blank',
        question: 'Integer division: 17 // 5 = ___',
        correctAnswer: '3',
        explanation: 'Integer division (//) rounds down to the nearest whole number.',
      }
    ]
  },
  {
    id: 'cs-2-3',
    classId: 'cs-2',
    order: 3,
    title: 'Working with Strings',
    description: 'Manipulate and combine text',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Working with Strings 📝

Strings are sequences of characters. Let's learn to manipulate them!

## Creating Strings

\`\`\`python
single = 'Hello'
double = "World"
multi = """This is
a multi-line
string"""
\`\`\`

## String Concatenation (Joining)

Use \`+\` to join strings:

\`\`\`python
first = "Hello"
second = "World"
result = first + " " + second  # "Hello World"
\`\`\`

## String Repetition

Use \`*\` to repeat:

\`\`\`python
laugh = "ha" * 3  # "hahaha"
line = "-" * 10   # "----------"
\`\`\`

## String Length

Use \`len()\`:

\`\`\`python
word = "Hello"
print(len(word))  # 5
\`\`\`

## Accessing Characters

Strings are indexed starting at 0:

\`\`\`
H  e  l  l  o
0  1  2  3  4  ← Index positions
\`\`\`

\`\`\`python
word = "Hello"
print(word[0])   # "H" (first character)
print(word[4])   # "o" (fifth character)
print(word[-1])  # "o" (last character)
\`\`\`

## String Methods

\`\`\`python
text = "Hello World"

text.upper()      # "HELLO WORLD"
text.lower()      # "hello world"
text.replace("o", "0")  # "Hell0 W0rld"
text.split(" ")   # ["Hello", "World"]
\`\`\`

## F-Strings (Modern Way)

\`\`\`python
name = "Alice"
age = 25
message = f"My name is {name} and I am {age}."
# Output: "My name is Alice and I am 25."
\`\`\`
      `
    }
  },
  {
    id: 'cs-2-4',
    classId: 'cs-2',
    order: 4,
    title: 'Strings Practice',
    description: 'Practice string manipulation',
    type: 'exercise',
    estimatedMinutes: 12,
    xpReward: 50,
    exercises: [
      {
        id: 'cs-2-4-ex1',
        type: 'multiple-choice',
        question: 'What is "Hello" + " " + "World"?',
        options: ['HelloWorld', 'Hello World', 'Hello + World', 'Error'],
        correctAnswer: 'Hello World',
        explanation: 'The + operator concatenates strings together.',
      },
      {
        id: 'cs-2-4-ex2',
        type: 'fill-blank',
        question: '"ha" * 3 = ___',
        correctAnswer: 'hahaha',
        explanation: 'The * operator repeats the string 3 times.',
      },
      {
        id: 'cs-2-4-ex3',
        type: 'multiple-choice',
        question: 'What is len("Python")?',
        options: ['5', '6', '7', 'Error'],
        correctAnswer: '6',
        explanation: '"Python" has 6 characters: P-y-t-h-o-n.',
      },
      {
        id: 'cs-2-4-ex4',
        type: 'multiple-choice',
        question: 'If word = "Hello", what is word[0]?',
        options: ['H', 'e', 'Hello', '0'],
        correctAnswer: 'H',
        explanation: 'Index 0 is the first character.',
      },
      {
        id: 'cs-2-4-ex5',
        type: 'multiple-choice',
        question: 'What does "abc".upper() return?',
        options: ['abc', 'ABC', 'Abc', 'Error'],
        correctAnswer: 'ABC',
        explanation: '.upper() converts all characters to uppercase.',
      }
    ]
  },
  {
    id: 'cs-2-5',
    classId: 'cs-2',
    order: 5,
    title: 'Lists Introduction',
    description: 'Store multiple values in one variable',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Lists: Collections of Data 📋

A **list** stores multiple values in one variable.

## Creating Lists

\`\`\`python
# List of numbers
numbers = [1, 2, 3, 4, 5]

# List of strings
fruits = ["apple", "banana", "orange"]

# Mixed list
mixed = [1, "hello", True, 3.14]

# Empty list
empty = []
\`\`\`

## Accessing List Items

Like strings, lists use indexes starting at 0:

\`\`\`python
fruits = ["apple", "banana", "orange"]
print(fruits[0])   # "apple"
print(fruits[1])   # "banana"
print(fruits[-1])  # "orange" (last item)
\`\`\`

## Modifying Lists

\`\`\`python
fruits = ["apple", "banana"]

# Add item
fruits.append("orange")  # ["apple", "banana", "orange"]

# Change item
fruits[0] = "grape"      # ["grape", "banana", "orange"]

# Remove item
fruits.remove("banana")  # ["grape", "orange"]
\`\`\`

## List Operations

\`\`\`python
numbers = [3, 1, 4, 1, 5]

len(numbers)     # 5 (count of items)
sum(numbers)     # 14 (add all numbers)
min(numbers)     # 1 (smallest)
max(numbers)     # 5 (largest)
\`\`\`

## Checking if Item Exists

\`\`\`python
fruits = ["apple", "banana"]

"apple" in fruits     # True
"orange" in fruits    # False
\`\`\`

## List vs String

| Feature | String | List |
|---------|--------|------|
| Contains | Characters | Any values |
| Mutable | No (can't change) | Yes (can change) |
| Example | "hello" | [1, 2, 3] |
      `
    }
  },
  {
    id: 'cs-2-6',
    classId: 'cs-2',
    order: 6,
    title: 'Lists Practice',
    description: 'Practice with lists',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'cs-2-6-ex1',
        type: 'multiple-choice',
        question: 'Which creates a list?',
        options: ['(1, 2, 3)', '[1, 2, 3]', '{1, 2, 3}', '<1, 2, 3>'],
        correctAnswer: '[1, 2, 3]',
        explanation: 'Lists use square brackets [].',
      },
      {
        id: 'cs-2-6-ex2',
        type: 'multiple-choice',
        question: 'If nums = [10, 20, 30], what is nums[1]?',
        options: ['10', '20', '30', 'Error'],
        correctAnswer: '20',
        explanation: 'Index 1 is the second item (indexes start at 0).',
      },
      {
        id: 'cs-2-6-ex3',
        type: 'fill-blank',
        question: 'To add an item to a list, use list.___("item")',
        correctAnswer: 'append',
        explanation: '.append() adds an item to the end of a list.',
      },
      {
        id: 'cs-2-6-ex4',
        type: 'multiple-choice',
        question: 'What is len([5, 10, 15, 20])?',
        options: ['3', '4', '50', '20'],
        correctAnswer: '4',
        explanation: 'len() returns the number of items in the list.',
      },
      {
        id: 'cs-2-6-ex5',
        type: 'multiple-choice',
        question: '"apple" in ["apple", "banana"] returns:',
        options: ['True', 'False', '0', 'Error'],
        correctAnswer: 'True',
        explanation: 'The "in" keyword checks if an item exists in a list.',
      }
    ]
  },
  {
    id: 'cs-2-7',
    classId: 'cs-2',
    order: 7,
    title: 'Class 2 Final Quiz',
    description: 'Test your data types knowledge',
    type: 'quiz',
    estimatedMinutes: 12,
    xpReward: 100,
    quiz: {
      questions: [
        {
          id: 'cs-2-quiz-1',
          question: 'What type is 3.14?',
          options: ['Integer', 'Float', 'String', 'Boolean'],
          correctAnswer: 'Float',
          points: 10,
        },
        {
          id: 'cs-2-quiz-2',
          question: 'What is "5" + "3"?',
          options: ['8', '53', '"53"', 'Error'],
          correctAnswer: '53',
          points: 10,
        },
        {
          id: 'cs-2-quiz-3',
          question: 'What does int("42") return?',
          options: ['"42"', '42', '4', 'Error'],
          correctAnswer: '42',
          points: 10,
        },
        {
          id: 'cs-2-quiz-4',
          question: 'What is 17 % 5?',
          options: ['3', '2', '12', '3.4'],
          correctAnswer: '2',
          points: 10,
        },
        {
          id: 'cs-2-quiz-5',
          question: 'If s = "Python", what is s[0]?',
          options: ['P', 'y', 'Python', '0'],
          correctAnswer: 'P',
          points: 10,
        },
        {
          id: 'cs-2-quiz-6',
          question: 'What is len("Hello")?',
          options: ['4', '5', '6', 'Error'],
          correctAnswer: '5',
          points: 10,
        },
        {
          id: 'cs-2-quiz-7',
          question: 'Which is a list?',
          options: ['"abc"', '(1,2)', '[1, 2, 3]', '{1: 2}'],
          correctAnswer: '[1, 2, 3]',
          points: 10,
        },
        {
          id: 'cs-2-quiz-8',
          question: 'To add to a list, use:',
          options: ['.add()', '.append()', '.insert()', '.push()'],
          correctAnswer: '.append()',
          points: 10,
        },
        {
          id: 'cs-2-quiz-9',
          question: 'What is 2 ** 4?',
          options: ['6', '8', '16', '24'],
          correctAnswer: '16',
          points: 10,
        },
        {
          id: 'cs-2-quiz-10',
          question: '"hello".upper() returns:',
          options: ['hello', 'HELLO', 'Hello', 'Error'],
          correctAnswer: 'HELLO',
          points: 10,
        }
      ],
      passingScore: 60,
      timeLimit: 15
    }
  }
];

// ============================================
// CS CLASS 3: Conditionals & Logic
// ============================================

const csClass3Lessons: LessonData[] = [
  {
    id: 'cs-3-1',
    classId: 'cs-3',
    order: 1,
    title: 'Making Decisions with If',
    description: 'Learn conditional statements',
    type: 'theory',
    estimatedMinutes: 12,
    xpReward: 50,
    content: {
      markdown: `
# Conditional Statements: If/Else 🚦

Programs need to make decisions! Conditionals let code choose different paths.

## The If Statement

\`\`\`python
age = 18

if age >= 18:
    print("You can vote!")
\`\`\`

**Structure:**
\`\`\`
if condition:
    code to run if true
\`\`\`

## If-Else

\`\`\`python
age = 15

if age >= 18:
    print("You can vote!")
else:
    print("Too young to vote.")
\`\`\`

## If-Elif-Else

For multiple conditions:

\`\`\`python
score = 85

if score >= 90:
    print("Grade: A")
elif score >= 80:
    print("Grade: B")
elif score >= 70:
    print("Grade: C")
else:
    print("Grade: F")
\`\`\`

## Comparison Operators

| Operator | Meaning | Example |
|----------|---------|---------|
| == | Equal to | 5 == 5 → True |
| != | Not equal | 5 != 3 → True |
| > | Greater than | 5 > 3 → True |
| < | Less than | 3 < 5 → True |
| >= | Greater or equal | 5 >= 5 → True |
| <= | Less or equal | 3 <= 5 → True |

## Important: = vs ==

- \`=\` is for **assignment** (storing values)
- \`==\` is for **comparison** (checking equality)

\`\`\`python
x = 5      # Assign 5 to x
x == 5     # Check if x equals 5 (True)
\`\`\`

## Indentation Matters!

Python uses indentation to know what's inside the if:

\`\`\`python
if True:
    print("This is inside")  # ← indented (4 spaces)
print("This is outside")     # ← not indented
\`\`\`
      `
    }
  },
  {
    id: 'cs-3-2',
    classId: 'cs-3',
    order: 2,
    title: 'If Statements Practice',
    description: 'Practice conditional logic',
    type: 'exercise',
    estimatedMinutes: 12,
    xpReward: 50,
    exercises: [
      {
        id: 'cs-3-2-ex1',
        type: 'multiple-choice',
        question: 'What does == check?',
        options: ['Assignment', 'Equality', 'Greater than', 'Addition'],
        correctAnswer: 'Equality',
        explanation: '== checks if two values are equal.',
      },
      {
        id: 'cs-3-2-ex2',
        type: 'multiple-choice',
        question: 'Is 10 > 5 True or False?',
        options: ['True', 'False'],
        correctAnswer: 'True',
        explanation: '10 is greater than 5, so the comparison is True.',
      },
      {
        id: 'cs-3-2-ex3',
        type: 'fill-blank',
        question: 'if x ___ 10: means "if x is greater than or equal to 10"',
        correctAnswer: '>=',
        explanation: '>= means "greater than or equal to".',
      },
      {
        id: 'cs-3-2-ex4',
        type: 'multiple-choice',
        question: 'Which is NOT a comparison operator?',
        options: ['==', '!=', '=', '>='],
        correctAnswer: '=',
        explanation: '= is for assignment, not comparison.',
      },
      {
        id: 'cs-3-2-ex5',
        type: 'code',
        question: 'x = 5. What does "x != 5" evaluate to?',
        options: ['True', 'False', '0', 'Error'],
        correctAnswer: 'False',
        explanation: '!= means "not equal". 5 is equal to 5, so "5 != 5" is False.',
      }
    ]
  },
  {
    id: 'cs-3-3',
    classId: 'cs-3',
    order: 3,
    title: 'Logical Operators',
    description: 'Combine conditions with and, or, not',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Logical Operators: and, or, not 🔗

Combine multiple conditions!

## The AND Operator

**Both** conditions must be True:

\`\`\`python
age = 25
has_license = True

if age >= 18 and has_license:
    print("You can drive!")
\`\`\`

| A | B | A and B |
|---|---|---------|
| True | True | True |
| True | False | False |
| False | True | False |
| False | False | False |

## The OR Operator

**At least one** condition must be True:

\`\`\`python
day = "Saturday"

if day == "Saturday" or day == "Sunday":
    print("It's the weekend!")
\`\`\`

| A | B | A or B |
|---|---|--------|
| True | True | True |
| True | False | True |
| False | True | True |
| False | False | False |

## The NOT Operator

Reverses the condition:

\`\`\`python
is_raining = False

if not is_raining:
    print("Let's go outside!")
\`\`\`

| A | not A |
|---|-------|
| True | False |
| False | True |

## Combining Operators

\`\`\`python
age = 25
is_student = True
has_id = True

if (age >= 18 and has_id) or is_student:
    print("Access granted!")
\`\`\`

Use parentheses () to group conditions!

## Order of Operations

1. Comparisons (==, >, <, etc.)
2. not
3. and
4. or
      `
    }
  },
  {
    id: 'cs-3-4',
    classId: 'cs-3',
    order: 4,
    title: 'Logical Operators Practice',
    description: 'Practice combining conditions',
    type: 'exercise',
    estimatedMinutes: 10,
    xpReward: 50,
    exercises: [
      {
        id: 'cs-3-4-ex1',
        type: 'multiple-choice',
        question: 'True and False =',
        options: ['True', 'False', 'Error', 'None'],
        correctAnswer: 'False',
        explanation: 'With AND, both must be True. One is False, so result is False.',
      },
      {
        id: 'cs-3-4-ex2',
        type: 'multiple-choice',
        question: 'True or False =',
        options: ['True', 'False', 'Error', 'None'],
        correctAnswer: 'True',
        explanation: 'With OR, only one needs to be True.',
      },
      {
        id: 'cs-3-4-ex3',
        type: 'fill-blank',
        question: 'not True = ___',
        correctAnswer: 'False',
        explanation: 'not reverses the boolean value.',
      },
      {
        id: 'cs-3-4-ex4',
        type: 'multiple-choice',
        question: '(5 > 3) and (10 > 5) =',
        options: ['True', 'False'],
        correctAnswer: 'True',
        explanation: 'Both conditions are True: 5 > 3 is True, 10 > 5 is True.',
      },
      {
        id: 'cs-3-4-ex5',
        type: 'multiple-choice',
        question: 'not (5 == 5) =',
        options: ['True', 'False', '5', 'Error'],
        correctAnswer: 'False',
        explanation: '5 == 5 is True, so not True = False.',
      }
    ]
  },
  {
    id: 'cs-3-5',
    classId: 'cs-3',
    order: 5,
    title: 'Nested Conditions',
    description: 'If statements inside if statements',
    type: 'theory',
    estimatedMinutes: 10,
    xpReward: 50,
    content: {
      markdown: `
# Nested Conditions 🪆

You can put if statements inside other if statements!

## Basic Nesting

\`\`\`python
age = 20
has_ticket = True

if age >= 18:
    if has_ticket:
        print("Enjoy the movie!")
    else:
        print("You need a ticket.")
else:
    print("You're too young.")
\`\`\`

## Visual Structure

\`\`\`
if condition1:
    # code for condition1
    if condition2:
        # code for both conditions
    else:
        # code for condition1 only
else:
    # code when condition1 is false
\`\`\`

## Real Example: Grade Calculator

\`\`\`python
score = 85
attendance = 90

if score >= 60:
    if attendance >= 80:
        print("You passed!")
    else:
        print("Passed score, but attendance too low.")
else:
    print("Score too low to pass.")
\`\`\`

## When to Use Nesting

✅ Good for:
- Multi-step decisions
- When one condition depends on another

⚠️ Avoid:
- More than 3 levels deep
- When you can use "and" instead

## Alternative: Using AND

Sometimes nesting can be replaced:

\`\`\`python
# Nested version
if age >= 18:
    if has_id:
        print("Access granted")

# Simpler with AND
if age >= 18 and has_id:
    print("Access granted")
\`\`\`

Both do the same thing!
      `
    }
  },
  {
    id: 'cs-3-6',
    classId: 'cs-3',
    order: 6,
    title: 'Conditions Practice',
    description: 'Comprehensive practice with conditions',
    type: 'exercise',
    estimatedMinutes: 12,
    xpReward: 50,
    exercises: [
      {
        id: 'cs-3-6-ex1',
        type: 'multiple-choice',
        question: 'What prints?\nif 10 > 5:\n    print("A")\nelse:\n    print("B")',
        options: ['A', 'B', 'AB', 'Error'],
        correctAnswer: 'A',
        explanation: '10 > 5 is True, so it prints "A".',
      },
      {
        id: 'cs-3-6-ex2',
        type: 'multiple-choice',
        question: 'How many levels of nesting is too many?',
        options: ['1', '2', 'More than 3', 'Any nesting is bad'],
        correctAnswer: 'More than 3',
        explanation: 'More than 3 levels makes code hard to read. Consider restructuring.',
      },
      {
        id: 'cs-3-6-ex3',
        type: 'code',
        question: 'x = 5\nif x > 0:\n    if x < 10:\n        print("A")\nWhat prints?',
        options: ['A', 'Nothing', 'Error', 'x'],
        correctAnswer: 'A',
        explanation: 'Both conditions are true (5 > 0 and 5 < 10), so "A" prints.',
      },
      {
        id: 'cs-3-6-ex4',
        type: 'multiple-choice',
        question: 'Which replaces: if a: if b: print("yes")',
        options: [
          'if a or b: print("yes")',
          'if a and b: print("yes")',
          'if not a and b: print("yes")',
          'if a then b: print("yes")'
        ],
        correctAnswer: 'if a and b: print("yes")',
        explanation: 'Nested ifs can be combined with "and".',
      },
      {
        id: 'cs-3-6-ex5',
        type: 'fill-blank',
        question: 'Python uses ___ to show code is inside an if.',
        correctAnswer: 'indentation',
        explanation: 'Python uses indentation (spaces/tabs) instead of brackets.',
      }
    ]
  },
  {
    id: 'cs-3-7',
    classId: 'cs-3',
    order: 7,
    title: 'Class 3 Final Quiz',
    description: 'Test your conditional logic',
    type: 'quiz',
    estimatedMinutes: 15,
    xpReward: 100,
    quiz: {
      questions: [
        {
          id: 'cs-3-quiz-1',
          question: 'What does == check for?',
          options: ['Assignment', 'Equality', 'Greater than', 'Not equal'],
          correctAnswer: 'Equality',
          points: 10,
        },
        {
          id: 'cs-3-quiz-2',
          question: '15 >= 15 is:',
          options: ['True', 'False', 'Error', 'None'],
          correctAnswer: 'True',
          points: 10,
        },
        {
          id: 'cs-3-quiz-3',
          question: 'True and True is:',
          options: ['True', 'False', 'Error', 'None'],
          correctAnswer: 'True',
          points: 10,
        },
        {
          id: 'cs-3-quiz-4',
          question: 'False or True is:',
          options: ['True', 'False', 'Error', 'None'],
          correctAnswer: 'True',
          points: 10,
        },
        {
          id: 'cs-3-quiz-5',
          question: 'not False is:',
          options: ['True', 'False', 'Error', 'None'],
          correctAnswer: 'True',
          points: 10,
        },
        {
          id: 'cs-3-quiz-6',
          question: 'Which keyword checks another condition after if?',
          options: ['else if', 'elif', 'elseif', 'otherwise'],
          correctAnswer: 'elif',
          points: 10,
        },
        {
          id: 'cs-3-quiz-7',
          question: '5 != 5 is:',
          options: ['True', 'False', '0', 'Error'],
          correctAnswer: 'False',
          points: 10,
        },
        {
          id: 'cs-3-quiz-8',
          question: '(True and False) or True is:',
          options: ['True', 'False', 'Error', 'None'],
          correctAnswer: 'True',
          points: 10,
        },
        {
          id: 'cs-3-quiz-9',
          question: 'Python uses ___ to indicate code blocks:',
          options: ['Brackets {}', 'Parentheses ()', 'Indentation', 'Semicolons'],
          correctAnswer: 'Indentation',
          points: 10,
        },
        {
          id: 'cs-3-quiz-10',
          question: 'if 5 > 10: print("A") else: print("B") prints:',
          options: ['A', 'B', 'AB', 'Error'],
          correctAnswer: 'B',
          points: 10,
        }
      ],
      passingScore: 60,
      timeLimit: 15
    }
  }
];

// ============================================
// EXPORTS
// ============================================

// All lessons organized by class
export const allLessons: Record<string, LessonData[]> = {
  // English Classes
  'eng-1': englishClass1Lessons,
  'eng-2': englishClass2Lessons,
  'eng-3': englishClass3Lessons,
  // CS Classes
  'cs-1': csClass1Lessons,
  'cs-2': csClass2Lessons,
  'cs-3': csClass3Lessons,
};

// Helper functions
export function getLessonsByClassId(classId: string): LessonData[] {
  return allLessons[classId] || [];
}

export function getLessonById(lessonId: string): LessonData | undefined {
  for (const lessons of Object.values(allLessons)) {
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson) return lesson;
  }
  return undefined;
}

export function getNextLesson(classId: string, currentLessonOrder: number): LessonData | undefined {
  const lessons = allLessons[classId];
  if (!lessons) return undefined;
  return lessons.find(l => l.order === currentLessonOrder + 1);
}

export function getPreviousLesson(classId: string, currentLessonOrder: number): LessonData | undefined {
  const lessons = allLessons[classId];
  if (!lessons) return undefined;
  return lessons.find(l => l.order === currentLessonOrder - 1);
}

export function isClassComplete(classId: string): boolean {
  return classId in allLessons && allLessons[classId].length > 0;
}

export function calculateQuizScore(answers: Record<string, string>, quiz: LessonData['quiz']): number {
  if (!quiz) return 0;
  
  let totalPoints = 0;
  let earnedPoints = 0;
  
  for (const question of quiz.questions) {
    totalPoints += question.points;
    if (answers[question.id] === question.correctAnswer) {
      earnedPoints += question.points;
    }
  }
  
  return totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
}