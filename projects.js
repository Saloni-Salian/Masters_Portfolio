// ─────────────────────────────────────────────────────────────
// Edit this file to add or update your projects.
// Everything on the site (cards, filters, stats, spotlight) is
// generated from this data — no HTML changes needed.
//
// type:       "Dissertation" | "Independent" | "Course Project" | "Research" | "Work Project" (any label works)
// featured:   true on ONE project to show it in the spotlight above the grid
// learned:    what you learned; a blank line ("\n\n") starts a new paragraph
// connection: (optional) how the project ties to your research interests
// results:    list of outcomes
// contributions: (optional) your part in group work, with or instead of results;
//             shown under the heading "Individual contribution"
// award:      (optional) shown as a badge on the card and in the details
// graphic:    cover illustration from graphics.js: "privacy" | "library" | "queue" | "guide" | "assistant"
// cover:      path to an image in assets/ (optional, used instead of a graphic)
//             With neither, the card shows the project's initials.
// links:      any number of { label, url }
// ─────────────────────────────────────────────────────────────

// Skills shown in About, grouped the same way as on the resume.
const SKILLS = {
  "Programming": ["Python", "SQL", "Java", "JavaScript", "React", "HTML", "CSS"],
  "Research and design": ["Ethnographic observation", "Cognitive walkthroughs", "Heuristic evaluation", "User research", "Figma"],
  "Data and AI": ["PySpark", "Hadoop", "Matplotlib", "Excel", "Generative AI tools", "RAG"],
  "Cloud and DevOps": ["OCI", "AWS", "Airflow", "Docker", "Jenkins", "Ansible", "Git"],
};

