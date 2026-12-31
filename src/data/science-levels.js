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
    { prompt: "What should you ALWAYS do before touching food in the kitchen?", answer: "Wash your hands with soap", wrong: ["Jump three times", "Wear sunglasses", "Turn off the lights"], icon: "🧼", fact: "Soap washes away invisible germs!" },
    { prompt: "How many 1/4 cups make 1 full cup of sugar?", answer: "4 quarter-cups", wrong: ["2 quarter-cups", "3 quarter-cups", "8 quarter-cups"], icon: "🧁", fact: "Four quarters make one whole cup!" },
    { prompt: "Why should you use oven mitts when taking a pan out of the oven?", answer: "To protect your hands from burns", wrong: ["To make cookies sweeter", "To cool the kitchen", "To weigh the pan"], icon: "🧤", fact: "Insulated mitts block heat from reaching your skin!" },
    { prompt: "What ingredient makes bread dough puff up and rise?", answer: "Yeast", wrong: ["Salt", "Ice cubes", "Pepper"], icon: "🍞", fact: "Yeast makes tiny gas bubbles that make bread fluffy!" },
    { prompt: "Which kitchen tool tells you how hot food is inside?", answer: "Food thermometer", wrong: ["Whisk", "Spatula", "Colander"], icon: "🌡️", fact: "Thermometers make sure cooked food is safe to eat!" },
    { prompt: "What happens when butter sits in a warm frying pan?", answer: "It melts from solid to liquid", wrong: ["It freezes", "It turns into flour", "It evaporates instantly"], icon: "🧈", fact: "Heat melts solid butter into liquid!" },
    { prompt: "Where should milk and eggs be stored to stay fresh?", answer: "In the refrigerator", wrong: ["In the oven", "In a sunny window", "Inside a closet"], icon: "🥚", fact: "Cold temperatures slow down food spoilage!" }
  ],
  garden: [
    { prompt: "Which part of a plant drinks up water from the soil?", answer: "Roots", wrong: ["Petals", "Seeds", "Thorns"], icon: "🌱", fact: "Roots act like tiny straws underground!" },
    { prompt: "What do green leaves use sunlight, water, and air to make?", answer: "Food for the plant", wrong: ["Sand", "Rocks", "Snow"], icon: "🌿", fact: "That process is called photosynthesis!" },
    { prompt: "Which animal is a MAMMAL (warm-blooded with fur or hair)?", answer: "Puppy", wrong: ["Frog", "Goldfish", "Turtle"], icon: "🐶", fact: "Mammals feed their babies milk and have fur or hair!" },
    { prompt: "How many legs does every insect (like an ant or bee) have?", answer: "6 legs", wrong: ["4 legs", "8 legs", "10 legs"], icon: "🐝", fact: "Insects have 6 legs; spiders have 8!" },
    { prompt: "What does a caterpillar turn into inside its chrysalis?", answer: "A butterfly", wrong: ["A frog", "A bird", "A squirrel"], icon: "🦋", fact: "That amazing change is called metamorphosis!" },
    { prompt: "Why do flowers have bright colors and sweet smells?", answer: "To attract bees & butterflies", wrong: ["To scare clouds", "To hide in snow", "To glow in caves"], icon: "🌻", fact: "Pollinators help plants make new seeds!" },
    { prompt: "What does a tadpole grow up to become?", answer: "A frog", wrong: ["A snake", "A robin", "A rabbit"], icon: "🐸", fact: "Tadpoles grow legs and lose their tails as they become frogs!" },
    { prompt: "Which animal is a REPTILE with dry scaly skin?", answer: "Turtle", wrong: ["Kitten", "Robin", "Goldfish"], icon: "🐢", fact: "Turtles, lizards, and snakes are cold-blooded reptiles!" },
    { prompt: "What do earthworms do that helps garden soil?", answer: "Dig tunnels that let air and water in", wrong: ["Eat all the sunlight", "Freeze the roots", "Paint the rocks"], icon: "🪱", fact: "Worms aerate soil and make rich compost!" },
    { prompt: "What part of a plant carries water up from the roots to the leaves?", answer: "The stem", wrong: ["The seed coat", "The pollen", "The shadow"], icon: "🌷", fact: "Stems hold plants upright and transport water!" },
    { prompt: "Which group of animals has feathers and lays eggs?", answer: "Birds", wrong: ["Mammals", "Fish", "Amphibians"], icon: "🐦", fact: "Every bird has feathers and a beak!" },
    { prompt: "What do animals that eat ONLY plants (like cows and deer) get called?", answer: "Herbivores", wrong: ["Carnivores", "Magnets", "Astronauts"], icon: "🦌", fact: "Herbivores eat plants, carnivores eat meat, omnivores eat both!" }
  ],
  body: [
    { prompt: "Which organ pumps blood all around your body?", answer: "The heart", wrong: ["The stomach", "The ear", "The knee"], icon: "❤️", fact: "Your heart beats about 100,000 times a day!" },
    { prompt: "Which organs fill up with air when you take a deep breath?", answer: "The lungs", wrong: ["The teeth", "The elbows", "The kidneys"], icon: "🫁", fact: "Your lungs bring oxygen into your blood!" },
    { prompt: "What protects your brain like a built-in helmet?", answer: "Your skull", wrong: ["Your ribs", "Your toes", "Your hair"], icon: "🧠", fact: "Your skull is made of strong bones!" },
    { prompt: "What helps your bones bend and move when you run?", answer: "Muscles & joints", wrong: ["Fingernails", "Eyebrows", "Socks"], icon: "💪", fact: "You have over 600 muscles in your body!" },
    { prompt: "Where does food go right after you swallow it?", answer: "Down to your stomach", wrong: ["To your lungs", "To your shoes", "To your ears"], icon: "🍎", fact: "Your stomach breaks food down for energy!" },
    { prompt: "Which food group gives you lots of vitamins like Vitamin C?", answer: "Fruits & Vegetables", wrong: ["Candy", "Soda", "Paper"], icon: "🥦", fact: "Colorful veggies help keep your body strong!" },
    { prompt: "Which bones form a protective cage around your heart and lungs?", answer: "Your ribs", wrong: ["Your fingers", "Your jawbone", "Your ankles"], icon: "🦴", fact: "Your ribcage shields vital organs in your chest!" },
    { prompt: "Which sense organ detects light so you can see colors?", answer: "Your eyes", wrong: ["Your ears", "Your tongue", "Your nose"], icon: "👀", fact: "Light enters your eye and sends signals to your brain!" },
    { prompt: "What is the largest organ on the outside of your body?", answer: "Your skin", wrong: ["Your nose", "Your heart", "Your stomach"], icon: "🖐️", fact: "Skin protects you from germs and helps control body temperature!" },
    { prompt: "Why is drinking water every day so important?", answer: "Your body needs water to work and stay cool", wrong: ["Water makes you float", "Water turns hair blue", "Water replaces bones"], icon: "💧", fact: "More than half of your body is made of water!" },
    { prompt: "Which part of your body sends messages to every muscle?", answer: "Your brain & nerves", wrong: ["Your fingernails", "Your elbows", "Your teeth"], icon: "⚡", fact: "Your brain is the body's control center!" },
    { prompt: "Why do kids need 9 to 11 hours of sleep each night?", answer: "Your body and brain grow and recharge during sleep", wrong: ["Because gravity turns off", "To shrink your feet", "To stop breathing"], icon: "😴", fact: "Sleep helps memory, mood, and healthy growth!" }
  ],
  chemistry: [
    { prompt: "What are the three main states of matter?", answer: "Solid, Liquid, Gas", wrong: ["Hot, Cold, Warm", "Big, Small, Tiny", "Red, Blue, Yellow"], icon: "🧪", fact: "Ice (solid), water (liquid), and steam (gas)!" },
    { prompt: "What happens when you mix baking soda and vinegar?", answer: "Fizzing bubbles of gas!", wrong: ["It turns into ice", "It turns into gold", "Nothing at all"], icon: "🌋", fact: "They react to make carbon dioxide bubbles!" },
    { prompt: "Which object will FLOAT in a bowl of water?", answer: "A wooden cork", wrong: ["A heavy rock", "A metal spoon", "A glass marble"], icon: "⛵", fact: "Objects less dense than water float!" },
    { prompt: "When you stir sugar into warm water and it disappears, it...", answer: "Dissolves", wrong: ["Freezes", "Explodes", "Turns into wood"], icon: "☕", fact: "Sugar dissolves to make a sweet solution!" },
    { prompt: "Which one is a GAS?", answer: "Air inside a balloon", wrong: ["An apple", "Orange juice", "A wooden block"], icon: "🎈", fact: "Gases spread out to fill their container!" },
    { prompt: "Why does oil float on top of water?", answer: "Oil is less dense than water", wrong: ["Oil is scared of water", "Oil is frozen", "Oil is magnetic"], icon: "🫧", fact: "Oil and water don't mix, and oil is lighter!" },
    { prompt: "Which change is a CHEMICAL change (makes something brand new)?", answer: "Baking cake batter in an oven", wrong: ["Folding a piece of paper", "Melting an ice cube", "Cutting an apple in half"], icon: "🎂", fact: "Baking creates new substances you can't un-bake!" },
    { prompt: "Which one is a LIQUID at room temperature?", answer: "Orange juice", wrong: ["A brick", "Helium gas", "A wooden spoon"], icon: "🍊", fact: "Liquids flow and take the shape of their cup!" },
    { prompt: "Which one is a SOLID that keeps its own shape?", answer: "A wooden block", wrong: ["Milk", "Steam", "Lemonade"], icon: "🧱", fact: "Solids have tightly packed particles that hold their shape!" },
    { prompt: "What happens to a popsicle left outside on a hot sunny day?", answer: "It melts into a liquid", wrong: ["It turns into a rock", "It freezes harder", "It becomes a magnet"], icon: "🍧", fact: "Adding heat melts solids into liquids!" },
    { prompt: "Which mixture is easiest to separate with a strainer?", answer: "Pasta and water", wrong: ["Salt dissolved in water", "Food coloring in milk", "Air and oxygen"], icon: "🍝", fact: "Strainers trap solid pieces while liquid flows through!" },
    { prompt: "Why does iron turn orange-brown (rust) when left wet outside?", answer: "It reacts with oxygen and water", wrong: ["Rain paints it orange", "Sunlight freezes it", "Wind glues dirt on it"], icon: "🔩", fact: "Rusting is a slow chemical reaction called oxidation!" }
  ],
  weather: [
    { prompt: "What happens when the Sun heats puddle water into invisible vapor?", answer: "Evaporation", wrong: ["Freezing", "Melting", "Magnetism"], icon: "☀️", fact: "Evaporation lifts water up into the sky!" },
    { prompt: "What are clouds mostly made of?", answer: "Tiny water droplets & ice", wrong: ["Cotton candy", "White feathers", "Marshmallow fluff"], icon: "☁️", fact: "Cool air turns vapor back into cloud droplets!" },
    { prompt: "Which object will stick to a magnet?", answer: "A steel paperclip", wrong: ["A rubber duck", "A wooden pencil", "A plastic cup"], icon: "🧲", fact: "Magnets attract iron and steel!" },
    { prompt: "What happens when two NORTH poles of magnets get close?", answer: "They push apart (repel)", wrong: ["They snap together", "They melt", "They glow green"], icon: "⚡", fact: "Opposite poles attract; same poles repel!" },
    { prompt: "Rain, snow, sleet, and hail are all types of...", answer: "Precipitation", wrong: ["Evaporation", "Photosynthesis", "Gravity"], icon: "🌧️", fact: "Precipitation is water falling back to Earth!" },
    { prompt: "A ramp that helps lift heavy boxes is a simple machine called an...", answer: "Inclined plane", wrong: ["Telescope", "Battery", "Thermometer"], icon: "📐", fact: "Ramps make lifting heavy loads much easier!" },
    { prompt: "What happens when a NORTH pole and a SOUTH pole of two magnets meet?", answer: "They pull together (attract)", wrong: ["They push apart", "They turn into water", "Nothing happens"], icon: "🧲", fact: "Opposite magnetic poles always attract!" },
    { prompt: "What causes a rainbow to appear after a sunny rain shower?", answer: "Sunlight bending through raindrops", wrong: ["Clouds painting the sky", "Wind blowing colored leaves", "Lightning freezing"], icon: "🌈", fact: "Raindrops split white sunlight into all 7 rainbow colors!" },
    { prompt: "What weather tool measures how hot or cold the air is?", answer: "Thermometer", wrong: ["Compass", "Microscope", "Scale"], icon: "🌡️", fact: "Thermometers measure temperature in °F or °C!" },
    { prompt: "A seesaw on a playground is an example of which simple machine?", answer: "A lever", wrong: ["A magnet", "A battery", "A funnel"], icon: "⚖️", fact: "Levers pivot on a fulcrum to lift loads!" },
    { prompt: "What is moving air across the Earth's surface called?", answer: "Wind", wrong: ["Lava", "Gravity", "Dew"], icon: "💨", fact: "Uneven heating from the Sun creates wind!" },
    { prompt: "Which season usually has the longest, warmest sunny days?", answer: "Summer", wrong: ["Winter", "Midnight", "Eclipse"], icon: "🏖️", fact: "In summer, your half of Earth tilts toward the Sun!" }
  ],
  space: [
    { prompt: "Which star sits at the center of our Solar System?", answer: "The Sun", wrong: ["The Moon", "Mars", "Jupiter"], icon: "☀️", fact: "The Sun is a huge, glowing star!" },
    { prompt: "Which planet is famous for its bright icy rings?", answer: "Saturn", wrong: ["Mercury", "Mars", "Earth"], icon: "🪐", fact: "Saturn's rings are made of ice and rock!" },
    { prompt: "What invisible force keeps our feet on the ground?", answer: "Gravity", wrong: ["Wind", "Glue", "Static"], icon: "🌍", fact: "Earth's gravity pulls everything gently down!" },
    { prompt: "Why do we have Day and Night on Earth?", answer: "Earth spins on its axis", wrong: ["The Sun turns off", "Clouds cover the sky", "Birds block the light"], icon: "🌗", fact: "One full spin of Earth takes 24 hours!" },
    { prompt: "Which planet is known as the Red Planet?", answer: "Mars", wrong: ["Neptune", "Venus", "Earth"], icon: "🔴", fact: "Rusty iron dust gives Mars its red color!" },
    { prompt: "What is the biggest planet in our Solar System?", answer: "Jupiter", wrong: ["Earth", "Mercury", "Mars"], icon: "🌌", fact: "Over 1,300 Earths could fit inside Jupiter!" },
    { prompt: "Which planet is CLOSEST to the Sun?", answer: "Mercury", wrong: ["Saturn", "Neptune", "Earth"], icon: "☄️", fact: "Mercury zips around the Sun in just 88 Earth days!" },
    { prompt: "What orbits around Earth and lights up the night sky?", answer: "The Moon", wrong: ["Jupiter", "Mars", "Saturn"], icon: "🌕", fact: "The Moon shines by reflecting sunlight!" },
    { prompt: "How long does it take Earth to travel all the way around the Sun?", answer: "1 year (365 days)", wrong: ["1 day", "1 week", "1 hour"], icon: "📅", fact: "One full orbit around the Sun makes one year!" },
    { prompt: "What is the name of the galaxy our Solar System lives in?", answer: "The Milky Way", wrong: ["The Candy Bar", "The Star Cloud", "The Blue Ring"], icon: "🌠", fact: "The Milky Way holds over 100 billion stars!" },
    { prompt: "What tool helps astronomers see distant planets and craters up close?", answer: "Telescope", wrong: ["Stethoscope", "Spatula", "Compass"], icon: "🔭", fact: "Telescopes gather light to magnify faraway objects!" },
    { prompt: "Which planet is the ONLY known world with liquid oceans and life?", answer: "Earth", wrong: ["Mercury", "Saturn", "Mars"], icon: "🌎", fact: "Earth sits in the 'Goldilocks Zone' — just right for liquid water!" }
  ]
};

