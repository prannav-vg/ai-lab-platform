import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Play } from "lucide-react";
import { gamesAPI } from "../services/api";
import { PortalLoader } from "../components/PortalLoader";

export default function CategoryGames() {
  const { age } = useParams<{ age: string }>();
  const navigate = useNavigate();

  // Load level stats dynamically from database / localStorage
  const [weatherLevel, setWeatherLevel] = useState(1);
  const [trainStars, setTrainStars] = useState(0);
  const [turtleLevel, setTurtleLevel] = useState(1);
  const [puppyLevel, setPuppyLevel] = useState(1);
  const [colorLevel, setColorLevel] = useState(1);
  const [beeLevel, setBeeLevel] = useState(1);
  const [classifierModelsTrained, setClassifierModelsTrained] = useState(0);
  const [classifierBestAccuracy, setClassifierBestAccuracy] = useState(0);
  const [kaggleAttempts, setKaggleAttempts] = useState(0);

  const [botRescueStars, setBotRescueStars] = useState(0);
  const [botRescueCompleted, setBotRescueCompleted] = useState(0);
  const [dungeonCleared, setDungeonCleared] = useState(0);
  const [hoppersLevel, setHoppersLevel] = useState(1);

  // Portal Loader state
  const [selectedGame, setSelectedGame] = useState<{ id: string; title: string; path: string } | null>(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await gamesAPI.getAllProgress();
        const progress = res.data || {};
        
        const wData = progress["weather_adventure"];
        if (wData && wData.level) setWeatherLevel(wData.level);

        const trainData = progress["train_builder"];
        if (trainData && typeof trainData.stars === "number") setTrainStars(trainData.stars);
        
        const turtleData = progress["turtle_path"];
        if (turtleData && typeof turtleData.maxUnlockedLevel === "number") setTurtleLevel(turtleData.maxUnlockedLevel + 1);

        const puppyData = progress["feed_puppy"];
        if (puppyData && typeof puppyData.maxUnlockedLevel === "number") setPuppyLevel(puppyData.maxUnlockedLevel + 1);

        const colorData = progress["colour_magic"];
        if (colorData && typeof colorData.maxUnlockedLevel === "number") setColorLevel(colorData.maxUnlockedLevel + 1);

        const beeData = progress["bee_flower_path"];
        if (beeData && typeof beeData.maxUnlockedLevel === "number") setBeeLevel(beeData.maxUnlockedLevel + 1);

        const cData = progress["image_classifier"];
        if (cData) {
          if (typeof cData.modelsTrained === "number") setClassifierModelsTrained(cData.modelsTrained);
          if (typeof cData.bestAccuracy === "number") setClassifierBestAccuracy(cData.bestAccuracy);
        }

        const kData = progress["kaggle_arena"];
        if (kData && typeof kData.attempts === "number") setKaggleAttempts(kData.attempts);

        // Bot Rescue
        const brStars = localStorage.getItem("brs_stars");
        if (brStars) setBotRescueStars(parseInt(brStars, 10));
        const brComp = localStorage.getItem("brs_completed");
        if (brComp) setBotRescueCompleted(JSON.parse(brComp).length);

        // Debug Dungeon
        const ddCl = localStorage.getItem("dd_cleared");
        if (ddCl) setDungeonCleared(JSON.parse(ddCl).length);

        // Hopper's Forest Quest
        const hfProgress = localStorage.getItem("hopper-forest-progress");
        if (hfProgress) setHoppersLevel(parseInt(hfProgress, 10) + 1);
      } catch (err) {
        console.error("Failed to load category stats:", err);
      }
    };
    loadStats();
  }, []);

  const allGames = [
    {
      id: "weather",
      title: "🌦️ Weather Valley",
      path: "/games/weather",
      illustration: "🌈",
      description: "Explore weather portals and storm simulations.",
      stats: `Level ${weatherLevel} Explorer`,
      badge: "Weather Lab",
      xp: "XP +120",
      ageGroup: "3",
      color: "border-[#69B8FF]/20 shadow-[#69B8FF]/5 hover:border-[#69B8FF]/50"
    },
    {
      id: "train",
      title: "🚂 Engineering Station",
      path: "/games/train",
      illustration: "🚂",
      description: "Build logic pathways and blueprint locomotives.",
      stats: `${trainStars} Stars Earned`,
      badge: "Train Builder",
      xp: "XP +100",
      ageGroup: "3",
      color: "border-[#FFC88A]/20 shadow-[#FFC88A]/5 hover:border-[#FFC88A]/50"
    },
    {
      id: "turtle",
      title: "🐢 Algorithm Forest",
      path: "/games/turtle",
      illustration: "🏝️",
      description: "Queue movement cards to guide a cute turtle.",
      stats: `Level ${Math.min(turtleLevel, 5)}/5 Meadow`,
      badge: "Turtle Path",
      xp: "XP +150",
      ageGroup: "3",
      color: "border-[#8BE39B]/20 shadow-[#8BE39B]/5 hover:border-[#8BE39B]/50"
    },
    {
      id: "puppy",
      title: "🐶 Puppy Care Plaza",
      path: "/games/puppy",
      illustration: "🦴",
      description: "Classify healthy treats for a happy puppy.",
      stats: `Level ${Math.min(puppyLevel, 10)}/10`,
      badge: "Feed Puppy",
      xp: "XP +80",
      ageGroup: "3",
      color: "border-[#FFC88A]/20 shadow-[#FFC88A]/5 hover:border-[#FFC88A]/50"
    },
    {
      id: "color",
      title: "🎨 Magic Laboratory",
      path: "/games/color",
      illustration: "🧪",
      description: "Mix potion colors and light spectrums.",
      stats: `Level ${Math.min(colorLevel, 10)}/10`,
      badge: "Color Magic",
      xp: "XP +90",
      ageGroup: "3",
      color: "border-[#B59CFF]/20 shadow-[#B59CFF]/5 hover:border-[#B59CFF]/50"
    },
    {
      id: "bee",
      title: "🐝 Blossom Garden",
      path: "/games/bee",
      illustration: "🌻",
      description: "Program flight blocks to guide bees to flowers.",
      stats: `Level ${Math.min(beeLevel, 10)}/10`,
      badge: "Bee Flight",
      xp: "XP +110",
      ageGroup: "3",
      color: "border-[#FFD76A]/20 shadow-[#FFD76A]/5 hover:border-[#FFD76A]/50"
    },
    {
      id: "cafe",
      title: "🐾 Pet Café Builder",
      path: "/games/cafe",
      illustration: "🧁",
      description: "Write recipe functions, parameters, and debug ingredients to build your café!",
      stats: "Functions & Debugging",
      badge: "Pet Cafe",
      xp: "XP +200",
      ageGroup: "7",
      color: "border-[#B59CFF]/20 shadow-[#B59CFF]/5 hover:border-[#B59CFF]/50"
    },
    {
      id: "bot-rescue",
      title: "🤖 Bot Rescue Squad",
      path: "/games/bot-rescue",
      illustration: "🚒",
      description: "Define and execute function commands to rescue citizens in disaster zones.",
      stats: `${botRescueCompleted}/10 Levels | ⭐ ${botRescueStars}`,
      badge: "Functions & Chaining",
      xp: "XP +180",
      ageGroup: "7",
      color: "border-[#69B8FF]/20 shadow-[#69B8FF]/5 hover:border-[#69B8FF]/50"
    },
    {
      id: "debug-dungeon",
      title: "🗡️ Debug Dungeon",
      path: "/games/debug-dungeon",
      illustration: "🐉",
      description: "Identify and smash coding bugs in monster attack tracebacks to defeat them.",
      stats: `Defeated ${dungeonCleared}/10 Monsters`,
      badge: "Traceback Debugging",
      xp: "XP +160",
      ageGroup: "7",
      color: "border-[#FF9BAA]/20 shadow-[#FF9BAA]/5 hover:border-[#FF9BAA]/50"
    },
    {
      id: "hoppers",
      title: "🐰 Hopper's Forest Quest",
      path: "/games/hoppers",
      illustration: "🥕",
      description: "Write real Python logic and range loops to navigate Hopper through maze forests.",
      stats: `Level ${Math.min(hoppersLevel, 5)}/5 Forest`,
      badge: "Real Python Loops",
      xp: "XP +150",
      ageGroup: "7",
      color: "border-[#8BE39B]/20 shadow-[#8BE39B]/5 hover:border-[#8BE39B]/50"
    },
    {
      id: "classifier",
      title: "🤖 Innovation Tower",
      path: "/games/classifier",
      illustration: "💻",
      description: "Train a friendly AI pet to classify cameras.",
      stats: `Acc: ${classifierBestAccuracy}% | Trained: ${classifierModelsTrained}`,
      badge: "AI Learning Lab",
      xp: "XP +250",
      ageGroup: "14",
      color: "border-[#69B8FF]/20 shadow-[#69B8FF]/5 hover:border-[#69B8FF]/50"
    },
    {
      id: "kaggle",
      title: "🏆 Champions Coliseum",
      path: "/games/kaggle",
      illustration: "🥇",
      description: "Race AI models in competitive tabular data.",
      stats: `Evaluations: ${kaggleAttempts} Runs`,
      badge: "Kaggle Arena",
      xp: "XP +300",
      ageGroup: "14",
      color: "border-[#FF9BAA]/20 shadow-[#FF9BAA]/5 hover:border-[#FF9BAA]/50"
    }
  ];

  const filteredGames = allGames.filter((g) => g.ageGroup === age);
  
  const getBadgeLabel = () => {
    if (age === "3") return "👶 Early Explorers (Ages 3+)";
    if (age === "7") return "🐾 Junior Programmers (Ages 7+)";
    return "🚀 Young Inventors (Ages 14+)";
  };

  const getTitleLabel = () => {
    if (age === "3") return "Metrological Lands & Blueprints";
    if (age === "7") return "Coding Kitchen & Rescue Adventures";
    return "Advanced Machine Learning Hubs";
  };

  const getDescriptionLabel = () => {
    if (age === "3") return "Guiding cute turtles, growing sprouts, and building locomotive paths to master algorithms!";
    if (age === "7") return "Write recipe functions, command rescue robots, defeat code monsters in debug dungeons, and solve forest quests to master coding logic!";
    return "Training multi-layer classifiers, tuning learning rates, and ranking on coliseum telemetry graphs.";
  };

  const getBuddyMessage = () => {
    if (age === "3") return "Pick any land! Let's solve fun puzzle games!";
    if (age === "7") return "Welcome to the Junior Programmers Hub! Ready to solve some fun coding quests?";
    return "Telemetry logs loaded. Ready to build ML pipelines?";
  };

  return (
    <div className="max-w-6xl mx-auto w-full py-4 font-sans animate-in fade-in transition-all duration-500 space-y-6 select-none">
      
      {/* Header back navigation */}
      <div className="flex items-center justify-between">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-black text-[#a16207] hover:text-[#F4B942] transition-colors uppercase tracking-wider font-display"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          Back to Plaza
        </Link>
      </div>

      {/* Category Info Banner */}
      <div className="bg-white border-2 border-[#FFD76A]/30 p-6 md:p-8 rounded-[28px] shadow-[0_8px_30px_rgba(244,185,66,0.03)] flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <span className="text-[10px] font-black text-[#F4B942] uppercase tracking-widest font-mono bg-[#FFF9F0] border border-[#FFD76A]/20 py-1 px-3.5 rounded-full shadow-xs">
            {getBadgeLabel()}
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold font-display text-slate-800">
            {getTitleLabel()}
          </h1>
          <p className="text-xs text-slate-500 font-semibold max-w-xl">
            {getDescriptionLabel()}
          </p>
        </div>

        {/* Mascot companion icon greeting */}
        <div className="flex items-center gap-3 bg-[#FFF9F0] border border-[#FFD76A]/20 p-4 rounded-2xl max-w-sm relative z-10 shrink-0">
          <div className="text-3xl animate-bounce" style={{ animationDuration: "3s" }}>🤖</div>
          <div className="text-[11px] text-slate-600 font-semibold leading-snug">
            <strong className="text-[#a16207] block font-display">Buddy:</strong>
            {getBuddyMessage()}
          </div>
        </div>
      </div>

      {/* Games List Container */}
      <div className="bg-white/80 border border-[#FFD76A]/35 p-6 rounded-[28px] shadow-[0_8px_30px_rgba(244,185,66,0.03)] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className={`adventure-card border ${game.color} p-6 flex flex-col justify-between relative overflow-hidden bg-white`}
            >
              {/* Visual illustration box */}
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl bg-[#FFF9F0] border border-[#FFD76A]/20 flex items-center justify-center text-4xl shadow-sm">
                  {game.illustration}
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FFF9F0] border border-[#FFD76A]/20 text-[#a16207] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                  {game.badge}
                </span>
              </div>

              <div className="my-5">
                <h3 className="text-lg font-black font-display text-slate-800">{game.title}</h3>
                <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">{game.description}</p>
              </div>

              {/* Card footer CTA */}
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-4">
                <div className="space-y-1 font-mono text-[10px]">
                  <div className="font-bold text-slate-400 uppercase tracking-wider">{game.stats}</div>
                  <div className="text-[#F4B942] font-black">{game.xp}</div>
                </div>
                <button
                  onClick={() => setSelectedGame({ id: game.id, title: game.badge, path: game.path })}
                  className="btn-adventure-primary text-xs py-2 px-5 rounded-xl flex items-center gap-1 transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-[#3f2203] text-[#3f2203]" /> Launch
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PORTAL SIMULATOR POPUP */}
      <PortalLoader
        isOpen={selectedGame !== null}
        gameTitle={selectedGame?.title || ""}
        onComplete={() => {
          if (selectedGame) {
            navigate(selectedGame.path);
          }
          setSelectedGame(null);
        }}
      />
    </div>
  );
}
