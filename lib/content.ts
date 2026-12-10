export type Question = {
  id: string;
  subject: "Math" | "Reading and Writing";
  domain: string;
  skill: string;
  difficulty: "Easy" | "Medium" | "Hard";
  prompt: string;
  passage?: string;
  options?: string[];
  answer: string;
  explanation: string;
  hint: string;
  table?: string[][];
  graph?: { xLabel: string; yLabel: string; points: [number, number][] };
  source?: string;
  rights?: string;
};

type DomainMaterial = {
  subject: Question["subject"];
  domain: string;
  items: Omit<Question, "subject" | "domain">[];
};
const subjects = ["Math", "Reading and Writing"] as const;
const domains = [
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry",
  "Information and Ideas",
  "Craft and Structure",
  "Expression of Ideas",
  "Standard English Conventions",
] as const;

const materials: DomainMaterial[] = [
  {
    subject: subjects[0],
    domain: domains[0],
    items: [
      {
        id: "m1-1",
        skill: "Linear equations",
        difficulty: "Easy",
        prompt:
          "A bike rental costs $7 to start and $4 per hour. If the total bill is $31, how many hours was the bike rented?",
        answer: "6",
        explanation:
          "Subtract the $7 starting fee to get $24 in hourly charges. Divide 24 by 4 to find 6 hours.",
        hint: "Separate the fixed fee from the hourly charge.",
      },
      {
        id: "m1-2",
        skill: "Linear functions",
        difficulty: "Easy",
        prompt:
          "A tank holds 42 liters of water and drains steadily at 3 liters per minute. Which expression gives its water volume after t minutes, before the tank empties?",
        options: ["42 − 3t", "3 − 42t", "42t − 3", "42 + 3t"],
        answer: "42 − 3t",
        explanation:
          "At t = 0, the expression must equal 42. Each additional minute removes 3 liters, so subtract 3t.",
        hint: "What is the volume at t = 0, and should it rise or fall?",
      },
      {
        id: "m1-3",
        skill: "Linear inequalities",
        difficulty: "Medium",
        prompt:
          "A club has $190 to spend on a room and snacks. The room costs $58 and each snack box costs $9. What is the greatest number of whole boxes the club can buy?",
        answer: "14",
        explanation:
          "After the room fee, $132 remains. Fourteen boxes cost $126. Fifteen cost $135, which exceeds the remaining budget.",
        hint: "Write 58 + 9b ≤ 190 and account for whole boxes.",
      },
      {
        id: "m1-4",
        skill: "Systems of equations",
        difficulty: "Medium",
        prompt:
          "A print shop sells small posters for $6 and large posters for $10. An order of 18 posters brings in $148. How many are large?",
        answer: "10",
        explanation:
          "If all 18 were small, revenue would be $108. A large poster adds $4 compared with a small one. The $40 difference accounts for 10 large posters.",
        hint: "Compare the order with one consisting entirely of small posters.",
      },
      {
        id: "m1-5",
        skill: "Equivalent equations",
        difficulty: "Hard",
        prompt:
          "For which value of k is the equation 4(kx − 3) = 20x − 12 true for every real x?",
        answer: "5",
        explanation:
          "Expanding gives 4kx − 12 = 20x − 12. The constant terms match. Matching the x coefficients requires 4k = 20, so k = 5.",
        hint: "Compare coefficients after distributing.",
      },
      {
        id: "m1-6",
        skill: "Linear models",
        difficulty: "Hard",
        prompt:
          "The projected cost of a run of 80 notebooks is $352. A run of 140 costs $532. Under the same linear cost model, what is the fixed cost in dollars?",
        answer: "112",
        explanation:
          "The extra 60 notebooks cost $180, so the variable cost is $3 per notebook. Subtract 80 × 3 from $352 to obtain the fixed cost of $112.",
        hint: "First find the slope from the change in cost.",
      },
    ],
  },
  {
    subject: subjects[0],
    domain: domains[1],
    items: [
      {
        id: "m2-1",
        skill: "Quadratic equations",
        difficulty: "Easy",
        prompt: "What is the larger solution of x² − 9x + 20 = 0?",
        answer: "5",
        explanation:
          "Factor the quadratic as (x − 4)(x − 5). Either factor may be zero, so the solutions are 4 and 5.",
        hint: "Find two numbers with product 20 and sum 9.",
      },
      {
        id: "m2-2",
        skill: "Exponential functions",
        difficulty: "Easy",
        prompt:
          "A culture starts with 80 cells and doubles every four hours. How many cells does the model predict after twelve hours?",
        answer: "640",
        explanation:
          "Twelve hours contains three doubling periods. Multiply the starting count by 2 three times to get 80 × 8 = 640.",
        hint: "Count the number of doubling periods first.",
      },
      {
        id: "m2-3",
        skill: "Polynomial expressions",
        difficulty: "Medium",
        prompt:
          "When (2x − 3)(x + 5) is expanded, what is the coefficient of x?",
        answer: "7",
        explanation:
          "The linear terms are 10x and −3x. Their sum is 7x, so the coefficient is 7.",
        hint: "Collect just the products containing one power of x.",
      },
      {
        id: "m2-4",
        skill: "Radicals",
        difficulty: "Medium",
        prompt: "If √(3x + 1) = 7, what is x?",
        answer: "16",
        explanation:
          "Squaring both sides gives 3x + 1 = 49, so 3x = 48 and x = 16. Checking the original gives √49 = 7.",
        hint: "Square both sides and check the resulting value.",
      },
      {
        id: "m2-5",
        skill: "Rational expressions",
        difficulty: "Hard",
        prompt:
          "For x ≠ 4, which expression is equivalent to (x² − 2x − 8)/(x − 4)?",
        options: ["x + 2", "x − 2", "x + 4", "x − 4"],
        answer: "x + 2",
        explanation:
          "Factor the numerator as (x − 4)(x + 2). The restriction lets you divide by x − 4, leaving x + 2.",
        hint: "Find the factor shared by the numerator and denominator.",
      },
      {
        id: "m2-6",
        skill: "Nonlinear equations",
        difficulty: "Hard",
        prompt:
          "The line y = x + b meets the parabola y = x² − 3x + 7 at exactly one point. What is b?",
        answer: "3",
        explanation:
          "Equating the expressions gives x² − 4x + 7 − b = 0. A single intersection requires a zero discriminant. Solving 16 − 4(7 − b) = 0 gives b = 3.",
        hint: "A repeated root corresponds to exactly one intersection.",
      },
    ],
  },
  {
    subject: subjects[0],
    domain: domains[2],
    items: [
      {
        id: "m3-1",
        skill: "Ratios and proportions",
        difficulty: "Easy",
        prompt:
          "Blue and green tiles are installed in the ratio 5 to 3. A wall contains 72 tiles in all. How many are green?",
        answer: "27",
        explanation:
          "There are 8 parts total, so each part contains 72 ÷ 8 = 9 tiles. Three green parts contain 27 tiles.",
        hint: "Work out what one ratio part represents.",
      },
      {
        id: "m3-2",
        skill: "Probability",
        difficulty: "Easy",
        prompt:
          "A bag contains 5 smooth stones and 7 rough stones. One stone is chosen at random, each equally likely. What is the probability it is smooth?",
        options: ["5/12", "5/7", "7/12", "7/5"],
        answer: "5/12",
        explanation:
          "All 12 stones are possible outcomes. Five are smooth, so divide 5 favorable outcomes by 12 total outcomes.",
        hint: "Use all stones in the denominator.",
      },
      {
        id: "m3-3",
        skill: "Statistics",
        difficulty: "Medium",
        prompt:
          "A sensor recorded the readings 12, 14, 14, 16, and 19. One more reading raises the mean of all six to 16. What is the new reading?",
        answer: "21",
        explanation:
          "A mean of 16 across six readings requires a sum of 96. The five existing readings sum to 75, leaving 21 for the sixth.",
        hint: "Use the total required by the new mean.",
      },
      {
        id: "m3-4",
        skill: "Tables and graphs",
        difficulty: "Medium",
        prompt:
          "The table gives the number of seeds planted and the number that sprouted. Which tray had the greatest proportion sprout?",
        options: ["Tray A", "Tray B", "Tray C", "Tray D"],
        answer: "Tray B",
        explanation:
          "Divide sprouts by seeds in each row. The proportions are 0.70, 0.85, 0.80, and 0.75. Tray B has the highest proportion.",
        hint: "Compare rates using the number planted in each tray.",
        table: [
          ["Tray", "Seeds", "Sprouts"],
          ["A", "20", "14"],
          ["B", "40", "34"],
          ["C", "30", "24"],
          ["D", "60", "45"],
        ],
      },
      {
        id: "m3-5",
        skill: "Percentages",
        difficulty: "Hard",
        prompt:
          "A bookstore raises a price by 25% and then discounts the new price by 20%. A shopper pays $36 after both changes. What was the original price in dollars?",
        answer: "36",
        explanation:
          "The two multipliers are 1.25 and 0.80. Their product equals 1, so the final and original prices are equal.",
        hint: "A discount applies to the increased price.",
      },
      {
        id: "m3-6",
        skill: "Data interpretation",
        difficulty: "Hard",
        prompt:
          "A researcher randomly samples 80 riders from everyone who used one train line on Monday morning. Which population is best supported for generalizing the survey results?",
        options: [
          "All riders of that line on Monday morning",
          "Everyone in the city",
          "All passengers on every line that week",
          "All residents who commute on Mondays",
        ],
        answer: "All riders of that line on Monday morning",
        explanation:
          "Random selection supports inference to the population sampled. Riders on other lines, at other times, and residents outside the sampling list had no chance to be selected.",
        hint: "Identify who had a chance of selection.",
      },
    ],
  },
  {
    subject: subjects[0],
    domain: domains[3],
    items: [
      {
        id: "m4-1",
        skill: "Lines and angles",
        difficulty: "Easy",
        prompt:
          "Two adjacent angles form a straight line. One angle measures 68°. What is the other measure in degrees?",
        answer: "112",
        explanation:
          "Angles on a straight line sum to 180°. Subtract 68° from 180° to obtain 112°.",
        hint: "Use the angle measure of a straight line.",
      },
      {
        id: "m4-2",
        skill: "Area and volume",
        difficulty: "Easy",
        prompt:
          "A rectangular storage bin has internal dimensions of 8 cm, 5 cm, and 6 cm. What is its capacity in cubic centimeters?",
        answer: "240",
        explanation:
          "Rectangular prism volume equals length times width times height. Multiplying 8 × 5 × 6 gives 240 cubic centimeters.",
        hint: "Find the base area, then multiply by height.",
      },
      {
        id: "m4-3",
        skill: "Circles",
        difficulty: "Medium",
        prompt:
          "A circle has circumference 18π centimeters. What is its area in square centimeters?",
        options: ["81π", "18π", "36π", "324π"],
        answer: "81π",
        explanation: "Set 2πr = 18π to find r = 9. Then A = πr² = 81π.",
        hint: "Find the radius from the circumference.",
      },
      {
        id: "m4-4",
        skill: "Coordinate geometry",
        difficulty: "Medium",
        prompt:
          "A segment has endpoints (−2, 3) and (4, 11). What is its length?",
        answer: "10",
        explanation:
          "The horizontal and vertical changes are 6 and 8. The distance is √(6² + 8²) = √100 = 10.",
        hint: "Treat the segment as a right triangle’s hypotenuse.",
      },
      {
        id: "m4-5",
        skill: "Trigonometric functions",
        difficulty: "Hard",
        prompt:
          "In right triangle ABC, angle C is 90°. If sin A = 5/13 and AB = 39, what is the length of AC?",
        answer: "36",
        explanation:
          "AB is the hypotenuse. The side opposite A is BC = 39 × 5/13 = 15. Then AC² = 39² − 15² = 1296, giving AC = 36.",
        hint: "Identify which side is opposite A and which side the question asks for.",
      },
      {
        id: "m4-6",
        skill: "Similar triangles",
        difficulty: "Hard",
        prompt:
          "Two similar triangles have areas 50 and 98 square units. A side in the smaller triangle has length 15. What is the corresponding length in the larger triangle?",
        answer: "21",
        explanation:
          "The larger-to-smaller area ratio is 98/50 = 49/25. Taking the square root gives side ratio 7/5. Multiplying 15 by 7/5 gives 21.",
        hint: "Areas scale with the square of the length factor.",
      },
    ],
  },
  {
    subject: subjects[1],
    domain: domains[4],
    items: [
      {
        id: "rw1-1",
        skill: "Central ideas",
        difficulty: "Easy",
        passage:
          "A repair café once offered only electrical repairs. After several visitors brought torn jackets, volunteers added a sewing table. Now the café uses a monthly suggestion card to decide which repair skills to offer next.",
        prompt: "Which statement best expresses the main idea?",
        options: [
          "The café uses visitors’ needs to shape its services.",
          "Electrical repairs require more training than sewing.",
          "Most visitors come to the café with jackets.",
          "The café recently stopped repairing appliances.",
        ],
        answer: "The café uses visitors’ needs to shape its services.",
        explanation:
          "Both the sewing table and the suggestion card show that the café responds to what visitors need. The passage never says that electrical repairs ended.",
        hint: "Look for one idea that explains both changes at the café.",
      },
      {
        id: "rw1-2",
        skill: "Supporting evidence",
        difficulty: "Easy",
        passage:
          "A student proposes that a neighborhood library's new return box makes returning books outside opening hours easier.",
        prompt: "Which finding most directly supports the student's proposal?",
        options: [
          "The library ordered stronger shelves.",
          "Many books in the box were deposited after closing, according to time stamps.",
          "The box and front door are the same color.",
          "The library added new novels last spring.",
        ],
        answer:
          "Many books in the box were deposited after closing, according to time stamps.",
        explanation:
          "Time stamps connect actual use of the box to hours when the library is closed. Shelf strength and book purchases provide no evidence about access after hours.",
        hint: "Look for evidence of when people actually used the box.",
      },
      {
        id: "rw1-3",
        skill: "Inferences",
        difficulty: "Medium",
        passage:
          "At a rehearsal, Amira could play each difficult measure alone. She repeatedly paused when moving from one measure to the next. She began practicing the last few notes of each measure together with the first few notes of the following measure.",
        prompt:
          "What can reasonably be inferred about Amira’s new practice routine?",
        options: [
          "It increases the length of each measure.",
          "It replaces the performance with a shorter piece.",
          "It targets transitions that isolated practice overlooked.",
          "It shows she had forgotten every difficult measure.",
        ],
        answer: "It targets transitions that isolated practice overlooked.",
        explanation:
          "Her errors arose between measures. Practicing notes on both sides of each boundary directly addresses that difficulty.",
        hint: "Identify where the pauses occurred.",
      },
      {
        id: "rw1-4",
        skill: "Text and data interpretation",
        difficulty: "Medium",
        passage:
          "Volunteers counted visitors to two museum rooms over three afternoons. The same counting method was used each day.",
        prompt: "Which claim agrees with the counts in the table?",
        options: [
          "The map room drew more visitors than the textile room every day.",
          "Textile room visits increased on both successive days.",
          "The two rooms had identical totals.",
          "Map room visits peaked on Wednesday.",
        ],
        answer: "Textile room visits increased on both successive days.",
        explanation:
          "Textile room visits rose from 18 to 22 to 26. Map room visits peaked on Tuesday, and their total was 70 compared with 66 for textiles.",
        hint: "Read the textile row in time order.",
        table: [
          ["Room", "Monday", "Tuesday", "Wednesday"],
          ["Map", "24", "26", "20"],
          ["Textile", "18", "22", "26"],
        ],
      },
      {
        id: "rw1-5",
        skill: "Supporting evidence",
        difficulty: "Hard",
        passage:
          "A craft historian argues that a set of baskets was woven for measuring grain, rather than simply for carrying it. The baskets vary in decoration, and each has two handles.",
        prompt:
          "Which additional finding would most strongly support the historian’s specific claim?",
        options: [
          "The handles fit comfortably in one hand.",
          "Several baskets have the same decorative border.",
          "Their internal capacities closely match units in local grain-sale records.",
          "The fibers grow in fields near grain farms.",
        ],
        answer:
          "Their internal capacities closely match units in local grain-sale records.",
        explanation:
          "A capacity that matches documented trade units supports standardized measurement. Handles and local fibers are compatible with either carrying or measuring.",
        hint: "Choose evidence that distinguishes the two proposed uses.",
      },
      {
        id: "rw1-6",
        skill: "Inferences",
        difficulty: "Hard",
        passage:
          "In a trial, seedlings under a translucent shelter grew taller than uncovered seedlings. The shelter both reduced light and kept the soil moist longer. The researchers conclude only that the sheltered conditions affected growth.",
        prompt: "Why is the researchers’ limited conclusion justified?",
        options: [
          "The plants received two changes together, so their separate effects are unclear.",
          "Seedling height cannot be measured reliably outdoors.",
          "The researchers found that moisture had no effect.",
          "Any difference in sunlight prevents observing growth.",
        ],
        answer:
          "The plants received two changes together, so their separate effects are unclear.",
        explanation:
          "Both light and moisture changed with shelter use. Without separating those variables, the observed difference cannot be assigned to one of them alone.",
        hint: "Ask which factors changed at the same time.",
      },
    ],
  },
  {
    subject: subjects[1],
    domain: domains[5],
    items: [
      {
        id: "rw2-1",
        skill: "Words in context",
        difficulty: "Easy",
        passage:
          "After a week of rain, the afternoon’s clear sky gave the field crew a brief window in which to finish painting the signs.",
        prompt: "As used in the passage, “window” most nearly means",
        options: ["frame.", "reflection.", "opportunity.", "shelter."],
        answer: "opportunity.",
        explanation:
          "The crew can paint during a short interval of favorable weather. “Opportunity” captures this figurative meaning.",
        hint: "Consider what the clear sky lets the crew do.",
      },
      {
        id: "rw2-2",
        skill: "Text structure and purpose",
        difficulty: "Easy",
        passage:
          "A paper map cannot update itself during a hike. Yet when a phone loses power, the map still shows the path and nearby streams.",
        prompt: "What does the second sentence do?",
        options: [
          "It describes how to charge a phone.",
          "It identifies a strength that balances a limitation.",
          "It rejects the use of maps outdoors.",
          "It defines the word map.",
        ],
        answer: "It identifies a strength that balances a limitation.",
        explanation:
          "The first sentence describes a drawback. The second introduces a situation in which the paper map is still useful.",
        hint: "Notice the shift signaled by “Yet.”",
      },
      {
        id: "rw2-3",
        skill: "Words in context",
        difficulty: "Medium",
        passage:
          "Instead of removing the old beams, the builder chose to retain them as visible reminders of the workshop’s former use.",
        prompt: "Which word best replaces “retain” here?",
        options: ["measure", "preserve", "imitate", "obtain"],
        answer: "preserve",
        explanation:
          "The builder leaves the existing beams in place. “Preserve” conveys that choice and fits the contrast with removing them.",
        hint: "Use the contrast with the opening phrase.",
      },
      {
        id: "rw2-4",
        skill: "Cross-text connections",
        difficulty: "Medium",
        passage:
          "Text 1: A botanist favors keeping garden signs short so visitors can read them while walking. Text 2: A designer also values short labels but proposes adding a link to longer descriptions for interested visitors.",
        prompt: "How would the designer most likely respond to the botanist?",
        options: [
          "By disputing that visitors read any signs",
          "By arguing that every label needs a printed essay",
          "By proposing that labels contain only links",
          "By agreeing on brevity and adding an optional way to learn more",
        ],
        answer:
          "By agreeing on brevity and adding an optional way to learn more",
        explanation:
          "Both texts support short labels. The designer builds on that shared view by offering extra material through a link.",
        hint: "Separate what the authors share from what Text 2 adds.",
      },
      {
        id: "rw2-5",
        skill: "Text structure and purpose",
        difficulty: "Hard",
        passage:
          "A city archive’s catalog lists few early photographs of the riverside district. One might conclude that photographers rarely visited it. Yet a recent donation includes dozens of riverside photographs that families kept privately for decades.",
        prompt: "Why does the author mention the recent donation?",
        options: [
          "To show that the archive had already cataloged every photograph",
          "To establish when photography first reached the district",
          "To challenge an inference based only on the archive’s earlier holdings",
          "To suggest that families preferred pictures of other districts",
        ],
        answer:
          "To challenge an inference based only on the archive’s earlier holdings",
        explanation:
          "The catalog was incomplete because relevant photographs existed in private hands. The donation weakens the inference that few photographs were taken.",
        hint: "Distinguish photographs taken from photographs cataloged.",
      },
      {
        id: "rw2-6",
        skill: "Cross-text connections",
        difficulty: "Hard",
        passage:
          "Text 1: A designer argues that sorting an exhibition by material helps visitors compare how artists handle the same substance. Text 2: A curator groups the same works by year so visitors can trace changes in the artists’ methods over their careers.",
        prompt: "Which statement describes the relationship between the texts?",
        options: [
          "Both authors seek to establish which material lasts longest.",
          "Each author chooses an organizing principle suited to a different learning goal.",
          "The curator disproves the designer’s claim about comparing substances.",
          "Both authors argue for displaying only works in one material.",
        ],
        answer:
          "Each author chooses an organizing principle suited to a different learning goal.",
        explanation:
          "Material groups support comparison across works using the same substance. Chronological groups emphasize change over time. Text 2 describes a different goal without refuting the first.",
        hint: "Identify what visitors are meant to notice in each arrangement.",
      },
    ],
  },
  {
    subject: subjects[1],
    domain: domains[6],
    items: [
      {
        id: "rw3-1",
        skill: "Transitions",
        difficulty: "Easy",
        passage:
          "The old greenhouse admitted plenty of daylight. _____, several cracked panes let cold air reach the seedlings.",
        prompt: "Which transition best completes the text?",
        options: ["Similarly", "For instance", "Therefore", "However"],
        answer: "However",
        explanation:
          "The ample daylight is a benefit, while the cold air is a drawback. “However” signals this contrast.",
        hint: "Decide whether the second sentence adds another benefit or a drawback.",
      },
      {
        id: "rw3-2",
        skill: "Rhetorical synthesis",
        difficulty: "Easy",
        passage:
          "Notes: The Alder Trail is 3 kilometers long. The Birch Trail is 8 kilometers long. Both trails begin at Mill Gate.",
        prompt:
          "Which sentence uses the notes to emphasize what the trails share?",
        options: [
          "Both the Alder Trail and the Birch Trail begin at Mill Gate.",
          "The Alder Trail is 5 kilometers shorter than the Birch Trail.",
          "The Birch Trail covers 8 kilometers.",
          "One trail is 3 kilometers long.",
        ],
        answer: "Both the Alder Trail and the Birch Trail begin at Mill Gate.",
        explanation:
          "The starting point applies to both trails. The other choices provide lengths or a difference between them.",
        hint: "Look for a detail that applies equally to both trails.",
      },
      {
        id: "rw3-3",
        skill: "Transitions",
        difficulty: "Medium",
        passage:
          "The pottery class had only one kiln. _____, students scheduled their firings in separate time slots.",
        prompt: "Which transition best links these ideas?",
        options: ["Nevertheless", "Consequently", "For example", "Likewise"],
        answer: "Consequently",
        explanation:
          "A single kiln limits simultaneous use. Separate time slots are a result of that limitation, so “Consequently” fits.",
        hint: "Determine whether the schedule is a cause or a result.",
      },
      {
        id: "rw3-4",
        skill: "Rhetorical synthesis",
        difficulty: "Medium",
        passage:
          "Notes: Weaver Mara uses smooth cotton for the center of a mat. She uses coarse jute for its border. The fibers’ different textures make the border easier to locate by touch.",
        prompt: "Which sentence best explains the purpose of using two fibers?",
        options: [
          "Mara makes woven mats from fibers.",
          "Mara places cotton in the center and jute around it.",
          "Mara uses contrasting fibers so a person can feel where the mat’s border begins.",
          "Some fibers in Mara’s mats are coarse.",
        ],
        answer:
          "Mara uses contrasting fibers so a person can feel where the mat’s border begins.",
        explanation:
          "Only this choice links the material contrast to its purpose, tactile identification of the border. A list of materials alone does not explain why they were chosen.",
        hint: "The requested goal asks why, not merely what.",
      },
      {
        id: "rw3-5",
        skill: "Transitions",
        difficulty: "Hard",
        passage:
          "The studio tests each glaze on a small tile before using it on a vase. _____, when a new blue mixture turned gray in the kiln, the test kept an entire batch of vases from receiving the unwanted finish.",
        prompt:
          "Which transition most precisely introduces the second sentence?",
        options: ["Conversely", "Meanwhile", "Instead", "For instance"],
        answer: "For instance",
        explanation:
          "The blue mixture is one concrete case illustrating why the studio tests glazes. It does not replace or contradict the procedure.",
        hint: "Decide how specific the second sentence is compared with the first.",
      },
      {
        id: "rw3-6",
        skill: "Rhetorical synthesis",
        difficulty: "Hard",
        passage:
          "Notes: Team A counted birds by listening from fixed points. Team B walked a route and recorded birds it saw. Team A detected more birds. The teams surveyed different habitats.",
        prompt:
          "Which sentence accurately states a limitation on comparing the teams’ results?",
        options: [
          "Listening always detects more birds than watching.",
          "Different habitats prevent the larger count alone from establishing that listening was more effective.",
          "Both teams missed all birds that moved between habitats.",
          "Walking caused Team B to see fewer birds in every habitat.",
        ],
        answer:
          "Different habitats prevent the larger count alone from establishing that listening was more effective.",
        explanation:
          "Method and habitat both differed, so the counts cannot isolate the effect of the method. The other choices claim outcomes the notes do not establish.",
        hint: "Consider what differed besides the counting method.",
      },
    ],
  },
  {
    subject: subjects[1],
    domain: domains[7],
    items: [
      {
        id: "rw4-1",
        skill: "Subject-verb agreement",
        difficulty: "Easy",
        passage:
          "The collection of hand-painted tiles _____ on the upper shelf.",
        prompt:
          "Which choice completes the text according to Standard English conventions?",
        options: ["belong", "have belonged", "belongs", "are belonging"],
        answer: "belongs",
        explanation:
          "The subject is the singular noun “collection.” The phrase “of hand-painted tiles” describes it, so the singular verb “belongs” agrees.",
        hint: "Remove the phrase beginning with “of.”",
      },
      {
        id: "rw4-2",
        skill: "Verb tense",
        difficulty: "Easy",
        passage:
          "Last spring, the design team _____ three models before selecting one for the exhibit.",
        prompt: "Which choice correctly completes the sentence?",
        options: ["builds", "will build", "is building", "built"],
        answer: "built",
        explanation:
          "“Last spring” places the completed action in the past. The simple past of “build” is “built.”",
        hint: "Find the expression that locates the action in time.",
      },
      {
        id: "rw4-3",
        skill: "Punctuation",
        difficulty: "Medium",
        passage:
          "The display features three _____ a compass, a lantern, and a folding ruler.",
        prompt:
          "Which choice completes the text according to Standard English conventions?",
        options: ["tools:", "tools, including:", "tools;", "tools"],
        answer: "tools:",
        explanation:
          "“The display features three tools” is a complete clause. A colon can introduce a list that identifies those tools. “Including” would leave the phrase before a colon incomplete.",
        hint: "Read the words before the proposed list punctuation as a standalone sentence.",
      },
      {
        id: "rw4-4",
        skill: "Pronouns",
        difficulty: "Medium",
        passage:
          "Each of the two notebooks has a pocket inside _____ back cover.",
        prompt: "Which choice correctly completes the sentence?",
        options: ["their", "its", "it’s", "they’re"],
        answer: "its",
        explanation:
          "“Each” treats the notebooks individually. The singular possessive “its” identifies the cover belonging to each notebook. “It’s” means “it is” or “it has.”",
        hint: "Choose a possessive that agrees with “each.”",
      },
      {
        id: "rw4-5",
        skill: "Sentence structure",
        difficulty: "Hard",
        passage: "After examining the worn hinges, _____.",
        prompt:
          "Which choice completes the text with a logically placed modifier?",
        options: [
          "the gate’s age became clear to the builder",
          "a repair plan for the gate was written",
          "the builder proposed replacing only the upper hinge",
          "the upper hinge seemed ready for replacement",
        ],
        answer: "the builder proposed replacing only the upper hinge",
        explanation:
          "The opening phrase describes someone who examined the hinges. Placing “the builder” immediately after it supplies that person as the subject.",
        hint: "Who performed the examination?",
      },
      {
        id: "rw4-6",
        skill: "Grammar",
        difficulty: "Hard",
        passage:
          "The glass pieces varied in color, _____ they fit together precisely because each had been cut from the same template.",
        prompt:
          "Which choice completes the text according to Standard English conventions?",
        options: ["but", "however", "even so", "despite"],
        answer: "but",
        explanation:
          "Each side of the blank can stand alone. A comma and the coordinating conjunction “but” join the clauses and signal contrast. “However” and “even so” cannot join independent clauses with just a comma, and “despite” requires a noun phrase.",
        hint: "Choose a coordinating conjunction that signals contrast.",
      },
    ],
  },
];

