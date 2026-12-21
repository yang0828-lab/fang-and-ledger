/**
 * Chapter 1 — "The Name in the Margin"
 *
 * Story data only. The engine in src/engine never needs to change for a new
 * chapter: copy this shape, register it in src/story/index.ts, and run npm test.
 *
 * - speaker "narrator" is the second-person camera. The others speak out loud.
 * - Set background or portrait only when the picture should change.
 *   Omit them to keep the last image. portrait "none" clears the face.
 * - Relationship points live on choices. setFlags remembers the choice so a
 *   later router can change the dialogue.
 * - A router is invisible. The first matching route wins.
 * - chapterEnd is the cliffhanger. The next tap opens the paywall.
 */
import type { AffinityDelta, Chapter, Choice, Line } from "./types";

function line(
  id: string,
  text: string,
  extra: Partial<Omit<Line, "id" | "text">> = {},
): Line {
  return { speaker: "narrator", ...extra, id, text };
}

function choice(
  id: string,
  text: string,
  next: string,
  affinity?: AffinityDelta,
): Choice {
  return { id, text, next, affinity, setFlags: [id] };
}

const clashChoices: Choice[] = [
  choice("clash_help", `"He was helping. Lower the sword."`, "help-1", {
    rafe: 2,
    damian: -1,
  }),
  choice("clash_spine", `"You're interrupting the work."`, "spine-1", {
    damian: 2,
    rafe: 1,
  }),
  choice("clash_between", "Step between them. Make them wait.", "between-1", {
    damian: 1,
    rafe: 1,
  }),
];

