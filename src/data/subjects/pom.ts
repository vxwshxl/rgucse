// Principles of Management: important topics as given in class, with exam answers.
// 2-mark answers: definition + 2–3 key points. 5-mark answers: definition, then 6–8 headed points,
// a diagram or table where it earns marks, and a closing line.
import type { Question, SubjectContent, Topic } from "../types";

const topics: Topic[] = [
  { id: "planning", title: "Planning", hue: "blue", blurb: "Nature, process, types of plans, MBO" },
  { id: "theories", title: "Theories of Management", hue: "purple", blurb: "Taylor, Fayol, Hawthorne, modern approaches" },
  { id: "recruitment", title: "Recruitment & Selection", hue: "green", blurb: "Sources, selection process, tests" },
  { id: "controlling", title: "Controlling & Techniques", hue: "orange", blurb: "Control process, budgets, PERT/CPM" },
  { id: "leadership", title: "Leadership Theories", hue: "pink", blurb: "Trait, behavioural, grid, contingency, styles" },
  { id: "authority", title: "Authority & Responsibility", hue: "teal", blurb: "Delegation, accountability, centralisation" },
  { id: "communication", title: "Communication & Barriers", hue: "red", blurb: "Process, types, barriers, remedies" },
  { id: "training", title: "Training & Development", hue: "yellow", blurb: "Training process, methods, T vs D" },
  { id: "organising", title: "Organising", hue: "blue", blurb: "Process, principles, structures, departmentation" },
  { id: "strategic", title: "Strategic Management", hue: "purple", blurb: "Process, SWOT, Porter, BCG, levels" },
];