const additionalMaterials: DomainMaterial[] = [
  {
    subject: subjects[0],
    domain: domains[0],
    items: [
      {
        id: "m1-practice-1",
        skill: "Linear equations",
        difficulty: "Medium",
        prompt:
          "The sum of three consecutive integers is 123. What is twice the smallest of the three?",
        options: ["78", "82", "84", "80"],
        answer: "80",
        explanation:
          "The middle of three consecutive integers equals their average, 123/3 = 41. The smallest is 40, and twice 40 is 80.",
        hint: "Express the integers as n − 1, n, and n + 1.",
      },
      {
        id: "m1-practice-2",
        skill: "Linear functions",
        difficulty: "Hard",
        prompt:
          "For a linear function f, the average of f(1) and f(9) is 17, and f(7) = 23. What is f(0)?",
        options: ["8", "14", "2", "3"],
        answer: "2",
        explanation:
          "Linearity gives f(5) = 17 because 5 is the midpoint of 1 and 9. From x = 5 to x = 7 the slope is (23 − 17)/2 = 3. Then f(0) = 17 − 5 × 3 = 2.",
        hint: "For a line, the output at the midpoint equals the average endpoint output.",
      },
      {
        id: "m1-practice-3",
        skill: "Linear inequalities",
        difficulty: "Hard",
        prompt:
          "A workshop rents a printer for $34 per day plus $0.12 per page. Another printer costs $16 per day plus $0.20 per page. What is the smallest whole number of pages at which the first printer costs strictly less for one day?",
        options: ["150", "226", "225", "224"],
        answer: "226",
        explanation:
          "For the first plan to cost less, 34 + 0.12p < 16 + 0.20p. Thus 18 < 0.08p and p > 225. The first whole number satisfying this is 226.",
        hint: "Keep the inequality strict because equal prices do not qualify.",
      },
      {
        id: "m1-practice-4",
        skill: "Systems of equations",
        difficulty: "Easy",
        prompt:
          "Two numbers sum to 19. One of them is 7. Which pair of equations represents these facts, with the first number called x?",
        options: [
          "x + y = 19 and x = 7",
          "x − y = 19 and x = 7",
          "xy = 19 and x = 7",
          "x + y = 7 and x = 19",
        ],
        answer: "x + y = 19 and x = 7",
        explanation:
          "Sum means addition, so x + y = 19. Naming the known first number x gives x = 7.",
        hint: "Translate “sum” and the known value separately.",
      },
      {
        id: "m1-practice-5",
        skill: "Equivalent equations",
        difficulty: "Easy",
        prompt: "Which equation is equivalent to x + 6 = 14?",
        options: ["x = 14 + 6", "x = 14/6", "x = 6 − 14", "x = 14 − 6"],
        answer: "x = 14 − 6",
        explanation:
          "Subtract 6 from both sides to preserve equality. The left side simplifies to x, and the right side becomes 14 − 6.",
        hint: "Undo the addition of 6 on both sides.",
      },
      {
        id: "m1-practice-6",
        skill: "Equivalent equations",
        difficulty: "Medium",
        prompt: "Which expression must equal 3(2x − 5) + 4 for every real x?",
        options: ["6x − 19", "5x − 11", "6x − 11", "6x − 1"],
        answer: "6x − 11",
        explanation:
          "Distribute 3 to obtain 6x − 15, then add 4. The constant term becomes −11.",
        hint: "Distribute to both terms in parentheses.",
      },
      {
        id: "m1-7",
        skill: "Linear equations",
        difficulty: "Easy",
        prompt:
          "A science club divides a 96-centimeter ribbon into two pieces. The longer piece is 18 centimeters longer than the other. How long, in centimeters, is the shorter piece?",
        answer: "39",
        explanation:
          "Remove the extra 18 centimeters, leaving 78 centimeters for two equal shares. Each share is 39 centimeters.",
        hint: "Express both lengths in terms of the shorter one.",
      },
      {
        id: "m1-8",
        skill: "Linear models",
        difficulty: "Easy",
        prompt:
          "The temperature falls from 22°C to 10°C in 3 hours at a constant rate. By how many degrees Celsius does it fall each hour?",
        answer: "4",
        explanation:
          "The total drop is 22 − 10 = 12 degrees. Divide by 3 hours for a drop of 4 degrees per hour.",
        hint: "Use the change in temperature, not the final reading.",
      },
      {
        id: "m1-9",
        skill: "Linear functions",
        difficulty: "Easy",
        prompt:
          "For a machine's first ten minutes of operation, its total output is f(t) = 9t + 4 pieces. How many pieces has it produced by t = 7?",
        answer: "67",
        explanation:
          "Substitute 7 for t in the given model. Compute 9 × 7 + 4 = 67.",
        hint: "Replace the variable with the specified input.",
      },
      {
        id: "m1-10",
        skill: "Linear inequalities",
        difficulty: "Easy",
        prompt:
          "A driver has driven 85 kilometers of a planned journey of at least 140 kilometers. What is the minimum number of additional kilometers needed?",
        answer: "55",
        explanation:
          "Write 85 + d ≥ 140. Subtract 85 from each side, giving d ≥ 55.",
        hint: "Find the remaining gap to the stated minimum.",
      },
      {
        id: "m1-11",
        skill: "Systems of equations",
        difficulty: "Medium",
        prompt:
          "Each adult ticket costs $12 and each youth ticket costs $7. A family buys five tickets for $50. How many youth tickets does it buy?",
        answer: "2",
        explanation:
          "Five adult tickets would cost $60. Each youth ticket replaces an adult ticket and saves $5. The $10 difference corresponds to two youth tickets.",
        hint: "Start with the cost if all five tickets were adult tickets.",
      },
      {
        id: "m1-12",
        skill: "Linear functions",
        difficulty: "Medium",
        prompt: "Which line is parallel to 3x − 2y = 8?",
        options: [
          "y = −1.5x + 1",
          "y = (2/3)x + 1",
          "y = −(2/3)x + 1",
          "y = 1.5x + 1",
        ],
        answer: "y = 1.5x + 1",
        explanation:
          "Isolate y to obtain y = 1.5x − 4. A parallel line has the same slope, 1.5, and can have a different intercept.",
        hint: "Rewrite the given equation in slope-intercept form.",
      },
      {
        id: "m1-13",
        skill: "Linear models",
        difficulty: "Medium",
        prompt:
          "A college budget includes a fixed fee and a per-credit fee. Taking 4 credits costs $760, and each additional credit costs $140. What is the fixed fee in dollars?",
        answer: "200",
        explanation:
          "Four credits contribute 4 × $140 = $560. Subtract that from $760 to isolate the $200 fixed fee.",
        hint: "Remove the part that varies with the number of credits.",
      },
      {
        id: "m1-14",
        skill: "Linear inequalities",
        difficulty: "Medium",
        prompt: "If 20 − 3x ≤ 5, which inequality describes the solution?",
        options: ["x ≤ −5", "x ≥ 5", "x ≤ 5", "x ≥ −5"],
        answer: "x ≥ 5",
        explanation:
          "Subtracting 20 gives −3x ≤ −15. Dividing by −3 reverses the inequality, yielding x ≥ 5.",
        hint: "Dividing by a negative changes the direction of an inequality.",
      },
      {
        id: "m1-15",
        skill: "Linear equations",
        difficulty: "Hard",
        prompt:
          "The equation 2(x − p) + 3 = 5x − 6 has solution x = 1. What is the value of p?",
        answer: "3",
        explanation:
          "Set x = 1 to get 2 − 2p + 3 = −1. Thus −2p = −6 and p = 3.",
        hint: "A stated solution must satisfy the equation.",
      },
      {
        id: "m1-16",
        skill: "Systems of equations",
        difficulty: "Hard",
        prompt:
          "For what value of a do the equations 2x + 5y = 7 and ax + 15y = 18 describe parallel distinct lines?",
        answer: "6",
        explanation:
          "Triple the first equation to get 6x + 15y = 21. Parallel distinct lines need proportional coefficients and incompatible constants. Matching the x-coefficient gives a = 6.",
        hint: "Make the y-coefficients match before comparing equations.",
      },
      {
        id: "m1-17",
        skill: "Linear models",
        difficulty: "Hard",
        prompt:
          "Two delivery vans leave the same depot along the same road. Van A travels 48 km/h. Van B leaves 30 minutes later at 60 km/h. How many hours after B starts does it catch A?",
        answer: "2",
        explanation:
          "Van A's head start is 48 × 0.5 = 24 kilometers. Van B gains 60 − 48 = 12 kilometers per hour, so closing the gap takes 2 hours.",
        hint: "Measure the head start and the rate at which the gap closes.",
      },
    ],
  },
  {
    subject: subjects[0],
    domain: domains[1],
    items: [
      {
        id: "m2-practice-1",
        skill: "Rational expressions",
        difficulty: "Easy",
        prompt: "If x is nonzero, which expression is equivalent to 8x/(2x)?",
        options: ["4x", "6", "4/x", "4"],
        answer: "4",
        explanation:
          "Divide numerator and denominator by x, which is allowed because x ≠ 0. The remaining fraction is 8/2 = 4.",
        hint: "A common nonzero factor can be divided out.",
      },
      {
        id: "m2-practice-2",
        skill: "Radicals",
        difficulty: "Easy",
        prompt: "Which number equals the principal square root of 144?",
        options: ["72", "24", "12", "−12"],
        answer: "12",
        explanation:
          "Both 12 and −12 square to 144, but a principal square root is defined to be nonnegative. Therefore the answer is 12.",
        hint: "Consider the sign convention for the radical symbol.",
      },
      {
        id: "m2-practice-3",
        skill: "Nonlinear equations",
        difficulty: "Easy",
        prompt:
          "A point on the graph y = x² + 1 has x-coordinate 3. What is its y-coordinate?",
        options: ["6", "10", "7", "16"],
        answer: "10",
        explanation:
          "Substitute x = 3. Squaring gives 9, and adding 1 gives y = 10.",
        hint: "Apply the exponent before adding 1.",
      },
      {
        id: "m2-practice-4",
        skill: "Nonlinear equations",
        difficulty: "Medium",
        prompt:
          "In the coordinate plane, the graphs y = x² and y = 2x meet at the origin and one other point. What is the y-coordinate of that other point?",
        options: ["4", "0", "2", "8"],
        answer: "4",
        explanation:
          "Equating outputs gives x² − 2x = x(x − 2) = 0. The nonzero solution is x = 2, and its y-coordinate is 2² = 4.",
        hint: "Find x at the intersection, then convert it to y.",
      },
      {
        id: "m2-7",
        skill: "Polynomial expressions",
        difficulty: "Easy",
        prompt: "Which expression is equivalent to 4x² + 3x − 2x² + 5x?",
        options: ["2x² + 2x", "2x² + 8x", "10x²", "6x² + 2x"],
        answer: "2x² + 8x",
        explanation:
          "Collect the squared terms to get 2x². Collect the linear terms to get 8x. Different powers cannot combine.",
        hint: "Group terms by their exponent.",
      },
      {
        id: "m2-8",
        skill: "Exponential functions",
        difficulty: "Easy",
        prompt:
          "The value of a device after t years is modeled by 700(0.85)ᵗ dollars. What percentage of its value does it lose each year?",
        answer: "15",
        explanation:
          "A yearly factor of 0.85 retains 85% of the preceding year's value. The loss is 100% − 85% = 15%.",
        hint: "Distinguish the percentage retained from the percentage lost.",
      },
      {
        id: "m2-9",
        skill: "Quadratic equations",
        difficulty: "Easy",
        prompt:
          "A square tile has area 169 square centimeters. What is its side length in centimeters?",
        answer: "13",
        explanation:
          "The area of a square is s². Choose the positive square root of 169, since a length is positive.",
        hint: "Find the positive number whose square is 169.",
      },
      {
        id: "m2-10",
        skill: "Quadratic equations",
        difficulty: "Medium",
        prompt:
          "A ball’s height is modeled by h(t) = −(t − 3)² + 14. What is the maximum height, in the units of the model?",
        answer: "14",
        explanation:
          "The squared term is nonnegative, so its negative is at most zero. At t = 3 the square vanishes and h reaches 14.",
        hint: "Identify the vertex in the given form.",
      },
      {
        id: "m2-11",
        skill: "Exponential functions",
        difficulty: "Medium",
        prompt:
          "A sequence starts at 6 and each term is three times the previous term. What is the sum of its first three terms?",
        answer: "78",
        explanation:
          "The first three terms are 6, 18, and 54. Add them to get 78.",
        hint: "The initial 6 already counts as the first term.",
      },
      {
        id: "m2-12",
        skill: "Rational expressions",
        difficulty: "Medium",
        prompt:
          "A cyclist covers 18 kilometers in t hours, where t is positive. Which expression gives the cyclist’s speed in meters per hour?",
        options: ["18/(1000t)", "1000t/18", "18t/1000", "18000/t"],
        answer: "18000/t",
        explanation:
          "Convert 18 kilometers to 18,000 meters. Divide this distance by t hours to obtain the average speed.",
        hint: "Convert distance units before dividing by elapsed time.",
      },
      {
        id: "m2-13",
        skill: "Quadratic equations",
        difficulty: "Hard",
        prompt: "The roots of x² − 8x + c = 0 differ by 2. What is c?",
        answer: "15",
        explanation:
          "The roots sum to 8. Two numbers that sum to 8 and differ by 2 are 3 and 5. Their product is the constant term, 15.",
        hint: "Use the sum and product relationships for a monic quadratic.",
      },
      {
        id: "m2-14",
        skill: "Polynomial expressions",
        difficulty: "Hard",
        prompt:
          "The remainder when P(x) = x³ − 4x + k is divided by x − 2 is 9. What is k?",
        answer: "9",
        explanation:
          "The remainder theorem gives P(2) = 9. Evaluating yields 8 − 8 + k = 9, so k = 9.",
        hint: "Substitute the zero of the divisor into the polynomial.",
      },
      {
        id: "m2-15",
        skill: "Radicals",
        difficulty: "Hard",
        prompt:
          "The equation √(x + 6) = x has exactly one real solution. What is it?",
        answer: "3",
        explanation:
          "The principal square root requires x ≥ 0. Squaring yields x² − x − 6 = 0 with candidates 3 and −2. Only 3 is nonnegative and satisfies √9 = 3.",
        hint: "Keep the original sign constraint when checking roots.",
      },
      {
        id: "m2-16",
        skill: "Exponential functions",
        difficulty: "Hard",
        prompt:
          "A model predicts 240 organisms at noon and 375 two hours later. Growth uses a constant positive multiplier each hour. How many organisms does the model predict one hour after noon?",
        answer: "300",
        explanation:
          "If the hourly multiplier is r, then r² = 375/240 = 25/16. Its positive square root is 5/4. One hour after noon the count is 240 × 5/4 = 300.",
        hint: "Find the multiplier for one hour from the multiplier for two.",
      },
    ],
  },
  {
    subject: subjects[0],
    domain: domains[2],
    items: [
      {
        id: "m3-practice-1",
        skill: "Ratios and proportions",
        difficulty: "Medium",
        prompt:
          "A pump delivers 12 liters in 50 seconds. At this rate, how many liters does it deliver in 15 minutes?",
        options: ["180", "144", "250", "216"],
        answer: "216",
        explanation:
          "Fifteen minutes is 900 seconds. That contains 900/50 = 18 intervals, each delivering 12 liters. The total is 216 liters.",
        hint: "Express both durations in the same units.",
      },
      {
        id: "m3-practice-2",
        skill: "Percentages",
        difficulty: "Medium",
        prompt:
          "A team records that 84 completed surveys represent 70% of all surveys sent. How many surveys were sent?",
        options: ["114", "147", "120", "58.8"],
        answer: "120",
        explanation:
          "Let n be the number sent. Then 0.70n = 84, so n = 84/0.70 = 120.",
        hint: "The stated count is a part of the unknown whole.",
      },
      {
        id: "m3-practice-3",
        skill: "Data interpretation",
        difficulty: "Easy",
        prompt:
          "In a survey, each student chose one favorite club. Twelve chose chess, fifteen chose art, and nine chose music. Which statement follows from these data?",
        options: [
          "Music was chosen by three more students than chess.",
          "Art was chosen by more students than chess.",
          "Chess was chosen by a majority of the students.",
          "Every student in the school likes music.",
        ],
        answer: "Art was chosen by more students than chess.",
        explanation:
          "Fifteen exceeds twelve, supporting the comparison between art and chess. The data cover surveyed students and give no evidence about every student in the school.",
        hint: "Compare the counts exactly as given.",
      },
      {
        id: "m3-practice-4",
        skill: "Data interpretation",
        difficulty: "Medium",
        prompt:
          "A researcher wants to estimate typical homework time among all students in a school. Which design best supports that aim?",
        options: [
          "Randomly select students from the full school roster.",
          "Question only students leaving the homework club.",
          "Collect only volunteers responding to a study-skills poster.",
          "Ask one teacher to choose the most diligent students.",
        ],
        answer: "Randomly select students from the full school roster.",
        explanation:
          "Random selection from the full roster gives all students a chance of inclusion. The other methods favor groups whose study habits may differ from the school's overall pattern.",
        hint: "Look for broad coverage and random selection.",
      },
      {
        id: "m3-practice-5",
        skill: "Tables and graphs",
        difficulty: "Hard",
        prompt:
          "The table shows total sales and the percentage of sales made online. In which year was the dollar amount of online sales greatest?",
        options: ["Year A", "Year B", "Year D", "Year C"],
        answer: "Year C",
        explanation:
          "Multiplying total sales by the online share gives $3,600, $4,000, $4,200, and $4,050 for A through D. The maximum is $4,200 in C.",
        hint: "Compare dollar amounts after applying the percentages.",
        table: [
          ["Year", "Total sales", "Online share"],
          ["A", "$12,000", "30%"],
          ["B", "$10,000", "40%"],
          ["C", "$14,000", "30%"],
          ["D", "$9,000", "45%"],
        ],
      },
      {
        id: "m3-practice-6",
        skill: "Scatterplots",
        difficulty: "Easy",
        prompt:
          "In a scatterplot, each dot represents one package. The x-axis gives package mass in kilograms and the y-axis gives delivery cost in dollars. What does the point (3, 8) represent?",
        options: [
          "A package with mass 8 kg and delivery cost $3",
          "Three packages each costing $8",
          "A package with mass 3 kg and delivery cost $8",
          "Eight packages each with mass 3 kg",
        ],
        answer: "A package with mass 3 kg and delivery cost $8",
        explanation:
          "Read the first coordinate from the x-axis and the second from the y-axis. The dot represents one package, so it has mass 3 kg and cost $8.",
        hint: "Identify what one dot represents before reading the axes.",
      },
      {
        id: "m3-practice-7",
        skill: "Scatterplots",
        difficulty: "Hard",
        prompt:
          "A fitted line predicts monthly electricity use from mean outdoor temperature for eight winter months, all between −8°C and 4°C. Why is its prediction for 30°C particularly uncertain?",
        options: [
          "The prediction must equal the winter average.",
          "The temperature lies far outside the range used to fit the line.",
          "Any line fitted to eight points must be horizontal.",
          "Winter temperatures cannot be plotted on a numerical axis.",
        ],
        answer:
          "The temperature lies far outside the range used to fit the line.",
        explanation:
          "The fit describes a relationship over the observed winter range. Extending it to 30°C assumes that the same relationship holds under different conditions, which the data do not establish.",
        hint: "Compare the proposed input with the inputs observed.",
      },
      {
        id: "m3-7",
        skill: "Statistics",
        difficulty: "Easy",
        prompt:
          "The ordered lengths of five leaves, in centimeters, are 3, 4, 6, 9, and 13. What is the median length?",
        answer: "6",
        explanation:
          "Five observations have a single middle value. The third entry in the sorted list is 6.",
        hint: "Use the position in the ordered list.",
      },
      {
        id: "m3-8",
        skill: "Tables and graphs",
        difficulty: "Easy",
        prompt:
          "The table shows distances along a marked walkway. Between which consecutive markers is the distance greatest?",
        options: ["B and C", "A and B", "C and D", "D and E"],
        answer: "B and C",
        explanation:
          "The four gaps are 12, 22, 15, and 11 meters. The largest is the 22-meter gap from B to C.",
        hint: "Subtract successive distance readings.",
        table: [
          ["Marker", "Distance from start (m)"],
          ["A", "0"],
          ["B", "12"],
          ["C", "34"],
          ["D", "49"],
          ["E", "60"],
        ],
      },
      {
        id: "m3-9",
        skill: "Ratios and proportions",
        difficulty: "Easy",
        prompt:
          "A machine fills 24 jars in 8 minutes at a constant rate. How many jars does it fill in 15 minutes?",
        answer: "45",
        explanation:
          "The rate is 24 ÷ 8 = 3 jars per minute. In 15 minutes it fills 3 × 15 = 45 jars.",
        hint: "Find the unit rate first.",
      },
      {
        id: "m3-10",
        skill: "Percentages",
        difficulty: "Easy",
        prompt:
          "In a class of 32 students, 8 chose to build bridges for their final project. What percentage of the class chose bridges?",
        answer: "25",
        explanation:
          "Divide 8 by 32 to get 0.25. Multiplying by 100 gives 25%.",
        hint: "Use the whole class as the denominator.",
      },
      {
        id: "m3-11",
        skill: "Probability",
        difficulty: "Medium",
        prompt:
          "On a club roster, 12 of the 20 first-year members and 9 of the 15 returning members chose music. Among members who chose music, what fraction are returning members?",
        options: ["3/7", "3/5", "9/35", "4/7"],
        answer: "3/7",
        explanation:
          "There are 12 + 9 = 21 music participants. Nine are returning, so the conditional fraction is 9/21 = 3/7.",
        hint: "Restrict the denominator to the group named after “among.”",
      },
      {
        id: "m3-12",
        skill: "Statistics",
        difficulty: "Medium",
        prompt:
          "A group of 6 samples has mean mass 10 grams. A group of 4 samples has mean mass 20 grams. What is the mean mass of all 10 samples, in grams?",
        answer: "14",
        explanation:
          "The groups contribute 6 × 10 = 60 and 4 × 20 = 80 grams. The combined mean is 140/10 = 14 grams.",
        hint: "Reconstruct each group total before combining.",
      },
      {
        id: "m3-13",
        skill: "Scatterplots",
        difficulty: "Medium",
        prompt:
          "A line fitted to a scatterplot of practice time x and pieces finished y is y = 2.5x + 3. The point (4, 15) appears on the plot. What is its residual, defined as observed minus predicted?",
        answer: "2",
        explanation:
          "At x = 4, the trend line predicts 2.5 × 4 + 3 = 13. The recorded count is 15, so the residual is 15 − 13 = 2.",
        hint: "Calculate the fitted value at the point’s x-coordinate.",
      },
      {
        id: "m3-14",
        skill: "Percentages",
        difficulty: "Hard",
        prompt:
          "Solution A is 12% salt by mass. How many grams of pure salt must be added to 100 grams of A to make a 20% salt mixture?",
        answer: "10",
        explanation:
          "Initially there are 12 grams of salt. If x grams are added, (12 + x)/(100 + x) = 0.20. Solving 12 + x = 20 + 0.2x gives x = 10.",
        hint: "Adding salt changes both the salt mass and the total mass.",
      },
      {
        id: "m3-15",
        skill: "Statistics",
        difficulty: "Hard",
        prompt:
          "For positive b, the five numbers 2, 4, 6, 8, and b have equal mean and median, and b > 8. What is b?",
        answer: "10",
        explanation:
          "Because b > 8, the median remains 6. A mean of 6 requires total 30. The first four numbers sum to 20, so b = 10.",
        hint: "Determine the median before using the mean.",
      },
      {
        id: "m3-16",
        skill: "Ratios and proportions",
        difficulty: "Hard",
        prompt:
          "On a map with scale 1 cm to 4 km, a park covers 7 square centimeters. What is its actual area in square kilometers?",
        answer: "112",
        explanation:
          "Each square centimeter represents a 4 km by 4 km square, or 16 square kilometers. Multiply 7 by 16 to get 112.",
        hint: "Apply the scale in two dimensions.",
      },
      {
        id: "m3-17",
        skill: "Probability",
        difficulty: "Hard",
        prompt:
          "A box has 4 red counters and 3 white counters. Two are drawn at random without replacement. What is the probability that both are white?",
        options: ["3/14", "1/7", "9/49", "2/7"],
        answer: "1/7",
        explanation:
          "The first counter is white with probability 3/7. Then 2 of 6 remaining are white. Multiply 3/7 by 2/6 to get 1/7.",
        hint: "Update both numerator and denominator after the first draw.",
      },
      {
        id: "m3-20-plot",
        skill: "Scatterplots",
        difficulty: "Medium",
        passage:
          "Each point represents one practice session. The x-axis shows hours of practice, and the y-axis shows the number of pieces finished.",
        prompt:
          "In the plotted sessions, what was the greatest number of pieces finished in a session lasting no more than 3 hours?",
        answer: "7",
        explanation:
          "Restrict attention to points with x ≤ 3. Their heights are 2, 4, 5, and 7 pieces. The greatest of these is 7.",
        hint: "Ignore all points to the right of x = 3.",
        graph: {
          xLabel: "Hours of practice",
          yLabel: "Pieces finished",
          points: [
            [1, 2],
            [2, 4],
            [3, 5],
            [3, 7],
            [4, 8],
            [5, 9],
          ],
        },
        table: [
          ["Hours of practice", "Pieces finished"],
          ["1", "2"],
          ["2", "4"],
          ["3", "5"],
          ["3", "7"],
          ["4", "8"],
          ["5", "9"],
        ],
      },
    ],
  },
  {
    subject: subjects[0],
    domain: domains[3],
    items: [
      {
        id: "m4-practice-1",
        skill: "Lines and angles",
        difficulty: "Medium",
        prompt:
          "Two parallel lines are cut by a transversal. A pair of same-side interior angles measure (2x + 10)° and (3x + 20)°. What is x?",
        options: ["10", "36", "50", "30"],
        answer: "30",
        explanation:
          "Same-side interior angles between parallel lines are supplementary. Their sum is 5x + 30 = 180, so x = 30.",
        hint: "Use the angle relationship specific to same-side interior angles.",
      },
      {
        id: "m4-practice-2",
        skill: "Similar triangles",
        difficulty: "Medium",
        prompt:
          "At the same instant on level ground, a pole 3 meters tall casts a 2-meter shadow and a tree casts a 9-meter shadow. Using similar triangles, what is the tree's height in meters?",
        options: ["12", "18", "13.5", "6"],
        answer: "13.5",
        explanation:
          "The height-to-shadow ratios agree. Write h/9 = 3/2, so h = 9 × 3/2 = 13.5.",
        hint: "Match heights with heights and shadows with shadows.",
      },
      {
        id: "m4-practice-3",
        skill: "Circles",
        difficulty: "Easy",
        prompt:
          "A circular lid has a diameter of 16 centimeters. What is the distance in centimeters from its center to a point on its rim?",
        options: ["4", "8", "16", "32"],
        answer: "8",
        explanation:
          "The center-to-rim distance is a radius. A radius is half the diameter, so it equals 8 centimeters.",
        hint: "Identify the geometric name for the requested distance.",
      },
      {
        id: "m4-practice-4",
        skill: "Coordinate geometry",
        difficulty: "Hard",
        prompt:
          "A point (a, 2) is equally distant from (−1, 0) and (5, 4). What is a?",
        options: ["2", "1", "3", "4"],
        answer: "2",
        explanation:
          "Equate squared distances: (a + 1)² + 4 = (a − 5)² + 4. After canceling 4 and expanding, 2a + 1 = −10a + 25. Thus a = 2.",
        hint: "Use squared distances so the square roots cancel.",
      },
      {
        id: "m4-practice-5",
        skill: "Trigonometric functions",
        difficulty: "Easy",
        prompt:
          "For an acute angle θ in a right triangle, which ratio defines cos θ?",
        options: [
          "Opposite leg divided by hypotenuse",
          "Opposite leg divided by adjacent leg",
          "Hypotenuse divided by adjacent leg",
          "Adjacent leg divided by hypotenuse",
        ],
        answer: "Adjacent leg divided by hypotenuse",
        explanation:
          "Cosine compares the leg beside the angle with the hypotenuse. The opposite-to-hypotenuse ratio defines sine.",
        hint: "Locate the hypotenuse first, then identify the adjacent leg.",
      },
      {
        id: "m4-7",
        skill: "Coordinate geometry",
        difficulty: "Easy",
        prompt:
          "In the coordinate plane, a point is moved from (−3, 5) to (−3, −2). How many units does it travel along the vertical line?",
        answer: "7",
        explanation:
          "The x-coordinate stays fixed. The absolute difference between the y-coordinates is |−2 − 5| = 7.",
        hint: "Use the difference along the axis that changes.",
      },
      {
        id: "m4-8",
        skill: "Similar triangles",
        difficulty: "Easy",
        prompt:
          "A figure and its scale drawing have corresponding lengths in the ratio 4 to 1. A length of 20 on the figure is how long on the drawing?",
        answer: "5",
        explanation:
          "The drawing length is one quarter of the figure length. Divide 20 by 4 to get 5.",
        hint: "Match the order of the stated ratio.",
      },
      {
        id: "m4-9",
        skill: "Lines and angles",
        difficulty: "Easy",
        prompt:
          "A triangle has angles measuring 50° and 65°. How many degrees are in its third angle?",
        answer: "65",
        explanation:
          "The angles in a triangle sum to 180°. Subtracting 50 and 65 leaves 65°.",
        hint: "Use the sum of the triangle’s three interior angles.",
      },
      {
        id: "m4-10",
        skill: "Area and volume",
        difficulty: "Medium",
        prompt:
          "A right circular cone and a cylinder have equal base areas and equal heights. If the cylinder volume is 75 cubic units, what is the cone volume?",
        answer: "25",
        explanation:
          "A cylinder has volume Bh; a cone has volume Bh/3. With equal B and h, the cone's volume is 75/3 = 25.",
        hint: "Compare the two solid-volume formulas.",
      },
      {
        id: "m4-11",
        skill: "Circles",
        difficulty: "Medium",
        prompt:
          "A 90° central angle cuts an arc from a circle whose circumference is 28π centimeters. What is the arc length in centimeters?",
        options: ["7π", "14π", "28π", "4π"],
        answer: "7π",
        explanation:
          "A 90° angle is one quarter of 360°. The arc length is therefore one quarter of 28π, or 7π.",
        hint: "Use the central angle’s fraction of a full turn.",
      },
      {
        id: "m4-12",
        skill: "Trigonometric functions",
        difficulty: "Medium",
        prompt:
          "A ramp forms angle θ with level ground. Its rise is 4 meters and its horizontal run is 10 meters. Which value is tan θ?",
        options: ["5/2", "2/7", "5/7", "2/5"],
        answer: "2/5",
        explanation:
          "Tangent is opposite divided by adjacent. The rise is opposite θ and the run is adjacent, so tan θ = 4/10 = 2/5.",
        hint: "Use horizontal run, rather than ramp length, for the adjacent side.",
      },
      {
        id: "m4-13",
        skill: "Coordinate geometry",
        difficulty: "Medium",
        prompt:
          "A segment's midpoint is (2, −1). One endpoint is (−3, 4). What is the x-coordinate of its other endpoint?",
        answer: "7",
        explanation:
          "The average of the two endpoint x-coordinates equals 2. From (−3 + x)/2 = 2, solve −3 + x = 4 to obtain x = 7.",
        hint: "The midpoint averages the two endpoint coordinates.",
      },
      {
        id: "m4-14",
        skill: "Circles",
        difficulty: "Hard",
        prompt:
          "The equation of a circle is x² + y² − 6x + 4y = 12. What is its radius?",
        answer: "5",
        explanation:
          "Complete the squares by adding 9 and 4 to both sides. This gives (x − 3)² + (y + 2)² = 25. The radius is √25 = 5.",
        hint: "Complete a square for each coordinate.",
      },
      {
        id: "m4-15",
        skill: "Area and volume",
        difficulty: "Hard",
        prompt:
          "A rectangular sheet measures 14 cm by 10 cm. Equal squares of side 2 cm are cut from its four corners and the sides are folded up to form an open box. What is its volume in cubic centimeters?",
        answer: "120",
        explanation:
          "Each base dimension loses 2 cm at both ends. The base is 10 cm by 6 cm and the folded height is 2 cm. The volume is 10 × 6 × 2 = 120.",
        hint: "Account for the two corner cuts along each base dimension.",
      },
      {
        id: "m4-16",
        skill: "Lines and angles",
        difficulty: "Hard",
        prompt:
          "Line ℓ rises 3 units for every 4 units to the right. Line m is perpendicular to ℓ. If m passes through (0, 8), what is the x-coordinate where it crosses the x-axis?",
        answer: "6",
        explanation:
          "The slope of ℓ is 3/4, so m has slope −4/3. Its equation is y = 8 − (4/3)x. Setting y = 0 gives x = 6.",
        hint: "Perpendicular nonvertical lines have negative reciprocal slopes.",
      },
    ],
  },
  {
    subject: subjects[1],
    domain: domains[4],
    items: [
      {
        id: "rw1-7",
        skill: "Central ideas",
        difficulty: "Easy",
        passage:
          "At first, the orchestra stored its sheet music by composer. Musicians often spent rehearsal time searching for pieces in the next concert. The librarian began keeping copies for each upcoming concert in a separate folder.",
        prompt: "Which statement best summarizes the passage?",
        options: [
          "The librarian removed several pieces from the program.",
          "A librarian changed storage practices to meet performers’ needs.",
          "Musicians selected composers by looking through folders.",
          "The orchestra lengthened rehearsals to organize music.",
        ],
        answer:
          "A librarian changed storage practices to meet performers’ needs.",
        explanation:
          "The original arrangement caused delays, and concert folders address that problem. The other choices introduce changes to programs or rehearsal length.",
        hint: "Identify the problem and the change made in response.",
      },
      {
        id: "rw1-8",
        skill: "Supporting evidence",
        difficulty: "Easy",
        passage:
          "A nature club claims that the new path through its garden is accessible to people using wheeled walkers.",
        prompt: "Which observation most directly supports that claim?",
        options: [
          "People using walkers traveled the entire path without encountering steps or narrow gaps.",
          "Several flowering plants grow along the path.",
          "The club printed a colorful map of the garden.",
          "Visitors usually entered through the north gate.",
        ],
        answer:
          "People using walkers traveled the entire path without encountering steps or narrow gaps.",
        explanation:
          "This observation directly tests whether intended users can travel the route. The other facts describe surroundings or publicity.",
        hint: "Look for evidence about navigating the path.",
      },
      {
        id: "rw1-9",
        skill: "Inferences",
        difficulty: "Easy",
        passage:
          "Before sending the map to the printer, Jin traced the proposed bus route with a pencil. He noticed that the printed route stopped one street before the library and extended it to the library entrance.",
        prompt: "What can reasonably be inferred about Jin’s intended route?",
        options: [
          "It was designed for cyclists only.",
          "It began inside the printing shop.",
          "It omitted every stop near the library.",
          "It was supposed to reach the library.",
        ],
        answer: "It was supposed to reach the library.",
        explanation:
          "Jin treats a route ending before the library as an error and extends it to the entrance. This supports an intended library destination.",
        hint: "Use the correction Jin makes as evidence.",
      },
      {
        id: "rw1-10",
        skill: "Text and data interpretation",
        difficulty: "Easy",
        passage:
          "A class recorded minutes spent sorting donated supplies on Monday (35), Tuesday (50), and Wednesday (40).",
        prompt: "Which statement is supported by these records?",
        options: [
          "The class sorted the most items on Wednesday.",
          "Monday and Wednesday took equally long.",
          "Tuesday required the most sorting time.",
          "Sorting time increased each day.",
        ],
        answer: "Tuesday required the most sorting time.",
        explanation:
          "Fifty minutes exceeds both 35 and 40. The data give time only, so the number of items cannot be determined.",
        hint: "Compare the same measure on all three days.",
      },
      {
        id: "rw1-11",
        skill: "Central ideas",
        difficulty: "Easy",
        passage:
          "A town’s lost-and-found display includes single mittens, notebooks, and keys. The volunteer who arranges it groups items by where they were discovered, so visitors can search by the places they remember visiting.",
        prompt:
          "What is the main purpose of grouping the items by discovery location?",
        options: [
          "To restrict which belongings can be claimed",
          "To help visitors locate possessions by retracing their visits",
          "To determine which item is most valuable",
          "To make every group equal in size",
        ],
        answer: "To help visitors locate possessions by retracing their visits",
        explanation:
          "Visitors know where they went even when they do not know where an object ended up. Location grouping uses that knowledge to guide a search.",
        hint: "Notice the explanation beginning with “so.”",
      },
      {
        id: "rw1-12",
        skill: "Central ideas",
        difficulty: "Medium",
        passage:
          "Teams repairing a stone wall first photographed its surface, then numbered each stone before lifting it. When they rebuilt the wall, they returned each stone to its numbered location. The photographs helped them verify the fit.",
        prompt: "Which idea best unifies these details?",
        options: [
          "The numbers indicated which stones cost most to replace.",
          "Photography revealed when the wall was constructed.",
          "The team rebuilt the wall in a new pattern.",
          "Documentation helped workers preserve the wall’s arrangement through repair.",
        ],
        answer:
          "Documentation helped workers preserve the wall’s arrangement through repair.",
        explanation:
          "Numbering and photographing both make it possible to restore the earlier arrangement. No evidence addresses price, date, or a new pattern.",
        hint: "Find a purpose shared by both recording methods.",
      },
      {
        id: "rw1-13",
        skill: "Supporting evidence",
        difficulty: "Medium",
        passage:
          "An engineer suspects that most noise from a cart comes from loose objects on its tray rather than from the wheels.",
        prompt: "Which result would most directly support the engineer?",
        options: [
          "The tray holds fewer objects on Tuesdays.",
          "The cart moves more slowly uphill.",
          "Securing the tray’s contents greatly reduces the noise on the same route with the same wheels.",
          "The cart has larger wheels than an older cart.",
        ],
        answer:
          "Securing the tray’s contents greatly reduces the noise on the same route with the same wheels.",
        explanation:
          "Securing only the objects while keeping wheels and route fixed targets the proposed noise source. The remaining observations do not isolate it.",
        hint: "Look for a comparison that changes the proposed cause.",
      },
      {
        id: "rw1-14",
        skill: "Inferences",
        difficulty: "Medium",
        passage:
          "A small museum issues visitors tokens marked with entry times. A volunteer collects each token at the exit and records the exit time beside the printed entry time. Names are never written on the tokens.",
        prompt:
          "Which quantity can the museum determine from a collected token?",
        options: [
          "How many people live in the visitor’s household",
          "How long that visit lasted",
          "Whether that person visited last year",
          "Which exhibit the visitor liked best",
        ],
        answer: "How long that visit lasted",
        explanation:
          "Entry and exit times allow subtraction to find duration. No identity or preference information was recorded.",
        hint: "Choose a result obtainable from the two recorded times.",
      },
      {
        id: "rw1-15",
        skill: "Text and data interpretation",
        difficulty: "Medium",
        passage:
          "Two classrooms counted returned permission forms. Class L received 18 of 20. Class M received 24 of 30.",
        prompt: "Which statement uses the data accurately?",
        options: [
          "Class L had a higher return percentage despite receiving fewer forms.",
          "Class M had both the larger count and the higher return percentage.",
          "Both classes received exactly 80 percent of their forms.",
          "Five more forms remained in Class L than in Class M.",
        ],
        answer:
          "Class L had a higher return percentage despite receiving fewer forms.",
        explanation:
          "Class L received 90% and Class M received 80%. The count of 18 is smaller than 24 even though the percentage is higher.",
        hint: "Distinguish absolute counts from percentages.",
      },
      {
        id: "rw1-16",
        skill: "Inferences",
        difficulty: "Medium",
        passage:
          "A restorer found a bright patch of blue paint under the place where a picture frame had rested on a painted wall; the exposed surrounding blue looked pale. A photograph taken when the frame was installed shows a uniformly blue wall.",
        prompt: "Which inference is best supported?",
        options: [
          "The wall was originally painted two different colors.",
          "The picture frame was originally bright blue.",
          "The restorer can determine the exact date the blue changed.",
          "The covered and uncovered areas likely changed differently after the frame was installed.",
        ],
        answer:
          "The covered and uncovered areas likely changed differently after the frame was installed.",
        explanation:
          "The earlier uniform color and later difference aligned with the covered area support different degrees of change. They do not establish the frame’s own color or exact timing.",
        hint: "Use both the photograph and the present pattern.",
      },
      {
        id: "rw1-17",
        skill: "Supporting evidence",
        difficulty: "Hard",
        passage:
          "A linguist proposes that the unusual spelling in a set of letters reflects a single typist’s preference rather than a spelling convention shared by the office.",
        prompt:
          "Which finding would most directly strengthen this interpretation?",
        options: [
          "The office kept copies of incoming and outgoing correspondence.",
          "Letters prepared by that typist in two offices show the spelling, while other typists in the original office use the ordinary form.",
          "The unusual spelling appears in many letters stored in the original office.",
          "Every letter in the collection discusses a different topic.",
        ],
        answer:
          "Letters prepared by that typist in two offices show the spelling, while other typists in the original office use the ordinary form.",
        explanation:
          "The finding follows the typist across settings and compares different typists in the same office. That combination distinguishes an individual preference from an office-wide rule.",
        hint: "Seek evidence that separates the person from the workplace.",
      },
      {
        id: "rw1-18",
        skill: "Inferences",
        difficulty: "Hard",
        passage:
          "A team found that older crates in one depot tended to be heavier than newer crates. Depot records show that the lightest crates from every delivery were routinely shipped elsewhere, while heavier crates remained available for reuse.",
        prompt:
          "What do the records suggest about interpreting the team’s observation?",
        options: [
          "The crates remaining from older deliveries may be an unrepresentative subset of those deliveries.",
          "All newly manufactured crates are lighter than all older crates.",
          "Each crate must gain weight while it remains in storage.",
          "Shipping choices were determined by age alone.",
        ],
        answer:
          "The crates remaining from older deliveries may be an unrepresentative subset of those deliveries.",
        explanation:
          "Repeated removal of light crates can leave older stored crates disproportionately heavy. Their present weights therefore need not reveal the original mix of any delivery.",
        hint: "Consider how routine removal changes what remains to be measured.",
      },
      {
        id: "rw1-19",
        skill: "Text and data interpretation",
        difficulty: "Hard",
        passage:
          "One set of visitors saw a label with a diagram. Another saw the same label without the diagram. Of 40 visitors per group, 30 in the diagram group and 22 in the other group answered a recall question correctly. The visitors chose which label to read.",
        prompt: "Which conclusion is best supported?",
        options: [
          "The diagram improved recall for exactly eight people.",
          "No visitor who skipped the diagram understood the label.",
          "The diagram was more useful for younger visitors.",
          "Correct recall was more common in the diagram group, though self-selection limits a causal claim.",
        ],
        answer:
          "Correct recall was more common in the diagram group, though self-selection limits a causal claim.",
        explanation:
          "The counts support a difference between groups. Because visitors chose their groups, the data cannot show how particular individuals would have performed with the other label.",
        hint: "Distinguish a group difference from an effect on individual readers.",
      },
      {
        id: "rw1-20",
        skill: "Central ideas",
        difficulty: "Hard",
        passage:
          "A street index lists four spellings of one alley’s name over a century. Diaries from the same period switch among those spellings even on a single page. The historian therefore resists reading every spelling change as proof of an official renaming.",
        prompt: "Which claim best expresses the historian’s point?",
        options: [
          "Only one of the four spellings could ever have been used aloud.",
          "The oldest index necessarily misspells the name.",
          "Spelling differences can reflect variable usage without establishing a formal name change.",
          "Private diaries provide conclusive records of official renamings.",
        ],
        answer:
          "Spelling differences can reflect variable usage without establishing a formal name change.",
        explanation:
          "Same-page variation shows that spellings could coexist. The historian consequently treats them as insufficient evidence of formal renaming on their own.",
        hint: "Find the narrow conclusion supported by coexisting spellings.",
      },
      {
        id: "rw1-21",
        skill: "Supporting evidence",
        difficulty: "Hard",
        passage:
          "A researcher argues that pedestrians use the painted stripe in a plaza as a meeting landmark, rather than merely passing it because it lies near a gate.",
        prompt:
          "Which observation most clearly distinguishes the landmark explanation from the gate explanation?",
        options: [
          "The stripe has faded near the gate over several years.",
          "When the stripe was repainted across the plaza, waiting groups shifted toward its new position while the gate stayed in place.",
          "The plaza is busiest just after lunch.",
          "Visitors use both the stripe and the gate on busy days.",
        ],
        answer:
          "When the stripe was repainted across the plaza, waiting groups shifted toward its new position while the gate stayed in place.",
        explanation:
          "Moving the stripe while the gate remains fixed separates the two possible influences. Waiting groups following the stripe would support its role as a landmark.",
        hint: "Find a case in which the stripe and gate do not occupy the same area.",
      },
    ],
  },
  {
    subject: subjects[1],
    domain: domains[5],
    items: [
      {
        id: "rw2-7",
        skill: "Words in context",
        difficulty: "Easy",
        passage:
          "When the director asked for a rough sketch of the set, she explained that the details could wait until after rehearsal.",
        prompt: "As used here, “rough” most nearly means",
        options: [
          "difficult to cross.",
          "preliminary.",
          "uneven to the touch.",
          "impolite.",
        ],
        answer: "preliminary.",
        explanation:
          "The director wants an early version without details. “Preliminary” fits the stage of the work.",
        hint: "Use the comment about adding details later.",
      },
      {
        id: "rw2-8",
        skill: "Text structure and purpose",
        difficulty: "Easy",
        passage:
          "The shelf unit can be taken apart without tools. To remove a shelf, for example, the user lifts two wooden pins.",
        prompt: "How does the second sentence relate to the first?",
        options: [
          "It illustrates the general claim with a specific action.",
          "It explains why the shelf unit needs repairs.",
          "It provides an exception to the first claim.",
          "It describes an unrelated woodworking tool.",
        ],
        answer: "It illustrates the general claim with a specific action.",
        explanation:
          "Removing a shelf by lifting pins is an instance of taking apart the unit without tools. The second sentence demonstrates the claim.",
        hint: "Identify what the example shows.",
      },
      {
        id: "rw2-9",
        skill: "Words in context",
        difficulty: "Easy",
        passage:
          "The guide asked the group to file through the narrow doorway one at a time.",
        prompt: "As used here, “file” most nearly means",
        options: [
          "shape with a tool.",
          "record in a cabinet.",
          "make a formal request.",
          "move in a line.",
        ],
        answer: "move in a line.",
        explanation:
          "“One at a time” and “narrow doorway” indicate a group moving in single file.",
        hint: "Use the physical setting of the action.",
      },
      {
        id: "rw2-10",
        skill: "Cross-text connections",
        difficulty: "Easy",
        passage:
          "Text 1: A radio producer records a fountain because its splashing gives a sense of the square’s liveliness. Text 2: A photographer takes pictures of the square’s chess tables to capture its lively social character.",
        prompt: "What goal do the producer and photographer share?",
        options: [
          "Showing that the square is silent",
          "Measuring the fountain’s output",
          "Conveying the atmosphere of the square",
          "Documenting the rules of chess",
        ],
        answer: "Conveying the atmosphere of the square",
        explanation:
          "Both creators use features of the square to represent its lively character, though one works with sound and the other with images.",
        hint: "Look beyond the different media to their purpose.",
      },
      {
        id: "rw2-11",
        skill: "Text structure and purpose",
        difficulty: "Easy",
        passage:
          "The first pocket on the apron holds a pencil. The second pocket, wider and deeper, can hold a small notebook.",
        prompt: "What is the main purpose of the passage?",
        options: [
          "To tell when the apron was made",
          "To distinguish the uses of two pockets",
          "To describe how to bind a notebook",
          "To recommend using a pen instead of a pencil",
        ],
        answer: "To distinguish the uses of two pockets",
        explanation:
          "The text pairs each pocket with what fits inside it. No construction history or recommendation about writing tools is given.",
        hint: "Identify the detail repeated for each pocket.",
      },
      {
        id: "rw2-12",
        skill: "Words in context",
        difficulty: "Medium",
        passage:
          "The survey provided a broad picture of travel habits but lacked the resolution needed to distinguish journeys made on foot from those made by bicycle.",
        prompt: "As used here, “resolution” most nearly means",
        options: [
          "formal promise.",
          "solution to a dispute.",
          "degree of confidence.",
          "level of detail.",
        ],
        answer: "level of detail.",
        explanation:
          "The survey cannot distinguish two kinds of journeys. The missing feature is finer detail in the information.",
        hint: "Identify what prevents separating the travel categories.",
      },
      {
        id: "rw2-13",
        skill: "Text structure and purpose",
        difficulty: "Medium",
        passage:
          "A clockmaker lists three clocks that kept perfect time on the workbench but slowed down when mounted on a vibrating wall. She then proposes checking future repairs both on and off the bench.",
        prompt: "What role does the list play?",
        options: [
          "It gives exceptions to the clockmaker’s new procedure.",
          "It establishes that vibration improves all three clocks.",
          "It supplies observations motivating the proposed change in testing.",
          "It identifies every cause of inaccurate timekeeping.",
        ],
        answer:
          "It supplies observations motivating the proposed change in testing.",
        explanation:
          "The three cases show a problem that bench tests miss, motivating a second testing setting. They do not establish all causes of poor timing.",
        hint: "Relate the examples to the proposal that follows.",
      },
      {
        id: "rw2-14",
        skill: "Cross-text connections",
        difficulty: "Medium",
        passage:
          "Text 1: A teacher uses printed maps during a field exercise because students can write notes directly on them. Text 2: Another teacher chooses reusable laminated maps and gives students erasable markers.",
        prompt: "Which statement would both teachers most likely accept?",
        options: [
          "Lamination makes maps impossible to annotate.",
          "Students benefit from being able to annotate their maps during the exercise.",
          "Every map must be discarded after a single trip.",
          "Writing on maps distracts students from observing.",
        ],
        answer:
          "Students benefit from being able to annotate their maps during the exercise.",
        explanation:
          "Each approach provides a surface students can mark. The teachers differ in material and reusability rather than the value of annotation.",
        hint: "Identify the activity both teachers make possible.",
      },
      {
        id: "rw2-15",
        skill: "Words in context",
        difficulty: "Medium",
        passage:
          "Despite funding delays, the team maintained its original schedule by shifting the order of the design tasks.",
        prompt: "As used in the passage, “maintained” most nearly means",
        options: [
          "kept in effect.",
          "argued in favor of.",
          "repaired mechanically.",
          "mentioned repeatedly.",
        ],
        answer: "kept in effect.",
        explanation:
          "Changing task order allowed the schedule to remain in effect. The passage describes meeting a timeline rather than repairing an object or stating an opinion.",
        hint: "Substitute each meaning into “maintained its original schedule.”",
      },
      {
        id: "rw2-16",
        skill: "Cross-text connections",
        difficulty: "Hard",
        passage:
          "Text 1: Early handwritten play scripts omit most stage directions. A critic argues that actors therefore enjoyed wide freedom to choose their movements. Text 2: A theater historian notes that surviving rehearsal journals specify movements for many scenes whose scripts contain no directions.",
        prompt: "How does Text 2 bear on the critic’s reasoning?",
        options: [
          "It shows that every movement in every scene was predetermined.",
          "It disputes that early scripts contain few stage directions.",
          "It identifies another source of instructions that the scripts alone would miss.",
          "It establishes that actors wrote the earliest scripts themselves.",
        ],
        answer:
          "It identifies another source of instructions that the scripts alone would miss.",
        explanation:
          "Rehearsal journals could prescribe movement despite a silent script, so script omissions alone do not establish freedom. Text 2 accepts the omissions and challenges their interpretation.",
        hint: "Distinguish disagreeing with an observation from questioning an inference.",
      },
      {
        id: "rw2-17",
        skill: "Words in context",
        difficulty: "Hard",
        passage:
          "The archivist calls the catalog provisional: it describes every item received so far, but additional boxes are still arriving and may require her to reorganize several entries.",
        prompt: "As used in this context, “provisional” most nearly means",
        options: [
          "organized by delivery date.",
          "subject to revision.",
          "poorly supported by any records.",
          "restricted to official readers.",
        ],
        answer: "subject to revision.",
        explanation:
          "The catalog is complete for items received thus far, yet future arrivals may change its organization. “Subject to revision” fits both parts of that description.",
        hint: "Account for the catalog’s present usefulness as well as its future changes.",
      },
      {
        id: "rw2-18",
        skill: "Text structure and purpose",
        difficulty: "Hard",
        passage:
          "A designer begins her essay by describing a bench that no one chose to sit on, despite its attractive finish. She then describes changing its location and observing regular use without altering the bench itself.",
        prompt: "What is the main function of the opening description?",
        options: [
          "It establishes a puzzle that the later change of location helps explain.",
          "It proves that appearance is irrelevant to every seating decision.",
          "It explains how the bench received its finish.",
          "It supplies evidence that the designer altered the bench’s construction.",
        ],
        answer:
          "It establishes a puzzle that the later change of location helps explain.",
        explanation:
          "An attractive but unused bench creates a puzzle. Later use after relocation suggests that placement, a factor other than finish, mattered.",
        hint: "Trace how the initial observation gives meaning to the later result.",
      },
      {
        id: "rw2-19",
        skill: "Cross-text connections",
        difficulty: "Hard",
        passage:
          "Text 1: A translator preserves a poem’s unusual word order to retain its sense of hesitation. Text 2: Another translator arranges the words conventionally but inserts pauses to convey the same hesitation.",
        prompt:
          "Which issue most precisely distinguishes the translators’ approaches?",
        options: [
          "Whether the poem expresses hesitation",
          "Whether pauses can appear in translated poetry at all",
          "Whether the poem should be translated for an audience",
          "Whether to reproduce the source’s device or recreate its effect through another device",
        ],
        answer:
          "Whether to reproduce the source’s device or recreate its effect through another device",
        explanation:
          "Both translators aim to convey hesitation. The first preserves word order, while the second substitutes pauses to produce a related effect.",
        hint: "Separate the shared goal from the selected technique.",
      },
      {
        id: "rw2-20",
        skill: "Words in context",
        difficulty: "Hard",
        passage:
          "A survey of window latches found wide variation in shape, but that variation masked a striking consistency: nearly every latch relied on the same internal mechanism.",
        prompt: "As used in the passage, “masked” most nearly means",
        options: [
          "temporarily replaced.",
          "made more varied.",
          "made less apparent.",
          "deliberately falsified.",
        ],
        answer: "made less apparent.",
        explanation:
          "Different shapes made the shared mechanism less obvious. The text describes appearances rather than deception by an agent.",
        hint: "Relate the outward shapes to the internal design.",
      },
    ],
  },
  {
    subject: subjects[1],
    domain: domains[6],
    items: [
      {
        id: "rw3-7",
        skill: "Transitions",
        difficulty: "Easy",
        passage:
          "The street market sells herbs grown in garden plots nearby. _____, it offers honey collected from neighborhood hives.",
        prompt: "Which transition fits the relationship?",
        options: ["As a result", "In addition", "Instead", "Nevertheless"],
        answer: "In addition",
        explanation:
          "Honey is another local product for sale. The second sentence adds information without indicating replacement, contrast, or cause.",
        hint: "Determine whether the second product replaces or joins the first.",
      },
      {
        id: "rw3-8",
        skill: "Rhetorical synthesis",
        difficulty: "Easy",
        passage:
          "Notes: Writer Lena Park drafted her play in 2017. The play was first performed in 2019. A radio version aired in 2022.",
        prompt: "Which sentence best emphasizes the earliest event?",
        options: [
          "Park drafted the play in 2017, two years before its first performance.",
          "The radio version aired after the stage premiere.",
          "In 2022, listeners heard the play on the radio.",
          "The first performance took place in 2019.",
        ],
        answer:
          "Park drafted the play in 2017, two years before its first performance.",
        explanation:
          "Only the first statement centers on drafting, which occurred first. The others emphasize later events.",
        hint: "Determine which date comes first.",
      },
      {
        id: "rw3-9",
        skill: "Transitions",
        difficulty: "Easy",
        passage:
          "Visitors first choose a blank postcard at the printing table. _____, they select a stamp to press onto it.",
        prompt: "Which transition most clearly marks the order of steps?",
        options: ["Conversely", "For example", "Despite this", "Next"],
        answer: "Next",
        explanation:
          "Selecting a stamp follows choosing a postcard. “Next” indicates that order directly.",
        hint: "The first sentence introduces the start of a procedure.",
      },
      {
        id: "rw3-10",
        skill: "Rhetorical synthesis",
        difficulty: "Easy",
        passage:
          "Notes: A pail is made of steel. Its handle is made of cork. The pail holds six liters.",
        prompt:
          "A writer wants to identify the pail’s capacity. Which sentence best achieves that goal?",
        options: [
          "The steel pail has a cork handle.",
          "Cork forms the handle of the pail.",
          "The pail can hold six liters.",
          "The handle and body are made of different materials.",
        ],
        answer: "The pail can hold six liters.",
        explanation:
          "Capacity measures how much a container can hold. Six liters gives that information; the other choices discuss construction.",
        hint: "Look for the note with a volume unit.",
      },
      {
        id: "rw3-11",
        skill: "Transitions",
        difficulty: "Medium",
        passage:
          "The first sample was collected upstream of the bridge. _____, the second was collected at the opening of a drainage pipe below the bridge.",
        prompt:
          "Which transition most directly highlights the difference in collection locations?",
        options: ["By contrast", "Accordingly", "Furthermore", "Hence"],
        answer: "By contrast",
        explanation:
          "“By contrast” signals the intended distinction between upstream and downstream sites. The locations do not give a cause-and-effect relationship.",
        hint: "The goal is to emphasize difference between the two sites.",
      },
      {
        id: "rw3-12",
        skill: "Rhetorical synthesis",
        difficulty: "Medium",
        passage:
          "Notes: Luma’s mural uses orange and blue paint. At a distance, adjacent orange and blue marks appear muted. Up close, each mark remains vivid.",
        prompt: "Which sentence most clearly contrasts viewing distances?",
        options: [
          "Luma’s mural contains many neighboring marks.",
          "Orange and blue are both used by Luma.",
          "The mural includes several vivid orange marks.",
          "Luma’s marks look vivid nearby but more muted when viewed from farther away.",
        ],
        answer:
          "Luma’s marks look vivid nearby but more muted when viewed from farther away.",
        explanation:
          "The answer includes both near and distant views and connects them with “but.” The others mention only colors or marks.",
        hint: "Include both conditions named in the writing goal.",
      },
      {
        id: "rw3-13",
        skill: "Rhetorical synthesis",
        difficulty: "Medium",
        passage:
          "Notes: A field notebook contains penciled notes and sewn-in leaf samples. The writer labeled each leaf with its discovery date. The project goal is to show how the writer linked objects with time.",
        prompt: "Which sentence best meets the project goal?",
        options: [
          "The notebook held more than written observations.",
          "Leaf samples were sewn rather than glued into the book.",
          "The writer attached dated labels to leaf samples sewn into the notebook.",
          "Pencil marks and leaves both appear in the notebook.",
        ],
        answer:
          "The writer attached dated labels to leaf samples sewn into the notebook.",
        explanation:
          "The objects are the leaf samples and the time information is their dated labels. The choice links the two directly.",
        hint: "Find the detail that ties a specimen to a date.",
      },
      {
        id: "rw3-14",
        skill: "Transitions",
        difficulty: "Medium",
        passage:
          "A repair guide gives instructions for tightening the cabinet doors. _____, the guide says nothing about replacing a cracked drawer.",
        prompt: "Which transition marks the limitation most clearly?",
        options: ["For example", "However", "Accordingly", "Likewise"],
        answer: "However",
        explanation:
          "The guide's omission limits its usefulness despite the instructions it provides. The second sentence contrasts with the first.",
        hint: "Look for the shift from what is covered to what is missing.",
      },
      {
        id: "rw3-15",
        skill: "Rhetorical synthesis",
        difficulty: "Medium",
        passage:
          "Notes: A roof garden opened in June. Its designers chose shallow containers because the roof has a strict load limit. Some of its herbs are harvested each Friday.",
        prompt: "Which sentence explains a design choice?",
        options: [
          "To stay within the roof’s load limit, the designers chose shallow containers.",
          "The garden opened in June and contains herbs.",
          "Some herbs are harvested on Fridays.",
          "The designers planted herbs in a garden above street level.",
        ],
        answer:
          "To stay within the roof’s load limit, the designers chose shallow containers.",
        explanation:
          "The choice of shallow containers is a design decision, and the load limit explains it. The other sentences give dates, activities, or location.",
        hint: "Select both the decision and the reason behind it.",
      },
      {
        id: "rw3-16",
        skill: "Rhetorical synthesis",
        difficulty: "Hard",
        passage:
          "Notes: Sample A and Sample B each contained 200 fibers. Twenty fibers in A and 30 in B showed fraying. A and B came from different storage rooms. The question is whether a new packing material reduced damage.",
        prompt:
          "Which sentence accurately reports the difference while acknowledging a limitation?",
        options: [
          "Both samples had equal damage rates because they contained equal numbers of fibers.",
          "Different storage rooms show that packing could not have affected either sample.",
          "A had a lower proportion of frayed fibers, but storage-room differences complicate attributing the gap to packing material.",
          "The packing material prevented exactly ten fibers from fraying in A.",
        ],
        answer:
          "A had a lower proportion of frayed fibers, but storage-room differences complicate attributing the gap to packing material.",
        explanation:
          "The proportions are 10% and 15%. Different rooms introduce an alternative explanation, without proving that packing had no effect.",
        hint: "Preserve both the observed comparison and the limit on causal inference.",
      },
      {
        id: "rw3-17",
        skill: "Transitions",
        difficulty: "Hard",
        passage:
          "The engineer did not reject the measurements themselves. _____, she challenged the assumption that the two devices had been tested at comparable temperatures.",
        prompt:
          "Which transition most precisely corrects a possible misunderstanding?",
        options: ["For instance", "Rather", "Likewise", "Consequently"],
        answer: "Rather",
        explanation:
          "The first sentence rules out one interpretation of the objection; the second substitutes its actual target. “Rather” signals that correction.",
        hint: "Check whether the second sentence gives an example or replaces an interpretation.",
      },
      {
        id: "rw3-18",
        skill: "Rhetorical synthesis",
        difficulty: "Hard",
        passage:
          "Notes: A relay’s first leg runs along a straight road. Its second leg winds through a park. Each leg is exactly four kilometers. A reporter wants to emphasize a common feature while acknowledging a difference.",
        prompt: "Which sentence achieves the reporter’s goal?",
        options: [
          "Although one leg follows a straight road and the other winds through a park, both cover four kilometers.",
          "The park leg follows a winding route after the straight road.",
          "The first runners cover a straight section of road.",
          "Road conditions and park conditions may affect finishing times.",
        ],
        answer:
          "Although one leg follows a straight road and the other winds through a park, both cover four kilometers.",
        explanation:
          "The subordinate clause acknowledges different routes, and the main clause emphasizes the shared length. The other choices omit or invent a detail.",
        hint: "Put the common feature in the foreground of the comparison.",
      },
      {
        id: "rw3-19",
        skill: "Transitions",
        difficulty: "Hard",
        passage:
          "The restoration team had good reason to use the original hinge design: surviving examples had lasted decades. _____, the team selected a different design because the replacement door was much heavier.",
        prompt: "Which transition best marks the relationship?",
        options: [
          "Specifically",
          "Accordingly",
          "For this reason",
          "Nevertheless",
        ],
        answer: "Nevertheless",
        explanation:
          "The first sentence gives a reason for one choice, but the team makes a different one. “Nevertheless” introduces the outcome despite the stated reason.",
        hint: "Decide whether the team followed the reason in the first sentence.",
      },
      {
        id: "rw3-20",
        skill: "Rhetorical synthesis",
        difficulty: "Hard",
        passage:
          "Notes: Students measured the same wire three times with one ruler. They obtained 42.1, 42.1, and 42.2 centimeters. The ruler’s markings were not checked against a standard. The writer wants to distinguish consistency from accuracy.",
        prompt: "Which statement best meets the goal?",
        options: [
          "Three similar readings prove that the ruler’s markings are accurate.",
          "Differences between readings prove that all measurements are equally far from the true length.",
          "The readings agree closely, but an unchecked ruler leaves open whether they are close to the true length.",
          "The wire’s true length must be 42.1 centimeters because that result appeared twice.",
        ],
        answer:
          "The readings agree closely, but an unchecked ruler leaves open whether they are close to the true length.",
        explanation:
          "The close cluster supports repeatability. Accuracy requires a trustworthy relation to a standard, which the students did not check.",
        hint: "Ask what repeated readings can establish without a reference standard.",
      },
    ],
  },
  {
    subject: subjects[1],
    domain: domains[7],
    items: [
      {
        id: "rw4-practice-1",
        skill: "Pronouns",
        difficulty: "Hard",
        passage:
          "The coordinator will lend the tripod to _____ signs it out before noon.",
        prompt: "Which pronoun correctly completes the sentence?",
        options: ["whomever", "whom", "whose", "whoever"],
        answer: "whoever",
        explanation:
          "The preposition “to” introduces the whole clause. Inside that clause, the pronoun is the subject of “signs,” so the subject form “whoever” is correct.",
        hint: "Determine the pronoun’s role inside the clause that contains “signs.”",
      },
      {
        id: "rw4-practice-2",
        skill: "Grammar",
        difficulty: "Easy",
        passage:
          "The note reads, “Please _____ the measuring tape on the shelf after use.”",
        prompt: "Which word correctly completes the instruction?",
        options: ["leaving", "left", "leave", "leaves"],
        answer: "leave",
        explanation:
          "An instruction uses the base form of the verb with an understood subject “you.” The correct imperative is “leave.”",
        hint: "Read the sentence as a direct request to the reader.",
      },
      {
        id: "rw4-practice-3",
        skill: "Grammar",
        difficulty: "Medium",
        passage:
          "The drawer was stuck _____ the cabinetmaker loosened its runners.",
        prompt:
          "Which choice correctly joins the clauses and shows that the repair followed the problem?",
        options: [" during", ", so", ", although", " despite"],
        answer: ", so",
        explanation:
          "Both “the drawer was stuck” and “the cabinetmaker loosened its runners” can stand alone. A comma plus “so” connects them and signals the repair as a response.",
        hint: "Select a connector that conveys consequence.",
      },
      {
        id: "rw4-7",
        skill: "Pronouns",
        difficulty: "Easy",
        passage:
          "The volunteers washed the brushes and then placed _____ in a drying rack.",
        prompt: "Which word correctly refers to the brushes?",
        options: ["its", "them", "it", "they"],
        answer: "them",
        explanation:
          "“Brushes” is plural, and the pronoun is the object of “placed.” The plural object form is “them.”",
        hint: "Check both number and grammatical role.",
      },
      {
        id: "rw4-8",
        skill: "Verb tense",
        difficulty: "Easy",
        passage:
          "Every Saturday, the boat club _____ its equipment before launching the first boat.",
        prompt: "Which choice completes the sentence?",
        options: ["checks", "checking", "to check", "check yesterday"],
        answer: "checks",
        explanation:
          "The singular subject “club” takes “checks.” Simple present expresses the regularly repeated action indicated by “Every Saturday.”",
        hint: "The time phrase describes a routine.",
      },
      {
        id: "rw4-9",
        skill: "Punctuation",
        difficulty: "Easy",
        passage:
          "A single teacher owns the notebook on the desk. Which sentence expresses that ownership correctly?",
        prompt:
          "Choose the sentence that follows Standard English conventions.",
        options: [
          "The teachers notebook is on the desk.",
          "The teachers’ notebook is on the desk.",
          "The teacher notebook’s is on the desk.",
          "The teacher’s notebook is on the desk.",
        ],
        answer: "The teacher’s notebook is on the desk.",
        explanation:
          "A singular noun usually takes apostrophe-s to show possession. “Teachers’” would indicate multiple teachers.",
        hint: "Decide whether the owner is singular or plural.",
      },
      {
        id: "rw4-10",
        skill: "Subject-verb agreement",
        difficulty: "Easy",
        passage: "Near the gate, two carved wooden posts _____ a welcome sign.",
        prompt: "Which choice correctly completes the sentence?",
        options: ["has supported", "is supporting", "support", "supports"],
        answer: "support",
        explanation:
          "The subject “two carved wooden posts” is plural. The plural present-tense verb is “support.”",
        hint: "Ignore the introductory phrase when locating the subject.",
      },
      {
        id: "rw4-11",
        skill: "Sentence structure",
        difficulty: "Easy",
        passage:
          "The studio’s windows face north. They provide steady light for drawing.",
        prompt:
          "Which revision combines the sentences into one complete sentence?",
        options: [
          "Facing north the studio’s windows, steady light for drawing.",
          "The studio’s windows face north and provide steady light for drawing.",
          "The studio’s windows facing north and providing steady light for drawing.",
          "The studio’s windows face north, they provide steady light for drawing.",
        ],
        answer:
          "The studio’s windows face north and provide steady light for drawing.",
        explanation:
          "One subject, “windows,” takes two coordinated verbs, “face” and “provide.” This creates a complete sentence without a comma splice.",
        hint: "Look for a finite verb and a clear link between the actions.",
      },
      {
        id: "rw4-12",
        skill: "Subject-verb agreement",
        difficulty: "Medium",
        passage:
          "Neither the label on the door nor the notices on the walls _____ instructions for weekend visitors.",
        prompt: "Which choice follows Standard English conventions?",
        options: ["provides", "has provided", "is providing", "provide"],
        answer: "provide",
        explanation:
          "With “neither … nor,” the verb agrees with the nearer subject. “Notices” is plural, so the correct form is “provide.”",
        hint: "Locate the subject closer to the blank.",
      },
      {
        id: "rw4-13",
        skill: "Verb tense",
        difficulty: "Medium",
        passage:
          "By the time the audience entered at seven, the technicians _____ the final sound check.",
        prompt:
          "Which verb form most clearly marks completion before a second past event?",
        options: ["are finishing", "finish", "had finished", "will finish"],
        answer: "had finished",
        explanation:
          "The audience’s entry is a past event. The past perfect “had finished” marks an action completed before that event.",
        hint: "Use the tense that places one past action before another.",
      },
      {
        id: "rw4-14",
        skill: "Punctuation",
        difficulty: "Medium",
        passage:
          "A display label reads, “The restored telescope, a gift from two alumni, now stands in the hall.”",
        prompt:
          "Why is the phrase “a gift from two alumni” enclosed in commas?",
        options: [
          "It introduces a list of instruments.",
          "It adds removable information about the telescope.",
          "It separates the verb from its direct object.",
          "It names the location where the telescope stands.",
        ],
        answer: "It adds removable information about the telescope.",
        explanation:
          "The sentence remains complete as “The restored telescope now stands in the hall.” The commas set off a supplemental noun phrase.",
        hint: "Read the sentence after removing the phrase.",
      },
      {
        id: "rw4-15",
        skill: "Sentence structure",
        difficulty: "Medium",
        passage:
          "The singer wanted her recital to include three activities: performing a duet, introducing a new song, and _____.",
        prompt: "Which choice keeps the list parallel?",
        options: [
          "answering audience questions",
          "she answers audience questions",
          "audience questions to answer",
          "to answer audience questions",
        ],
        answer: "answering audience questions",
        explanation:
          "The first two items begin with -ing verb forms. “Answering audience questions” matches both their grammatical structure and activity meaning.",
        hint: "Match the form of “performing” and “introducing.”",
      },
      {
        id: "rw4-16",
        skill: "Pronouns",
        difficulty: "Medium",
        passage:
          "The coordinator spoke with Imani and _____ before the doors opened.",
        prompt: "Which choice correctly completes the sentence?",
        options: ["I", "we", "he", "me"],
        answer: "me",
        explanation:
          "“With” takes an object. Removing “Imani and” makes the form clear: the coordinator spoke with me.",
        hint: "Test the pronoun after the preposition by itself.",
      },
      {
        id: "rw4-17",
        skill: "Punctuation",
        difficulty: "Hard",
        passage:
          "The kiln’s instruction card lists two cooling stages _____ the first lasts one hour, and the second continues overnight.",
        prompt:
          "Which punctuation correctly introduces an explanation of the two stages?",
        options: [
          "no punctuation after “stages”",
          "a colon after “stages”",
          "a comma after “stages”",
          "an apostrophe after “stages”",
        ],
        answer: "a colon after “stages”",
        explanation:
          "The words through “stages” form a complete clause. A colon can introduce the explanation that follows. A comma alone would join independent clauses incorrectly.",
        hint: "Check whether the words before the blank form a complete clause.",
      },
      {
        id: "rw4-18",
        skill: "Subject-verb agreement",
        difficulty: "Hard",
        passage:
          "Along the rim of the bowl, between two bands of dark glaze, _____ a series of faint painted dots.",
        prompt: "Which choice follows Standard English conventions?",
        options: ["runs", "run", "have run", "are running"],
        answer: "runs",
        explanation:
          "The subject follows the verb in this inverted sentence. Its head is singular “series,” so “runs” agrees. “Dots” belongs to the modifying phrase “of faint painted dots.”",
        hint: "Reorder the sentence so the subject comes first.",
      },
      {
        id: "rw4-19",
        skill: "Sentence structure",
        difficulty: "Hard",
        passage:
          "Only one collection in the archive consists entirely of postcards. _____ contains handwritten maps on the reverse of several cards.",
        prompt: "Which choice completes the text with a complete sentence?",
        options: [
          "Assembling that collection over twenty years,",
          "That collection, which",
          "Of the collections assembled, which",
          "That collection, assembled over twenty years,",
        ],
        answer: "That collection, assembled over twenty years,",
        explanation:
          "“That collection” supplies the subject of “contains.” The paired commas set off the participial phrase. The other choices fail to provide a complete main-clause subject in this context.",
        hint: "Remove interrupting material and check for a subject paired with “contains.”",
      },
      {
        id: "rw4-20",
        skill: "Verb tense",
        difficulty: "Hard",
        passage:
          "An account written in 1980 states that the bridge had closed two years earlier and _____ the following spring. The sentence reports a planned reopening from the perspective of 1980.",
        prompt: "Which choice most clearly conveys that time relationship?",
        options: [
          "reopens yesterday",
          "had been reopening two years before",
          "would reopen",
          "has reopened",
        ],
        answer: "would reopen",
        explanation:
          "“Would reopen” expresses an event that was future relative to the past reporting time. The earlier closing remains in past perfect.",
        hint: "Place the reopening after the date of the past account.",
      },
    ],
  },
];