const PROJECTS = [
  {
    id: "lab-queue",
    graphic: "queue",
    featured: true,
    title: "Fixing the Wait: A Queue System for Learning Labs",
    type: "Course Project",
    term: "2024",
    course: "ECS661U · User Experience Design, then deployed in Operating Systems as a TA",
    award: "SEED Award",
    summary:
      "A UX ethnographic study of how students queue for help in learning labs, which I then turned into a queue system used in a class I TA'd for. It won the Student Enhanced Engagement and Development (SEED) Award at Queen Mary, University of London.",
    problem:
      "Lab sessions in the teaching building used online help and marking queues, but in practice many students bypassed them. Some had missed the single email that announced the queue, some didn't know how to use it (\"I don't know how to use it, so I don't really use it\"), and others couldn't see their place in line, so they flagged down whichever demonstrator was free. When students did join, they often entered the wrong room or floor, so demonstrators lost time searching for them; in one session it took 8 minutes to find the right person.",
    approach:
      "In a team of three, we ran an ethnographic study across three lab-based modules over three weeks: 9 observation sessions (27 hours) and 10 informal interviews with students, demonstrators, a lecturer and a module organizer. We coded the field notes and interviews using an approach based on Braun and Clarke's (2006) thematic analysis, and drew on Norman's ideas of conceptual models and natural mapping to explain the confusion we saw. Each theme ended in concrete design recommendations. After the module, I implemented a queue system using MS Forms in the Operating Systems module, where I was a TA.",
    results: [
      "Identified six themes: unclear queue instructions, uneven distribution of students across rooms, technology restrictions (e.g. unreliable Wi-Fi when every student needs a device to join the queue), inconsistent marking tools across modules, cheating, and concentration in public versus private spaces.",
      "Found that room numbers didn't match the building layout (TB102 sits before TB101) and that some students count the ground floor as the first floor, a cultural mismatch that sent demonstrators to the wrong place.",
      "Recommended design changes: fill in the student's location automatically, show each student their position in the queue, make the queue impossible to miss, give demonstrators one marking interface across modules, and support semi-private help and marking.",
      "Won the Student Enhanced Engagement and Development (SEED) Award at Queen Mary, University of London, which recognizes students who work with educators to co-create and improve the learning environment.",
      "Used in Operating Systems by 200 students and 20 TAs over the semester.",
    ],
    contributions: [
      "Study idea: I proposed the topic, having seen the problems with the lab queues first-hand as a demonstrator.",
      "Access: I used my position as a demonstrator to get permission for our team to observe the lab sessions.",
      "Interviews: I conducted and wrote up the interviews for two of the three modules (Modules A and C).",
      "Report: I wrote the sections on unclear instructions and the distribution of students, and edited the entire document.",
    ],
    learned:
      "The queue software was rarely the real problem. Students' trouble came from everything around it: whether they knew the queue existed, whether they could describe where they were, and whether they felt comfortable asking for help. Several students would rather ask a lecturer, or quietly watch how a neighbor did it, than \"bother\" a demonstrator with something small. Designing a support system means designing for those social realities, not just the order of the line.",
    connection:
      "This project took me through much of the learning-engineering cycle: observe learners, design from evidence, and deploy in a real course, where 200 students and 20 TAs used it. Next, I want to learn how to measure the impact of what I build.",
    tags: ["UX Research", "Ethnography", "Thematic Analysis", "EdTech"],
    links: [
      { label: "GitHub", url: "https://github.com/Saloni-Salian/User-Experience-Project" },
    ],
  },
  {
    id: "ai-agent-for-user-manual",
    graphic: "assistant",
    title: "Answers or Understanding? An AI Assistant for Workplace Learning",
    type: "Work Project",
    term: "2026",
    course: "Network International",
    summary: "An AI assistant that answers colleagues' questions from a training manual, built after I saw them skip the manual I wrote. It worked, but it raised the question I now want to study: was it helping them learn, or just giving them answers?",
    problem: "Whenever a new system was introduced at work, colleagues rarely had time to read the detailed training manuals, including one I wrote. They wanted quick answers to the task in front of them instead.",
    approach:
      "I built a working proof of concept: a retrieval-augmented generation (RAG) AI agent built with Oracle AI Agent Studio, with JavaScript for more custom requirements that did not come out of the box with the Oracle AI Agent Studio platform. The agent uses the training manuals as its knowledge source. When a user asks a question, it retrieves the relevant sections of the manuals and generates an answer grounded in them, so people can get the specific help they need in the moment instead of reading a full manual every time a new technology is introduced. I scoped it to a single workflow in procurement, using that workflow's user manual as the knowledge source.",
    results: [
      "Status: A working proof of concept that runs end to end for the procurement workflow, answering users' questions from that workflow's user manual.",
      "Outcome: Another team is now building a supervisor agent that brings together the user manuals from every team into a single agent and source of truth for all systems.",
      "Next step: A small study comparing what colleagues retain one week later when the assistant gives them the answer, versus when they draft their own answer first and get feedback only.",
    ],
    learned:
      "I learned how to create chatbots with trusted and repeatable answers by grounding every answer in the procurement user manual, so the agent responds from approved content instead of guessing. I also saw how a single-workflow proof of concept can differ from a company-wide agent in terms of usability and security.",
    connection:
      "The chatbot worked, but it raised a question I could not yet answer: was it helping my colleagues learn the tool, or simply giving them a new place to ask? Learning science names this tension. The chatbot was a form of just-in-time performance support, matching what adult learning theory says about people wanting help that is relevant to the task in front of them. But research on help-seeking in tutoring software suggests that on-demand answers can also let people skip the thinking that builds lasting skill. I want to study Learning Engineering to design support that does both, answering in the moment of need while building understanding that lasts, and to measure which of the two a tool is really delivering.",
    tags: ["AI Agents", "RAG", "Oracle AI Agent Studio", "JavaScript", "Workplace Learning"],
    links: [],
  },
  {
    id: "privacy-reminder",
    graphic: "privacy",
    title: "Privacy Reminder",
    type: "Dissertation",
    term: "2023-2024",
    course: "Final-year dissertation · EECS QMUL · Supervisor: Dr. Julia Ive",
    summary:
      "An AI tool that identifies and visualizes how much personal information a person is about to share online, helping them understand what they reveal before they post it.",
    problem:
      "The Internet has overcome physical limits and made it easy to communicate, most often through social media. But social media also makes it easy to share personal information with strangers, and people can end up unknowingly sharing large amounts of it online.",
    approach:
      "I built a Google Chrome Extension that uses a NER model to identify the personal information in what a user types, specifically names, locations and organizations, and visualize how much they are sharing, through a clear, visually pleasing interface. The goal was education rather than enforcement: helping people notice and understand their own information sharing. The project covered the aims, the product requirements, building the product, testing and evaluation, and the social and ethical considerations of creating it. I built it as a Chrome extension because Chrome is the most widely used browser, so the tool could reach the most people across the sites they already use. The front end uses HTML, CSS, JavaScript and Bootstrap, and a FastAPI server, with Pydantic for data validation, runs the model. Training a model was outside the project's scope, so I used a pre-trained DistilBERT NER model fine-tuned on the CoNLL-2003 dataset (elastic/distilbert-base-uncased-finetuned-conll03-english), chosen for its computational efficiency and fast inference. I worked with it through the Hugging Face Transformers library, which simplifies the NER pipeline, and I converted the model to ONNX, then quantized it to make it smaller and faster to run.",
    results: [
      "User evaluation: With 10 test users, 100% agreed the tool helped them visualize the amount of personal information in their text, 90% agreed they got their results in an acceptable amount of time, and 80% said they would like to use it again.",
      "Data privacy: Designed to comply with GDPR. Users' text is processed through a Hugging Face pipeline but never stored, and no payload or token information is kept. If future versions need to store data, it will be anonymized, encrypted and limited to only what is needed.",
      "Social impact: The tool informs people about their own information sharing. It does not store their information, sell it or use it for targeted advertising. I identified possible bias in the pre-trained DistilBERT model as a risk and found no other social issues.",
      "Research ethics: My user evaluation was approved by a Queen Mary University of London ethics committee. Participants were told how their data could be used, no extra data was stored without their consent, and I checked the models for discriminatory behavior.",
    ],
    learned:
      "During the creation of the project, I learned so much about extension development and Named Entity Recognition models since I had no experience with either technology before. I have now become much more confident in my JavaScript skills. I know how to integrate different libraries and APIs into a project. I learned how to deploy ML models and servers online. I also learned the importance of version control systems and saving non-local versions of the codebase in the event of something going wrong.\n\nFinally, I was also able to gain skills outside my core coding modules. I learned project management skills such as how to keep track of progress made and how to think laterally when faced with a difficult issue. I also learned research skills such as how to conduct a thorough literature review, how to properly cite sources, and how to conduct a proper user evaluation. All these skills will be valuable for my future career and prospects, outside and inside academia.",
    connection:
      "This project used AI to educate rather than to automate: its purpose was to help people understand their own behavior online. That idea, AI as a tool for learning that people can see and trust, runs through my later work on responsible AI in higher education and my interest in learning engineering.",
    tags: ["AI", "NLP", "NER", "DistilBERT", "Hugging Face", "FastAPI", "Chrome Extension", "Bootstrap", "Privacy", "UX"],
    links: [
      { label: "GitHub", url: "https://github.com/Saloni-Salian/Third_Year_project" },
      { label: "Dissertation (PDF)", url: "https://github.com/Saloni-Salian/Third_Year_project/blob/main/Final%20Report.pdf" },
    ],
  },
  {
    id: "ai-in-education-research",
    graphic: "guide",
    title: "IEEE P3722: Guide for Responsible Artificial Intelligence (AI) in Higher Learning",
    type: "Research",
    term: "2025-Present",
    course: "IEEE P3722 · Voting Member",
    summary: "In the project's own words: “This standard is developed to offer educators insights into the responsible use of Artificial Intelligence (AI) technologies within higher education. It addresses the pedagogical, practical, and ethical considerations of employing AI in teaching, learning, assessment, and student support. The guide features suggested practices for utilizing AI tools (such as large language models) while prioritizing transparency, privacy, accountability, and student-centered approaches.”",
    problem: "With the advent of Generative AI technologies, there has been a large change to learning methodologies. Educators are now tasked with preparing curriculums that prepare students for a new workforce and change their modes of assessment to understand what students have learned, not what AI has output.",
    approach: "The guide sets out guiding frameworks and principles through which educators can act responsibly and ethically when introducing AI in their classrooms. The standard covers AI in Teaching and Learning, Assessments, Educator Development, Student Success and Experience and more.",
    contributions: [
      "I worked on developing the Assessment Redesign subsection, AI in Teaching & Learning subsection and Assessment & Integrity subsection.",
      "I was also part of the editorial team and edited the standard.",
    ],
    learned: "My biggest takeaway is that AI must be integrated into classroom environments in a guided and methodological way so that students are not disadvantaged in any way by the addition of the new tool.\n\nOne moment I reflected on came while writing the Assessment Redesign subsection. I got stuck in the planning phase. I kept thinking about skills that AI is making redundant now but that could become necessary again if AI becomes more expensive. So I was planning for every possible scenario. It was my co-contributors who made me realize that we were writing a standard for the current situation, and that future revisions would be made as needed. This helped me re-contextualize the standard, and I was finally able to start writing instead of only planning.",
    connection: "While conducting research for the standard, I gained a deeper understanding of integrating AI from an educator's perspective. Furthermore, I was able to connect the principles and roles that educators took on to corporate scenarios and would like to explore ethical use of AI in corporate settings using the suggested frameworks.",
    tags: ["EdTech", "AI in Education"],
    links: [
      { label: "IEEE P3722 working group", url: "https://sagroups.ieee.org/p3722/" },
    ],
  },
];