const questions: Question[] = [
  /* ------------------------------------------------------------------ PLANNING */
  {
    id: "planning-2a", topic: "planning", marks: 2,
    q: "Define planning.",
    a: {
      def: "Planning is deciding in advance **what to do, how to do it, when to do it and who is to do it**. It bridges the gap between where we are and where we want to go.",
      by: "Koontz & O'Donnell",
      list: ["It is the **first (primary) function** of management; all other functions follow it.", "It is **goal-oriented and future-oriented**: it looks ahead and chooses the best course of action."],
    },
  },
  {
    id: "planning-2b", topic: "planning", marks: 2,
    q: "What is a plan? Name the different types of plans.",
    a: {
      def: "A **plan** is a pre-decided course of action for achieving a specific objective.",
      list: [
        "**Single-use plans** (for one occasion): programmes, budgets, projects.",
        "**Standing plans** (used again and again): objectives, strategies, policies, procedures, methods, rules.",
      ],
    },
  },
  {
    id: "planning-2c", topic: "planning", marks: 2,
    q: "Differentiate between a policy and a procedure.",
    a: {
      def: "A **policy** is a general guide to thinking and decision-making; a **procedure** is the exact chronological sequence of steps for doing a routine activity.",
      list: [
        "Policy guides **thinking** and leaves room for judgement; procedure guides **action** and leaves little room.",
        "Policy is framed by **top management**; procedures by **middle/lower** management. Example: 'recruit locally' (policy) vs the step-wise hiring routine (procedure).",
      ],
    },
  },
  {
    id: "planning-2d", topic: "planning", marks: 2,
    q: "What is MBO (Management by Objectives)?",
    a: {
      def: "**MBO** is a process in which superiors and subordinates **jointly set objectives**, define each person's area of responsibility in terms of expected results, and use these results to guide and **appraise** performance.",
      by: "Peter F. Drucker, The Practice of Management (1954)",
      list: ["It is participative and result-oriented.", "Steps: set goals → plan action → periodic review → performance appraisal."],
    },
  },
  {
    id: "planning-2e", topic: "planning", marks: 2,
    q: "What are planning premises?",
    a: {
      def: "**Planning premises** are the assumptions about the future environment (forecasts, policies, conditions) on the basis of which plans are made.",
      list: [
        "Types: **internal / external**, **tangible / intangible**, **controllable / uncontrollable**.",
        "Example: expected demand, government policy, interest rates, technology changes.",
      ],
    },
  },
  {
    id: "planning-5a", topic: "planning", marks: 5,
    q: "Define planning. Explain the nature (features) of planning.",
    a: {
      def: "Planning is deciding in advance what to do, how to do it, when to do it and who is to do it. It bridges the gap between where we are and where we want to go.",
      by: "Koontz & O'Donnell",
      intro: "Planning is the basic function of management; its nature is explained by the following features:",
      points: [
        ["Primary function", "Planning comes first (primacy of planning). Organising, staffing, directing and controlling are all carried out within the framework of plans."],
        ["Goal-oriented", "Every plan starts from objectives and lays down the activities needed to achieve them. A plan has no meaning without a goal."],
        ["Pervasive", "Planning is required at all levels (top, middle, lower) and in all departments, though its scope differs by level."],
        ["Continuous", "Plans are made for a period; when that period ends, new plans are made. Plans are also revised as conditions change."],
        ["Futuristic", "Planning looks ahead. It is based on forecasting future conditions and preparing for them."],
        ["Involves decision-making", "Planning means choosing the best alternative among many. Where there is no choice, there is no planning."],
        ["Mental exercise", "Planning is an intellectual activity requiring foresight, logical thinking and sound judgement rather than guesswork."],
        ["Efficiency", "Good planning achieves objectives at minimum cost, so it contributes to the efficiency of the enterprise."],
      ],
      end: "Thus planning is a forward-looking, continuous and pervasive process that gives direction to all other functions of management.",
    },
  },
  {
    id: "planning-5b", topic: "planning", marks: 5,
    q: "Explain the steps involved in the planning process.",
    a: {
      def: "Planning is the process of setting objectives and deciding in advance the most appropriate course of action to achieve them.",
      intro: "Koontz and O'Donnell describe planning as a logical sequence of steps:",
      flow: ["Awareness of opportunities", "Establishing objectives", "Developing premises", "Identifying alternatives", "Evaluating alternatives", "Selecting the best", "Derivative plans", "Budgets & follow-up"],
      points: [
        ["Being aware of opportunities", "Managers scan the environment (market, competition, customer needs, own strengths) to spot opportunities. This is the real starting point of planning."],
        ["Establishing objectives", "Clear, measurable objectives are set for the whole organisation and then for each department. They state what is to be achieved and by when."],
        ["Developing planning premises", "Assumptions about the future (demand, prices, policies, technology) are made through forecasting. Plans are built on these premises."],
        ["Identifying alternative courses", "Several possible ways of reaching the objectives are listed, e.g. expanding by a new plant or by outsourcing."],
        ["Evaluating alternatives", "Each alternative is weighed on cost, risk, returns and resources required, using techniques like cost–benefit analysis."],
        ["Selecting the best alternative", "The most feasible and profitable alternative is chosen. This is the point at which the plan is actually adopted."],
        ["Formulating derivative plans", "Supporting plans are made for each department (production, purchase, finance, HR) to back up the main plan."],
        ["Numberising (budgets) and follow-up", "Plans are converted into budgets (money, units, hours). The plan is implemented and monitored, and corrected when needed."],
      ],
      end: "Following these steps makes planning systematic and reduces the risk of failure.",
    },
  },
  {
    id: "planning-5c", topic: "planning", marks: 5,
    q: "Discuss the importance and limitations of planning.",
    a: {
      def: "Planning is deciding in advance what is to be done, how, when and by whom, so that objectives are achieved effectively.",
      points: [
        ["Provides direction", "Planning states in advance what has to be done, so everyone works towards common goals."],
        ["Reduces risk of uncertainty", "By anticipating future events through forecasting, managers prepare for changes and reduce risk."],
        ["Reduces overlapping and wasteful activities", "Activities are coordinated in advance, so duplication and confusion are avoided and resources are used well."],
        ["Promotes innovative ideas", "Planning requires thinking about new and better ways of doing things, which encourages creativity."],
        ["Facilitates decision-making", "Planning involves evaluating alternatives and choosing the best one, so it helps managers take sound decisions."],
        ["Establishes standards for controlling", "Plans set the goals and standards against which actual performance is measured. Without planning, there can be no control."],
      ],
      table: {
        head: ["Limitations of planning", "Explanation"],
        rows: [
          ["Leads to rigidity", "Managers may follow a fixed plan even when conditions change."],
          ["Not effective in a dynamic environment", "Rapid changes in technology, market or policy can make plans outdated."],
          ["Reduces creativity", "Lower staff only implement plans made at the top, so initiative is limited."],
          ["Huge costs and time-consuming", "Collecting information, forecasting and evaluation take time and money."],
          ["Does not guarantee success", "A good plan can still fail if it is poorly implemented or based on wrong premises."],
        ],
      },
      end: "Despite its limitations, planning is essential, because without it the organisation moves without direction.",
    },
  },
  {
    id: "planning-5d", topic: "planning", marks: 5,
    q: "Explain the various types of plans.",
    a: {
      def: "A plan is a pre-determined course of action to achieve an objective. Plans are classified as **standing plans** (repeatedly used) and **single-use plans** (made for one occasion).",
      points: [
        ["Objectives", "The end results the organisation wants to achieve, e.g. 'increase sales by 10% this year'. All other plans are built around them."],
        ["Strategies", "A comprehensive plan for achieving objectives, considering the environment and competitors, e.g. entering a new market or launching a low-cost product."],
        ["Policies", "General statements that guide thinking and decision-making, e.g. 'promotion from within' or 'no credit sales'."],
        ["Procedures", "The chronological sequence of steps for carrying out routine activities, e.g. the procedure for purchasing materials."],
        ["Methods", "The prescribed best way of performing a single task or step of a procedure, e.g. a method of training new staff."],
        ["Rules", "Specific statements of what must or must not be done, with no discretion, e.g. 'no smoking in the factory'. Breaking them invites penalty."],
        ["Programmes", "A single-use plan that combines objectives, policies, procedures, rules, resources and budget for a particular project, e.g. a new product launch."],
        ["Budgets", "A plan expressed in numerical terms (money, units, hours) for a future period, e.g. a sales budget. It is also a tool of control."],
      ],
      end: "Together these plans form a hierarchy, from broad objectives at the top to specific rules and budgets at the bottom.",
    },
  },
  {
    id: "planning-5e", topic: "planning", marks: 5,
    q: "What is MBO? Explain its process, advantages and limitations.",
    a: {
      def: "Management by Objectives (MBO) is a process whereby superior and subordinate managers jointly identify common goals, define each individual's major areas of responsibility in terms of results expected, and use these measures as guides for operating the unit and assessing the contribution of each member.",
      by: "George Odiorne (concept introduced by Peter Drucker, 1954)",
      flow: ["Set organisational objectives", "Set subordinates' objectives jointly", "Match resources with objectives", "Periodic review", "Appraisal & feedback"],
      points: [
        ["Setting organisational objectives", "Top management sets the overall objectives for the organisation."],
        ["Setting subordinates' objectives", "Each superior and subordinate jointly agree on the subordinate's targets, which are specific, measurable and time-bound."],
        ["Matching resources", "Resources (money, materials, people) needed to achieve each objective are provided."],
        ["Periodic review", "Progress is reviewed at regular intervals and problems are removed on time."],
        ["Performance appraisal and feedback", "At the end of the period, actual results are compared with targets; rewards are linked to results."],
        ["Advantages", "Clear goals, better planning, higher motivation through participation, objective appraisal, and better superior–subordinate communication."],
        ["Limitations", "Time-consuming, difficult to set measurable goals for every job, focus on short-term results, and excessive paperwork."],
      ],
      end: "MBO is effective when top management supports it and goals are set honestly through participation.",
    },
  },

  /* ------------------------------------------------------------------ THEORIES */
  {
    id: "theories-2a", topic: "theories", marks: 2,
    q: "Who is known as the father of scientific management? State any two of his principles.",
    a: {
      def: "**F. W. Taylor** (Frederick Winslow Taylor) is known as the father of scientific management (book: *The Principles of Scientific Management*, 1911).",
      list: [
        "**Science, not rule of thumb**: every task should be studied scientifically to find the one best way.",
        "**Harmony, not discord**: workers and management should cooperate instead of fighting (mental revolution).",
      ],
    },
  },
  {
    id: "theories-2b", topic: "theories", marks: 2,
    q: "What are the Hawthorne experiments?",
    a: {
      def: "The **Hawthorne experiments** were studies conducted by **Elton Mayo** and associates (1924–1932) at the Hawthorne plant of Western Electric Company, Chicago.",
      list: [
        "They found that **social and psychological factors** (attention, group norms, recognition) affect productivity more than physical conditions like lighting.",
        "They gave rise to the **Human Relations approach** to management.",
      ],
    },
  },
  {
    id: "theories-2c", topic: "theories", marks: 2,
    q: "Distinguish between unity of command and unity of direction.",
    a: {
      def: "**Unity of command**: an employee should receive orders from **one superior only**. **Unity of direction**: activities with the **same objective** should have **one head and one plan**.",
      list: [
        "Unity of command prevents confusion and dual subordination; unity of direction prevents overlapping of activities.",
        "Unity of command concerns the **individual employee**; unity of direction concerns the **whole department/organisation**.",
      ],
    },
  },
  {
    id: "theories-2d", topic: "theories", marks: 2,
    q: "What is the systems approach to management?",
    a: {
      def: "The **systems approach** views an organisation as a **system made up of interrelated and interdependent parts (subsystems)** that work together to achieve common goals.",
      list: [
        "It is an **open system**: it takes inputs from the environment, transforms them and returns outputs, with **feedback**.",
        "A change in one part affects the other parts. Contributors: Chester Barnard, Kast & Rosenzweig.",
      ],
    },
  },
  {
    id: "theories-2e", topic: "theories", marks: 2,
    q: "What is the contingency approach to management?",
    a: {
      def: "The **contingency (situational) approach** states that there is **no one best way** to manage; the right technique **depends on the situation**.",
      list: [
        "Managers must diagnose the situation (environment, technology, people, size) and then choose the approach.",
        "Key contributors: Joan Woodward, Lawrence & Lorsch, Fred Fiedler.",
      ],
    },
  },
  {
    id: "theories-5a", topic: "theories", marks: 5,
    q: "Explain the principles and techniques of scientific management given by F. W. Taylor.",
    a: {
      def: "Scientific management means knowing exactly what you want men to do and seeing that they do it in the best and cheapest way.",
      by: "F. W. Taylor",
      intro: "**Principles of scientific management:**",
      points: [
        ["Science, not rule of thumb", "Every job should be studied scientifically to find the 'one best way' instead of relying on guesswork and trial and error."],
        ["Harmony, not discord", "Management and workers should understand each other's importance and work in harmony. Taylor called this a **mental revolution**."],
        ["Cooperation, not individualism", "There should be complete cooperation between labour and management in place of individualism."],
        ["Maximum, not restricted output", "Both sides should aim at maximum production, which benefits the firm, the worker and the society."],
        ["Development of each person to greatest efficiency", "Workers should be scientifically selected and trained so that they reach their highest efficiency and prosperity."],
      ],
      table: {
        head: ["Technique", "Meaning"],
        rows: [
          ["Functional foremanship", "8 foremen supervise a worker: 4 in the planning department, 4 in the factory (speed boss, gang boss, repair boss, inspector)."],
          ["Standardisation", "Standard tools, materials, methods and working conditions."],
          ["Time, motion and fatigue study", "Fix standard time per task, remove wasteful motions, and plan rest pauses."],
          ["Method study", "Find the best way of doing a job."],
          ["Differential piece-rate system", "Higher rate per unit for workers who meet the standard, lower for those who do not."],
        ],
      },
      end: "Taylor's work raised productivity and laid the foundation of modern production management.",
    },
  },
  {
    id: "theories-5b", topic: "theories", marks: 5,
    q: "Explain Henri Fayol's 14 principles of management.",
    a: {
      def: "Henri Fayol, the **father of modern (general) management**, gave 14 principles in his book *General and Industrial Administration* (1916). They are flexible guidelines for managers.",
      points: [
        ["Division of work", "Work is divided into small tasks and each is done by a specialist, which increases efficiency."],
        ["Authority and responsibility", "Authority (right to give orders) must be balanced with responsibility (obligation to perform)."],
        ["Discipline", "Obedience to rules and agreements, ensured by good superiors and fair penalties."],
        ["Unity of command", "Each employee receives orders from one superior only."],
        ["Unity of direction", "One head and one plan for a group of activities with the same objective."],
        ["Subordination of individual interest to general interest", "The interest of the organisation comes before that of any individual."],
        ["Remuneration", "Pay should be fair and satisfy both employees and the employer."],
        ["Centralisation and decentralisation", "A balance must be kept between concentration and dispersal of decision-making authority."],
        ["Scalar chain", "A formal chain of authority from top to bottom; a **gang plank** allows direct contact between same-level employees in emergencies."],
        ["Order", "A place for everything (material order) and everyone (social order) in its place."],
        ["Equity", "Kindness and justice towards all employees; no discrimination."],
        ["Stability of tenure of personnel", "Employees should not be moved or removed frequently; it takes time to learn a job."],
        ["Initiative", "Employees should be encouraged to think up and carry out plans."],
        ["Esprit de corps", "'Union is strength': management should promote team spirit and unity."],
      ],
      end: "These principles are universal and still guide managers in every type of organisation.",
    },
  },
  {
    id: "theories-5c", topic: "theories", marks: 5,
    q: "Distinguish between the contributions of Taylor and Fayol.",
    a: {
      def: "**F. W. Taylor** is the father of scientific management and **Henri Fayol** is the father of general (administrative) management. Their work is complementary.",
      table: {
        head: ["Basis", "Henri Fayol", "F. W. Taylor"],
        rows: [
          ["Perspective", "Top management", "Shop floor (supervisor/worker level)"],
          ["Focus", "General administration of the whole organisation", "Productivity and efficiency of workers"],
          ["Unity of command", "Strongly followed", "Not followed: a worker gets orders from 8 functional foremen"],
          ["Applicability", "Universal: all organisations", "Mainly production/specialised situations"],
          ["Basis of formation", "Personal experience as a manager", "Observation and experimentation"],
          ["Personality", "Practitioner", "Scientist / engineer"],
          ["Expression", "General theory of administration", "Scientific management"],
          ["Human element", "Gives more importance (equity, initiative, esprit de corps)", "Less: treats workers mainly as means of production"],
        ],
      },
      end: "Taylor improved management at the operative level; Fayol improved it at the top. Together they form the classical theory of management.",
    },
  },
  {
    id: "theories-5d", topic: "theories", marks: 5,
    q: "Explain the evolution (schools) of management thought.",
    a: {
      def: "Management thought refers to the body of theories and ideas about how organisations should be managed. It evolved in three broad stages: **classical, neo-classical and modern**.",
      points: [
        ["Classical: Scientific management (F. W. Taylor)", "Studied work scientifically to find the one best way; time and motion study, standardisation, differential pay."],
        ["Classical: Administrative management (Henri Fayol)", "Focused on the whole organisation; gave 5 functions of management and 14 principles."],
        ["Classical: Bureaucracy (Max Weber)", "An ideal organisation with a clear hierarchy, written rules, division of labour, impersonality and selection on merit."],
        ["Neo-classical: Human relations (Elton Mayo)", "The Hawthorne experiments showed that social and psychological factors affect productivity."],
        ["Neo-classical: Behavioural science", "Maslow's need hierarchy, McGregor's Theory X & Y, Herzberg's two-factor theory: understanding motivation and behaviour."],
        ["Modern: Quantitative (management science)", "Uses mathematical and statistical models (operations research, linear programming) for decision-making."],
        ["Modern: Systems approach", "Treats the organisation as an open system of interrelated parts interacting with the environment."],
        ["Modern: Contingency approach", "There is no one best way; the right practice depends on the situation."],
      ],
      flow: ["Classical (1880s–1920s)", "Neo-classical (1920s–1950s)", "Modern (1950s onwards)"],
      end: "Each school added something new; modern management uses an integrated view of all of them.",
    },
  },
  {
    id: "theories-5e", topic: "theories", marks: 5,
    q: "Describe the Hawthorne experiments and their findings.",
    a: {
      def: "The Hawthorne experiments were a series of studies by **Elton Mayo**, F. J. Roethlisberger and others at the **Hawthorne plant of Western Electric Company, Chicago (1924–1932)**, which gave birth to the human relations approach.",
      points: [
        ["Illumination experiments", "Lighting was increased and decreased for a test group. Output rose in both test and control groups, showing that factors other than light affected productivity."],
        ["Relay assembly test room", "Six women were given changes in rest pauses, working hours and refreshments. Output kept rising even when the benefits were withdrawn, due to the attention and a friendly atmosphere."],
        ["Mass interviewing programme", "About 21,000 employees were interviewed. Workers' behaviour was found to be influenced by their feelings, attitudes and social relations."],
        ["Bank wiring observation room", "14 men were paid by group incentive. The group set its own informal output norm and pressured members to follow it."],
      ],
      list: [
        "**Social factors** (attention, recognition, belonging) motivate more than money alone.",
        "**Informal groups** set their own norms that strongly influence output.",
        "**Supervision style** matters: a friendly, participative style raises morale.",
        "Workers are **social beings**, not machines (rejecting the 'economic man' view).",
      ],
      end: "The experiments shifted management's focus from work to the worker.",
    },
  },

  /* ------------------------------------------------------------------ RECRUITMENT */
  {
    id: "recruitment-2a", topic: "recruitment", marks: 2,
    q: "Define recruitment.",
    a: {
      def: "Recruitment is the process of **searching for prospective employees and stimulating them to apply** for jobs in the organisation.",
      by: "Edwin B. Flippo",
      list: ["It is a **positive process**: it tries to attract as many suitable candidates as possible.", "It comes before selection and creates a pool of applicants."],
    },
  },
  {
    id: "recruitment-2b", topic: "recruitment", marks: 2,
    q: "What is selection? Why is it called a negative process?",
    a: {
      def: "**Selection** is the process of choosing the **most suitable candidates** from the pool of applicants and rejecting the rest.",
      list: [
        "It is called a **negative process** because more candidates are rejected than selected at each stage (tests, interview, medical).",
        "It aims to match the right person with the right job.",
      ],
    },
  },
  {
    id: "recruitment-2c", topic: "recruitment", marks: 2,
    q: "What is job analysis? Distinguish between job description and job specification.",
    a: {
      def: "**Job analysis** is the process of studying a job to collect facts about its duties, responsibilities and the qualities needed to perform it.",
      list: [
        "**Job description**: describes the **job** (title, duties, working conditions, reporting relationships).",
        "**Job specification**: describes the **person** needed (qualifications, skills, experience, physical and mental qualities).",
      ],
    },
  },
  {
    id: "recruitment-2d", topic: "recruitment", marks: 2,
    q: "What is induction (orientation)?",
    a: {
      def: "**Induction** is the process of **introducing a newly selected employee to the organisation**, its people, policies, rules and the job.",
      list: ["It helps the new employee feel at home and reduces anxiety.", "It reduces early turnover and helps the employee become productive quickly."],
    },
  },
  {
    id: "recruitment-5a", topic: "recruitment", marks: 5,
    q: "Explain the various sources of recruitment with their merits.",
    a: {
      def: "Recruitment is the process of searching for prospective employees and stimulating them to apply for jobs in the organisation (Edwin Flippo). The sources of recruitment are **internal** and **external**.",
      intro: "**A. Internal sources** (from within the organisation):",
      points: [
        ["Promotion", "Shifting an employee to a higher position with more pay, status and responsibility."],
        ["Transfer", "Shifting an employee from one job or place to another at the same level."],
        ["Employee referrals", "Existing employees recommend friends and relatives for vacancies."],
        ["Former employees / internal job posting", "Re-hiring retired or ex-employees, or advertising vacancies on the notice board/intranet."],
        ["B. External: Advertisement", "Vacancies are advertised in newspapers, journals and online, reaching a wide audience."],
        ["Employment exchanges & placement agencies", "Government employment exchanges and private consultants supply suitable candidates."],
        ["Campus recruitment", "Companies visit colleges and universities to hire fresh graduates (campus placements)."],
        ["E-recruitment and walk-ins", "Job portals (Naukri, LinkedIn), company websites and direct walk-in interviews."],
      ],
      table: {
        head: ["Merits of internal sources", "Merits of external sources"],
        rows: [
          ["Motivates employees (promotion chances)", "Brings fresh talent and new ideas"],
          ["Cheaper and quicker", "Wider choice of candidates"],
          ["Employee is already known and trained", "Qualified, experienced people can be hired"],
          ["Builds loyalty", "Creates healthy competition"],
        ],
      },
      end: "A balanced mix of internal and external sources gives the best results.",
    },
  },
  {
    id: "recruitment-5b", topic: "recruitment", marks: 5,
    q: "Explain the steps in the selection process.",
    a: {
      def: "Selection is the process of choosing the most suitable candidates from among the applicants and rejecting the rest. It is a negative process.",
      flow: ["Preliminary screening", "Selection tests", "Interview", "Reference check", "Selection decision", "Medical exam", "Job offer", "Contract"],
      points: [
        ["Preliminary screening", "Applications are scrutinised and unqualified candidates are rejected. A short preliminary interview may be held."],
        ["Selection tests", "Tests measure the candidate's abilities: **aptitude, intelligence, personality, trade (skill) and interest** tests."],
        ["Employment interview", "A face-to-face interaction to judge the candidate's suitability, communication, attitude and confidence."],
        ["Reference and background checks", "Information given by the candidate is verified with previous employers, teachers or referees."],
        ["Selection decision", "Final decision is taken from among the candidates who passed the tests, interview and checks."],
        ["Medical examination", "The candidate is checked for physical fitness for the job."],
        ["Job offer", "An appointment letter is issued stating the joining date, salary and terms."],
        ["Contract of employment", "Both parties sign a contract stating terms of employment, pay, duties and rules."],
      ],
      end: "A careful selection process ensures the right person is placed in the right job, reducing turnover and training cost.",
    },
  },
  {
    id: "recruitment-5c", topic: "recruitment", marks: 5,
    q: "Differentiate between recruitment and selection.",
    a: {
      def: "**Recruitment** is the process of searching for candidates and encouraging them to apply. **Selection** is the process of choosing the best among those who applied.",
      table: {
        head: ["Basis", "Recruitment", "Selection"],
        rows: [
          ["Meaning", "Searching for candidates and stimulating them to apply", "Choosing the most suitable candidates"],
          ["Objective", "To create a large pool of applicants", "To pick the best and reject the unsuitable"],
          ["Nature", "Positive process", "Negative process"],
          ["Sequence", "Comes first", "Follows recruitment"],
          ["Process", "Simple: advertising, contacting sources", "Complex: tests, interview, checks, medical"],
          ["Cost", "Less costly", "More costly"],
          ["Contract", "No contract is created", "Ends in a contract of employment"],
        ],
      },
      end: "Both are complementary: good selection is possible only if recruitment brings in a good pool.",
    },
  },
  {
    id: "recruitment-5d", topic: "recruitment", marks: 5,
    q: "Explain the various types of selection tests and interviews.",
    a: {
      def: "A **selection test** is a standardised tool to measure a candidate's ability, skill and personality. An **interview** is a formal, in-depth conversation to judge the candidate's suitability.",
      intro: "**Types of selection tests:**",
      points: [
        ["Intelligence test", "Measures mental ability: reasoning, memory, numerical and verbal ability (IQ)."],
        ["Aptitude test", "Measures the potential to learn new skills for a job, e.g. mechanical or clerical aptitude."],
        ["Personality test", "Measures emotional balance, maturity, values and interpersonal traits."],
        ["Trade (achievement) test", "Measures existing knowledge and skill in a job, e.g. a typing or coding test."],
        ["Interest test", "Identifies a candidate's likes and dislikes about kinds of work."],
      ],
      table: {
        head: ["Type of interview", "Feature"],
        rows: [
          ["Structured", "Pre-set questions asked in the same order to every candidate"],
          ["Unstructured", "Free, informal conversation without a fixed set of questions"],
          ["Panel interview", "Candidate is interviewed by a board of experts"],
          ["Stress interview", "Interviewer creates pressure to test how the candidate handles stress"],
          ["Group discussion", "Candidates discuss a topic; leadership and communication are observed"],
        ],
      },
      end: "Using the right mix of tests and interviews increases the accuracy of selection.",
    },
  },

  /* ------------------------------------------------------------------ CONTROLLING */
  {
    id: "controlling-2a", topic: "controlling", marks: 2,
    q: "Define controlling.",
    a: {
      def: "Controlling is the **measurement and correction of performance** in order to make sure that enterprise objectives and the plans devised to attain them are being accomplished.",
      by: "Koontz & O'Donnell",
      list: ["It is the **last function** of management and is both forward- and backward-looking.", "It is a **continuous** and pervasive process."],
    },
  },
  {
    id: "controlling-2b", topic: "controlling", marks: 2,
    q: "\"Planning and controlling are inseparable twins of management.\" Explain.",
    a: {
      def: "Planning sets the **standards and goals**; controlling checks whether actual performance **matches those standards**. One is meaningless without the other.",
      list: [
        "**Planning without controlling is meaningless**: no one checks whether plans are achieved.",
        "**Controlling without planning is blind**: there are no standards to compare against. Planning is looking ahead; controlling is looking back.",
      ],
    },
  },
  {
    id: "controlling-2c", topic: "controlling", marks: 2,
    q: "What is budgetary control?",
    a: {
      def: "**Budgetary control** is a technique of managerial control in which all operations are **planned in the form of budgets** and actual results are **compared with budgets** to find and correct deviations.",
      list: ["Budgets are prepared for sales, production, cash, capital expenditure, etc.", "It fixes responsibility and promotes efficient use of resources."],
    },
  },
  {
    id: "controlling-2d", topic: "controlling", marks: 2,
    q: "What is Management by Exception (MBE)?",
    a: {
      def: "**Management by Exception** is the principle that managers should **attend only to significant deviations** from standards and leave minor deviations to subordinates.",
      list: ["It saves management time and effort.", "It focuses attention on the critical problems (critical point control)."],
    },
  },
  {
    id: "controlling-2e", topic: "controlling", marks: 2,
    q: "What is break-even analysis?",
    a: {
      def: "**Break-even analysis** finds the level of sales at which **total revenue equals total cost**, i.e. there is **no profit and no loss**.",
      list: ["**BEP (units) = Fixed cost ÷ (Selling price per unit − Variable cost per unit)**", "Sales above BEP give profit; below BEP give loss. It helps in profit planning and control."],
    },
  },
  {
    id: "controlling-5a", topic: "controlling", marks: 5,
    q: "Define controlling. Explain the steps in the controlling process.",
    a: {
      def: "Controlling is the measurement and correction of performance in order to make sure that enterprise objectives and the plans devised to attain them are being accomplished.",
      by: "Koontz & O'Donnell",
      flow: ["Establish standards", "Measure actual performance", "Compare with standards", "Analyse deviations", "Take corrective action"],
      points: [
        ["Establishing standards", "Standards are the targets against which performance is measured. They can be **quantitative** (units, cost, time) or **qualitative** (goodwill, morale)."],
        ["Measuring actual performance", "Actual performance is measured objectively through personal observation, reports, sample checks, etc. It should be in the same units as the standards."],
        ["Comparing actual with standards", "Actual performance is compared with standards to find out the **deviations** (positive or negative)."],
        ["Analysing deviations", "Causes of deviations are found. **Critical point control** (focus on key result areas) and **management by exception** (attend only to significant deviations) are applied."],
        ["Taking corrective action", "Steps are taken to correct deviations, e.g. training workers, repairing machines, or revising the standards themselves if they were unrealistic."],
      ],
      end: "Controlling completes the management cycle and provides feedback for better planning.",
    },
  },
  {
    id: "controlling-5b", topic: "controlling", marks: 5,
    q: "Explain the importance and limitations of controlling.",
    a: {
      def: "Controlling is the process of ensuring that actual activities conform to planned activities, by measuring performance and correcting deviations.",
      points: [
        ["Accomplishing organisational goals", "Controlling keeps the organisation on track by finding and correcting deviations from plans."],
        ["Judging accuracy of standards", "A good control system shows whether the standards are too high or too low, so they can be revised."],
        ["Making efficient use of resources", "Each activity is performed as per standards, reducing waste and spoilage."],
        ["Improving employee motivation", "Employees know in advance what is expected of them and how they will be appraised."],
        ["Ensuring order and discipline", "Close checks on activities reduce dishonest behaviour and create a disciplined climate."],
        ["Facilitating coordination", "Standards for every department give direction to all activities, so they move in a coordinated way."],
      ],
      table: {
        head: ["Limitations", "Explanation"],
        rows: [
          ["Difficulty in setting quantitative standards", "Morale, job satisfaction and behaviour cannot be measured exactly."],
          ["Little control on external factors", "Government policy, technology and competition are beyond the firm's control."],
          ["Resistance from employees", "Employees may see controls (CCTV, strict checks) as restrictions on freedom."],
          ["Costly affair", "Control systems need time, money and effort; small firms may not afford them."],
        ],
      },
      end: "Controlling is therefore essential for achieving goals efficiently, though it must be designed sensibly.",
    },
  },
  {
    id: "controlling-5c", topic: "controlling", marks: 5,
    q: "Explain the traditional and modern techniques of managerial control.",
    a: {
      def: "Techniques of control are the tools managers use to measure performance and keep it in line with plans. They are divided into **traditional** and **modern** techniques.",
      intro: "**A. Traditional techniques:**",
      points: [
        ["Personal observation", "The manager personally observes work on the spot; gives first-hand information but is time-consuming."],
        ["Statistical reports", "Data in the form of averages, percentages, charts and graphs help compare performance over time."],
        ["Break-even analysis", "Finds the sales volume at which there is no profit, no loss; helps control costs and profits."],
        ["Budgetary control", "Operations are planned as budgets; actual results are compared with budgets to correct deviations."],
        ["B. Modern: Return on Investment (ROI)", "ROI = Net income ÷ Total investment; measures how efficiently capital is used."],
        ["Ratio analysis", "Liquidity, solvency, profitability and turnover ratios are used to analyse financial health."],
        ["Responsibility accounting", "Each department is a responsibility centre (cost, revenue, profit, investment centre) accountable for its results."],
        ["Management audit, PERT/CPM and MIS", "Management audit reviews the performance of management itself; PERT/CPM control time and cost of projects; MIS supplies timely information for control."],
      ],
      end: "Modern firms combine both kinds of techniques for effective control.",
    },
  },
  {
    id: "controlling-5d", topic: "controlling", marks: 5,
    q: "What is budgetary control? Explain the types of budgets and advantages of budgetary control.",
    a: {
      def: "Budgetary control is a system of controlling costs which includes the **preparation of budgets**, coordinating departments, establishing responsibilities, **comparing actual performance with the budgeted** and acting upon results to achieve maximum profitability.",
      by: "Brown & Howard",
      table: {
        head: ["Type of budget", "What it shows"],
        rows: [
          ["Sales budget", "Expected sales in units and money"],
          ["Production budget", "Units to be produced to meet sales"],
          ["Material / labour budget", "Material and labour required for production"],
          ["Cash budget", "Expected cash receipts and payments"],
          ["Capital expenditure budget", "Planned spending on fixed assets"],
          ["Master budget", "Summary of all functional budgets"],
          ["Fixed vs flexible budget", "Fixed: one level of activity; flexible: changes with activity level"],
          ["Zero-base budget", "Every expense is justified afresh from zero each period"],
        ],
      },
      points: [
        ["Focus on goals", "Budgets turn objectives into specific numerical targets."],
        ["Efficient use of resources", "Funds are allocated according to need, reducing waste."],
        ["Fixes responsibility", "Each departmental head is accountable for meeting the budget."],
        ["Coordination", "All departmental budgets are linked in the master budget."],
        ["Basis for evaluation", "Actual results are compared with budgets to judge performance and take corrective action."],
      ],
      end: "Budgetary control is one of the most widely used techniques of managerial control.",
    },
  },
  {
    id: "controlling-5e", topic: "controlling", marks: 5,
    q: "Explain PERT and CPM as techniques of control.",
    a: {
      def: "**PERT** (Programme Evaluation and Review Technique) and **CPM** (Critical Path Method) are **network techniques** used to plan, schedule and control the time and cost of large projects.",
      points: [
        ["Divide the project into activities", "The whole project is broken into separate activities and events."],
        ["Find the sequence", "The order and dependency of activities is determined (which must finish before which starts)."],
        ["Draw a network diagram", "Activities are shown as arrows and events as nodes."],
        ["Estimate time", "PERT uses three estimates: optimistic (t₀), most likely (tₘ) and pessimistic (tₚ). **Expected time tₑ = (t₀ + 4tₘ + tₚ) ÷ 6**. CPM uses one fixed time estimate."],
        ["Find the critical path", "The **longest path** through the network; activities on it have no slack and any delay in them delays the whole project."],
        ["Monitor and control", "Progress is checked against the network, and resources are shifted to critical activities when needed."],
      ],
      table: {
        head: ["Basis", "PERT", "CPM"],
        rows: [
          ["Orientation", "Event-oriented", "Activity-oriented"],
          ["Time estimate", "Three (probabilistic)", "One (deterministic)"],
          ["Used for", "Research & development, new projects", "Construction, repetitive projects"],
          ["Focus", "Time", "Time and cost (crashing)"],
        ],
      },
      end: "Both help managers complete projects on time and within budget.",
    },
  },

  /* ------------------------------------------------------------------ LEADERSHIP */
  {
    id: "leadership-2a", topic: "leadership", marks: 2,
    q: "Define leadership.",
    a: {
      def: "Leadership is the art or process of **influencing people** so that they will strive **willingly and enthusiastically** towards the achievement of group goals.",
      by: "Koontz & O'Donnell",
      list: ["It is a continuous process of influencing behaviour.", "It depends on a leader, followers and the situation."],
    },
  },
  {
    id: "leadership-2b", topic: "leadership", marks: 2,
    q: "Distinguish between a leader and a manager.",
    a: {
      def: "A **manager** gets work done through **formal authority** of the position; a **leader** influences people through **personal qualities** and followers accept him voluntarily.",
      list: [
        "Manager focuses on **systems, plans and control**; leader focuses on **people, vision and inspiration**.",
        "Every manager should be a leader, but every leader need not be a manager (e.g. an informal group leader).",
      ],
    },
  },
  {
    id: "leadership-2c", topic: "leadership", marks: 2,
    q: "What is the trait theory of leadership?",
    a: {
      def: "The **trait theory** says that leaders are **born, not made**: successful leaders possess certain **inborn personal qualities (traits)**.",
      list: ["Traits: intelligence, self-confidence, initiative, integrity, emotional stability, communication skill.", "Criticism: no universal list of traits, and it ignores followers and the situation."],
    },
  },
  {
    id: "leadership-2d", topic: "leadership", marks: 2,
    q: "Distinguish between transactional and transformational leadership.",
    a: {
      def: "**Transactional** leaders motivate followers through **rewards and punishments** in exchange for performance; **transformational** leaders **inspire** followers to go beyond self-interest for the organisation's vision.",
      list: ["Transactional: focuses on routine, targets and control.", "Transformational: focuses on vision, change, charisma and individual development (James MacGregor Burns, Bernard Bass)."],
    },
  },
  {
    id: "leadership-2e", topic: "leadership", marks: 2,
    q: "What is the Managerial Grid?",
    a: {
      def: "The **Managerial Grid** (Robert Blake & Jane Mouton, 1964) is a 9×9 grid that shows leadership styles based on **concern for production** (x-axis) and **concern for people** (y-axis).",
      list: ["Five main styles: 1,1 Impoverished; 9,1 Task (authority–compliance); 1,9 Country club; 5,5 Middle-of-the-road; 9,9 Team.", "**9,9 Team management** is considered the best style."],
    },
  },
  {
    id: "leadership-5a", topic: "leadership", marks: 5,
    q: "Explain the trait theory of leadership and its limitations.",
    a: {
      def: "The trait theory of leadership states that **leaders are born, not made**. It holds that effective leaders possess certain inborn personal qualities (traits) that distinguish them from non-leaders. It is also called the **'Great Man' theory**.",
      intro: "**Important traits of a good leader:**",
      points: [
        ["Physical traits", "Good health, energy, stamina and an impressive appearance."],
        ["Intelligence", "Mental ability to analyse problems, judge situations and take quick decisions."],
        ["Self-confidence", "Belief in one's own abilities, which also builds confidence in followers."],
        ["Emotional stability", "Remains calm, balanced and patient under pressure; no bias."],
        ["Integrity and honesty", "High moral standards; followers trust a leader who is honest."],
        ["Initiative and drive", "Takes the first step, is ambitious and persistent."],
        ["Communication skill", "Explains ideas clearly and persuasively; a good listener."],
      ],
      list: [
        "**No universal list**: different researchers give different traits.",
        "Traits **cannot be measured** exactly.",
        "It **ignores the situation and the followers**.",
        "Many people with these traits are not leaders, and leadership **can be developed** through training.",
      ],
      end: "Although incomplete, the trait theory shows that personal qualities do help a leader succeed.",
    },
  },
  {
    id: "leadership-5b", topic: "leadership", marks: 5,
    q: "Explain the behavioural theories of leadership (Ohio State and Michigan studies).",
    a: {
      def: "Behavioural theories state that leadership depends on **what a leader does (behaviour)**, not on inborn traits. So leaders **can be trained**.",
      points: [
        ["Ohio State University studies (1945)", "Identified two independent dimensions of leader behaviour."],
        ["Initiating structure", "The extent to which a leader defines roles, organises work, sets goals and deadlines (task-oriented)."],
        ["Consideration", "The extent to which a leader shows trust, respect, friendship and concern for followers' feelings (people-oriented)."],
        ["Ohio finding", "Leaders **high in both** initiating structure and consideration generally achieved high performance and satisfaction."],
        ["University of Michigan studies (Rensis Likert)", "Identified two styles at opposite ends of one scale."],
        ["Job-centred (production-oriented)", "Focuses on technical aspects of the job, close supervision and output."],
        ["Employee-centred", "Focuses on interpersonal relations, needs of employees and delegation."],
        ["Michigan finding", "**Employee-centred** leaders were associated with higher productivity and higher job satisfaction."],
      ],
      end: "These studies led to the Managerial Grid and showed that effective leadership behaviour can be learnt.",
    },
  },
  {
    id: "leadership-5c", topic: "leadership", marks: 5,
    q: "Explain Blake and Mouton's Managerial Grid.",
    a: {
      def: "The Managerial Grid, developed by **Robert R. Blake and Jane S. Mouton (1964)**, is a two-dimensional grid with **concern for production** on the x-axis and **concern for people** on the y-axis, each rated from 1 (low) to 9 (high), giving 81 possible styles.",
      table: {
        head: ["Position", "Style", "Description"],
        rows: [
          ["1,1", "Impoverished management", "Minimum concern for both people and production; leader just does enough to keep the job."],
          ["9,1", "Task / authority–compliance", "High concern for production, low for people; autocratic, work comes first."],
          ["1,9", "Country club management", "High concern for people, low for production; friendly atmosphere but low output."],
          ["5,5", "Middle-of-the-road", "Moderate concern for both; balances work and morale, average results."],
          ["9,9", "Team management", "High concern for both; committed people, trust and respect, highest performance."],
        ],
      },
      points: [
        ["Best style", "**9,9 Team management** is considered the most effective style: goals are achieved through commitment and participation."],
        ["Use", "The grid is used to identify a manager's current style and to train managers to move towards 9,9."],
        ["Limitation", "It does not consider the situation; a 9,9 style may not suit every situation."],
      ],
      end: "The Managerial Grid is a simple and popular tool for leadership development.",
    },
  },
  {
    id: "leadership-5d", topic: "leadership", marks: 5,
    q: "Explain the contingency (situational) theories of leadership.",
    a: {
      def: "Contingency theories state that there is **no single best style of leadership**; the effective style **depends on the situation**: the leader, the followers and the task.",
      points: [
        ["Fiedler's contingency model", "Leadership style is measured by the **LPC (Least Preferred Co-worker) scale**: high LPC = relationship-oriented, low LPC = task-oriented."],
        ["Fiedler's situational factors", "**Leader–member relations**, **task structure** and **position power**. Task-oriented leaders do best in very favourable or very unfavourable situations; relationship-oriented leaders in moderate ones."],
        ["Hersey–Blanchard situational theory", "Style depends on **follower readiness (maturity)**: ability and willingness of followers."],
        ["Four Hersey–Blanchard styles", "**Telling** (low readiness), **Selling**, **Participating**, **Delegating** (high readiness)."],
        ["House's path–goal theory", "The leader's job is to **clear the path** to goals and increase rewards. Styles: directive, supportive, participative and achievement-oriented."],
        ["Vroom–Yetton model", "Decides **how much participation** to allow in decision-making based on the situation."],
      ],
      end: "Contingency theories are the most practical, because they ask leaders to adapt their style to the situation.",
    },
  },
  {
    id: "leadership-5e", topic: "leadership", marks: 5,
    q: "Explain the different styles of leadership with their merits and demerits.",
    a: {
      def: "Leadership style is the **consistent pattern of behaviour** a leader uses while influencing followers. Based on the use of authority (Kurt Lewin), the main styles are autocratic, democratic and laissez-faire.",
      points: [
        ["Autocratic (authoritarian)", "The leader keeps all authority, takes decisions alone and expects obedience. Communication is one-way, downward."],
        ["Democratic (participative)", "The leader consults subordinates and takes decisions with their participation. Communication is two-way."],
        ["Laissez-faire (free-rein)", "The leader gives full freedom to subordinates to set goals and take decisions; the leader only provides resources."],
        ["Paternalistic", "The leader acts like a father figure: looks after followers' welfare but expects loyalty and obedience."],
      ],
      table: {
        head: ["Style", "Merits", "Demerits"],
        rows: [
          ["Autocratic", "Quick decisions, strict discipline, useful in emergencies", "Low morale, no initiative, high dependence on leader"],
          ["Democratic", "High morale, better decisions, commitment", "Slow decisions, may be seen as weak"],
          ["Laissez-faire", "Full freedom, develops subordinates", "No direction, chaos if followers are not competent"],
        ],
      },
      end: "No one style suits every situation; a good leader adapts the style to the followers and the task.",
    },
  },

  /* ------------------------------------------------------------------ AUTHORITY */
  {
    id: "authority-2a", topic: "authority", marks: 2,
    q: "Define authority.",
    a: {
      def: "Authority is the **right to give orders and the power to exact obedience**.",
      by: "Henri Fayol",
      list: ["It is the formal (legal) right attached to a position to make decisions and use resources.", "It flows **downward** from superior to subordinate."],
    },
  },
  {
    id: "authority-2b", topic: "authority", marks: 2,
    q: "Define responsibility and accountability.",
    a: {
      def: "**Responsibility** is the **obligation of a subordinate to perform** the duty assigned to him. **Accountability** is the obligation to **answer to the superior** for the outcome of the assigned work.",
      list: ["Responsibility arises from the superior–subordinate relationship and flows **upward**.", "Accountability **cannot be delegated**; it is the result of responsibility."],
    },
  },
  {
    id: "authority-2c", topic: "authority", marks: 2,
    q: "What is delegation of authority?",
    a: {
      def: "**Delegation** is the process by which a manager **assigns tasks** to subordinates and **grants them the authority** needed to perform those tasks, while remaining **accountable** for the results.",
      list: ["Elements: responsibility, authority, accountability.", "It reduces the manager's workload and develops subordinates."],
    },
  },
  {
    id: "authority-2d", topic: "authority", marks: 2,
    q: "\"Authority can be delegated but responsibility cannot.\" Explain.",
    a: {
      def: "A manager can pass on **authority** to a subordinate, but the manager's own **ultimate responsibility (accountability)** to his superior remains with him.",
      list: [
        "If the subordinate fails, the **superior is still answerable** to his own boss.",
        "This is the **principle of absoluteness of responsibility**: delegation does not reduce the delegator's responsibility.",
      ],
    },
  },
  {
    id: "authority-2e", topic: "authority", marks: 2,
    q: "Differentiate between centralisation and decentralisation.",
    a: {
      def: "**Centralisation** is the **concentration** of decision-making authority at the **top** level. **Decentralisation** is the **systematic dispersal** of authority to **all levels** of management.",
      list: ["Centralisation suits small firms and gives uniform decisions.", "Decentralisation suits large firms, gives quicker decisions and develops managers."],
    },
  },
  {
    id: "authority-5a", topic: "authority", marks: 5,
    q: "Explain authority, responsibility and accountability. How are they related?",
    a: {
      def: "**Authority** is the right to give orders and the power to exact obedience (Fayol). **Responsibility** is the obligation of a subordinate to properly perform the assigned duty. **Accountability** is the answerability for the final outcome of the assigned task.",
      table: {
        head: ["Basis", "Authority", "Responsibility", "Accountability"],
        rows: [
          ["Meaning", "Right to command", "Obligation to perform", "Answerability for outcome"],
          ["Delegation", "Can be delegated", "Cannot be fully delegated", "Cannot be delegated"],
          ["Origin", "Arises from formal position", "Arises from delegated authority", "Arises from responsibility"],
          ["Flow", "Downward (superior → subordinate)", "Upward (subordinate → superior)", "Upward"],
        ],
      },
      points: [
        ["Parity of authority and responsibility", "Authority must be **equal (commensurate)** to responsibility. Authority without responsibility leads to misuse; responsibility without authority makes the subordinate ineffective."],
        ["Relationship through delegation", "When a manager delegates, he **gives authority**, **assigns responsibility**, and **creates accountability** in the subordinate."],
        ["Absoluteness of accountability", "The delegator remains accountable to his own superior even after delegating."],
      ],
      end: "The three are the essential elements of delegation and must be balanced for an organisation to work smoothly.",
    },
  },
  {
    id: "authority-5b", topic: "authority", marks: 5,
    q: "What is delegation of authority? Explain its elements and importance.",
    a: {
      def: "Delegation of authority is the **downward transfer of authority** from a superior to a subordinate, to enable the subordinate to perform an assigned task, while the superior remains accountable for its completion.",
      intro: "**Elements (process) of delegation:**",
      flow: ["Assign responsibility", "Grant authority", "Create accountability"],
      points: [
        ["Assignment of responsibility", "The superior clearly assigns duties/tasks to the subordinate."],
        ["Granting of authority", "The subordinate is given enough authority (right to use resources, take decisions) to perform the duties."],
        ["Creation of accountability", "The subordinate becomes answerable to the superior for proper performance."],
        ["Importance: reduces workload", "Managers are freed from routine work and can concentrate on important matters."],
        ["Quick decisions", "Subordinates near the action can take decisions without waiting for the top."],
        ["Develops subordinates", "Employees learn and grow, creating future managers."],
        ["Motivates employees", "Trust and responsibility increase job satisfaction and morale."],
        ["Facilitates growth and better coordination", "Delegation creates a clear authority structure that supports expansion."],
      ],
      end: "Effective delegation is the key to the success of any large organisation.",
    },
  },
  {
    id: "authority-5c", topic: "authority", marks: 5,
    q: "Explain the principles of delegation and the barriers to effective delegation.",
    a: {
      def: "Delegation is the process of entrusting part of a manager's work and authority to subordinates while remaining accountable. It should follow certain principles to be effective.",
      points: [
        ["Delegation by results expected", "Authority is delegated to achieve clearly defined results."],
        ["Parity of authority and responsibility", "Authority given must be enough to carry out the responsibility."],
        ["Absoluteness of responsibility", "Accountability cannot be delegated; the superior remains answerable."],
        ["Unity of command", "A subordinate should receive authority from and report to one superior only."],
        ["Scalar principle", "A clear line of authority should run from the top to the bottom."],
        ["Authority level principle", "Decisions within one's authority must be taken by oneself, not referred upward."],
        ["Exception principle", "Only exceptional matters beyond the subordinate's authority should go to the superior."],
      ],
      table: {
        head: ["Barriers on part of superior", "Barriers on part of subordinates"],
        rows: [
          ["'I can do it better myself' attitude", "Fear of criticism for mistakes"],
          ["Lack of confidence in subordinates", "Lack of information and resources"],
          ["Fear of losing power or being outshone", "Lack of self-confidence"],
          ["Inability to give clear directions", "No positive incentive for extra responsibility"],
        ],
      },
      end: "Following these principles and removing the barriers makes delegation effective.",
    },
  },
  {
    id: "authority-5d", topic: "authority", marks: 5,
    q: "Explain centralisation and decentralisation. Distinguish between the two.",
    a: {
      def: "**Centralisation** is the systematic and consistent **reservation of authority** at central points in the organisation. **Decentralisation** is the **systematic dispersal of authority** to the lowest levels, except that which can be exercised only at central points.",
      by: "Louis Allen",
      table: {
        head: ["Basis", "Centralisation", "Decentralisation"],
        rows: [
          ["Authority", "Concentrated at the top", "Spread to lower levels"],
          ["Decision-making", "Slow, by top management", "Quick, close to the action"],
          ["Suitable for", "Small organisations", "Large, diversified organisations"],
          ["Communication", "Mainly vertical (downward)", "Open, free flow in all directions"],
          ["Initiative", "Little scope for subordinates", "Encourages initiative"],
          ["Uniformity", "Uniform policies and actions", "Variety in decisions across units"],
        ],
      },
      points: [
        ["Factors affecting the degree", "Size of the organisation, cost of decisions, uniformity of policy needed, availability of capable managers, and the control techniques available."],
        ["Merits of decentralisation", "Develops managerial talent, reduces burden on top management, quicker decisions, better control through responsibility centres, and easy expansion."],
        ["Delegation vs decentralisation", "Delegation is an **individual act** (superior to subordinate); decentralisation is a **policy** applied across the whole organisation."],
      ],
      end: "In practice, a balance between centralisation and decentralisation is maintained (Fayol's principle).",
    },
  },
  {
    id: "authority-5e", topic: "authority", marks: 5,
    q: "Explain the sources and types (line, staff and functional) of authority.",
    a: {
      def: "Authority is the right to give orders and the power to exact obedience. It comes from different sources and is exercised in different forms.",
      intro: "**Sources (theories) of authority:**",
      points: [
        ["Formal (legal) theory", "Authority flows from the top down from the owners/board through the formal hierarchy."],
        ["Acceptance theory (Chester Barnard)", "Authority exists only when subordinates **accept** the orders; it flows from the bottom up."],
        ["Competence theory", "Authority comes from a person's **knowledge, skill and expertise** (e.g. a doctor or expert)."],
        ["Line authority", "Direct authority to command subordinates and take decisions in the chain of command; it relates to the main objectives (e.g. production manager)."],
        ["Staff authority", "The right to **advise and assist** line managers; staff cannot command (e.g. legal adviser, HR specialist)."],
        ["Functional authority", "Authority given to a staff specialist to issue orders in **a specific function** to people in other departments (e.g. the quality head ordering production staff on quality matters)."],
      ],
      end: "A clear understanding of these types avoids conflict between line and staff managers.",
    },
  },

  /* ------------------------------------------------------------------ COMMUNICATION */
  {
    id: "communication-2a", topic: "communication", marks: 2,
    q: "Define communication.",
    a: {
      def: "Communication is the **process of passing information and understanding** from one person to another.",
      by: "Keith Davis",
      list: ["It is a two-way process: it is complete only when the receiver **understands** and gives **feedback**.", "The word comes from the Latin 'communis' = common."],
    },
  },
  {
    id: "communication-2b", topic: "communication", marks: 2,
    q: "What is grapevine communication?",
    a: {
      def: "**Grapevine** is the **informal communication** network that spreads through social relations among employees, irrespective of their position.",
      list: ["It is fast but may carry rumours and distortion.", "Types (Keith Davis): single strand, gossip, probability and cluster chain."],
    },
  },
  {
    id: "communication-2c", topic: "communication", marks: 2,
    q: "Differentiate between formal and informal communication.",
    a: {
      def: "**Formal communication** flows through the **official chain of command**; **informal communication** flows through **social relationships** (grapevine).",
      list: ["Formal is slower, documented and reliable; informal is faster, undocumented and may be distorted.", "Formal: circulars, reports, memos; informal: casual talk, rumours."],
    },
  },
  {
    id: "communication-2d", topic: "communication", marks: 2,
    q: "What are semantic barriers to communication?",
    a: {
      def: "**Semantic barriers** arise from problems in **encoding and decoding** a message into words or symbols, so the receiver understands a different meaning.",
      list: ["Examples: badly expressed message, words with different meanings, faulty translation, technical jargon, body language not matching words."],
    },
  },
  {
    id: "communication-2e", topic: "communication", marks: 2,
    q: "What is noise and feedback in communication?",
    a: {
      def: "**Noise** is any **obstruction or disturbance** that distorts the message at any stage of communication. **Feedback** is the **receiver's response** that tells the sender whether the message was understood.",
      list: ["Noise examples: poor phone line, illegible handwriting, wrong gestures.", "Feedback completes the communication cycle and makes it two-way."],
    },
  },
  {
    id: "communication-5a", topic: "communication", marks: 5,
    q: "Define communication. Explain the communication process with a diagram.",
    a: {
      def: "Communication is the process of passing information and understanding from one person to another.",
      by: "Keith Davis",
      flow: ["Sender", "Encoding", "Message", "Channel", "Decoding", "Receiver", "Feedback → Sender"],
      points: [
        ["Sender", "The person who conveys an idea or message (the communicator)."],
        ["Encoding", "Converting the idea into symbols, words, pictures or gestures that can be transmitted."],
        ["Message", "The content (idea, feeling, information) that the sender wants to convey."],
        ["Media / channel", "The path through which the message is transmitted: face-to-face, phone, email, letter, etc."],
        ["Decoding", "The receiver converts the symbols back into meaning."],
        ["Receiver", "The person who receives the message and understands it."],
        ["Feedback", "The receiver's response, which tells the sender that the message has been received and understood."],
        ["Noise", "Any disturbance at any stage (bad network, poor handwriting, wrong gesture) that distorts the message."],
      ],
      end: "Communication is effective only when the message is understood by the receiver as the sender intended.",
    },
  },
  {
    id: "communication-5b", topic: "communication", marks: 5,
    q: "Explain the barriers to effective communication.",
    a: {
      def: "**Barriers to communication** are the obstacles that **stop, distort or delay** a message so that it is not understood as intended. They can be grouped as follows:",
      points: [
        ["Semantic barriers", "Problems of language: badly expressed message, symbols/words with different meanings, faulty translation, unclarified assumptions, technical jargon, and body language not matching words."],
        ["Psychological / emotional barriers", "Premature evaluation (judging before the full message), lack of attention, loss by transmission and poor retention, and distrust between sender and receiver."],
        ["Organisational barriers", "Restrictive organisational policy, too many rules and regulations, status differences, complex structure with many levels, and lack of communication facilities."],
        ["Personal barriers", "Fear of challenge to authority, lack of confidence of superior in subordinates, unwillingness to communicate, and lack of proper incentives."],
        ["Physical barriers", "Noise, distance, poor lighting, faulty equipment and time-zone differences."],
        ["Cultural barriers", "Differences in language, customs, beliefs and values cause different interpretations."],
      ],
      end: "Managers must identify these barriers and remove them to make communication effective.",
    },
  },
  {
    id: "communication-5c", topic: "communication", marks: 5,
    q: "Suggest measures to overcome barriers to communication (make communication effective).",
    a: {
      def: "Effective communication means that the message is **received and understood** by the receiver in the **same sense** as intended by the sender. The following measures help overcome barriers:",
      points: [
        ["Clarify ideas before communicating", "The sender should be clear about what he wants to say and why."],
        ["Communicate according to the needs of the receiver", "Language and level of the message should match the receiver's understanding."],
        ["Consult others before communicating", "Involving others in planning the message wins their cooperation."],
        ["Be aware of language, tone and content", "Use simple words, a polite tone and avoid jargon."],
        ["Ensure proper feedback", "Ask questions to confirm that the receiver understood correctly."],
        ["Communicate for present and future", "Messages should meet today's needs and also support future goals."],
        ["Follow up communication", "Check regularly whether instructions are being followed."],
        ["Be a good listener", "Attentive listening by both sender and receiver removes many barriers."],
      ],
      list: ["**7 Cs of communication**: Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous."],
      end: "By following these measures, communication becomes a strong tool of management.",
    },
  },
  {
    id: "communication-5d", topic: "communication", marks: 5,
    q: "Explain the types of communication in an organisation.",
    a: {
      def: "Communication in an organisation can be classified by **relationship** (formal / informal), **direction** (downward, upward, horizontal, diagonal) and **expression** (verbal / non-verbal).",
      points: [
        ["Formal communication", "Flows through the official chain of command; documented and reliable (circulars, reports, orders)."],
        ["Downward communication", "From superiors to subordinates: orders, instructions, policies."],
        ["Upward communication", "From subordinates to superiors: reports, suggestions, grievances."],
        ["Horizontal (lateral) communication", "Between managers or employees at the same level, e.g. production manager to marketing manager, for coordination."],
        ["Diagonal (cross) communication", "Between people at different levels in different departments, to save time."],
        ["Informal communication (grapevine)", "Arises from social relations; fast but can spread rumours. Patterns: single strand, gossip, probability, cluster."],
        ["Verbal communication", "Oral (face-to-face, phone, meetings) or written (letters, emails, reports)."],
        ["Non-verbal communication", "Gestures, facial expressions, body language, tone and signs."],
      ],
      table: {
        head: ["Formal network", "Shape"],
        rows: [["Single chain", "Superior → subordinate in a straight line"], ["Wheel", "All talk through one central person"], ["Circular", "Each talks to two neighbours"], ["Free flow", "Everyone talks to everyone"], ["Inverted V", "Subordinate talks to superior and the superior's superior"]],
      },
      end: "An organisation needs both formal and informal channels for smooth functioning.",
    },
  },

  /* ------------------------------------------------------------------ TRAINING */
  {
    id: "training-2a", topic: "training", marks: 2,
    q: "Define training.",
    a: {
      def: "Training is the **act of increasing the knowledge and skill** of an employee for doing a **particular job**.",
      by: "Edwin B. Flippo",
      list: ["It is job-oriented and short-term.", "It improves performance on the present job."],
    },
  },
  {
    id: "training-2b", topic: "training", marks: 2,
    q: "Distinguish between training and development.",
    a: {
      def: "**Training** increases the **skills** of an employee for a **specific present job**; **development** is the **overall growth** of an employee to prepare for **future** responsibilities.",
      list: ["Training: short-term, job-oriented, mainly for operatives.", "Development: long-term, career-oriented, mainly for managers."],
    },
  },
  {
    id: "training-2c", topic: "training", marks: 2,
    q: "What is on-the-job training? Give examples.",
    a: {
      def: "**On-the-job training** is training given to the employee **at the actual workplace while doing the job**, under a supervisor or experienced worker.",
      list: ["Examples: job instruction training, coaching, job rotation, apprenticeship, understudy, internship.", "Learning by doing; low cost, but may disturb production."],
    },
  },
  {
    id: "training-2d", topic: "training", marks: 2,
    q: "What is vestibule training?",
    a: {
      def: "**Vestibule training** is an off-the-job method in which employees are trained in a **separate training area (vestibule)** that has the **same equipment and conditions** as the actual workplace.",
      list: ["Used where costly machines are involved, e.g. bank clerks, cashiers, machine operators.", "Production is not disturbed and mistakes are safe."],
    },
  },
  {
    id: "training-2e", topic: "training", marks: 2,
    q: "What is job rotation?",
    a: {
      def: "**Job rotation** is a training method in which an employee is **moved from one job to another** at planned intervals to gain experience of different jobs.",
      list: ["It broadens knowledge and reduces boredom.", "It helps in developing future managers who understand many functions."],
    },
  },
  {
    id: "training-5a", topic: "training", marks: 5,
    q: "Explain the steps in the training process.",
    a: {
      def: "Training is the act of increasing the knowledge and skill of an employee for doing a particular job (Edwin Flippo). A systematic training process has the following steps:",
      flow: ["Needs analysis", "Set objectives", "Design programme", "Deliver training", "Evaluate", "Feedback"],
      points: [
        ["Identifying training needs", "Training needs are found at three levels: **organisational analysis** (goals and problems), **task analysis** (skills a job needs) and **individual analysis** (gap between required and actual skills)."],
        ["Setting training objectives", "Clear and measurable objectives are set: what the trainee should know or be able to do after training."],
        ["Designing the programme", "Decide the content, method (on-the-job / off-the-job), trainer, trainees, place, duration and budget."],
        ["Implementation (delivery)", "The training is conducted as per schedule; trainees are made comfortable and the trainer ensures participation."],
        ["Evaluation", "Effectiveness is measured using **Kirkpatrick's four levels**: reaction, learning, behaviour and results."],
        ["Feedback and follow-up", "Results of evaluation are used to improve future training programmes."],
      ],
      end: "A systematic process ensures that the money spent on training gives real returns.",
    },
  },
  {
    id: "training-5b", topic: "training", marks: 5,
    q: "Explain the various methods of training (on-the-job and off-the-job).",
    a: {
      def: "Training methods are the techniques used to impart knowledge and skills to employees. They are classified as **on-the-job** (at the workplace) and **off-the-job** (away from the workplace).",
      intro: "**A. On-the-job methods:**",
      points: [
        ["Job instruction training (JIT)", "A trainer explains and demonstrates the job step by step; the trainee then performs it under supervision."],
        ["Coaching", "A superior guides and corrects the trainee on the job like a coach."],
        ["Job rotation", "The trainee is moved across different jobs to gain broad experience."],
        ["Apprenticeship and internship", "Long-term learning under a master craftsman (apprenticeship), or practical training for students (internship)."],
        ["B. Off-the-job: Lectures and conferences", "Classroom lectures, seminars and conferences to give knowledge to many trainees at once."],
        ["Vestibule training", "Training in a separate area with the same equipment as the real workplace."],
        ["Case study and role playing", "Trainees analyse real business cases or act out roles to develop decision-making and interpersonal skills."],
        ["Simulation and e-learning", "Real situations are imitated (e.g. flight simulators, business games); online courses allow self-paced learning."],
      ],
      end: "The choice of method depends on the job, the trainees, the cost and the objective of training.",
    },
  },
  {
    id: "training-5c", topic: "training", marks: 5,
    q: "Differentiate between training and development.",
    a: {
      def: "**Training** is the act of increasing the knowledge and skills of an employee for doing a particular job. **Development** is a long-term educational process for the overall growth of the individual, especially managers.",
      table: {
        head: ["Basis", "Training", "Development"],
        rows: [
          ["Meaning", "Increasing skills for a specific job", "Overall growth of the personality"],
          ["Focus", "Present job", "Future responsibilities"],
          ["Orientation", "Job-oriented", "Career-oriented"],
          ["Scope", "Narrow", "Broad"],
          ["Duration", "Short-term", "Long-term, continuous"],
          ["Meant for", "Mainly operative (non-managerial) staff", "Mainly managers and executives"],
          ["Initiated by", "Management", "The individual (self-motivated)"],
          ["Nature", "Reactive: removes present skill gaps", "Proactive: prepares for the future"],
        ],
      },
      end: "Training is a part of development; both are needed for the growth of employees and the organisation.",
    },
  },
  {
    id: "training-5d", topic: "training", marks: 5,
    q: "Explain the importance (benefits) of training to the organisation and employees.",
    a: {
      def: "Training is a systematic process of improving the knowledge, skills and attitude of employees for doing their jobs. It benefits both the organisation and the employees.",
      intro: "**Benefits to the organisation:**",
      points: [
        ["Higher productivity", "Trained employees work faster and better, increasing output and quality."],
        ["Less wastage and fewer accidents", "Correct handling of materials and machines reduces wastage and accidents."],
        ["Less supervision needed", "Trained workers need less guidance and control."],
        ["Reduced labour turnover and absenteeism", "Trained employees feel valued and stay longer."],
        ["Adapts to change", "Training helps employees handle new technology and methods."],
        ["Benefits to employees: better career", "Training improves skills, leading to promotions and higher earnings."],
        ["Increased confidence and morale", "Employees feel secure and satisfied with their work."],
        ["Safety", "Employees learn safe working practices and avoid accidents."],
      ],
      end: "Training is therefore an investment, not an expense.",
    },
  },

  /* ------------------------------------------------------------------ ORGANISING */
  {
    id: "organising-2a", topic: "organising", marks: 2,
    q: "Define organising.",
    a: {
      def: "Organising is the process of **identifying and grouping the work** to be performed, **defining and delegating responsibility and authority**, and **establishing relationships** to enable people to work together effectively in accomplishing objectives.",
      by: "Louis A. Allen",
      list: ["It comes after planning and puts plans into action.", "It creates the organisation structure."],
    },
  },
  {
    id: "organising-2b", topic: "organising", marks: 2,
    q: "What is span of control (span of management)?",
    a: {
      def: "**Span of control** is the **number of subordinates** a manager can **effectively supervise**.",
      list: [
        "**Narrow span** = few subordinates → tall structure; **wide span** = many subordinates → flat structure.",
        "V. A. Graicunas showed relationships grow fast: **C = n(2ⁿ⁻¹ + n − 1)** for n subordinates.",
      ],
    },
  },
  {
    id: "organising-2c", topic: "organising", marks: 2,
    q: "Distinguish between formal and informal organisation.",
    a: {
      def: "**Formal organisation** is the structure of **well-defined jobs and authority relationships** created deliberately by management. **Informal organisation** is the network of **social relationships** that arises spontaneously among employees.",
      list: ["Formal: follows rules and the chain of command; stable.", "Informal: based on likes, dislikes and common interests; uses grapevine."],
    },
  },
  {
    id: "organising-2d", topic: "organising", marks: 2,
    q: "What is departmentation?",
    a: {
      def: "**Departmentation** is the process of **grouping similar activities into departments** (units) so that they can be managed efficiently.",
      list: ["Bases: function, product, territory, customer, process, time.", "It allows specialisation and fixes responsibility."],
    },
  },
  {
    id: "organising-2e", topic: "organising", marks: 2,
    q: "What is a matrix organisation?",
    a: {
      def: "A **matrix organisation** is a structure that combines **functional departments** with **project teams**, so each employee reports to **two bosses**: a functional manager and a project manager.",
      list: ["Used in large projects: IT, construction, aerospace.", "Flexible, but violates unity of command and can create conflict."],
    },
  },
  {
    id: "organising-5a", topic: "organising", marks: 5,
    q: "Define organising. Explain the steps in the process of organising and its importance.",
    a: {
      def: "Organising is the process of identifying and grouping the work to be performed, defining and delegating responsibility and authority, and establishing relationships for the purpose of enabling people to work most effectively together in accomplishing objectives.",
      by: "Louis A. Allen",
      flow: ["Identify & divide work", "Departmentalise", "Assign duties", "Establish reporting relationships", "Coordinate"],
      points: [
        ["Identification and division of work", "The total work is divided into manageable activities (jobs) so that duplication is avoided and work is shared."],
        ["Departmentalisation", "Similar activities are grouped into departments such as production, finance, marketing and HR."],
        ["Assignment of duties", "Jobs are allotted to persons according to their skills and qualifications."],
        ["Establishing reporting relationships", "Authority and responsibility are defined so that each person knows from whom to take orders and to whom he is accountable."],
        ["Importance: benefits of specialisation", "Repetitive work in a specific area builds speed and expertise."],
        ["Clarity in working relationships", "Lines of communication and authority are clear, so there is no confusion."],
        ["Optimum use of resources", "Avoids duplication and wastage of resources."],
        ["Adaptation to change and growth", "A good structure is flexible and helps the enterprise expand and diversify."],
      ],
      end: "Organising is the mechanism through which plans are converted into action.",
    },
  },
  {
    id: "organising-5b", topic: "organising", marks: 5,
    q: "Explain the principles of organisation.",
    a: {
      def: "Principles of organisation are the guidelines for building a sound organisation structure that helps achieve objectives efficiently.",
      points: [
        ["Principle of objective", "Every part of the organisation should contribute towards the common objectives."],
        ["Division of work (specialisation)", "Work should be divided so that each person performs a limited, specialised task."],
        ["Span of control", "A manager should supervise only as many subordinates as he can effectively control."],
        ["Scalar principle", "There should be a clear line of authority from the top to the bottom of the organisation."],
        ["Unity of command", "Each subordinate should have only one superior."],
        ["Parity of authority and responsibility", "Authority given should be equal to the responsibility assigned."],
        ["Principle of exception", "Only exceptional matters should go to higher levels; routine ones handled below."],
        ["Flexibility and balance", "The structure should adapt to change and keep a balance between centralisation and decentralisation, line and staff."],
      ],
      end: "An organisation built on these principles is efficient, clear and easy to manage.",
    },
  },
  {
    id: "organising-5c", topic: "organising", marks: 5,
    q: "Explain the different types of organisation structure.",
    a: {
      def: "Organisation structure is the **framework of authority, roles and relationships** within which managerial and operating tasks are performed.",
      points: [
        ["Line organisation", "Authority flows vertically from top to bottom in a straight line. Simple and quick decisions, but overloads top executives and lacks specialists. Suits small firms."],
        ["Line and staff organisation", "Line managers have command authority; staff specialists (legal, HR, finance) advise them. Gives expert advice, but line–staff conflicts can arise. Suits large firms."],
        ["Functional organisation", "Activities are grouped by functions (production, marketing, finance, HR), each under a specialist head. Gives specialisation, but coordination is difficult."],
        ["Divisional organisation", "The firm is divided into self-contained divisions by product or region, each with its own functions. Fixes accountability, but duplicates resources."],
        ["Matrix organisation", "Combines functional and project structures; employees have two bosses. Flexible and good for projects, but violates unity of command."],
        ["Committee organisation", "A group of persons is given authority to decide on a matter jointly. Pools knowledge, but decisions are slow and responsibility is diffused."],
      ],
      end: "The choice of structure depends on the size, nature of work and strategy of the organisation.",
    },
  },
  {
    id: "organising-5d", topic: "organising", marks: 5,
    q: "Differentiate between formal and informal organisation.",
    a: {
      def: "**Formal organisation** is the system of well-defined jobs, each bearing a definite measure of authority, responsibility and accountability (Louis Allen). **Informal organisation** is the network of personal and social relations that arises spontaneously as people work together (Keith Davis).",
      table: {
        head: ["Basis", "Formal organisation", "Informal organisation"],
        rows: [
          ["Origin", "Deliberately created by management", "Arises spontaneously"],
          ["Purpose", "To achieve organisational goals", "To satisfy social needs of members"],
          ["Structure", "Well-defined, shown in an organisation chart", "No definite structure"],
          ["Authority", "Arises from position", "Arises from personal qualities"],
          ["Communication", "Through the official chain of command", "Through grapevine"],
          ["Behaviour", "Governed by rules and policies", "Governed by group norms"],
          ["Leadership", "Managers are leaders by position", "Leaders are chosen by members"],
          ["Stability", "Stable and lasting", "Unstable, changes often"],
        ],
      },
      end: "Both exist side by side; a wise manager uses the informal organisation to support formal goals.",
    },
  },
  {
    id: "organising-5e", topic: "organising", marks: 5,
    q: "What is departmentation? Explain the various bases of departmentation.",
    a: {
      def: "Departmentation is the process of **grouping activities and people into departments** so that each can be managed by a manager efficiently.",
      points: [
        ["By function", "Activities are grouped by major functions: production, marketing, finance, HR. Most common; gives specialisation."],
        ["By product", "Each product line gets its own department, e.g. soaps, foods, cosmetics in an FMCG company."],
        ["By territory (geography)", "Activities are grouped by region, e.g. North zone, South zone; suits firms spread over a wide area."],
        ["By customer", "Departments serve different customer groups, e.g. retail, corporate and rural banking."],
        ["By process (equipment)", "Grouped by production stages, e.g. spinning, weaving, dyeing in a textile mill."],
        ["By time", "Grouped by shifts, e.g. day shift, night shift in hospitals and factories."],
        ["Matrix / composite", "A mix of two or more bases, e.g. function plus project."],
      ],
      end: "The best basis is the one that suits the firm's size, products, markets and goals; large firms often use a combination.",
    },
  },

  /* ------------------------------------------------------------------ STRATEGIC */
  {
    id: "strategic-2a", topic: "strategic", marks: 2,
    q: "Define strategic management.",
    a: {
      def: "Strategic management is the **art and science of formulating, implementing and evaluating cross-functional decisions** that enable an organisation to achieve its objectives.",
      by: "Fred R. David",
      list: ["It is long-term, top-management driven and future-oriented.", "Three stages: formulation, implementation, evaluation."],
    },
  },
  {
    id: "strategic-2b", topic: "strategic", marks: 2,
    q: "What is SWOT analysis?",
    a: {
      def: "**SWOT analysis** is a tool for evaluating an organisation's internal **Strengths and Weaknesses** and external **Opportunities and Threats**.",
      list: ["S and W are internal and controllable; O and T are external and uncontrollable.", "It helps match strengths with opportunities while reducing threats."],
    },
  },
  {
    id: "strategic-2c", topic: "strategic", marks: 2,
    q: "Distinguish between vision and mission.",
    a: {
      def: "**Vision** is the **long-term dream** of what the organisation wants **to become**. **Mission** states the organisation's **purpose: what it does**, for whom and how.",
      list: ["Vision answers 'Where do we want to go?'; mission answers 'What is our business?'.", "Vision is future-focused and inspiring; mission is present-focused and practical."],
    },
  },
  {
    id: "strategic-2d", topic: "strategic", marks: 2,
    q: "What are Porter's generic strategies?",
    a: {
      def: "Michael Porter gave three **generic competitive strategies** to gain competitive advantage:",
      list: [
        "**Cost leadership**: be the lowest-cost producer in the industry.",
        "**Differentiation**: offer unique products valued by customers.",
        "**Focus**: serve a narrow market segment through cost focus or differentiation focus.",
      ],
    },
  },
  {
    id: "strategic-2e", topic: "strategic", marks: 2,
    q: "What is the BCG matrix?",
    a: {
      def: "The **BCG (Boston Consulting Group) matrix** is a portfolio tool that classifies business units by **market growth rate** and **relative market share**.",
      list: ["Four cells: **Stars** (high growth, high share), **Cash cows** (low growth, high share), **Question marks** (high growth, low share), **Dogs** (low growth, low share)."],
    },
  },
  {
    id: "strategic-5a", topic: "strategic", marks: 5,
    q: "Define strategic management. Explain the strategic management process.",
    a: {
      def: "Strategic management is the art and science of formulating, implementing and evaluating cross-functional decisions that enable an organisation to achieve its objectives.",
      by: "Fred R. David",
      flow: ["Vision, mission & objectives", "Environmental scanning", "Strategy formulation", "Strategy implementation", "Evaluation & control"],
      points: [
        ["Setting vision, mission and objectives", "Top management defines what the firm wants to become (vision), its purpose (mission) and its long-term objectives."],
        ["Environmental scanning", "**External analysis** (PESTEL: political, economic, social, technological, environmental, legal) identifies opportunities and threats; **internal analysis** identifies strengths and weaknesses (SWOT)."],
        ["Strategy formulation", "Alternative strategies are developed and the best is chosen at corporate, business and functional levels."],
        ["Strategy implementation", "Strategy is put into action through structure, resource allocation, policies, leadership, culture and motivation."],
        ["Strategy evaluation and control", "Performance is reviewed, compared with objectives and corrective action is taken; strategies are revised if the environment changes."],
      ],
      end: "Strategic management is a continuous process that keeps the organisation aligned with its environment.",
    },
  },
  {
    id: "strategic-5b", topic: "strategic", marks: 5,
    q: "Explain SWOT analysis with a suitable example.",
    a: {
      def: "SWOT analysis is a strategic planning tool used to evaluate the internal **Strengths** and **Weaknesses** and the external **Opportunities** and **Threats** of an organisation.",
      points: [
        ["Strengths (internal, helpful)", "Internal capabilities that give an advantage: skilled staff, strong brand, good technology, financial strength."],
        ["Weaknesses (internal, harmful)", "Internal limitations: outdated technology, poor location, high costs, lack of skilled staff."],
        ["Opportunities (external, helpful)", "Favourable external conditions: new markets, government support, rising demand, new technology."],
        ["Threats (external, harmful)", "Unfavourable external conditions: new competitors, changing laws, recession, substitute products."],
      ],
      table: {
        head: ["Example: a campus food-delivery app", ""],
        rows: [
          ["Strengths: fast delivery, low prices, student-friendly app", "Weaknesses: small team, limited funds, few restaurants"],
          ["Opportunities: growing online ordering, new hostels opening", "Threats: Swiggy/Zomato entering, rising fuel prices"],
        ],
      },
      list: [
        "**Uses**: matches strengths with opportunities (SO strategy), reduces weaknesses, prepares for threats, and helps in strategy formulation.",
      ],
      end: "SWOT is simple but powerful, and is usually the first step in strategic planning.",
    },
  },
  {
    id: "strategic-5c", topic: "strategic", marks: 5,
    q: "Explain Porter's Five Forces model of competition.",
    a: {
      def: "Porter's Five Forces model, given by **Michael E. Porter (1979)**, is a framework for analysing the **competitive intensity and attractiveness** of an industry.",
      points: [
        ["Threat of new entrants", "New firms bring capacity and reduce profits. It is low when entry barriers are high (high capital need, economies of scale, brand loyalty, licences)."],
        ["Bargaining power of suppliers", "Powerful suppliers can raise prices or reduce quality, e.g. when there are few suppliers or no substitutes for their input."],
        ["Bargaining power of buyers", "Powerful buyers can push prices down and demand better quality, e.g. when they buy in bulk or can switch easily."],
        ["Threat of substitute products", "Products from other industries that meet the same need (e.g. tea vs coffee) limit the prices a firm can charge."],
        ["Rivalry among existing competitors", "Intense competition (price wars, advertising) reduces profits; high when there are many equal competitors and slow growth."],
      ],
      flow: ["New entrants", "Suppliers", "Industry rivalry (centre)", "Buyers", "Substitutes"],
      end: "The weaker the five forces, the more attractive and profitable the industry.",
    },
  },
  {
    id: "strategic-5d", topic: "strategic", marks: 5,
    q: "Explain the levels of strategy and types of corporate-level strategies.",
    a: {
      def: "A strategy is the determination of the **basic long-term goals** of an enterprise and the adoption of **courses of action and allocation of resources** necessary for carrying out these goals (Alfred Chandler). Strategy is made at three levels.",
      points: [
        ["Corporate-level strategy", "Made by top management (board, CEO): decides **which businesses** to be in and how to allocate resources among them."],
        ["Business-level strategy", "Made for each business unit (SBU): decides **how to compete** in a market, e.g. Porter's cost leadership, differentiation, focus."],
        ["Functional-level strategy", "Made by functional heads: marketing, finance, HR and production strategies that support business strategy."],
        ["Stability strategy", "Continue the present business with incremental improvement; used in a stable environment."],
        ["Growth (expansion) strategy", "Grow through **concentration, integration (vertical/horizontal), diversification, mergers, acquisitions, joint ventures**."],
        ["Retrenchment strategy", "Reduce the scope of business: **turnaround, divestment, liquidation**."],
        ["Combination strategy", "A mix of the above in different units at the same time."],
      ],
      end: "All three levels must be aligned so that functional actions support business and corporate goals.",
    },
  },
  {
    id: "strategic-5e", topic: "strategic", marks: 5,
    q: "Explain the BCG matrix.",
    a: {
      def: "The BCG matrix, developed by the **Boston Consulting Group** (Bruce Henderson, 1970), is a portfolio planning tool that classifies a firm's business units on two dimensions: **market growth rate** (y-axis) and **relative market share** (x-axis).",
      table: {
        head: ["Cell", "Growth / share", "Strategy"],
        rows: [
          ["Stars", "High growth, high share", "Invest to keep leadership; later become cash cows"],
          ["Cash cows", "Low growth, high share", "'Milk' the cash to fund stars and question marks"],
          ["Question marks (problem children)", "High growth, low share", "Invest selectively or divest"],
          ["Dogs", "Low growth, low share", "Divest or liquidate"],
        ],
      },
      points: [
        ["Use", "Helps top management decide where to invest, hold, harvest or divest across a portfolio of businesses."],
        ["Advantage", "Simple, visual and easy to understand; links cash flow to strategy."],
        ["Limitation", "Uses only two factors; market share alone does not guarantee profitability, and many units fall in the middle."],
      ],
      end: "The BCG matrix helps balance a portfolio so that cash cows fund the future stars.",
    },
  },
];