export const chapter1 = {
  id: "chapter-1",
  title: "The Name in the Margin",
  start: "street-1",
  choiceTarget: 9,
  lines: [
    // --- Marrow Lane ---
    line("street-1", "Rain on Marrow Lane doesn't fall. It aims.", {
      background: "street",
      portrait: "none",
      next: "street-2",
    }),
    line(
      "street-2",
      "The brass plate is too small for the building. Vesper & Grey. Private bank. By appointment. You have one, and a coat priced to hide your nerves.",
      { next: "street-3" },
    ),
    line(
      "street-3",
      "You turn thirty in nine days. The bank has your résumé, your references, and not that. You would like to keep one secret for a week.",
      { next: "street-4" },
    ),
    line(
      "street-4",
      "Your phone lights against the rain. No name. *Tonight. Come alone. Ask for the ledger, not the accounts.*",
      { next: "street-5" },
    ),
    line(
      "street-5",
      "You were hired to audit a bank, not to obey a blank message. You pocket the phone and go in. Curiosity has always been expensive.",
      { next: "door-1" },
    ),

    // --- The door ---
    line(
      "door-1",
      "The lobby was a chapel, once. You can tell by the height, and by the way the quiet feels like it reports to someone.",
      { background: "lobby", portrait: "rafe", next: "door-2" },
    ),
    line(
      "door-2",
      "The man at the inner door is a polite barricade. Scar through the left brow. Rain in his hair. His badge is in his pocket, unworn.",
      { next: "door-3" },
    ),
    line("door-3", `"You're the accountant."`, {
      speaker: "rafe",
      next: "door-4",
    }),
    line(
      "door-4",
      "He says it like a species. His eyes catch the sconce and go amber. Not a trick of the bulbs. Amber. Then he blinks, and he is only a man. Mostly.",
      { next: "door-5" },
    ),
    line(
      "door-5",
      `"Nora Vale. He said you'd be early. He likes early. He likes a lot of things that make normal people tired."`,
      {
        speaker: "rafe",
        choices: [
          choice("door_stare", "Hold his stare until he blinks.", "stare-1", { rafe: 2 }),
          choice("door_contract", "Hand over the contract. Keep it boring.", "contract-1", {
            rafe: 1,
          }),
          choice("door_tease", `"Do you greet everyone like a suspect?"`, "tease-1", { rafe: 1 }),
        ],
      },
    ),

    line(
      "stare-1",
      "You look at him the way you look at a column that will not reconcile. He lasts three seconds. Then his mouth tips, like you just cost him a private bet.",
      { next: "stare-2" },
    ),
    line("stare-2", `"All right. You've got a spine. Don't spend the whole thing in the lobby."`, {
      speaker: "rafe",
      next: "stare-3",
    }),
    line(
      "stare-3",
      "He steps aside. Close. Cedar, wet wool, and under it a forest that followed him into town and is pretending to be cologne.",
      { next: "walk-1" },
    ),

    line(
      "contract-1",
      `"Nora Vale. Retained at six. The addendum says I get a lamp, a desk, and nobody breathing on my pencil."`,
      { speaker: "nora", next: "contract-2" },
    ),
    line("contract-2", `"Cute addendum."`, { speaker: "rafe", next: "contract-3" }),
    line(
      "contract-3",
      "He doesn't take the page. He reads it from your hand, which means he also reads your wrist, the jump in it, the rain wicked into your cuff.",
      { next: "contract-4" },
    ),
    line("contract-4", `"Lamp works. Hovering's extra. I'm bad at not doing extra."`, {
      speaker: "rafe",
      next: "walk-1",
    }),

    line("tease-1", "He laughs. Short, surprised, and unfair to the chapel.", {
      next: "tease-2",
    }),
    line("tease-2", `"Favorite is a dangerous word in here. Try expected."`, {
      speaker: "rafe",
      next: "tease-3",
    }),
    line(
      "tease-3",
      "You hadn't said favorite. He heard it anyway. That is either a professional skill or a problem you do not have time to audit.",
      { next: "tease-4" },
    ),
    line(
      "tease-4",
      "He steps aside with a half-bow that is half mockery. You file the rest under not relevant. You already know you will lose the filing.",
      { next: "walk-1" },
    ),

    // --- Upstairs ---
    line(
      "walk-1",
      "Marble the color of old bone. A staircase with opinions. Upstairs, a clock ticks like it has been insulted.",
      { next: "walk-2" },
    ),
    line("walk-2", `"Elevator's moody. We'll walk. He'll pretend not to like that you did."`, {
      speaker: "rafe",
      next: "walk-3",
    }),
    line(
      "walk-3",
      "He. Not Mr. Vesper. Not the client. He, the way people name weather they are stuck inside.",
      { next: "walk-4" },
    ),
    line("walk-4", `"You don't work for the bank."`, { speaker: "nora", next: "walk-5" }),
    line(
      "walk-5",
      `"I work around it. Nights, mostly. Days when he asks, which is a ruder sentence than it sounds."`,
      { speaker: "rafe", next: "walk-6" },
    ),
    line(
      "walk-6",
      "A black-framed mirror on the landing. His reflection is late: the eyes flash, and then his do.",
      { next: "walk-7" },
    ),
    line("walk-7", "He sees you notice. He looks away first.", { next: "walk-8" }),
    line("walk-8", `"Old glass. Lies a little. Don't hold it against me."`, {
      speaker: "rafe",
      next: "meet-1",
    }),

    // --- Damian ---
    line("meet-1", "The office door opens before either of you knocks.", {
      background: "office",
      portrait: "damian",
      next: "meet-2",
    }),
    line(
      "meet-2",
      "Damian Vesper stands at the window as if the rain owes him an apology. Dark coat. Still hands. A face that is unfair, and knows it.",
      { next: "meet-3" },
    ),
    line(
      "meet-3",
      "He turns. His attention hits your throat before your eyes, then pretends it didn't. Your pulse trips. You pretend with it.",
      { next: "meet-4" },
    ),
    line(
      "meet-4",
      `"Miss Vale. You came alone. Good. I dislike audiences. I also dislike being pleased. Try not to make a habit of the second one."`,
      { speaker: "damian", next: "meet-5" },
    ),
    line(
      "meet-5",
      "His voice is low, every word set where he wants it. No handshake. Rain jewels the window and never touches his coat. Rafe is still wet. Damian treats weather like a rumor.",
      { next: "meet-6" },
    ),
    line("meet-6", `"She's cleared. I'll be in the hall."`, {
      speaker: "rafe",
      next: "meet-7",
    }),
    line(
      "meet-7",
      `"You'll be where I pay you to be, Mr. Calder. Tonight that is farther from this room."`,
      { speaker: "damian", next: "meet-8" },
    ),
    line(
      "meet-8",
      "They hold a look. Two kinds of stillness, one expensive carpet. Then Rafe goes. The door shuts like money.",
      { portrait: "damian", next: "meet-glass" },
    ),
    line(
      "meet-glass",
      "Dark glass behind the desk holds the lamp, the chair, and you. It does not hold him. You look again. You always check your work. Damian Vesper is not in the cabinet.",
      { next: "meet-note" },
    ),
    line(
      "meet-note",
      "You don't say vampire. Not here, not if you still want Monday. You write: no reflection. Check the lighting. The lighting is fine. You underline fine. Twice.",
      { next: "meet-ask" },
    ),
    line(
      "meet-ask",
      `"He thinks I collect dangerous things. He isn't wrong often enough to be comforting. Sit, if you like. People testify when they choose."`,
      {
        speaker: "damian",
        choices: [
          choice("meet_barb", `"You're shorter than the rumors."`, "barb-1", { damian: 2 }),
          choice("meet_direct", "Sit down. Get to the missing money.", "direct-1", { damian: 1 }),
          choice("meet_suspicion", `"Your security doesn't trust you."`, "sus-1", { damian: -1 }),
        ],
      },
    ),

    line(
      "barb-1",
      "A silence with excellent posture. The corner of his mouth considers mutiny, and stands down. Barely. His eyes flick to the cabinet. He knows exactly what you checked.",
      { next: "barb-2" },
    ),
    line(
      "barb-2",
      `"Rumors spend themselves on tragedy. Height barely gets a mention. Sit anyway. You've earned the chair by being unbearable."`,
      { speaker: "damian", next: "brief-1" },
    ),

    line(
      "direct-1",
      "You sit. You click your pen. He watches it like a small weapon, then like he respects it for being honest about that.",
      { next: "direct-2" },
    ),
    line(
      "direct-2",
      `"You may write down the mirror. I would, in your position. Men who open with the weather don't last here. The weather and I already have an understanding. Begin."`,
      { speaker: "damian", next: "brief-1" },
    ),

    line(
      "sus-1",
      "Whatever warmth was in the room gets put in a drawer. He doesn't look insulted. He looks interested, which is less comfortable.",
      { next: "sus-2" },
    ),
    line(
      "sus-2",
      `"Mr. Calder trusts daylight, and very little else. You may distrust me and the glass. The glass is the more honest of the two."`,
      { speaker: "damian", next: "sus-3" },
    ),
    line(
      "sus-3",
      `"If you came to be useful, open the notebook before I start liking you for the wrong reason."`,
      { speaker: "damian", next: "brief-1" },
    ),

    // --- The brief ---
    line(
      "brief-1",
      `"This bank does not misplace money. It misplaces time. Accounts opened on dates the city doesn't remember. Interest that compounds as if the depositor declined to die."`,
      { speaker: "damian", next: "brief-2" },
    ),
    line(
      "brief-2",
      "He slides the folder over. Your fingers meet his. Cool as marble pretending to be a man. You don't pull back. His gaze goes still, offended by its own interest.",
      { next: "brief-3" },
    ),
    line(
      "brief-3",
      `"The board wants a leak, because leaks can be fired. Listen to the books. They have been honest longer than the board has been alive."`,
      { speaker: "damian", next: "brief-4" },
    ),
    line(
      "brief-4",
      "The numbers are beautiful and wrong. A trust from 1894. A withdrawal every thirty-three years. Payee lines scratched until the paper thinned.",
      { next: "brief-5" },
    ),
    line(
      "brief-5",
      `"I hired you because you can read what people tried to make illegible. Also because your file bored me less than the others. I won't apologize for the ranking."`,
      { speaker: "damian", next: "brief-6" },
    ),
    line("brief-6", `"So. Why do you think you are actually in this room?"`, {
      speaker: "damian",
      choices: [
        choice("why_best", `"Because I'm the best you can buy."`, "best-1", { damian: 1 }),
        choice("why_witness", `"You needed a witness, not a loyalist."`, "wit-1", { damian: -1 }),
        choice("why_known", `"Because you already know me."`, "known-1", { damian: 2 }),
      ],
    }),

    line("best-1", "He looks, briefly, like a man who has been given a correct sum and enjoys it.", {
      next: "best-2",
    }),
    line("best-2", `"Correct. Humility is a hobby. I don't fund hobbies."`, {
      speaker: "damian",
      next: "hall-1",
    }),

    line("wit-1", "He doesn't smile. The lamp seems to notice.", { next: "wit-2" }),
    line("wit-2", `"Witnesses are a kind of leverage. I keep leverage in drawers."`, {
      speaker: "damian",
      next: "wit-3",
    }),
    line(
      "wit-3",
      "Soft, which is worse. You hold his eyes until he is the one who looks down at the folder. A small, expensive victory. You can already feel the invoice for it.",
      { next: "hall-1" },
    ),

    line(
      "known-1",
      "The rain gets louder, or the room gets quieter. He looks at you as if you set your hand on a bricked-up door.",
      { next: "known-2" },
    ),
    line(
      "known-2",
      `"If I knew you, I would not have let you through the front door with your name still entirely yours."`,
      { speaker: "damian", next: "known-3" },
    ),
    line(
      "known-3",
      "It should be a threat. It lands lower, and more honest, than he seems to have authorized. His hand stays on the desk, one inch from yours, and does not close the distance.",
      { next: "known-4" },
    ),
    line("known-4", `"Ask me again at the end of the night. Not a minute before."`, {
      speaker: "damian",
      next: "hall-1",
    }),

    // --- The corridor ---
    line(
      "hall-1",
      "He gives you a key colder than the fingers that pass it. In the corridor, Rafe is holding the wall up with one shoulder. Worry, dressed as irritation.",
      { background: "corridor", portrait: "rafe", next: "hall-2" },
    ),
    line(
      "hall-2",
      `"You look like you shook hands with a blizzard and thanked it for the opportunity."`,
      { speaker: "rafe", next: "hall-3" },
    ),
    line("hall-3", `"He doesn't shake hands."`, { speaker: "nora", next: "hall-4" }),
    line("hall-4", `"No. That's the nicest fact about him. The nicest fact is still a warning."`, {
      speaker: "rafe",
      next: "hall-5",
    }),
    line(
      "hall-5",
      "Sconces the color of old honey. Your steps vanish in the runner. His don't. He learned quiet for a living, and he resents it.",
      { next: "hall-6" },
    ),
    line(
      "hall-6",
      "Two fingers stop you, not quite on your sleeve. A door closes upstairs, very soft. He nods, as if he heard it first.",
      { next: "hall-7" },
    ),
    line(
      "hall-7",
      `"Don't be impressed. Hearing is the easy part. The hard part is not answering when something in this building growls back."`,
      { speaker: "rafe", next: "hall-8" },
    ),
    line(
      "hall-8",
      `"He told you the version that keeps you inside. You'll think staying was your idea. That's the trick he likes best."`,
      { speaker: "rafe", next: "hall-9" },
    ),
    line(
      "hall-9",
      `"Don't like him, Nora. And if you do, don't decide you're the exception. He collects exceptions. I cash his checks and I still flinch at his stairs."`,
      {
        speaker: "rafe",
        choices: [
          choice("hall_catch", `"I'm here to catch this, not to like him."`, "catch-1", {
            rafe: 2,
          }),
          choice("hall_noun", `"Give me a noun. Not a campfire."`, "noun-1", { rafe: 1 }),
          choice("hall_defend", `"He's been more honest than you."`, "def-1", {
            damian: 2,
            rafe: -1,
          }),
        ],
      },
    ),

    line("catch-1", "The grin is quick, fierce, and unfairly good.", { next: "catch-2" }),
    line("catch-2", `"Then catch it clean. If the numbers grow teeth, you call me. Not him."`, {
      speaker: "rafe",
      next: "catch-3",
    }),
    line(
      "catch-3",
      "You don't swear it. You nod. He treats the nod like a thing he can keep in a pocket, and some tightness leaves his jaw.",
      { next: "arch-1" },
    ),

    line(
      "noun-1",
      "His jaw works. He looks down the empty hall, then at the vein in your wrist, then away, annoyed with his own eyes.",
      { next: "noun-2" },
    ),
    line(
      "noun-2",
      `"A noun. Fine. He's old. Older than the plaque. Older than the idea of calling this place a bank. And he gets hungry in ways a kitchen can't fix."`,
      { speaker: "rafe", next: "noun-3" },
    ),
    line(
      "noun-3",
      "He believes every word. That's the trouble with true things said under bad light. They sound like folklore right up until they don't. He doesn't take the noun back.",
      { next: "arch-1" },
    ),

    line("def-1", "Rafe stops. The sound he lets out has no joke in it.", { next: "def-2" }),
    line("def-2", `"Honest. That's the word tonight."`, { speaker: "rafe", next: "def-3" }),
    line(
      "def-3",
      "What he looks at you with is not anger. It is worse. It is worry with your name already on it.",
      { next: "def-4" },
    ),
    line(
      "def-4",
      `"Keep the version you can live with. I'll keep the exit. Somebody in this building should have one."`,
      { speaker: "rafe", next: "arch-1" },
    ),

    // --- The archives ---
    line(
      "arch-1",
      "The archives are a throat. Iron shelves. Boxes from centuries that should not be neighbors. The lamp works. Past its gold island, the room keeps its own counsel.",
      { background: "archives", portrait: "none", next: "arch-2" },
    ),
    line(
      "arch-2",
      "You work. The world thins to ink and columns. Your mind catches a pattern by the ankle.",
      { next: "arch-3" },
    ),
    line(
      "arch-3",
      "Every thirty-three years a dormant account wakes, a name written back over a scratch. They weren't hiding payees. They were hiding birthdays.",
      { next: "arch-4" },
    ),
    line(
      "arch-4",
      "Under the scratches, one date repeats like a knuckle on a door. November third.",
      { next: "arch-5" },
    ),
    line(
      "arch-5",
      "Your birthday. Nine days from now. You did not put that in the engagement letter. You have the ridiculous sense that the room heard you notice.",
      { next: "arch-6" },
    ),
    line(
      "arch-6",
      "The door opens on coffee, and on Rafe, wearing the face of a man who talked himself into this twice.",
      { portrait: "rafe", next: "arch-7" },
    ),
    line(
      "arch-7",
      `"Archives coffee is a crime scene. I went to Halden and committed a smaller one. Black. You seem like you'd testify against syrup."`,
      { speaker: "rafe", next: "arch-8" },
    ),
    line(
      "arch-8",
      "He sets the cup by your elbow and does not leave. He reads over your shoulder. He is careful about the distance. The carefulness is the part your stomach takes personally.",
      { next: "arch-9" },
    ),
    line(
      "arch-9",
      `"You went quiet. In my experience that's either genius or dread. I have a professional preference."`,
      {
        speaker: "rafe",
        choices: [
          choice("arch_close", `Stay close. "Genius. Don't crowd it."`, "close-1", { rafe: 2 }),
          choice("arch_space", "Step back. Keep the page yours.", "space-1", { rafe: -1 }),
          choice("arch_ask", `"What does November third mean to him?"`, "ask-1", { rafe: 1 }),
        ],
      },
    ),

    line("close-1", "You don't move. Neither does he, except to brace a hand on the shelf above you. Not touching. A bracket of heat.", {
      next: "close-2",
    }),
    line(
      "close-2",
      "When you turn a page, your hair brushes his wrist. The sound he makes is low, brief, and not approved by anyone who signs his invoices. You both stare at the column as if the column did it.",
      { next: "close-3" },
    ),
    line("close-3", `"I'm not crowding. I'm stationed. Don't make me define the difference."`, {
      speaker: "rafe",
      next: "enter-1",
    }),

    line(
      "space-1",
      "You shift one inch. Polite. Absolute. He takes it without a sulk, which you like more than the coffee, and which you will not be telling him.",
      { next: "space-2" },
    ),
    line("space-2", `"Footnotes. Sure. I'll hold the door. If they bite, shout. I'll hear you."`, {
      speaker: "rafe",
      next: "space-3",
    }),
    line(
      "space-3",
      "He means it as a joke. His eyes refuse the assignment. From the doorway he watches the dark between the shelves more than he watches you. You notice which one makes you feel safer. You don't love the answer.",
      { next: "enter-1" },
    ),

    line("ask-1", `"November third."`, { speaker: "rafe", next: "ask-2" }),
    line("ask-2", "He says the date like it bruises.", { next: "ask-3" }),
    line(
      "ask-3",
      `"It's a door he doesn't open in front of me. Every few decades some genius tries the handle. If you're smart, you won't be the next hand."`,
      { speaker: "rafe", next: "ask-4" },
    ),
    line("ask-4", `"Too late. I was born holding it."`, { speaker: "nora", next: "ask-5" }),
    line(
      "ask-5",
      "You had not meant to say born. His face changes. Not fear for himself. Fear for you, bright and immediate, shoved under a scowl.",
      { next: "ask-6" },
    ),
    line("ask-6", `"Don't say that again where he can hear your blood agree with it."`, {
      speaker: "rafe",
      next: "enter-1",
    }),

    // --- The interruption ---
    line(
      "enter-1",
      "The lamp flickers. Damian is in the doorway. You did not hear the door. Of course you didn't.",
      { portrait: "damian", next: "enter-2" },
    ),
    line(
      "enter-2",
      `"Mr. Calder. The archives are not a den. If you need to shed your manners, the alley still takes walk-ins."`,
      { speaker: "damian", next: "enter-route" },
    ),
    line("enter-route", "", {
      router: true,
      routes: [
        { when: { allFlags: ["arch_close"] }, next: "enter-close" },
        { when: { allFlags: ["arch_space"] }, next: "enter-space" },
        { when: { allFlags: ["arch_ask"] }, next: "enter-ask" },
      ],
    }),
    line(
      "enter-close",
      "His eyes go to Rafe's hand, still braced on the shelf, and to the inch of air between that hand and your hair.",
      { next: "enter-close-b" },
    ),
    line("enter-close-b", `"How domestic. Should I have sent a basket."`, {
      speaker: "damian",
      next: "enter-q-route",
    }),
    line(
      "enter-space",
      "He takes in the distance you kept. For one annoying second he looks satisfied, as if the inch were a gift you meant for him.",
      { next: "enter-space-b" },
    ),
    line(
      "enter-space-b",
      `"At least the room still contains a boundary. I was beginning to miss the species."`,
      { speaker: "damian", next: "enter-q-route" },
    ),
    line("enter-ask", "The cold of his attention cuts past you and lands on Rafe.", {
      next: "enter-ask-b",
    }),
    line(
      "enter-ask-b",
      `"You've been telling stories. Stories are how panics start. Panics are how people bleed on my floors."`,
      { speaker: "damian", next: "enter-q-route" },
    ),
    line("enter-q-route", "", {
      router: true,
      routes: [
        { when: { allFlags: ["hall_catch"] }, next: "enter-q-catch" },
        { when: { allFlags: ["hall_noun"] }, next: "enter-q-noun" },
        { when: { allFlags: ["hall_defend"] }, next: "enter-q-def" },
      ],
    }),
    line(
      "enter-q-catch",
      `"Have you found my irregularity, Miss Vale, or are you still planning to catch me cleanly?"`,
      { speaker: "damian", choices: clashChoices },
    ),
    line(
      "enter-q-noun",
      `"Have you found the numbers? Or the noun Mr. Calder was so eager to spend?"`,
      { speaker: "damian", choices: clashChoices },
    ),
    line(
      "enter-q-def",
      `"You defended my honesty in the corridor. A risky investment. Has it paid, or have the books introduced themselves?"`,
      { speaker: "damian", choices: clashChoices },
    ),

    line(
      "help-1",
      "Rafe's shoulder drops a fraction. Someone stood on his side of the room, and he doesn't know where to put that, so he stands straighter. It is almost sweet. It is inconvenient.",
      { portrait: "rafe", next: "help-2" },
    ),
    line(
      "help-2",
      `"Helping. Is that the word for reading a woman's pulse like a second set of books?"`,
      { speaker: "damian", next: "help-3" },
    ),
    line("help-3", `"Watch your mouth."`, { speaker: "rafe", next: "help-4" }),
    line("help-4", `"I am. That's the difficulty."`, {
      speaker: "damian",
      next: "help-5",
    }),
    line(
      "help-5",
      "His gaze flicks, once, along the line of your throat, then away sharply, as if the glance broke a rule he wrote himself. Your pulse answers like a traitor. You hate, with professional clarity, that he can probably count it.",
      { next: "priv-1" },
    ),

    line("spine-1", "Silence. Then a laugh from him, one beat, bright as a match, and gone.", {
      next: "spine-2",
    }),
    line("spine-2", `"There. Bring that voice back to the numbers. They've been lonely."`, {
      speaker: "damian",
      next: "spine-3",
    }),
    line("spine-3", `"She's not your performing asset."`, { speaker: "rafe", next: "spine-4" }),
    line(
      "spine-4",
      `"No. She is nobody's. Which is why both of us should be more frightened than our faces are currently admitting."`,
      { speaker: "damian", next: "spine-5" },
    ),
    line(
      "spine-5",
      "He says it to you. Not to Rafe. It moves through you like a hand you didn't agree to and don't quite refuse.",
      { next: "priv-1" },
    ),

    line(
      "between-1",
      "You step between them. Winter in front of you. A banked fire at your back. Your palms stay open. It is how you approach a total that spooks.",
      { portrait: "nora", next: "between-2" },
    ),
    line(
      "between-2",
      `"Nobody is shedding anything in my archive. You can have your ancient masculine weather after I finish this column."`,
      { speaker: "nora", next: "between-3" },
    ),
    line("between-3", "Rafe snorts. Damian's eyes warm by one degree he will deny in writing.", {
      portrait: "damian",
      next: "between-4",
    }),
    line("between-4", `"Ancient. A careless word."`, { speaker: "damian", next: "between-5" }),
    line("between-5", `"An accurate one."`, { speaker: "rafe", next: "between-6" }),
    line(
      "between-6",
      "For a second they are both almost smiling, and you are standing inside the most dangerous truce of your career. The coffee goes cold. Nobody cares. Least of all you.",
      { next: "priv-1" },
    ),

    // --- Alone with him ---
    line(
      "priv-1",
      `"North stair, Mr. Calder. Now. If I am the monster on your brochure, you will not want to test the print in front of her."`,
      { speaker: "damian", portrait: "damian", next: "priv-2" },
    ),
    line("priv-2", "Rafe looks at you. It is a whole question, and he does not dress it up.", {
      portrait: "rafe",
      next: "priv-route",
    }),
    line("priv-route", "", {
      router: true,
      routes: [
        { when: { allFlags: ["clash_help"] }, next: "priv-help" },
        { when: { allFlags: ["clash_spine"] }, next: "priv-spine" },
        { when: { allFlags: ["clash_between"] }, next: "priv-between" },
      ],
    }),
    line("priv-help", "You nod, small. He goes. At the door his fingers rest on the frame. Not a touch of you. A promise left in the wood.", {
      next: "priv-help-b",
    }),
    line("priv-help-b", `"Ten minutes. Then I come back, whether he likes the door or not."`, {
      speaker: "rafe",
      next: "priv-3",
    }),
    line(
      "priv-spine",
      "He holds your eyes. Proud, irritated, and something tender he would rather not name where Damian can price it. Then he goes. The hall takes his heat with him.",
      { next: "priv-spine-b" },
    ),
    line(
      "priv-spine-b",
      "You feel the draft immediately. That is data. It is also not only data. You write neither version down.",
      { next: "priv-3" },
    ),
    line(
      "priv-between",
      "As he passes, his hand squeezes your elbow. Once. Brief. A question mark made of warmth. Then his boots count the corridor, measuring how fast he can come back.",
      { next: "priv-3" },
    ),
    line(
      "priv-3",
      "The door shuts. The archives exhale. Damian does not come closer. You understand, with a prickle, that the not-coming-closer is manners. It is costing him.",
      { portrait: "damian", next: "alive-route" },
    ),
    line("alive-route", "", {
      router: true,
      routes: [
        { when: { allFlags: ["why_known"] }, next: "alive-known" },
        { when: { allFlags: ["why_witness"] }, next: "alive-witness" },
        { when: { allFlags: ["why_best"] }, next: "alive-best" },
      ],
    }),
    line(
      "alive-known",
      `"You asked where I know you from. I am trying, with limited success, not to answer while you are this close. To the truth, and to me. Those are becoming the same distance."`,
      { speaker: "damian", next: "alive-after" },
    ),
    line(
      "alive-witness",
      `"You called yourself a witness. Witnesses leave once they have the story. I find I am already, unwisely, against that outcome."`,
      { speaker: "damian", next: "alive-after" },
    ),
    line(
      "alive-best",
      `"You told me you were the best. I believed you. What I show you next will try to make you wish I hadn't."`,
      { speaker: "damian", next: "alive-after" },
    ),
    line("alive-after", "He is not looking at the shelves anymore.", { next: "book-pitch" }),
    line(
      "book-pitch",
      `"There is a book that does not live in these boxes. Leather. Indecently heavy. It dislikes lamps. I have not opened it for anyone carrying your name in some time."`,
      { speaker: "damian", next: "book-time" },
    ),
    line(
      "book-time",
      "Some time. He shapes it like a century, then irons it flat. You hear the century anyway.",
      { next: "pace" },
    ),
    line(
      "pace",
      `"I meant to wait until you asked properly. You have a talent for ruining a man's pacing."`,
      {
        speaker: "damian",
        choices: [
          choice("book_ask", `"Show me the book you shouldn't."`, "askb-1", { damian: 2 }),
          choice("book_quiet", "Say nothing. Let the silence ask.", "quiet-1", { damian: 1 }),
          choice("book_demand", `"Confirm the pattern. Skip the theater."`, "demand-1", {
            damian: -1,
          }),
        ],
      },
    ),

    line(
      "askb-1",
      "He looks at you as if you reached into the pocket he does not admit to owning.",
      { next: "askb-2" },
    ),
    line(
      "askb-2",
      `"Supposed is a word for people who die on schedule. But yes. Since you asked. With that voice."`,
      { speaker: "damian", next: "askb-3" },
    ),
    line(
      "askb-3",
      "He stops. You can see the sentence replay and offend him. A flicker of horror, tailored back into elegance so fast you almost doubt it.",
      { next: "askb-4" },
    ),
    line(
      "askb-4",
      `"That was adjacent to a liberty. Consider it withdrawn. The offer stands. My phrasing can die in a ditch."`,
      { speaker: "damian", next: "shelf-1" },
    ),

    line(
      "quiet-1",
      "You say nothing. You let the quiet work, the way you do when a client is about to confess to a second set of books.",
      { next: "quiet-2" },
    ),
    line(
      "quiet-2",
      `"Most people spend words so a silence can't tell on them. You let it bill them. Deeply irritating. Come with me."`,
      { speaker: "damian", next: "shelf-1" },
    ),

    line("demand-1", "Something shutters behind his eyes. Not anger. An older door.", {
      next: "demand-2",
    }),
    line(
      "demand-2",
      `"You think the mystery is theater. I envy the life that taught you mysteries are optional."`,
      { speaker: "damian", next: "demand-3" },
    ),
    line(
      "demand-3",
      "He draws a key from his waistcoat. The metal looks dark, oily with age.",
      { next: "demand-4" },
    ),
    line(
      "demand-4",
      `"Confirm, then. And try not to look at me as if I am the sum that refuses to come out even."`,
      { speaker: "damian", next: "shelf-1" },
    ),

    // --- The book ---
    line(
      "shelf-1",
      "A cabinet behind the last shelf, the grip worn glossy by hands. The key turns as if it resented the wait.",
      { next: "shelf-2" },
    ),
    line(
      "shelf-2",
      "The ledger is ugly-beautiful. Black leather, pale at the cracks, dull silver on the corners. No title. It smells like iron and an empty church.",
      { next: "shelf-3" },
    ),
    line(
      "shelf-3",
      `"Names. Debts. A handful of mercies I regret indexing. Please don't call it a metaphor. It gets smug, and then I have to live with it."`,
      { speaker: "damian", next: "shelf-4" },
    ),
    line(
      "shelf-4",
      "He sets it down unopened. His fingers stay on the cover. A claim and a hesitation, wearing the same hand.",
      { next: "shelf-5" },
    ),
    line(
      "shelf-5",
      `"Ten minutes. I have postponed a call longer than is dignified. If the book is still shut when I return, I will tell you why it should have stayed that way."`,
      { speaker: "damian", next: "shelf-6" },
    ),
    line(
      "shelf-6",
      `"If it is open, my face will show more than I budgeted. I'd rather you not see that tonight. Vanity, or mercy. You're qualified to audit the difference."`,
      { speaker: "damian", next: "left-1" },
    ),
    line(
      "left-1",
      "He leaves. The latch misses. Above you, Rafe's boots circle once and stop. The ledger doesn't hum. It waits, polite and unbearable.",
      {
        portrait: "none",
        choices: [
          choice("open_now", "Open it the moment he's gone.", "now-1", { damian: -1 }),
          choice("open_wait", "Wait the ten minutes. Then open it.", "wait-1", { damian: 1 }),
          choice("open_careful", "Photograph it first, like a professional.", "care-1", {
            damian: 1,
          }),
        ],
      },
    ),

    line(
      "now-1",
      "You were not hired to be obedient. Obedience is how ugly numbers get pensions.",
      { next: "now-2" },
    ),
    line(
      "now-2",
      "His steps fade. Your hand is already on the cover. The leather is warm. Body-warm. You hate that you notice. You notice anyway.",
      { next: "now-3" },
    ),
    line(
      "now-3",
      "The clasp gives like it recognizes a pressure it has missed. The room seems to lean in to watch you work.",
      { next: "page-1" },
    ),

    line(
      "wait-1",
      "You give him the ten minutes. You drink the cold coffee. You reread November third until the digits look like a door you have already walked through in a dream.",
      { next: "wait-2" },
    ),
    line(
      "wait-2",
      "At minute ten, the hall is still empty. At minute eleven you understand that waiting was a courtesy, not a personality transplant.",
      { next: "wait-3" },
    ),
    line("wait-3", `You say, to nobody, "Invoice me for the minute." Then you open it.`, {
      next: "page-1",
    }),

    line(
      "care-1",
      "Chain of custody. You photograph the cover, the clasp, the unlatched door, the time. You do the job the way the job is done when the job is not a fairy tale.",
      { next: "care-2" },
    ),
    line("care-2", "Then you set two fingers on the clasp, only to test the give.", {
      next: "care-3",
    }),
    line(
      "care-3",
      "It opens under your hand with no key at all. A soft, eager sound, like a lock exhaling. Your photograph of a closed book is already a lie.",
      { next: "care-4" },
    ),
    line("care-4", `"Okay," you tell the book. "Rude."`, { speaker: "nora", next: "page-1" }),

    // --- The page ---
    line(
      "page-1",
      "The index is brown as dried roses. The dates start before this street had a name your family would know.",
      { background: "ledger", portrait: "none", next: "page-2" },
    ),
    line(
      "page-2",
      "Your eye wants one line. So does the page. It isn't subtle. A snare can feel kind, if it was built only for you.",
      {
        choices: [
          choice("read_name", "Read the line that is already your name.", "name-1"),
          choice("read_above", "Read the scratched line above it first.", "above-1", { rafe: 1 }),
          choice("read_margin", "Read the fresh note in the margin.", "margin-1", { damian: 1 }),
        ],
      },
    ),

    line(
      "name-1",
      "You go straight to it. Not a cousin. Not a coincidence with good branding. Your name, in a clerk's hand that learned its letters by gaslight.",
      { next: "name-2" },
    ),
    line(
      "name-2",
      "Nora Ellison Vale. Not the shorter name on your card. The full one. The one on your birth certificate. The N loops the way yours does when you are angry and in a hurry.",
      { next: "reveal-1" },
    ),

    line(
      "above-1",
      "You refuse the obvious line and read the one above it. Professional habit. Also, if you are honest, fear.",
      { next: "above-2" },
    ),
    line(
      "above-2",
      "Iseult Calder. Withdrawn. Returned. Withdrawn again. The last date is thirty-three years ago. In the margin, smaller: *blood-right passed forward. do not collect the daughter.*",
      { next: "above-3" },
    ),
    line(
      "above-3",
      "Calder. As in the man pacing a hole in the ceiling and calling it strategy. His name sits over yours like a coat left on your chair a century before you had one.",
      { next: "reveal-1" },
    ),

    line(
      "margin-1",
      "The margin is newer. The ink still shines, which is impossible, which you note anyway. Impossible is not the same thing as unrecorded.",
      { next: "margin-2" },
    ),
    line(
      "margin-2",
      "*She will come to the door herself. Do not invite her twice.* Under it, initials you can now price to the penny. D.V.",
      { next: "margin-3" },
    ),
    line(
      "margin-3",
      "He wrote this. He knew you were coming before you knew there was a door. The knowledge sits in your chest, hot and deeply unprofessional.",
      { next: "reveal-1" },
    ),

    // --- The name ---
    line(
      "reveal-1",
      "You read the line you were always going to read. Blinking doesn't smear it. Your hands are offensively steady.",
      { next: "reveal-entry" },
    ),
    line(
      "reveal-entry",
      "NORA ELLISON VALE\nOpened: 3 November 1894\nStatus: Dormant\nDue: the November she turns thirty",
      { format: "ledger", next: "reveal-born" },
    ),
    line(
      "reveal-born",
      "You were born on 3 November 1996. Same day. Wrong century. A hundred and two years early. You check twice. The year does not blink.",
      { next: "reveal-hand" },
    ),
    line(
      "reveal-hand",
      "Beneath his initials, a second line. A different century. The same hand you use when you are angry and signing things you intend to survive. *I consent to be found.*",
      { next: "reveal-phone" },
    ),
    line(
      "reveal-phone",
      "Your phone flares on the table. 10:14, then 10:14 again, then 3 Nov 1894. Tonight has to fight its way back onto the glass. Your pulse finally explains Rafe's interest in your wrist.",
      { next: "end-route" },
    ),
    line("end-route", "", {
      router: true,
      routes: [
        { when: { lead: "tie" }, next: "end-both-1" },
        { when: { lead: "damian" }, next: "end-damian-1" },
        { when: { lead: "rafe" }, next: "end-rafe-1" },
      ],
    }),

    line(
      "end-damian-1",
      "The cold arrives first. Person-shaped. A respectful distance behind your shoulder that your body refuses to experience as respectful.",
      { portrait: "damian", next: "end-damian-2" },
    ),
    line("end-damian-2", `"I asked you for ten minutes."`, {
      speaker: "damian",
      next: "end-damian-3",
    }),
    line(
      "end-damian-3",
      "You don't turn. If you turn, he will see your face, and the date, and the fact that you are not afraid in the shape he budgeted for.",
      { next: "end-damian-4" },
    ),
    line("end-damian-4", `"Close the book, Nora."`, {
      speaker: "damian",
      next: "end-damian-5",
    }),
    line(
      "end-damian-5",
      "Not Miss Vale. Nora. The leather warms under your palm like a living wrist. Somewhere above you, something large and furious starts to run. Boots. Or not only boots.",
      { next: "end-damian-6" },
    ),
    line("end-damian-6", `"Please."`, { speaker: "damian", next: "end-damian-7" }),
    line(
      "end-damian-7",
      "You have never heard that word in his mouth. It costs him. You can hear the price. You do not close the book.",
      {
        chapterEnd: true,
        ending: {
          headline: "He said please.",
          quote: "Close the book, Nora.",
          tease: "You don't. Something in the hall starts to run. Chapter 2 begins at the door.",
        },
      },
    ),

    line(
      "end-rafe-1",
      "The door hits the wall. Rafe fills it, rain on him from a sky that has no business being indoors. His eyes are bright, and they are plainly more than human.",
      { portrait: "rafe", next: "end-rafe-2" },
    ),
    line("end-rafe-2", `"Step away from the book."`, {
      speaker: "rafe",
      next: "end-rafe-3",
    }),
    line(
      "end-rafe-3",
      "His voice has dropped into a room under this one. He holds it carefully, the way you hold a door shut against a wind you still mean to be decent to.",
      { next: "end-rafe-4" },
    ),
    line(
      "end-rafe-4",
      `"I can hear your heart from the stair. I can hear his in the walls. That is not a sentence I wanted on our first night. Step away. I'm asking."`,
      { speaker: "rafe", next: "end-rafe-5" },
    ),
    line(
      "end-rafe-5",
      "Behind him, unhurried: Damian's step. The ink of your name gleams wet, as if it just now agreed to be true.",
      { next: "end-rafe-6" },
    ),
    line("end-rafe-6", `"Don't let him tell you what you owe."`, {
      speaker: "rafe",
      next: "end-rafe-7",
    }),
    line(
      "end-rafe-7",
      "His hand is out. He doesn't grab. The ledger tugs the other way, gentle as a finger hooked through yours. You don't step back.",
      {
        chapterEnd: true,
        ending: {
          headline: "His hand is out. He doesn't grab.",
          quote: "Don't let him tell you what you owe.",
          tease: "Damian is still walking toward you both. The ink is still wet.",
        },
      },
    ),

    line(
      "end-both-1",
      "They arrive together. It has to be an accident. Both of them look betrayed by having to share a doorway.",
      { portrait: "rafe", next: "end-both-2" },
    ),
    line("end-both-2", `"She's shaking."`, { speaker: "rafe", next: "end-both-3" }),
    line(
      "end-both-3",
      `"She is reading. Let her. She paid for the truth with the evening, and I am, apparently, a man who honors invoices."`,
      { speaker: "damian", next: "end-both-4" },
    ),
    line(
      "end-both-4",
      "You are not shaking. You are furious, and lit, and seen in a way that has nothing to do with the lamp. Damian's eyes find the date. Something old in his face breaks, very cleanly, and resets around the crack.",
      { portrait: "damian", next: "end-both-5" },
    ),
    line("end-both-5", `"That entry was sealed."`, {
      speaker: "damian",
      next: "end-both-6",
    }),
    line(
      "end-both-6",
      `"Not from her. It was never going to be sealed from her. You knew that when you wrote the margin."`,
      { speaker: "rafe", next: "end-both-7" },
    ),
    line(
      "end-both-7",
      "Upstairs, the old chapel clock strikes thirteen. Damian says, almost gentle, \"Nora. Look at me. Not at the page.\" You don't. The ink lifts toward your fingers like a wrist offering itself.",
      {
        speaker: "narrator",
        chapterEnd: true,
        ending: {
          headline: "The chapel clock struck thirteen.",
          quote: "Nora. Look at me. Not at the page.",
          tease: "You don't look up. Neither of them moves. The bank does.",
        },
      },
    ),
  ],
} satisfies Chapter;
