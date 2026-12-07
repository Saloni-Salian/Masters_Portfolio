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
    id: "testing-on-students-ethics",
    status: "hidden",
    title: "Is testing on students ethical?",
    dek: "Every learning app is quietly running experiments on its users. The real question is whether students are treated as participants or as data.",
    date: "September 2026",
    tags: ["Research Ethics", "EdTech", "Learning Engineering"],
    body: [
      "Every time a learning app changes the wording of a hint, the order of a lesson or the color of a “Submit” button, someone is usually comparing the old version with the new one. Half the students see one design, half see the other, and the version that performs better wins. In the technology industry this is called A/B testing. In a classroom, it means students are taking part in experiments, often without knowing it.",
      "So is testing on students ethical? I think the honest answer is that it can be, and that refusing to test at all is not as safe as it sounds. What matters is how the testing is done, who it serves and whether students are treated as participants rather than as data.",
      "## What counts as testing on students?",
      "Testing on students covers a wide range. At one end is a teacher trying a new way of explaining fractions with one class and comparing it with last year's. At the other end are platforms used by millions of learners that can change what each student sees and measure the results within days. Both are experiments, but the scale, the speed and the distance between the people deciding and the students affected are very different.",
      "This is also the work learning engineering is built on: design something, measure whether it helps people learn, and improve it. Some platforms, such as ASSISTments, have even opened their systems so approved researchers can run randomized experiments inside them. The question is not whether experimentation belongs in education, but what rules it should follow.",
      "## The case against: consent and power",
      "The strongest objection is consent. The Belmont Report, which shaped modern research ethics, rests on three principles: respect for persons, beneficence and justice (National Commission, 1979). Respect for persons means people should know they are part of research and be free to say no. Students using required course software rarely have that choice. Their grades depend on using the tool, and they cannot opt out of a platform their instructor has chosen.",
      "There is also a precedent for public backlash. In 2014, researchers published a study in which Facebook had changed the emotional content of nearly 700,000 users' news feeds to see whether it affected what they posted (Kramer, Guillory & Hancock, 2014). The study was legal under Facebook's terms of service, but many users felt manipulated. Education has had similar moments: in 2018, Pearson faced criticism after testing motivational “growth mindset” messages in its learning software with thousands of college students who had not been told.",
      "Students are a particularly sensitive group. Many are minors, and even adult students depend on their institutions for grades, credentials and future opportunities. That imbalance of power means a test that feels harmless to a product team can feel very different to the person being tested.",
      "## The case for: not testing is also a choice",
      "The case for testing starts with an uncomfortable fact: every teaching decision is already an experiment, just an unmeasured one. When a school adopts a new reading program or a platform launches a new feature without testing it, all students receive an untested intervention. If it turns out to be harmful, nobody finds out.",
      "Research on public attitudes shows how strange our intuitions can be here. Meyer and colleagues (2019) found that people often rated an experiment comparing two acceptable policies as less appropriate than simply rolling out either policy to everyone without testing it. They call this the “A/B illusion”. Comparing two reasonable options is not riskier than choosing one at random. It is how we learn which one is better.",
      "In the United States, research rules reflect this. The Common Rule exempts research in established educational settings that involves normal educational practices and is unlikely to harm students' learning. The law already treats careful comparison of ordinary teaching methods differently from risky interventions.",
      "## What I learned from my own research",
      "When my team observed students and interviewed demonstrators for our lab-queue study, I saw both sides of this question. The research changed how help was organized for real students, and the recommendations came directly from watching them.",
      "I met the formal side of research ethics in my final-year dissertation, a tool that uses AI to show people how much personal information they share online. Before I could evaluate it with users, I had to follow Queen Mary University of London's research ethics guidelines and get approval from an ethics committee. I told participants about every way their data could be used, made sure no extra data was stored without their consent, and checked the AI model I used for discriminatory behaviour. Going through that process made me think about each participant as a person rather than a data point, which is the shift this essay argues for.",
      "Even a small, well-meant study raised questions: who should know they are being observed, how findings are shared back with the people studied, and who benefits from the result. Those questions do not disappear at a larger scale. They become more important.",
      "## Where I land",
      "Testing on students is ethical when it follows a few principles. First, be transparent: tell students that the platform improves itself through experiments, and publish what was tested. Second, never withhold help that is already known to work. A test should compare reasonable options, not give one group a worse education on purpose. Third, check that results hold for every group, so an improvement for confident students does not come at the cost of struggling ones. Finally, use independent review for anything beyond small design changes, and share the results so the whole field can learn.",
      "Done this way, testing is not something done to students. It is a promise that the tools they rely on are getting better because of them, and that they are told how.",
    ],
    references: [
      "Kramer, A. D. I., Guillory, J. E., & Hancock, J. T. (2014). Experimental evidence of massive-scale emotional contagion through social networks. Proceedings of the National Academy of Sciences, 111(24), 8788–8790.",
      "Meyer, M. N., Heck, P. R., Holtzman, G. S., Anderson, S. M., Cai, W., Watts, D. J., & Chabris, C. F. (2019). Objecting to experiments that compare two unobjectionable policies or treatments. Proceedings of the National Academy of Sciences, 116(22), 10723–10728.",
      "National Commission for the Protection of Human Subjects of Biomedical and Behavioral Research. (1979). The Belmont Report: Ethical principles and guidelines for the protection of human subjects of research. U.S. Department of Health, Education, and Welfare.",
      "U.S. Department of Health and Human Services. (2018). Protection of Human Subjects, 45 C.F.R. § 46.104(d)(1).",
    ],
  },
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
      "So the million-dollar question is, how can we design such systems that incorporate both tools? Well, we can turn towards some leaders in the field to guide us.",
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
      "Combining both AI and gamification allows users to get more personalized feedback and opens new avenues for learning, whilst incorporating AI increases the speed and productivity of the existing Duolingo team.",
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
      "These new tools complement the existing functionality for users who create the quizzes whilst leaving the tried and true quiz format the same.",
      "These two companies did not add AI into every aspect of their respective applications. Instead, they understood the pain points of their customers and internal teams, then evaluated how AI could be used to reduce their troubles. Some questions that edtech designers should ask themselves are:",
      "1. Since we are working with users of all ages, how can we ensure data privacy? Does the AI that we incorporate require personalized details or not?",
      "2. What manual tasks are my users or internal team members doing? Can AI be used to reduce them?",
      "3. What new functionality have our users asked for that we could not implement due to lack of manpower?",
      "4. Do our users have access to targeted feedback throughout their journeys?",
      "5. How can we personalize their tasks? Is AI the best way to achieve this?",
      "By asking these questions, you are able to pinpoint exactly where AI can be used to make the biggest positive impact on your users.",
    ],
    references: ["Huynh, Duy & Zuo, Long & Iida, Hiroyuki. (2016). Analyzing Gamification of “Duolingo” with Focus on Its Course Structure. 10.1007/978-3-319-50182-6_24. ", 
    "Henry, Parker. 'How Duolingo Uses AI to Create Lessons Faster.' Duolingo Blog, 22 June 2023, blog.duolingo.com/large-language-model-duolingo-lessons/.",
    "'AI Tools by Kahoot!' Kahoot!, kahoot.com/ai-tools/. Accessed 26 Aug. 2026."],
  },
  {
    id: "borrowed-not-owned",
    status: "hidden",
    title: "Borrowed, Not Owned: Does Time-Limited Access Change How Students Study?",
    dek: "Building a note-lending system made me wonder whether a due date is a limitation or a feature.",
    date: "June 2026",
    tags: ["Libraries", "Note-taking", "Learning Science"],
    body: [
      "When I started building NoteShelf, a system for lending class notes to friends for a short time, the loan period was a practical choice: notes go back to their owner. Then I began to wonder whether a due date might also change how people study. This essay explores whether limited access to material could actually help learning, and where it might hurt.",
      "This essay asks whether a due date could be a feature of learning rather than just a limit on access, and where it might backfire.",
      "## Why taking notes matters more than having them",
      "Researchers have long distinguished two ways notes help learning (Kiewra, 1985). The first is encoding: the act of taking notes forces you to select, summarize and organize what you hear, and that processing helps you remember. The second is external storage: having a record you can review later. A borrowed set of notes offers only the second benefit. The borrower gets the record without the thinking that went into making it.",
      "The debate about laptops shows how much the process matters. Mueller and Oppenheimer (2014) found that students who typed notes tended to transcribe lectures word for word and did worse on conceptual questions than students who wrote by hand. The finding became famous, but a later replication found the advantage much less clear-cut (Morehead, Dunlosky & Rawson, 2019). What seems to hold up is the underlying idea: notes help most when students actively process the material, not when they simply capture or collect it.",
      "That raises a question for any note-sharing system. If borrowed notes skip the encoding step, what can a borrower do to get some of it back?",
      "## Desirable difficulties",
      "Robert and Elizabeth Bjork describe “desirable difficulties”: conditions that make learning feel harder in the moment but improve long-term retention, such as spacing out study sessions, testing yourself instead of rereading, and generating answers rather than looking them up (Bjork & Bjork, 2011).",
      "A short loan might work as one of these difficulties. When notes are only available for 48 hours, a borrower cannot leave them in a folder for later. They are pushed to read them now, pull out what matters and write their own summary before the notes go back. In that sense, losing access could encourage exactly the active processing that borrowed notes otherwise lack.",
      "But a due date can push in the opposite direction too. Spacing works because study is spread out over time, while a 48-hour window could encourage cramming everything at once. Whether a deadline helps or hurts may depend on what the system asks borrowers to do with the time they have.",
      "## The case against",
      "Short loans also raise questions of fairness. A student who works evenings, cares for a family member or needs extra time because of a disability may not be able to use a 48-hour window well. For them, a due date is not a desirable difficulty. It is just a barrier, and it falls hardest on the students who already have the least time.",
      "A fair design would keep the benefits of borrowing without that cost. Loans could be renewed when nobody is waiting, borrowers could request longer periods, and the holds queue could be visible so people can plan ahead. Most importantly, borrowers should be able to keep their own summary after the notes go back, so the work they did is never lost.",
      "## A study I'd like to run",
      "These ideas are testable. I would compare three groups of students studying the same course material: one with permanent access to a set of notes, one with a 48-hour loan, and one with a 48-hour loan plus a prompt to write a short summary before returning the notes. A week later, all three groups would take the same quiz, measuring what they remembered rather than what they could look up. I would also record how and when each group studied, and ask how stressful the loan period felt.",
      "If the loan groups did worse on the delayed quiz, or reported much more stress, I would conclude that time limits hurt more than they help. If the loan-plus-summary group did best, it would suggest that the value is not the deadline itself but the active processing it can prompt. Either result would change how NoteShelf should work. Because this would be research on students, every group would get access to the same notes, and participants would know what was being studied.",
    ],
    references: [
      "Kiewra, K. A. (1985). Investigating notetaking and review: A depth of processing alternative. Educational Psychologist, 20(1), 23–32.",
      "Mueller, P. A., & Oppenheimer, D. M. (2014). The pen is mightier than the keyboard: Advantages of longhand over laptop note taking. Psychological Science, 25(6), 1159–1168.",
      "Morehead, K., Dunlosky, J., & Rawson, K. A. (2019). How much mightier is the pen than the keyboard for note-taking? A replication and extension of Mueller and Oppenheimer (2014). Educational Psychology Review, 31(3), 753–780.",
      "Bjork, E. L., & Bjork, R. A. (2011). Making things hard on yourself, but in a good way: Creating desirable difficulties to enhance learning. In M. A. Gernsbacher et al. (Eds.), Psychology and the Real World (pp. 56–64). Worth.",
    ],
  },
  {
    id: "edtech-every-level",
    status: "hidden",
    title: "From Kindergarten to Retirement: Why \"Ed-Tech for All Levels\" Is Harder Than It Sounds",
    dek: "A six-year-old, a college student and a retiree learning a new skill need very different things from technology. Most products pretend otherwise.",
    date: "November 2026",
    tags: ["EdTech", "Equity"],
    body: [
      "PROFILE: Carly | Meet Carly, a precocious 6-year-old who loves math and is able to create coherent story endings based on established character traits. While she loves to read, she loves to play and roughhouse with her friends even more.",
      "PROFILE: Tim | Next up is Tim. Tim is in university to get his Master’s in Philosophy. His time is spent playing GTA 6, watching Netflix and reading the works of John Wilkins. ",
      "PROFILE: Mindy | Finally, we have Mindy. She’s turning 65 this year but still has the learning mindset of a 20-year-old. Recently retired, she wants to dedicate her newfound free time to learning about Astronomy, a subject her father had forbidden her to learn in her youth.",
      "Ed-tech is often marketed as working for \"learners of all ages\". But is it reasonable to claim that one tool can adequately help Carly, Mindy and Tim reach their learning goals? This essay argues that learning across a lifetime differs in motivation, independence and context, and that technology designed for one stage often fails at another because each stage of life requires a different focus.",
      "## Children: guidance and attention",
      "Carly loves to explore the world through stories. She will make up multiple stories and will tell them to whoever is willing to listen. She also learns by doing. She will learn the rules of a game by playing it, arguing about it and playing it again. The most powerful learning technology in her day is a patient adult who asks, “And then what happened?”",
      "Edtech tools work best when children are allowed to build, experiment and collaborate. This is where many screen-based tools fall short. A math app can give Carly instant feedback, but it is designed for children to use on their own which can be challenging for young children. Research on joint media engagement suggests that young children get more out of media when an adult or older child uses it with them, talking about what they see and connecting it to the world beyond the screen (Takeuchi & Stevens, 2011).",
      "Furthermore, due to their developing fine motor and comprehension skills, they require simple layouts and clear instructions. If they are given the same User Interfaces and instructions as those given to adults, it will quickly overwhelm them and cause them to lose interest. In his 1977 paper on self-efficacy, Bandura argues that individuals who doubt their capability to reach a difficult goal will lower their effort and give up much more quickly. This is the antithesis of what edtech tools strive to be. Don Norman also highlights that good design should let the person using the tool intuitively know how to use it from its design.",
      "So the question for designers is not only “Is this content good?” but also “Have I given the appropriate level of instruction?” and “Who is in the room?” By allowing children to use their natural curiosity and their inclination for shared experiences, they will be more engaged with the subject matter.",
      "## University students: autonomy and overload",
      "Tim has the opposite problem: nobody is standing over him. He decides when to study, what to read and how long to spend on it, and he competes for his own attention with some of the most carefully designed entertainment ever made. GTA 6 and Netflix are built by large teams whose job is to keep him engaged. His reading list is not.",
      "The skill Tim needs is what researchers call self-regulated learning: setting goals, planning, monitoring progress and adjusting strategies (Zimmerman, 2002). Many learning platforms assume students already have this skill. They hand Tim a dashboard, a deadline and hundreds of resources, which adds to the overload instead of helping him manage it.",
      "The academic library is a useful contrast. It does not try to out-entertain Netflix. Instead, it offers structure: a quiet place to work, collections that have already been selected and catalogued, and librarians who can help Tim find a scholarly edition of John Wilkins instead of whatever appears first in a search. For a university learner, good technology should do the same: reduce noise, support planning and make the next step obvious.",
      "## Adult learners: relevance and time",
      "Malcolm Knowles argued that adults learn differently from children. In his model of andragogy, adults are self-directed, draw on their life experience, and are most motivated when learning is relevant to their lives (Knowles, 1980). Mindy fits much of this description. She chose astronomy herself, she brings decades of experience to it, and nobody has to persuade her to study.",
      "Mindy also shows the limits of the model. Knowles stressed that adults want learning they can apply right away, often at work, but Mindy is not studying astronomy for a promotion. She is studying it because it was once forbidden to her. Critics have also argued that many of andragogy's assumptions apply to learners of any age, and that it describes good teaching practice more than a separate theory of adult learning (Merriam, 2001).",
      "Most online course platforms are built around certificates, career outcomes and fixed schedules. What Mindy needs is rarely on offer: flexible pacing, respect for what she already knows, and other people who share her curiosity, whether that is an online community, a local astronomy club or a night spent looking through a real telescope.",
      "## Lessons from past hype",
      "We have been promised technology for every learner before. When massive open online courses (MOOCs) arrived, they were described as a way to bring world-class education to anyone with an internet connection. In Failure to Disrupt, Justin Reich shows that the reality was more complicated (Reich, 2020). Free, open courses tended to be used most by people who were already well educated and well resourced. One study of Harvard and MIT courses found that participants came disproportionately from more affluent, better-educated neighborhoods (Hansen & Reich, 2015).",
      "Reich calls this pattern the “edtech Matthew effect”: new tools often benefit the people who already have the most. The learners who thrive in a self-paced course look a lot like Tim on a good day: motivated, confident and comfortable online. They look much less like Carly, who needs an adult beside her, or Mindy, who may need help just getting started.",
      "Today's AI tools carry the same risk. A chatbot that can answer any question is most useful to the person who already knows what to ask. If designers measure success only by how many people sign up, they will repeat the MOOC story.",
      "## Designing for the whole lifespan",
      "I do not think a single product can serve Carly, Tim and Mindy equally well, and I am wary of any that claims to. What can work across the lifespan is a set of design principles: design for the people around the learner, not just the learner; match the tool to the learner's motivation, whether that is play, a degree or lifelong curiosity; and make the first step easy for the learners who are least confident.",
      "One institution already works this way. A single public library can host a storytime for Carly, offer quiet study space and research help for Tim, and run a talk on the night sky for Mindy, often in the same week. Some libraries even lend telescopes alongside books. Libraries serve every level not because they have one perfect tool, but because they combine shared resources with people who help each learner find a way in.",
      "If educational technology is going to be truly “for all levels”, it should take the same approach: less focus on a single clever system, and more on guidance, access and community built around each learner.",
    ],
    references: [
      "Bandura, A. (1977). Self-efficacy: Toward a unifying theory of behavioral change. Psychological Review, 84(2), 191–215.",
      "Hansen, J. D., & Reich, J. (2015). Democratizing education? Examining access and usage patterns in massive open online courses. Science, 350(6265), 1245–1248.",
      "Knowles, M. S. (1980). The Modern Practice of Adult Education: From Pedagogy to Andragogy (rev. ed.). Cambridge Books.",
      "Merriam, S. B. (2001). Andragogy and self-directed learning: Pillars of adult learning theory. New Directions for Adult and Continuing Education, 2001(89), 3–14.",
      "Norman, D. A. (2013). The Design of Everyday Things (rev. and expanded ed.). Basic Books.",
      "Reich, J. (2020). Failure to Disrupt: Why Technology Alone Can't Transform Education. Harvard University Press.",
      "Takeuchi, L., & Stevens, R. (2011). The New Coviewing: Designing for Learning through Joint Media Engagement. The Joan Ganz Cooney Center at Sesame Workshop.",
      "Zimmerman, B. J. (2002). Becoming a self-regulated learner: An overview. Theory Into Practice, 41(2), 64–70.",
    ],
  },
].filter((p) => p.status !== "hidden");