export const questions: Question[] = [
  ...materials,
  ...additionalMaterials,
].flatMap(({ subject, domain, items }) =>
  items.map((item) => ({
    ...item,
    subject,
    domain,
    source: "SAT Studio original",
    rights: "Original project educational content",
  })),
);

export type Lesson = {
  title: string;
  subject: Question["subject"];
  domain: string;
  theory: string;
  example: string;
  formula?: string;
};
export const lessons: Lesson[] = [
  {
    subject: subjects[0],
    domain: domains[0],
    title: "Linear equations",
    theory:
      "Undo operations on both sides to preserve equality. Start with addition or subtraction before dividing by the coefficient.",
    example:
      "In 5x + 8 = 33, subtract 8 to get 5x = 25. Divide by 5 to find x = 5.",
    formula: "ax+b=c",
  },
  {
    subject: subjects[0],
    domain: domains[0],
    title: "Linear functions",
    theory:
      "The slope measures the change in output per unit of input. The intercept gives the output at input zero.",
    example:
      "A workshop begins with 28 bags and fills 6 per hour. Its count after 3 hours is 28 + 6 × 3 = 46.",
    formula: "y=mx+b",
  },
  {
    subject: subjects[0],
    domain: domains[0],
    title: "Linear inequalities",
    theory:
      "Solve the inequality first, then interpret the allowed values in context. Multiplying or dividing by a negative reverses the inequality.",
    example:
      "A $40 budget and a $7 fee leave $33. At $5 per ticket, t ≤ 6.6, so at most 6 whole tickets fit.",
    formula: "ax+b\\le c",
  },
  {
    subject: subjects[0],
    domain: domains[0],
    title: "Systems of equations",
    theory:
      "A solution must make both relationships true. Add or subtract equations to eliminate one variable, or substitute one expression into the other.",
    example:
      "If x + y = 10 and x − y = 4, adding gives 2x = 14. Then x = 7 and y = 3.",
    formula: "\\begin{cases}x+y=10\\\\x-y=4\\end{cases}",
  },
  {
    subject: subjects[0],
    domain: domains[0],
    title: "Linear models",
    theory:
      "Translate fixed quantities into an intercept and repeated changes into a slope. Keep track of the units of each quantity.",
    example:
      "A potter charges $18 per order plus $4 per cup. An order of 7 cups costs $18 + $28 = $46.",
    formula: "C=b+mn",
  },
  {
    subject: subjects[0],
    domain: domains[0],
    title: "Equivalent equations",
    theory:
      "After simplification, identical coefficients and constants give infinitely many solutions. Identical coefficients with different constants give none.",
    example:
      "Expanding 3(x − 2) = 3x − 6 leaves the same expression on both sides. Every real value of x works.",
    formula: "a(x+b)=ax+ab",
  },
  {
    subject: subjects[0],
    domain: domains[1],
    title: "Quadratic equations",
    theory:
      "To solve a factorable quadratic, set it equal to zero and factor it. At least one factor of a product equal to zero must be zero.",
    example: "x² − 7x + 12 = (x − 3)(x − 4). The roots are 3 and 4.",
    formula: "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
  },
  {
    subject: subjects[0],
    domain: domains[1],
    title: "Polynomial expressions",
    theory:
      "Use the distributive property to multiply expressions. Combine terms only when their variable powers match.",
    example: "(x + 2)(x − 5) = x² − 5x + 2x − 10 = x² − 3x − 10.",
    formula: "a(b+c)=ab+ac",
  },
  {
    subject: subjects[0],
    domain: domains[1],
    title: "Exponential functions",
    theory:
      "Equal time intervals multiply an exponential quantity by the same factor. Divide elapsed time by the period length to count the intervals.",
    example:
      "A filter removes half the particles every 5 minutes. After 10 minutes, 120 particles fall to 120 × (1/2)² = 30.",
    formula: "N(t)=N_0 a^{t/p}",
  },
  {
    subject: subjects[0],
    domain: domains[1],
    title: "Rational expressions",
    theory:
      "Factor numerator and denominator before simplifying. Dividing by a common factor preserves the expression only where the original denominator is nonzero.",
    example:
      "(x² − 9)/(x − 3) equals x + 3 for x ≠ 3, since x² − 9 = (x − 3)(x + 3).",
    formula: "a^2-b^2=(a-b)(a+b)",
  },
  {
    subject: subjects[0],
    domain: domains[1],
    title: "Radicals",
    theory:
      "The principal square root is nonnegative. Isolate the radical, square both sides, then test candidates in the original equation.",
    example:
      "For √(2x + 3) = 5, squaring gives 2x + 3 = 25. The candidate x = 11 works because √25 = 5.",
    formula: "\\sqrt{u}=v\\implies u=v^2",
  },
  {
    subject: subjects[0],
    domain: domains[1],
    title: "Nonlinear equations",
    theory:
      "When two graphs intersect, their equations give the same output at the same input. Equate expressions and solve for the input first.",
    example:
      "For y = x² and y = x + 2, write x² − x − 2 = 0. Factoring gives x = −1 or 2, so intersections are (−1, 1) and (2, 4).",
    formula: "f(x)=g(x)",
  },
  {
    subject: subjects[0],
    domain: domains[2],
    title: "Ratios and proportions",
    theory:
      "A ratio gives relative amounts. When a total is split according to a ratio, sum the ratio parts before finding each share.",
    example:
      "In a 2:5 mix with 35 grams total, each part is 35/7 = 5 grams. The first ingredient weighs 10 grams.",
    formula: "\\text{share}=\\text{total}\\cdot\\frac{a}{a+b}",
  },
  {
    subject: subjects[0],
    domain: domains[2],
    title: "Percentages",
    theory:
      "Convert a percent change to a multiplier. For successive changes, multiply the factors in sequence.",
    example:
      "Increasing $80 by 10% gives $88. Reducing that by 10% gives $79.20 because the second change uses a new base.",
    formula: "F=I(1+r)",
  },
  {
    subject: subjects[0],
    domain: domains[2],
    title: "Probability",
    theory:
      "For equally likely outcomes, count the favorable outcomes and divide by the total. A probability lies between zero and one.",
    example:
      "Selecting a vowel from the distinct letters in PLANE has probability 2/5, since A and E are two of five equally likely choices.",
    formula: "P(E)=\\frac{\\#E}{\\#S}",
  },
  {
    subject: subjects[0],
    domain: domains[2],
    title: "Statistics",
    theory:
      "The mean uses every observation. The median is the middle after sorting, so a single very large value generally affects the mean more.",
    example: "The values 2, 4, and 12 have mean 18/3 = 6 and median 4.",
    formula: "\\bar{x}=\\frac{\\sum x_i}{n}",
  },
  {
    subject: subjects[0],
    domain: domains[2],
    title: "Data interpretation",
    theory:
      "Generalize a random sample only to the population it represents. A sample taken from one location or time may miss important groups.",
    example:
      "A random sample of one school's seniors can estimate opinions of that school's seniors. It gives no direct sample of first-year students.",
  },
  {
    subject: subjects[0],
    domain: domains[2],
    title: "Tables and graphs",
    theory:
      "Read labels, units, and denominators before comparing. The largest count need not be the largest fraction.",
    example:
      "A class with 8 of 10 submissions has an 80% rate. A class with 12 of 20 has a 60% rate despite its higher count.",
    formula: "r=\\frac{\\text{part}}{\\text{whole}}",
  },
  {
    subject: subjects[0],
    domain: domains[2],
    title: "Scatterplots",
    theory:
      "A scatterplot pairs two measurements per observation. Use the direction and closeness of the points to describe association. A trend alone cannot establish causation.",
    example:
      "Around a fitted line y = 2x + 6, a point at (4, 16) has residual 16 − 14 = 2. Its observed value is 2 above the prediction.",
    formula: "e=y-\\hat y",
  },
  {
    subject: subjects[0],
    domain: domains[3],
    title: "Lines and angles",
    theory:
      "A straight angle measures 180°. Vertical angles are equal, and adjacent angles forming a straight line are supplementary.",
    example:
      "Two adjacent straight-line angles x and 3x total 180°. Thus 4x = 180°, giving 45° and 135°.",
    formula: "\\alpha+\\beta=180^\\circ",
  },
  {
    subject: subjects[0],
    domain: domains[3],
    title: "Similar triangles",
    theory:
      "Corresponding angles of similar triangles match. Corresponding lengths scale by one common factor, and areas scale by its square.",
    example:
      "Increasing each side of a triangle by a factor of 3 increases its area by a factor of 9.",
    formula: "\\frac{A_2}{A_1}=k^2",
  },
  {
    subject: subjects[0],
    domain: domains[3],
    title: "Circles",
    theory:
      "A radius reaches from center to edge, while a diameter spans the circle through its center. Identify which length is given before substituting.",
    example:
      "With diameter 14, r = 7. The area is 49π and the circumference is 14π.",
    formula: "C=2\\pi r,\\quad A=\\pi r^2",
  },
  {
    subject: subjects[0],
    domain: domains[3],
    title: "Area and volume",
    theory:
      "For a prism or cylinder, multiply base area by perpendicular height to get volume. Area uses square units and volume uses cubic units.",
    example:
      "A cylinder with radius 2 and height 7 has volume π × 2² × 7 = 28π.",
    formula: "V=Bh",
  },
  {
    subject: subjects[0],
    domain: domains[3],
    title: "Coordinate geometry",
    theory:
      "Find the horizontal and vertical changes between points. Their squares add to the square of the straight-line distance.",
    example:
      "Between (2, 1) and (5, 5), the changes are 3 and 4, so the segment has length 5.",
    formula: "d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}",
  },
  {
    subject: subjects[0],
    domain: domains[3],
    title: "Trigonometric functions",
    theory:
      "For an acute angle in a right triangle, label opposite and adjacent relative to that angle. The hypotenuse lies across from the right angle.",
    example:
      "An angle with opposite side 8, adjacent side 15, and hypotenuse 17 has sine 8/17 and tangent 8/15.",
    formula:
      "\\sin\\theta=\\frac{O}{H},\\quad\\cos\\theta=\\frac{A}{H},\\quad\\tan\\theta=\\frac{O}{A}",
  },
  {
    subject: subjects[1],
    domain: domains[4],
    title: "Central ideas",
    theory:
      "Look for a claim broad enough to account for the passage's main details. A true detail alone may be too narrow.",
    example:
      "A baker reports shortening mixing time and lowering oven temperature to improve texture. Both details support a central idea about adjusting a process.",
  },
  {
    subject: subjects[1],
    domain: domains[4],
    title: "Supporting evidence",
    theory:
      "Identify what a claim predicts. Strong evidence directly bears on that prediction and helps distinguish it from competing explanations.",
    example:
      "To support a claim that a new sign reduces wrong turns, compare wrong-turn counts under otherwise similar conditions before and after installation.",
  },
  {
    subject: subjects[1],
    domain: domains[4],
    title: "Inferences",
    theory:
      "Draw a conclusion the given details support. Avoid filling gaps with assumptions about motivation or events outside the text.",
    example:
      "If a workshop added an evening session after day workers requested later hours, one can infer the new timing addresses an access problem.",
  },
  {
    subject: subjects[1],
    domain: domains[4],
    title: "Text and data interpretation",
    theory:
      "Check the claim's direction, groups, time interval, and units against the data. A table can support a pattern without explaining its cause.",
    example:
      "Counts of 11, 15, and 13 support a peak in the middle period. They do not support steady growth across all periods.",
  },
  {
    subject: subjects[1],
    domain: domains[5],
    title: "Words in context",
    theory:
      "Substitute a possible meaning into the sentence and check whether it preserves both logic and tone.",
    example:
      "In “her interest fueled the project,” fueled means sustained or drove. The context describes motivation rather than a literal supply of fuel.",
  },
  {
    subject: subjects[1],
    domain: domains[5],
    title: "Text structure and purpose",
    theory:
      "Describe what a detail does within the author's argument. It might supply an example, qualify a claim, or introduce an alternative explanation.",
    example:
      "After describing a useful outdoor tool, a sentence about its weakness in rain limits the conditions under which the opening praise applies.",
  },
  {
    subject: subjects[1],
    domain: domains[5],
    title: "Cross-text connections",
    theory:
      "State each author's position independently, then compare. Shared evidence may lead to different recommendations if the authors value different outcomes.",
    example:
      "Two planners value shade. One wants trees by playgrounds and one wants them by bus stops. They agree on the benefit and differ on placement.",
  },
  {
    subject: subjects[1],
    domain: domains[6],
    title: "Transitions",
    theory:
      "First name the relationship between adjacent ideas. Contrast, example, sequence, and consequence require different transition words.",
    example:
      "If a clay mixture dries too quickly and a potter adds moisture as a result, “therefore” connects the observed problem to the response.",
  },
  {
    subject: subjects[1],
    domain: domains[6],
    title: "Rhetorical synthesis",
    theory:
      "Read the writing goal before choosing details. Select and connect only the notes that serve the requested comparison or explanation.",
    example:
      "To emphasize similarities between two trails, give the starting point they share. To distinguish them, give their different lengths.",
  },
  {
    subject: subjects[1],
    domain: domains[7],
    title: "Subject-verb agreement",
    theory:
      "Find the subject's head noun. Prepositional phrases between it and the verb can contain a distracting noun with a different number.",
    example:
      "In “The box of shells sits by the window,” singular “box” governs “sits.”",
  },
  {
    subject: subjects[1],
    domain: domains[7],
    title: "Verb tense",
    theory:
      "Use time markers and the sequence of actions to select a tense. A finished event at a specified past time calls for a past-tense verb.",
    example:
      "“Yesterday the students mapped the creek” uses “mapped” because yesterday names a completed time in the past.",
  },
  {
    subject: subjects[1],
    domain: domains[7],
    title: "Punctuation",
    theory:
      "A colon may introduce an explanation or list after a complete clause. A semicolon may join closely related independent clauses.",
    example:
      "“She packed two items: gloves and a brush.” The words before the colon can stand alone.",
  },
  {
    subject: subjects[1],
    domain: domains[7],
    title: "Pronouns",
    theory:
      "Check the pronoun's antecedent, number, case, and possessive form. An apostrophe in “it’s” signals a contraction.",
    example:
      "“The jug lost its lid” needs a possessive. Replacing “its” with “it is” would make the sentence ungrammatical.",
  },
  {
    subject: subjects[1],
    domain: domains[7],
    title: "Sentence structure",
    theory:
      "Place an introductory modifying phrase next to the subject it describes. Make sure that subject could logically perform the action.",
    example:
      "“Carrying the canvas, Noor entered the studio” makes Noor the carrier. Replacing Noor with the studio would misplace the modifier.",
  },
  {
    subject: subjects[1],
    domain: domains[7],
    title: "Grammar",
    theory:
      "Join two independent clauses with a period, a semicolon, or a comma plus a coordinating conjunction. Choose a conjunction that reflects their relationship.",
    example:
      "“Rain fell, but the match continued” joins two complete clauses. “But” conveys an outcome that contrasts with what rain might lead one to expect.",
  },
];