const ids = (...x: string[]) => x;

export const pom: SubjectContent = {
  topics,
  questions,
  crash: {
    must: {
      planning: ["planning-5b", "planning-5a"],
      theories: ["theories-5b", "theories-5a"],
      recruitment: ["recruitment-5b", "recruitment-5a"],
      controlling: ["controlling-5a", "controlling-5c"],
      leadership: ["leadership-5a", "leadership-5c"],
      authority: ["authority-5b", "authority-5a"],
      communication: ["communication-5b", "communication-5a"],
      training: ["training-5b", "training-5a"],
      organising: ["organising-5a", "organising-5c"],
      strategic: ["strategic-5a", "strategic-5b"],
    },
  },
  scheme: {
    total: 50,
    time: "As per university schedule",
    rows: [
      { label: "Q1 · Compulsory", calc: "2 marks × 5", marks: 10, note: "Short answers: definition + 2 points" },
      { label: "Q2–Q5 · Descriptive", calc: "5 marks × 8", marks: 40, note: "Each question has 3 parts: answer any 2" },
    ],
  },
  papers: [
    {
      id: "a",
      title: "Model paper · Set A",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids("planning-2a", "theories-2b", "recruitment-2a", "communication-2b", "strategic-2b") },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("planning-5b", "theories-5b", "recruitment-5a") },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("controlling-5a", "leadership-5a", "authority-5a") },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("communication-5a", "training-5b", "organising-5a") },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("strategic-5a", "theories-5a", "communication-5b") },
      ],
    },
    {
      id: "b",
      title: "Model paper · Set B",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids("planning-2d", "theories-2c", "controlling-2a", "leadership-2a", "authority-2c") },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("planning-5a", "theories-5c", "recruitment-5b") },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("controlling-5c", "leadership-5c", "authority-5b") },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("communication-5c", "training-5a", "organising-5c") },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("strategic-5b", "theories-5d", "leadership-5e") },
      ],
    },
    {
      id: "c",
      title: "Model paper · Set C",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids("planning-2c", "theories-2d", "training-2b", "organising-2b", "strategic-2e") },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("planning-5c", "theories-5e", "recruitment-5c") },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("controlling-5d", "leadership-5d", "authority-5d") },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("communication-5d", "training-5d", "organising-5d") },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("strategic-5c", "authority-5c", "strategic-5d") },
      ],
    },
    {
      id: "d",
      title: "Model paper · Set D",
      sections: [
        { label: "Q1", instruction: "Answer all (compulsory)", marks: "2 × 5 = 10", ids: ids("recruitment-2c", "controlling-2e", "communication-2c", "authority-2d", "leadership-2e") },
        { label: "Q2", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("planning-5d", "planning-5e", "recruitment-5d") },
        { label: "Q3", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("controlling-5b", "controlling-5e", "leadership-5b") },
        { label: "Q4", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("training-5c", "organising-5b", "organising-5e") },
        { label: "Q5", instruction: "Answer any two", marks: "5 × 2 = 10", ids: ids("authority-5e", "strategic-5e", "communication-5a") },
      ],
    },
  ],
};