const ALL_QUESTIONS = Object.values(QUESTION_BANKS).flat();

const _bags = new Map();
const _lastPrompt = new Map();
function drawFromBank(levelId, bank) {
  let bag = _bags.get(levelId);
  if (!bag || bag.length === 0) {
    bag = shuffle([...bank]);
    const prev = _lastPrompt.get(levelId);
    if (bag.length > 1 && bag[bag.length - 1].prompt === prev) {
      [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
    }
    _bags.set(levelId, bag);
  }
  const item = bag.pop();
  _lastPrompt.set(levelId, item.prompt);
  return item;
}

export function generateScienceQuestion(levelId) {
  const bank = QUESTION_BANKS[levelId] || ALL_QUESTIONS;
  const item = drawFromBank(levelId, bank);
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

export const LEVEL_LESSONS = {
  kitchen: [
    {
      icon: "🧼",
      title: "Rule #1: Clean Hands & Safe Cooking",
      bullets: [
        "Always wash your hands with soap before touching food to wash away invisible germs.",
        "Use oven mitts when taking hot pans out of the oven so your hands stay safe from burns.",
        "Keep milk and eggs cold in the refrigerator so they stay fresh!"
      ],
      spoken: "Rule number one: Clean hands and safe cooking! Always wash your hands with soap before touching food to wash away germs. Use oven mitts for hot pans, and keep milk and eggs cold in the refrigerator!"
    },
    {
      icon: "🥣",
      title: "Measuring Cups & Spoons",
      bullets: [
        "Two half-cups (1/2 + 1/2) make 1 full cup, and four quarter-cups (1/4 × 4) make 1 full cup.",
        "A Tablespoon (tbsp) is BIGGER than a Teaspoon (tsp) — 1 Tablespoon equals 3 Teaspoons!",
        "Use a liquid measuring cup with a spout for milk or water, and a food thermometer to check heat."
      ],
      spoken: "Measuring cups and spoons! Two half-cups make one full cup, and four quarter-cups make one full cup. A tablespoon is bigger than a teaspoon — one tablespoon equals three teaspoons! Use a liquid measuring cup for milk or water."
    },
    {
      icon: "🧊♨️",
      title: "Freezing, Melting & Boiling",
      bullets: [
        "Water freezes into solid ice at 32°F (0°C).",
        "Water boils into steam (water vapor gas) at 212°F (100°C).",
        "Heat melts solid butter into liquid, and yeast makes gas bubbles that help bread dough rise!"
      ],
      spoken: "Freezing, melting, and boiling! Water freezes into solid ice at 32 degrees Fahrenheit, and boils into steam at 212 degrees Fahrenheit. Heat melts solid butter into liquid, and yeast makes tiny gas bubbles that help bread rise!"
    },
    {
      icon: "👨‍🍳",
      title: "Ready for the Kitchen Counter!",
      bullets: [
        "Remember: Soap washes germs, 2 half-cups = 1 cup, and Tablespoons beat Teaspoons!",
        "Use what you learned to outrun Chef Teddy and the Boiling Milk Boss!"
      ],
      spoken: "You are ready for the Kitchen Counter! Remember clean hands, measuring cups, freezing, and boiling to outrun Chef Teddy and the Boiling Milk Boss!"
    }
  ],
  garden: [
    {
      icon: "🌱",
      title: "Parts of a Plant",
      bullets: [
        "Roots drink up water from the soil like tiny underground straws.",
        "The stem carries water up to the leaves and holds the plant tall.",
        "Green leaves use sunlight, water, and air to make food (photosynthesis)!"
      ],
      spoken: "Parts of a plant! Roots drink up water from the soil like tiny straws. The stem carries water upward, and green leaves use sunlight, water, and air to make food through photosynthesis!"
    },
    {
      icon: "🌻🐝",
      title: "Pollinators & Garden Helpers",
      bullets: [
        "Flowers have bright colors and sweet smells to attract bees and butterflies.",
        "Every insect (like an ant or bee) has 6 legs — spiders have 8!",
        "Earthworms dig tunnels that let air and water reach plant roots."
      ],
      spoken: "Pollinators and garden helpers! Flowers use bright colors and sweet smells to attract bees and butterflies. Every insect has six legs, and earthworms dig tunnels that bring air and water to plant roots."
    },
    {
      icon: "🦋🐸",
      title: "Amazing Animal Changes",
      bullets: [
        "A caterpillar transforms inside its chrysalis into a butterfly (metamorphosis).",
        "A tadpole grows legs and turns into a frog!"
      ],
      spoken: "Amazing animal changes! A caterpillar transforms inside its chrysalis into a butterfly — that is called metamorphosis. And a tadpole grows legs and becomes a frog!"
    },
    {
      icon: "🐶🐢",
      title: "Animal Groups & Diets",
      bullets: [
        "Mammals (like puppies) have fur or hair and are warm-blooded.",
        "Birds have feathers and lay eggs; Reptiles (like turtles) have dry scaly skin.",
        "Animals that eat ONLY plants (like deer and cows) are called herbivores!"
      ],
      spoken: "Animal groups and diets! Mammals like puppies have fur or hair. Birds have feathers and lay eggs, and reptiles like turtles have scaly skin. Animals that eat only plants are called herbivores!"
    }
  ],
  body: [
    {
      icon: "❤️🫁",
      title: "Your Heart & Lungs",
      bullets: [
        "Your heart pumps blood all around your body — about 100,000 beats every day!",
        "Your lungs fill up with air when you breathe, bringing oxygen into your blood.",
        "Your ribcage forms a protective bony cage around your heart and lungs."
      ],
      spoken: "Your heart and lungs! Your heart pumps blood all around your body, and your lungs fill up with air to bring oxygen into your blood. Your ribs form a strong cage to protect them!"
    },
    {
      icon: "🧠💪",
      title: "Brain, Bones & Muscles",
      bullets: [
        "Your brain and nerves act as your body's control center, sending messages to every muscle.",
        "Your skull protects your brain like a built-in helmet!",
        "Over 600 muscles and joints help your bones bend and move when you run."
      ],
      spoken: "Brain, bones, and muscles! Your brain and nerves are your body's control center, protected by your skull like a built-in helmet. Over 600 muscles and joints help your bones move when you run!"
    },
    {
      icon: "🍎💧",
      title: "Fueling Your Body",
      bullets: [
        "Food travels down to your stomach to be broken down into energy.",
        "Fruits and vegetables are packed with vitamins like Vitamin C.",
        "Drinking water every day keeps your body working and cool!"
      ],
      spoken: "Fueling your body! Food travels down to your stomach for energy. Fruits and vegetables give you vitamins like Vitamin C, and drinking water every day keeps your body cool and strong."
    },
    {
      icon: "👀😴",
      title: "Senses, Skin & Sleep",
      bullets: [
        "Your skin is the largest organ on the outside of your body, shielding you from germs.",
        "Your eyes detect light so you can see colors and shapes.",
        "Getting 9 to 11 hours of sleep lets your body and brain grow and recharge!"
      ],
      spoken: "Senses, skin, and sleep! Your skin is your largest outside organ, your eyes detect light to see colors, and getting 9 to 11 hours of sleep helps your body and brain grow and recharge!"
    }
  ],
  chemistry: [
    {
      icon: "🧪",
      title: "The Three States of Matter",
      bullets: [
        "Solids (like a wooden block or ice) keep their own shape.",
        "Liquids (like orange juice or milk) flow and take the shape of their cup.",
        "Gases (like air inside a balloon or steam) spread out to fill their container!"
      ],
      spoken: "The three states of matter! Solids keep their own shape, liquids flow to match their cup, and gases like air inside a balloon spread out to fill their container!"
    },
    {
      icon: "⛵🫧",
      title: "Floating, Sinking & Dissolving",
      bullets: [
        "Objects less dense than water float (like a wooden cork or oil on top of water).",
        "When sugar stirs into warm water and disappears, it dissolves into a solution.",
        "A strainer easily separates solid pasta from liquid water!"
      ],
      spoken: "Floating, sinking, and dissolving! Objects less dense than water, like cork and oil, float on top. Sugar dissolves in warm water to make a solution, and a strainer separates solid pasta from water."
    },
    {
      icon: "🌋🎂",
      title: "Physical vs. Chemical Changes",
      bullets: [
        "Melting a popsicle is a physical change — heat turns solid into liquid.",
        "Baking cake batter or mixing baking soda + vinegar are CHEMICAL changes that make something brand new!",
        "Wet iron reacts with oxygen and water over time to form orange-brown rust."
      ],
      spoken: "Physical versus chemical changes! Melting a popsicle is a physical change. Mixing baking soda and vinegar makes fizzing gas bubbles, and baking cake batter or forming rust are chemical changes that create brand-new substances!"
    }
  ],
  weather: [
    {
      icon: "☀️🌧️",
      title: "The Water Cycle",
      bullets: [
        "Evaporation: The Sun heats puddle water into invisible water vapor rising into the sky.",
        "Clouds are made of tiny water droplets and ice crystals.",
        "Precipitation: Rain, snow, sleet, and hail falling back down to Earth!"
      ],
      spoken: "The water cycle! Evaporation happens when the Sun heats puddle water into vapor. Clouds form from tiny water droplets and ice, and precipitation is rain, snow, sleet, or hail falling back to Earth!"
    },
    {
      icon: "🌈💨",
      title: "Weather Tools & Sky Wonders",
      bullets: [
        "A thermometer measures how hot or cold the air is.",
        "Wind is moving air caused by uneven heating from the Sun.",
        "Rainbows appear when sunlight bends through raindrops, and summer brings the longest sunny days!"
      ],
      spoken: "Weather tools and sky wonders! A thermometer measures air temperature, wind is moving air, rainbows form when sunlight bends through raindrops, and summer brings the longest sunny days!"
    },
    {
      icon: "🧲📐",
      title: "Magnets & Simple Machines",
      bullets: [
        "Magnets attract iron and steel (like a steel paperclip), not wood or plastic.",
        "Opposite poles (North + South) attract; same poles (North + North) push apart (repel)!",
        "A ramp is an inclined plane, and a playground seesaw is a lever!"
      ],
      spoken: "Magnets and simple machines! Magnets attract steel paperclips. Opposite poles attract, while two North poles repel. A ramp is an inclined plane, and a seesaw is a lever!"
    }
  ],
  space: [
    {
      icon: "☀️🪐",
      title: "Our Solar System",
      bullets: [
        "The Sun is the giant star at the center of our Solar System, inside the Milky Way galaxy.",
        "Mercury is closest to the Sun, Mars is the Red Planet, and Earth has liquid oceans and life.",
        "Jupiter is the biggest planet, and Saturn is famous for its bright icy rings!"
      ],
      spoken: "Our Solar System! The Sun sits at the center inside the Milky Way galaxy. Mercury is closest to the Sun, Mars is the Red Planet, Jupiter is the biggest planet, and Saturn has bright icy rings!"
    },
    {
      icon: "🌍🌗",
      title: "Gravity, Orbit & Day/Night",
      bullets: [
        "Gravity is the invisible force that keeps our feet on the ground.",
        "Earth spins on its axis once every 24 hours — that gives us Day and Night!",
        "Earth takes 1 year (365 days) to orbit all the way around the Sun."
      ],
      spoken: "Gravity, orbit, and day and night! Gravity keeps our feet on the ground. Earth spins on its axis to create day and night, and takes 365 days — one full year — to orbit the Sun!"
    },
    {
      icon: "🌕🔭",
      title: "The Moon & Telescopes",
      bullets: [
        "The Moon orbits Earth and lights up the night sky by reflecting sunlight.",
        "Astronomers use telescopes to see distant planets, rings, and craters up close!"
      ],
      spoken: "The Moon and telescopes! The Moon orbits Earth and shines by reflecting sunlight, and astronomers use telescopes to see distant planets and craters up close!"
    }
  ],
  castle: [
    {
      icon: "🏰",
      title: "Grand Science Review: Kitchen & Biology",
      bullets: [
        "Kitchen: 2 half-cups = 1 cup, Tablespoons > Teaspoons, freeze at 32°F, boil at 212°F.",
        "Biology: Roots drink water, insects have 6 legs, mammals have fur, and hearts pump blood!"
      ],
      spoken: "Welcome to the Grand Science Finale! Remember your kitchen measurements and biology: roots drink water, insects have six legs, mammals have fur, and your heart pumps blood!"
    },
    {
      icon: "🧪🧲",
      title: "Grand Science Review: Chemistry & Weather",
      bullets: [
        "Matter comes in Solid, Liquid, and Gas; baking soda + vinegar fizzes with gas!",
        "Water evaporates into clouds and falls as precipitation; opposite magnet poles attract!"
      ],
      spoken: "Chemistry and weather review! Matter comes in solid, liquid, and gas. Water evaporates into clouds and falls as precipitation, and opposite magnetic poles attract!"
    },
    {
      icon: "🚀",
      title: "Grand Science Review: Space Observatory",
      bullets: [
        "The Sun is our star, Jupiter is the biggest planet, Saturn has icy rings, and Mars is red.",
        "Earth's gravity holds us down, and Earth's spin gives us Day and Night. Good luck, Junior Scientist!"
      ],
      spoken: "Space review! The Sun is our star, Jupiter is the biggest planet, Saturn has rings, and Earth's spin gives us day and night. Good luck in the Mad Kitchen Castle!"
    }
  ]
};

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