export const vocabulary = [
  {
    word: "corroborate",
    definition: "To support a claim with independent evidence.",
    example:
      "A second set of measurements corroborated the first team’s result.",
  },
  {
    word: "tentative",
    definition: "Subject to revision as more information becomes available.",
    example: "The curator offered a tentative date for the unsigned painting.",
  },
  {
    word: "elusive",
    definition: "Difficult to find, capture, or define.",
    example:
      "The source of the clicking noise remained elusive until the fan stopped.",
  },
  {
    word: "concede",
    definition: "To acknowledge a point, often after disagreement.",
    example:
      "The reviewer conceded that the simpler instrument was easier to repair.",
  },
  {
    word: "discern",
    definition: "To recognize or distinguish something with care.",
    example:
      "At dawn, the surveyors could just discern the ridge beyond the trees.",
  },
  {
    word: "conventional",
    definition: "Following established custom or practice.",
    example:
      "The poet kept a conventional rhyme scheme while experimenting with line length.",
  },
  {
    word: "substantiate",
    definition: "To provide evidence that establishes or strengthens a claim.",
    example:
      "The editor requested records to substantiate the reported attendance.",
  },
  {
    word: "ambiguous",
    definition: "Open to more than one reasonable interpretation.",
    example:
      "The ambiguous label left viewers unsure which vase the date described.",
  },
  {
    word: "sustain",
    definition: "To maintain or support over time.",
    example:
      "A series of small grants helped sustain the neighborhood archive.",
  },
  {
    word: "modest",
    definition: "Limited in size, amount, or scope.",
    example:
      "The revised schedule produced a modest reduction in waiting time.",
  },
  {
    word: "retain",
    definition: "To keep or preserve.",
    example: "The translator tried to retain the original poem’s light tone.",
  },
  {
    word: "attribute",
    definition:
      "To explain something as arising from a particular cause or source.",
    example:
      "Researchers could not attribute the difference to sunlight alone.",
  },
  {
    word: "reconcile",
    definition: "To bring apparently conflicting accounts into agreement.",
    example: "The new timeline helped reconcile the two witnesses’ accounts.",
  },
  {
    word: "incidental",
    definition: "Secondary to the main purpose or occurring as a by-product.",
    example:
      "The stones found during planting were incidental to the garden project.",
  },
  {
    word: "feasible",
    definition: "Possible to carry out under the circumstances.",
    example: "The shorter route made a same-day return feasible.",
  },
  {
    word: "precise",
    definition: "Exact or carefully specified.",
    example: "The builder gave precise measurements for each shelf.",
  },
];

export const formulas = lessons.flatMap((lesson) =>
  lesson.formula
    ? [
        {
          title: lesson.title,
          formula: lesson.formula,
          example: lesson.example,
        },
      ]
    : [],
);
