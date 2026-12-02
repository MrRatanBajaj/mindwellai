import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, LockKeyhole, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import avaLonely from "@/assets/hero/ava-lonely.webp";
import avaListening from "@/assets/hero/ava-listening.webp";
import avaBreathe from "@/assets/hero/ava-breathe.webp";
import avaWelcome from "@/assets/hero/ava-welcome.webp";
import yaroListening from "@/assets/hero/yaro-listening.webp";
import yaroBurnout from "@/assets/hero/yaro-burnout.webp";
import yaroGrowth from "@/assets/hero/yaro-growth.webp";

type HeroScene = {
  id: string;
  headline: [string, string];
  description: string;
  prompt: string;
  name: "Ava" | "Yaro";
  image: string;
  alt: string;
  wash: string;
};

const scenes: HeroScene[] = [
  {
    id: "stress",
    headline: ["When the day feels heavy,", "let's slow it down."],
    description: "A supportive space to pause, notice what is on your mind, and find a small next step.",
    prompt: "What feels like the most to carry today?",
    name: "Ava", image: avaLonely, alt: "Ava's digital character render in a reflective pose",
    wash: "bg-[radial-gradient(ellipse_at_68%_36%,hsl(var(--calm-lavender)/0.42),transparent_58%)]",
  },
  {
    id: "loneliness",
    headline: ["Some days feel quieter", "than you wanted."],
    description: "You can start by saying what is here. There is no perfect way to put a feeling into words.",
    prompt: "Would it help to talk about what today has been like?",
    name: "Ava", image: avaListening, alt: "Ava's digital character render listening with a warm expression",
    wash: "bg-[radial-gradient(ellipse_at_70%_35%,hsl(var(--calm-sky)/0.46),transparent_60%)]",
  },
  {
    id: "overthinking",
    headline: ["A mind full of thoughts?", "Start with one."],
    description: "Make a little room around the things that keep circling, one thought at a time.",
    prompt: "Which thought has been asking for your attention?",
    name: "Yaro", image: yaroListening, alt: "Yaro's digital character render in a calm listening pose",
    wash: "bg-[radial-gradient(ellipse_at_67%_36%,hsl(var(--calm-sage-light)/0.62),transparent_60%)]",
  },
  {
    id: "burnout",
    headline: ["Running low on energy?", "A pause counts, too."],
    description: "You do not have to push through every moment. Begin by noticing what you need.",
    prompt: "What would a gentler pace look like right now?",
    name: "Yaro", image: yaroBurnout, alt: "Yaro's digital character render in a quiet, restful pose",
    wash: "bg-[radial-gradient(ellipse_at_67%_36%,hsl(var(--calm-sand)/0.72),transparent_60%)]",
  },
  {
    id: "overwhelm",
    headline: ["When it all arrives at once,", "begin with this moment."],
    description: "A slower breath or a few honest words can be a place to start.",
    prompt: "Let's stay with just this one moment.",
    name: "Ava", image: avaBreathe, alt: "Ava's digital character render in a gentle breathing pose",
    wash: "bg-[radial-gradient(ellipse_at_68%_34%,hsl(var(--calm-lavender)/0.46),transparent_58%)]",
  },
  {
    id: "reflection",
    headline: ["Not sure what you feel?", "That is a place to start."],
    description: "Give yourself time to notice, name, or write down whatever is coming up.",
    prompt: "If you had to name one small feeling, what might it be?",
    name: "Ava", image: avaListening, alt: "Ava's digital character render with an open, thoughtful expression",
    wash: "bg-[radial-gradient(ellipse_at_68%_36%,hsl(var(--calm-sky)/0.4),transparent_58%)]",
  },
  {
    id: "calm",
    headline: ["A little room to breathe.", "One moment at a time."],
    description: "Return to the present with a pause and a kinder check-in with yourself.",
    prompt: "What feels a little easier after that pause?",
    name: "Ava", image: avaWelcome, alt: "Ava's digital character render welcoming you with a gentle smile",
    wash: "bg-[radial-gradient(ellipse_at_68%_36%,hsl(var(--calm-sage-light)/0.56),transparent_58%)]",
  },
  {
    id: "growth",
    headline: ["Notice how far you've come.", "Keep your own pace."],
    description: "Small moments of reflection can help you see what is changing, in your own time.",
    prompt: "What is one small thing you want to carry forward?",
    name: "Yaro", image: yaroGrowth, alt: "Yaro's digital character render with a relaxed, encouraging expression",
    wash: "bg-[radial-gradient(ellipse_at_68%_36%,hsl(var(--calm-sage)/0.44),transparent_58%)]",
  },
];

