/**
 * Lab & Kitchen Escape — 7 Basic Science, Biology, Cooking & Chemistry Worlds (Ages 6-10)
 */

function makeQuips(name, extra) {
  return [
    ...extra,
    "I like hamburgers! Wait—is a sizzling burger a chemical change?!",
    `EUREKA! ${name} mixed vinegar and baking soda in the hallway!`,
    "Hehehe! Put on your safety goggles and run!",
    "Wait up! How many half-cups make one whole cup?!",
    "Hold still! My bubbling beaker is full of root beer foam!",
    "Science monsters love cheeseburgers AND volcanoes!",
    "Bet you can't answer my science riddle before I catch you!"
  ];
}

function makeDefeatQuips(name) {
  return [
    `Aww man! You're a total Junior Scientist—way too clever for ${name}!`,
    "Hmph! My baking-soda volcano fizzled out while you escaped!",
    "No fair! You know your biology, cooking, AND chemistry!",
    `Whoa! ${name} is giving you an A+ in Lab Science!`
  ];
}

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const QUESTION_BANKS = {
  kitchen: [
    { prompt: "How many 1/2 cups make 1 full cup of flour?", answer: "2 half-cups", wrong: ["1 half-cup", "4 half-cups", "6 half-cups"], icon: "🥣", fact: "Two halves always make one whole!" },
    { prompt: "Which spoon is BIGGER: a Tablespoon (tbsp) or a Teaspoon (tsp)?", answer: "Tablespoon", wrong: ["Teaspoon", "They are equal", "Neither"], icon: "🥄", fact: "1 Tablespoon equals 3 Teaspoons!" },
    { prompt: "What happens to liquid water when it gets super cold (32°F / 0°C)?", answer: "It freezes into ice", wrong: ["It turns into steam", "It turns purple", "It disappears"], icon: "🧊", fact: "Water freezes at 32°F (0°C)!" },
    { prompt: "What do you see rising when water boils at 212°F (100°C)?", answer: "Steam (water vapor)", wrong: ["Snowflakes", "Sand", "Oil"], icon: "♨️", fact: "Boiling turns liquid water into gas called steam!" },
    { prompt: "Which tool is best for measuring 1 cup of milk?", answer: "Liquid measuring cup", wrong: ["Ruler", "Thermometer", "Hammer"], icon: "🥛", fact: "Liquid measuring cups have a spout for pouring!" },
    { prompt: "What should you ALWAYS do before touching food in the kitchen?", answer: "Wash your hands with soap", wrong: ["Jump three times", "Wear sunglasses", "Turn off the lights"], icon: "🧼", fact: "Soap washes away invisible germs!" }
  ],
  garden: [
    { prompt: "Which part of a plant drinks up water from the soil?", answer: "Roots", wrong: ["Petals", "Seeds", "Thorns"], icon: "🌱", fact: "Roots act like tiny straws underground!" },
    { prompt: "What do green leaves use sunlight, water, and air to make?", answer: "Food for the plant", wrong: ["Sand", "Rocks", "Snow"], icon: "🌿", fact: "That process is called photosynthesis!" },
    { prompt: "Which animal is a MAMMAL (warm-blooded with fur or hair)?", answer: "Puppy", wrong: ["Frog", "Goldfish", "Turtle"], icon: "🐶", fact: "Mammals feed their babies milk and have fur or hair!" },
    { prompt: "How many legs does every insect (like an ant or bee) have?", answer: "6 legs", wrong: ["4 legs", "8 legs", "10 legs"], icon: "🐝", fact: "Insects have 6 legs; spiders have 8!" },
    { prompt: "What does a caterpillar turn into inside its chrysalis?", answer: "A butterfly", wrong: ["A frog", "A bird", "A squirrel"], icon: "🦋", fact: "That amazing change is called metamorphosis!" },
    { prompt: "Why do flowers have bright colors and sweet smells?", answer: "To attract bees & butterflies", wrong: ["To scare clouds", "To hide in snow", "To glow in caves"], icon: "🌻", fact: "Pollinators help plants make new seeds!" }
  ],
  body: [
    { prompt: "Which organ pumps blood all around your body?", answer: "The heart", wrong: ["The stomach", "The ear", "The knee"], icon: "❤️", fact: "Your heart beats about 100,000 times a day!" },
    { prompt: "Which organs fill up with air when you take a deep breath?", answer: "The lungs", wrong: ["The teeth", "The elbows", "The kidneys"], icon: "🫁", fact: "Your lungs bring oxygen into your blood!" },
    { prompt: "What protects your brain like a built-in helmet?", answer: "Your skull", wrong: ["Your ribs", "Your toes", "Your hair"], icon: "🧠", fact: "Your skull is made of strong bones!" },
    { prompt: "What helps your bones bend and move when you run?", answer: "Muscles & joints", wrong: ["Fingernails", "Eyebrows", "Socks"], icon: "💪", fact: "You have over 600 muscles in your body!" },
    { prompt: "Where does food go right after you swallow it?", answer: "Down to your stomach", wrong: ["To your lungs", "To your shoes", "To your ears"], icon: "🍎", fact: "Your stomach breaks food down for energy!" },
    { prompt: "Which food group gives you lots of vitamins like Vitamin C?", answer: "Fruits & Vegetables", wrong: ["Candy", "Soda", "Paper"], icon: "🥦", fact: "Colorful veggies help keep your body strong!" }
  ],
  chemistry: [
    { prompt: "What are the three main states of matter?", answer: "Solid, Liquid, Gas", wrong: ["Hot, Cold, Warm", "Big, Small, Tiny", "Red, Blue, Yellow"], icon: "🧪", fact: "Ice (solid), water (liquid), and steam (gas)!" },
    { prompt: "What happens when you mix baking soda and vinegar?", answer: "Fizzing bubbles of gas!", wrong: ["It turns into ice", "It turns into gold", "Nothing at all"], icon: "🌋", fact: "They react to make carbon dioxide bubbles!" },
    { prompt: "Which object will FLOAT in a bowl of water?", answer: "A wooden cork", wrong: ["A heavy rock", "A metal spoon", "A glass marble"], icon: "⛵", fact: "Objects less dense than water float!" },
    { prompt: "When you stir sugar into warm water and it disappears, it...", answer: "Dissolves", wrong: ["Freezes", "Explodes", "Turns into wood"], icon: "☕", fact: "Sugar dissolves to make a sweet solution!" },
    { prompt: "Which one is a GAS?", answer: "Air inside a balloon", wrong: ["An apple", "Orange juice", "A wooden block"], icon: "🎈", fact: "Gases spread out to fill their container!" },
    { prompt: "Why does oil float on top of water?", answer: "Oil is less dense than water", wrong: ["Oil is scared of water", "Oil is frozen", "Oil is magnetic"], icon: "🫧", fact: "Oil and water don't mix, and oil is lighter!" }
  ],
  weather: [
    { prompt: "What happens when the Sun heats puddle water into invisible vapor?", answer: "Evaporation", wrong: ["Freezing", "Melting", "Magnetism"], icon: "☀️", fact: "Evaporation lifts water up into the sky!" },
    { prompt: "What are clouds mostly made of?", answer: "Tiny water droplets & ice", wrong: ["Cotton candy", "White feathers", "Marshmallow fluff"], icon: "☁️", fact: "Cool air turns vapor back into cloud droplets!" },
    { prompt: "Which object will stick to a magnet?", answer: "A steel paperclip", wrong: ["A rubber duck", "A wooden pencil", "A plastic cup"], icon: "🧲", fact: "Magnets attract iron and steel!" },
    { prompt: "What happens when two NORTH poles of magnets get close?", answer: "They push apart (repel)", wrong: ["They snap together", "They melt", "They glow green"], icon: "⚡", fact: "Opposite poles attract; same poles repel!" },
    { prompt: "Rain, snow, sleet, and hail are all types of...", answer: "Precipitation", wrong: ["Evaporation", "Photosynthesis", "Gravity"], icon: "🌧️", fact: "Precipitation is water falling back to Earth!" },
    { prompt: "A ramp that helps lift heavy boxes is a simple machine called an...", answer: "Inclined plane", wrong: ["Telescope", "Battery", "Thermometer"], icon: "📐", fact: "Ramps make lifting heavy loads much easier!" }
  ],
  space: [
    { prompt: "Which star sits at the center of our Solar System?", answer: "The Sun", wrong: ["The Moon", "Mars", "Jupiter"], icon: "☀️", fact: "The Sun is a huge, glowing star!" },
    { prompt: "Which planet is famous for its bright icy rings?", answer: "Saturn", wrong: ["Mercury", "Mars", "Earth"], icon: "🪐", fact: "Saturn's rings are made of ice and rock!" },
    { prompt: "What invisible force keeps our feet on the ground?", answer: "Gravity", wrong: ["Wind", "Glue", "Static"], icon: "🌍", fact: "Earth's gravity pulls everything gently down!" },
    { prompt: "Why do we have Day and Night on Earth?", answer: "Earth spins on its axis", wrong: ["The Sun turns off", "Clouds cover the sky", "Birds block the light"], icon: "🌗", fact: "One full spin of Earth takes 24 hours!" },
    { prompt: "Which planet is known as the Red Planet?", answer: "Mars", wrong: ["Neptune", "Venus", "Earth"], icon: "🔴", fact: "Rusty iron dust gives Mars its red color!" },
    { prompt: "What is the biggest planet in our Solar System?", answer: "Jupiter", wrong: ["Earth", "Mercury", "Mars"], icon: "🌌", fact: "Over 1,300 Earths could fit inside Jupiter!" }
  ]
};

const ALL_QUESTIONS = Object.values(QUESTION_BANKS).flat();

export function generateScienceQuestion(levelId) {
  const bank = QUESTION_BANKS[levelId] || ALL_QUESTIONS;
  const item = bank[Math.floor(Math.random() * bank.length)];
  return {
    prompt: item.prompt,
    spoken: item.prompt,
    visual: item.icon,
    answer: item.answer,
    fact: item.fact,
    choices: shuffle([item.answer, ...item.wrong])
  };
}

export const LEVELS = [
  {
    id: "kitchen", index: 0, number: 1, name: "Kitchen Counter", subtitle: "Cups, spoons & cooking!", badge: "Cooking",
    focus: "Measuring Cups, Spoons & Cooking Basics", mazeW: 13, mazeH: 9, monsterCount: 3, questionsNeeded: 5, paceSec: 34,
    bgm: "./assets/music/nursery.mp3", tileset: "./assets/tiles/nursery_tiles.png",
    palette: { floorA: "#fff6e8", floorB: "#fbead4", wallFill: "#89b7e5", wallTop: "#b8d9f8", wallStroke: "#3e6494", accent: "#f59e0b", badgeBg: "#fef3c7" },
    monsters: [{ id: "teddy", name: "Chef Teddy", sprite: "./assets/sprites/monsters/sleepy-teddy.png", quips: makeQuips("Chef Teddy", ["I need 2 half-cups of pancake mix—FAST!", "Wash your paws before cooking!", "Is a tablespoon bigger than a teaspoon?!"]), defeatQuips: makeDefeatQuips("Chef Teddy") }],
    boss: { id: "milk", name: "Boiling Milk Boss", sprite: "./assets/sprites/monsters/giant-milk-bottle.png", quips: makeQuips("Boiling Milk Boss", ["BUBBLE BUBBLE! Know your kitchen measurements!", "Don't freeze me into a giant popsicle!", "Kitchen Counter Boss battle!"]), defeatQuips: makeDefeatQuips("Boiling Milk Boss") }
  },
  {
    id: "garden", index: 1, number: 2, name: "Backyard Garden", subtitle: "Plants & animal groups!", badge: "Biology",
    focus: "Plant Biology & Animal Groups", mazeW: 15, mazeH: 11, monsterCount: 4, questionsNeeded: 5, paceSec: 33,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/elementary_tiles.png",
    palette: { floorA: "#f0fdf4", floorB: "#dcfce7", wallFill: "#16a34a", wallTop: "#4ade80", wallStroke: "#14532d", accent: "#10b981", badgeBg: "#d1fae5" },
    monsters: [{ id: "owl", name: "Botanist Owl", sprite: "./assets/sprites/monsters/pop-quiz-owl.png", quips: makeQuips("Botanist Owl", ["HOO-HOO! Which part of the plant drinks water?!", "How many legs does a busy bee have?!", "Let's explore backyard biology!"]), defeatQuips: makeDefeatQuips("Botanist Owl") }],
    boss: { id: "mimic", name: "Picnic-Basket Mimic", sprite: "./assets/sprites/monsters/backpack-mimic.png", quips: makeQuips("Picnic-Basket Mimic", ["CHOMP! Tell me about butterflies and mammals!", "My garden basket is full of biology riddles!", "Backyard Garden Boss!"]), defeatQuips: makeDefeatQuips("Picnic-Basket Mimic") }
  },
  {
    id: "body", index: 2, number: 3, name: "Human Body Lab", subtitle: "Heart, lungs & bones!", badge: "Human Body",
    focus: "Organs, Bones, Muscles & Nutrition", mazeW: 17, mazeH: 13, monsterCount: 4, questionsNeeded: 5, paceSec: 32,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/highschool_tiles.png",
    palette: { floorA: "#fef2f2", floorB: "#fee2e2", wallFill: "#dc2626", wallTop: "#f87171", wallStroke: "#7f1d1d", accent: "#ef4444", badgeBg: "#fee2e2" },
    monsters: [{ id: "goblin", name: "Doctor Goblin", sprite: "./assets/sprites/monsters/printer-goblin.png", quips: makeQuips("Doctor Goblin", ["Thump-thump! Which organ pumps your blood?!", "Eat your broccoli to outrun me!", "Time for a checkup race!"]), defeatQuips: makeDefeatQuips("Doctor Goblin") }],
    boss: { id: "dragon", name: "Professor Muscle", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Professor Muscle", ["Take a deep breath with your lungs and RUN!", "Over 600 muscles—use them to escape!", "Human Body Lab Boss!"]), defeatQuips: makeDefeatQuips("Professor Muscle") }
  },
  {
    id: "chemistry", index: 3, number: 4, name: "Baking-Soda Volcano", subtitle: "States of matter & fizz!", badge: "Chemistry",
    focus: "States of Matter, Density & Reactions", mazeW: 19, mazeH: 13, monsterCount: 4, questionsNeeded: 5, paceSec: 32,
    bgm: "./assets/music/nursery.mp3", tileset: "./assets/tiles/college_tiles.png",
    palette: { floorA: "#fff7ed", floorB: "#ffedd5", wallFill: "#ea580c", wallTop: "#fb923c", wallStroke: "#7c2d12", accent: "#f97316", badgeBg: "#ffedd5" },
    monsters: [{ id: "imp", name: "Fizz-Pop Imp", sprite: "./assets/sprites/monsters/espresso-imp.png", quips: makeQuips("Fizz-Pop Imp", ["FIZZ! Solid, liquid, or gas—choose fast!", "Will a cork float or sink?!", "Volcano chemistry experiment incoming!"]), defeatQuips: makeDefeatQuips("Fizz-Pop Imp") }],
    boss: { id: "dragon2", name: "Volcano Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Volcano Dragon", ["BOOM-FIZZ! Baking soda plus vinegar!", "Master kitchen chemistry to escape my lava!", "Chemistry Boss battle!"]), defeatQuips: makeDefeatQuips("Volcano Dragon") }
  },
  {
    id: "weather", index: 4, number: 5, name: "Weather & Magnet Lab", subtitle: "Water cycle & magnets!", badge: "Weather",
    focus: "Water Cycle, Magnets & Simple Machines", mazeW: 21, mazeH: 15, monsterCount: 4, questionsNeeded: 5, paceSec: 32,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/workplace_tiles.png",
    palette: { floorA: "#eff6ff", floorB: "#dbeafe", wallFill: "#2563eb", wallTop: "#60a5fa", wallStroke: "#1e3a8a", accent: "#0ea5e9", badgeBg: "#e0f2fe" },
    monsters: [{ id: "goblin2", name: "Magnet Goblin", sprite: "./assets/sprites/monsters/printer-goblin.png", quips: makeQuips("Magnet Goblin", ["ZAP! Do two North poles attract or repel?!", "Evaporation lifts puddles into clouds!", "Watch out for my giant horseshoe magnet!"]), defeatQuips: makeDefeatQuips("Magnet Goblin") }],
    boss: { id: "count", name: "Count Storm-ula", sprite: "./assets/sprites/monsters/count-snackula.png", quips: makeQuips("Count Storm-ula", ["I vant to teach you the water cycle! Ah ah ah!", "Rain, snow, and magnets—solve them all!", "Weather Station Boss!"]), defeatQuips: makeDefeatQuips("Count Storm-ula") }
  },
  {
    id: "space", index: 5, number: 6, name: "Space Observatory", subtitle: "Planets, stars & gravity!", badge: "Space",
    focus: "Solar System, Gravity & Day/Night", mazeW: 21, mazeH: 15, monsterCount: 5, questionsNeeded: 6, paceSec: 32,
    bgm: "./assets/music/boss.mp3", tileset: "./assets/tiles/dungeon_tiles.png",
    palette: { floorA: "#eef2ff", floorB: "#e0e7ff", wallFill: "#4f46e5", wallTop: "#818cf8", wallStroke: "#312e81", accent: "#6366f1", badgeBg: "#e0e7ff" },
    monsters: [{ id: "owl2", name: "Astro Owl", sprite: "./assets/sprites/monsters/pop-quiz-owl.png", quips: makeQuips("Astro Owl", ["3... 2... 1... BLAST OFF into space science!", "Which planet has giant icy rings?!", "Gravity can't slow down a Space Explorer!"]), defeatQuips: makeDefeatQuips("Astro Owl") }],
    boss: { id: "dragon3", name: "Nebula Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Nebula Dragon", ["ROAR across the Milky Way! Answer my space riddles!", "What is the biggest planet in our Solar System?!", "Space Observatory Boss!"]), defeatQuips: makeDefeatQuips("Nebula Dragon") }
  },
  {
    id: "castle", index: 6, number: 7, name: "Mad Kitchen Castle", subtitle: "Grand science finale!", badge: "All Science!",
    focus: "All-in-One Cooking, Biology, Chemistry & Space", mazeW: 23, mazeH: 17, monsterCount: 5, questionsNeeded: 6, paceSec: 34,
    bgm: "./assets/music/boss.mp3", tileset: "./assets/tiles/vampire_tiles.png",
    palette: { floorA: "#f2e7ee", floorB: "#e5d5df", wallFill: "#742a4a", wallTop: "#9b3d66", wallStroke: "#3b1124", accent: "#a855f7", badgeBg: "#f3e8ff" },
    monsters: [{ id: "imp2", name: "Lab-Coat Imp", sprite: "./assets/sprites/monsters/espresso-imp.png", quips: makeQuips("Lab-Coat Imp", ["Every branch of science in one mega-race!", "Goggles on! Measuring cups ready! GO!", "Can you out-science the Mad Kitchen Castle?!"]), defeatQuips: makeDefeatQuips("Lab-Coat Imp") }],
    boss: { id: "count2", name: "Grand Professor Count", sprite: "./assets/sprites/monsters/count-snackula.png", quips: makeQuips("Grand Professor Count", ["Final Boss! Show me your ultimate Science Superpowers!", "Cooking, biology, chemistry, AND space—let's go!", "Win this to earn the Grand Celebration!"]), defeatQuips: makeDefeatQuips("Grand Professor Count") }
  }
];

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
