// ─────────────────────────────────────────────────────────────
// Your essays. The Writing section and each article page are
// generated from this file. Posts appear in the order listed.
//
// status: "draft" shows a Draft badge and a notice on the article.
//         Change to "published" once the piece is written.
//         "hidden" takes the essay off the site until you change it back.
//
// body: a list of blocks. Each string is one block:
//   "Plain text"        → a paragraph
//   "## Heading"        → a section heading
//   "> Text"            → a pull quote
//   "- Item"            → a bullet (consecutive bullets form one list)
//                         "- Term: text" shows the term in bold
//   "1. Item"           → a numbered item (consecutive items form one list)
//   "NOTE: Text"        → a writing note to yourself (delete before publishing)
//   "PROFILE: Name | Text" → a learner profile card (consecutive cards sit side by side);
//                         the name sets the card's initial and is not shown as text
//   ==word==            → highlights a word or phrase inside any block
//
// dek:        (optional) subtitle. Without one, the Writing list shows the opening lines.
// date:       (optional) leave "" to hide it.
// references: full citations, shown at the end of the article ([] hides the section).
// ─────────────────────────────────────────────────────────────

const POSTS = [
  {
    id: "ai-gamification-design",
    status: "published",
    title: "How to design AI-enhanced gamification-based educational tools?",
    date: "August 2026",
    tags: ["AI", "Gamification", "EdTech"],
    body: [
      "There are two wolves inside us. One wants to play. The other wants to study. And I think we all know which one usually wins. So how do we strengthen the study wolf? Or at least make it feel as exciting as the game wolf? ==Gamification==.",
      "It involves adding game elements to teaching and learning to create a more engaging environment for students. There are many human desires that are fulfilled by traditional game mechanisms that can be used to encourage students to learn:",
      "- Autonomy: Having the agency to choose and direct your own journey.",
      "- Mastery: The inner push to continuously refine skills and improve.",
      "- Purpose: Believing that your efforts carry real meaning.",
      "- Social Connection: The urge to engage, collaborate, and compete with peers.",
      "These elements can make the process of learning more fun. However, personalization and feedback mechanisms cannot be implemented through gamification alone. This is where AI can be used to further augment the learning process.",
      "- Personalized Learning Path: AI can detect patterns and adjust the pace, difficulty and support given to students.",
      "- Personalized and Immediate Feedback Loops: AI is able to give personalized feedback to students based on their answers.",
      "- Personalized Challenges: Based on the challenges that students face, AI can adjust the scope and difficulty to ensure that students stick to their paths.",
      "- AI-Augmented Chatbots: RAG-based chatbots can help students obtain relevant information without needing to scour for information through lengthy text.",
      "So the million-dollar question is, how can we design such systems that incorporate both tools? Well, we can turn toward some leaders in the field to guide us.",
      "## DUOLINGO",
      "The green bird has long been a staple in pop culture, and for good reason. It is user-friendly, has game-based elements and has short learning paths. This makes it an easy and low-effort, high-reward method to study languages. It incorporates the following gamified elements:",
      "- Reward: In Duolingo, lingots are a reward. Users can easily collect dozens of lingots by completing their lesson or skill.",
      "- Leaderboard: This shows users how they are doing compared to their friends. These are some great motivators to keep users coming back and learning.",
      "- Level System: Duolingo provides a way to earn XP, which can be used to progress and determine their skill level.",
      "- Badges: Duolingo has some achievement tokens which are the skills a user has gained.",
      "Duolingo has embraced AI and incorporates it into different aspects of its application. Here are the main applications:",
      "- Lesson Preparation: Experts create lesson plans and feed these plans into a custom AI model to generate exercises. They then tweak the output accordingly in order to maintain quality for their customers.",
      "- Real-time Language Practice: Duolingo uses LLMs and voice generation tools to role-play real-world conversations and voice chats. With the use of GenAI, non-native language speakers are able to practice their verbal skills and receive personalized feedback on how they can improve.",
      "- Examination: Duolingo has also introduced AI in its language proficiency tests. Their custom AI agent is able to listen to a user’s voice message and generate follow-up questions.",
      "Combining both AI and gamification allows users to get more personalized feedback and opens new avenues for learning, while incorporating AI increases the speed and productivity of the existing Duolingo team.",
      "## KAHOOT!",
      "I have never felt a greater accomplishment than making a great comeback in a tense Kahoot quiz and claiming first place on the podium. It is a great motivator for students and does so through the following elements:",
      "- Live Leaderboard: This shows users how they are doing compared to their friends and fellow competitors in real time.",
      "- Podiums: Users can get rewarded through podium finishes at the end of the quiz that show their level as compared to others.",
      "- Speed- and Accuracy-Based Points: Users get scored higher based on their speed, which encourages them to improve their recall ability as well as allowing lower-scoring students to get more points as the game progresses.",
      "Kahoot introduces AI in the quiz generation phase rather than during the quiz itself. Here are some examples:",
      "- Kahoot! Assistant: This tool helps users create quizzes quickly through natural language.",
      "- AI Question Generator: This tool helps users create new quizzes from existing quizzes and slides as question guides.",
      "- AI Note Scanner: This tool allows users to scan existing handwritten notes to turn into flashcards.",
      "- ChatGPT App: A user can create Kahoot quizzes straight from the ChatGPT application itself.",
      "These new tools complement the existing functionality for users who create the quizzes while leaving the tried and true quiz format the same.",
      "These two companies did not add AI into every aspect of their respective applications. Instead, they understood the pain points of their customers and internal teams, then evaluated how AI could be used to reduce their troubles. Some questions that edtech designers should ask themselves are:",
      "1. Since we are working with users of all ages, how can we ensure data privacy? Does the AI that we incorporate require personalized details or not?",
      "2. What manual tasks are my users or internal team members doing? Can AI be used to reduce them?",
      "3. What new functionality have our users asked for that we could not implement due to lack of manpower?",
      "4. Do our users have access to targeted feedback throughout their journeys?",
      "5. How can we personalize their tasks? Is AI the best way to achieve this?",
      "By asking these questions, you are able to pinpoint exactly where AI can be used to make the biggest positive impact on your users.",
    ],
    references: ["Huynh, Duy & Zuo, Long & Iida, Hiroyuki. (2016). Analyzing Gamification of “Duolingo” with Focus on Its Course Structure. 10.1007/978-3-319-50182-6_24. ", 
    "Henry, Parker. “How Duolingo Uses AI to Create Lessons Faster.” Duolingo Blog, 22 June 2023, blog.duolingo.com/large-language-model-duolingo-lessons/.",
    "“AI Tools by Kahoot!” Kahoot!, kahoot.com/ai-tools/. Accessed 26 Aug. 2026."],
  },
].filter((p) => p.status !== "hidden");