const SCENE_INTERVAL = 6500;

const HeroScenes = () => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const scene = scenes[active];

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % scenes.length), SCENE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    const next = scenes[(active + 1) % scenes.length];
    const preload = new Image();
    preload.src = next.image;
  }, [active]);

  return (
    <section id="home" aria-label="WellMindAI emotional wellness stories" className="relative isolate min-h-[min(55rem,calc(100svh-4.5rem))] overflow-hidden bg-foreground text-background">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(112deg,hsl(var(--foreground))_8%,hsl(var(--foreground)/0.96)_46%,hsl(var(--foreground)/0.86)_100%)]" />
      <AnimatePresence initial={false}>
        <motion.div
          key={scene.id}
          aria-hidden="true"
          className={`absolute inset-0 -z-10 ${scene.wash}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.1 }}
        />
      </AnimatePresence>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] bg-[linear-gradient(90deg,transparent,hsl(var(--background)/0.035))] lg:block" />

      <div className="relative mx-auto grid min-h-[inherit] max-w-7xl items-center gap-2 px-6 pb-12 pt-28 sm:gap-6 sm:pt-32 lg:grid-cols-[1fr_0.98fr] lg:gap-2 lg:pb-10 lg:pt-20">
        <div className="relative z-20 max-w-2xl pb-2 lg:pb-12">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-background/70">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> WellMindAI · emotional wellbeing
          </p>
          <div className="mt-6 min-h-[10.5rem] sm:min-h-[11rem]" aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={scene.id}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="max-w-[13ch] font-display text-4xl font-medium leading-[1.04] text-background text-balance sm:text-5xl md:text-6xl lg:text-7xl">
                  {scene.headline[0]} <span className="text-primary-foreground/75">{scene.headline[1]}</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-background/72 sm:text-lg">{scene.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-12 rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90">
              <Link to="/chat/yaro"><MessageCircle className="h-4 w-4" aria-hidden="true" /> Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-background/35 bg-transparent px-6 text-background hover:bg-background/10 hover:text-background">
              <a href="#tools">Explore the experience <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
            </Button>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-xs text-background/55"><LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" /> Personal experiences require an account.</p>
        </div>

        <div className="relative mx-auto flex h-[23rem] w-full max-w-[34rem] items-end justify-center sm:h-[29rem] lg:h-[43rem] lg:max-w-none">
          <div aria-hidden="true" className="absolute inset-x-5 bottom-0 top-7 bg-[radial-gradient(ellipse_at_50%_55%,hsl(var(--calm-sky)/0.2),transparent_65%)]" />
          <motion.div
            className="relative z-10 flex h-full w-full items-end justify-center"
            animate={reduceMotion ? undefined : { y: [0, -6, 0], scale: [1, 1.008, 1] }}
            transition={reduceMotion ? undefined : { duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={scene.id}
                src={scene.image}
                alt={scene.alt}
                width={1024}
                height={1536}
                fetchPriority={active === 0 ? "high" : "auto"}
                decoding="async"
                draggable={false}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-0 h-[22.5rem] max-w-full object-contain object-bottom drop-shadow-[0_24px_36px_hsl(var(--foreground)/0.28)] sm:h-[29rem] lg:h-[42rem]"
              />
            </AnimatePresence>
          </motion.div>
          <div className="absolute bottom-4 left-2 z-20 max-w-[16rem] rounded-xl border border-background/20 bg-foreground/75 px-4 py-3 shadow-soft backdrop-blur-md sm:bottom-8 sm:left-4">
            <div className="flex items-center gap-2 text-[10px] font-medium uppercase text-background/65">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> A gentle prompt · {scene.name}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={scene.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.35 }} className="mt-1.5 text-sm leading-snug text-background">{scene.prompt}</motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroScenes;