import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, BookOpen, Heart, LockKeyhole, MessageCircle, Mic, ShieldCheck, Video } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/layout/BrandLogo";
import avaBreathe from "@/assets/hero/ava-breathe.webp";
import avaListening from "@/assets/hero/ava-listening.webp";
import yaroGrowth from "@/assets/hero/yaro-growth.webp";

const Reveal = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Eyebrow = ({ children, inverse = false }: { children: React.ReactNode; inverse?: boolean }) => (
  <p className={`text-xs font-semibold uppercase text-primary ${inverse ? "text-primary-foreground/80" : ""}`}>{children}</p>
);

export const EmotionalWellnessIntro = () => (
  <section id="story" className="relative isolate overflow-hidden bg-secondary/45">
    <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-20 sm:py-28 lg:min-h-[40rem] lg:grid-cols-[1fr_0.95fr] lg:gap-0 lg:py-16">
      <Reveal className="relative z-10 max-w-2xl">
        <Eyebrow>For the days that stay with you</Eyebrow>
        <h2 className="mt-5 max-w-xl font-display text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl">
          Your inner life deserves a little room.
        </h2>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          The busy day, the thought you keep returning to, the feeling you cannot quite name. Make a moment to notice what is happening within you.
        </p>
        <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary">
          What WellMindAI is about <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Reveal>
      <div className="relative mx-auto flex min-h-[22rem] w-full max-w-[36rem] items-end justify-center lg:min-h-[36rem]">
        <div aria-hidden="true" className="absolute inset-x-4 bottom-5 top-6 rounded-[48%_52%_12%_12%] bg-[radial-gradient(ellipse_at_55%_30%,hsl(var(--calm-sky)/0.82),hsl(var(--calm-lavender)/0.72)_55%,transparent_78%)]" />
        <motion.img
          src={avaListening}
          alt="Ava, a digital character in a thoughtful listening pose"
          width={1024}
          height={1536}
          loading="lazy"
          className="relative z-10 h-[24rem] w-auto max-w-full object-contain drop-shadow-[0_24px_36px_hsl(var(--foreground)/0.16)] sm:h-[30rem] lg:h-[37rem]"
          whileInView={{ y: [0, -5, 0] }}
          viewport={{ once: false }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute bottom-8 left-0 z-20 max-w-[15rem] rounded-xl border border-border/70 bg-card/90 px-4 py-3 shadow-soft backdrop-blur-md sm:bottom-12 sm:left-2">
          <p className="text-[10px] font-semibold uppercase text-primary">A place to begin</p>
          <p className="mt-1 text-sm leading-snug text-foreground">What feels most present for you right now?</p>
        </div>
      </div>
    </div>
  </section>
);

const characterProfiles = [
  {
    name: "Ava",
    role: "A gentle, warm presence",
    copy: "A thoughtful digital guide for moments when you want to slow down, reflect, or simply find the words.",
    image: avaBreathe,
    alt: "Ava's digital character render in a calm breathing pose",
    wash: "bg-[radial-gradient(ellipse_at_60%_40%,hsl(var(--calm-lavender)/0.9),hsl(var(--calm-sky)/0.45)_58%,transparent_78%)]",
  },
  {
    name: "Yaro",
    role: "Calm and grounded",
    copy: "A steady digital guide for sorting through a full mind and choosing a small next step at your own pace.",
    image: yaroGrowth,
    alt: "Yaro's digital character render with a relaxed, encouraging expression",
    wash: "bg-[radial-gradient(ellipse_at_60%_40%,hsl(var(--calm-sage-light)/0.95),hsl(var(--calm-sky)/0.5)_58%,transparent_78%)]",
  },
];

export const MeetCharacters = () => (
  <section id="characters" className="px-6 py-20 sm:py-28">
    <div className="mx-auto max-w-7xl">
      <Reveal className="mb-12 max-w-2xl sm:mb-16">
        <Eyebrow>Meet Ava &amp; Yaro</Eyebrow>
        <h2 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">Two ways to find your words.</h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Ava and Yaro are WellMindAI's digital characters, designed to make a reflective conversation feel more approachable.
        </p>
      </Reveal>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        {characterProfiles.map((character, index) => (
          <Reveal key={character.name} delay={index * 0.08} className="group relative isolate grid min-h-[31rem] grid-cols-[0.86fr_1.14fr] items-end overflow-hidden border-y border-border/70 sm:min-h-[37rem]">
            <div aria-hidden="true" className={`absolute inset-0 -z-10 ${character.wash}`} />
            <div className="relative z-10 py-9 sm:py-12">
              <p className="text-xs font-semibold uppercase text-primary">Digital wellness guide</p>
              <h3 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">{character.name}</h3>
              <p className="mt-2 font-medium text-foreground/80">{character.role}</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground sm:text-base">{character.copy}</p>
              <Link to="/chat/yaro" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary">
                Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <motion.img
              src={character.image}
              alt={character.alt}
              width={1024}
              height={1536}
              loading="lazy"
              className="h-[27rem] w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.025] sm:h-[34rem]"
            />
          </Reveal>
        ))}
      </div>
      <p className="mt-5 text-xs text-muted-foreground">Character visuals are rendered illustrations; their facial expressions and poses do not animate live.</p>
    </div>
  </section>
);

const StoryMoment = ({ image, alt, label, title, copy, reverse = false }: { image: string; alt: string; label: string; title: string; copy: string; reverse?: boolean }) => (
  <div className={`grid items-center gap-8 py-8 md:grid-cols-2 md:gap-16 ${reverse ? "md:[&>div:first-child]:order-2" : ""}`}>
    <div className="relative flex min-h-[21rem] items-end justify-center overflow-hidden bg-secondary/50 sm:min-h-[28rem]">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_54%_40%,hsl(var(--calm-sage-light)/0.9),hsl(var(--calm-sky)/0.4)_58%,transparent_80%)]" />
      <img src={image} alt={alt} width={1024} height={1536} loading="lazy" className="relative z-10 h-[23rem] w-auto max-w-full object-contain object-bottom sm:h-[30rem]" />
    </div>
    <div className="max-w-lg py-3">
      <Eyebrow>{label}</Eyebrow>
      <h3 className="mt-4 font-display text-3xl leading-tight text-foreground sm:text-4xl">{title}</h3>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{copy}</p>
    </div>
  </div>
);

export const EmotionalStorytelling = () => (
  <section className="bg-secondary/30 px-6 py-20 sm:py-28">
    <div className="mx-auto max-w-7xl">
      <Reveal className="max-w-3xl">
        <Eyebrow>Everyday emotional wellbeing</Eyebrow>
        <h2 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">Start with the feeling that is here.</h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Stress, too many thoughts, a low-energy day, a little more calm. There is no single right way to check in with yourself.
        </p>
      </Reveal>
      <div className="mt-10 sm:mt-16">
        <Reveal><StoryMoment image={yaroGrowth} alt="Yaro's digital character render, looking relaxed and hopeful" label="When thoughts keep circling" title="Give one thought your attention at a time." copy="Write it down, or begin a supportive conversation. A small pause can help you notice what is on your mind." /></Reveal>
        <Reveal><StoryMoment image={avaBreathe} alt="Ava's digital character render, resting a hand near her heart" label="When you need a moment" title="Let the pace be yours." copy="You can reflect in writing, explore a calming exercise, or choose another way to reconnect with what you need." reverse /></Reveal>
        <Reveal><StoryMoment image={avaListening} alt="Ava's digital character render, listening with an open expression" label="When words are hard to find" title="It is okay to start small." copy="You do not need a polished explanation. Begin with what feels easiest to say today." /></Reveal>
      </div>
    </div>
  </section>
);

const Capability = ({ icon: Icon, label, title, copy, href, action }: { icon: typeof BookOpen; label: string; title: string; copy: string; href: string; action: string }) => (
  <article className="grid gap-3 border-t border-border/80 py-6 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:gap-6 sm:py-8">
    <div className="flex h-11 w-11 items-center justify-center bg-secondary text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></div>
    <div>
      <p className="text-xs font-medium uppercase text-muted-foreground">{label}</p>
      <h3 className="mt-1 font-display text-2xl text-foreground">{title}</h3>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{copy}</p>
    </div>
    <Button asChild variant="outline" className="mt-2 w-fit rounded-full border-border bg-background px-5 sm:mt-0">
      <Link to={href}>{action}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
    </Button>
  </article>
);

export const PlatformExperience = () => (
  <section id="tools" className="px-6 py-20 sm:py-28">
    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <Reveal className="lg:sticky lg:top-28 lg:self-start">
        <Eyebrow>Explore the experience</Eyebrow>
        <h2 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">Choose a way to check in.</h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
          WellMindAI brings conversation, personal reflection, and audio or video sessions together in one place.
        </p>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          Personal tools require an account. Some sessions also require an active plan.
        </p>
      </Reveal>
      <div>
        <Reveal><Capability icon={MessageCircle} label="Conversation" title="Talk it through" copy="Start with text and explore what is on your mind with a supportive digital guide." href="/chat/yaro" action="Open chat" /></Reveal>
        <Reveal delay={0.06}><Capability icon={BookOpen} label="Reflection" title="Make space to write" copy="Use a personal journal to capture thoughts and return to what matters to you." href="/journal" action="Open journal" /></Reveal>
        <Reveal delay={0.12}><Capability icon={Mic} label="Audio & video" title="Choose how you connect" copy="Explore the available counselor session formats and find the one that feels right." href="/consultation" action="View sessions" /></Reveal>
      </div>
    </div>
  </section>
);

export const EverydayWellbeing = () => (
  <section className="overflow-hidden bg-foreground text-background">
    <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
      <Reveal className="max-w-2xl">
        <Eyebrow inverse>A little space, built into your day</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">Wellbeing does not need to be another thing to get right.</h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-background/75 sm:text-lg">
          Come to a journal when you want to write. Start a conversation when you want to talk. Take the next step only when it feels right for you.
        </p>
        <Link to="/journal" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-background transition-opacity hover:opacity-75">
          Find your own rhythm <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Reveal>
      <div className="relative mx-auto flex min-h-[22rem] w-full max-w-[34rem] items-end justify-center">
        <div aria-hidden="true" className="absolute inset-x-2 bottom-4 top-4 bg-[radial-gradient(ellipse_at_55%_40%,hsl(var(--calm-sage)/0.42),hsl(var(--accent)/0.34)_58%,transparent_80%)]" />
        <motion.img src={yaroGrowth} alt="Yaro's digital character render in a calm, positive pose" width={1024} height={1536} loading="lazy" className="relative z-10 h-[26rem] w-auto max-w-full object-contain object-bottom sm:h-[32rem]" whileInView={{ y: [0, -5, 0] }} viewport={{ once: false }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
      </div>
    </div>
  </section>
);

const principles = [
  { icon: Heart, title: "Gentle by design", copy: "A supportive space to reflect, without pressure to have the perfect words." },
  { icon: ShieldCheck, title: "Clear about the scope", copy: "WellMindAI supports everyday emotional wellbeing; it does not provide medical diagnosis." },
  { icon: LockKeyhole, title: "Personal tools, behind your account", copy: "Sign in to use your journal and personal conversation experiences." },
];

export const WhyWellMind = () => (
  <section className="bg-secondary/40 px-6 py-20 sm:py-28">
    <div className="mx-auto max-w-7xl">
      <Reveal className="max-w-3xl">
        <Eyebrow>Why WellMindAI</Eyebrow>
        <h2 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">Supportive, personal, and honest about what it is.</h2>
      </Reveal>
      <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
        {principles.map(({ icon: Icon, title, copy }, index) => (
          <Reveal key={title} delay={index * 0.06} className="border-t border-border/80 pt-5">
            <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="mt-5 font-display text-2xl text-foreground">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p>
          </Reveal>
        ))}
      </div>
      <Link to="/privacy" className="mt-10 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground hover:text-primary">
        Read the Privacy Policy <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  </section>
);

export const FounderSection = () => (
  <section id="team" className="px-6 py-20 sm:py-28">
    <div className="mx-auto grid max-w-7xl overflow-hidden border-y border-border/80 md:grid-cols-[0.9fr_1.1fr]">
      <Reveal className="relative min-h-[24rem] overflow-hidden bg-secondary/50 md:min-h-[34rem]">
        <img src="/founder-image.jpg" alt="Ratan Bajaj, Founder and CEO of WellMindAI" width={857} height={1024} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_25%] transition-transform duration-700 hover:scale-[1.025]" />
      </Reveal>
      <Reveal className="flex flex-col justify-center px-1 py-10 md:px-12 lg:px-20">
        <Eyebrow>Our founder</Eyebrow>
        <h2 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">A more considered way to care for your inner life.</h2>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          Ratan Bajaj is the Founder &amp; CEO of WellMindAI. He leads the product direction and its focus on approachable tools for emotional wellbeing.
        </p>
        <p className="mt-8 font-display text-2xl text-foreground">Ratan Bajaj</p>
        <p className="mt-1 text-xs font-medium uppercase text-muted-foreground">Founder &amp; CEO, WellMindAI</p>
        <Link to="/about" className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-foreground hover:text-primary">
          About WellMindAI <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Reveal>
    </div>
  </section>
);

export const ClosingInvitation = () => (
  <section className="px-6 pb-20 sm:pb-28">
    <Reveal className="mx-auto max-w-7xl bg-[radial-gradient(ellipse_at_80%_0%,hsl(var(--calm-sage)/0.2),transparent_44%),linear-gradient(120deg,hsl(var(--foreground)),hsl(var(--foreground)/0.94))] px-7 py-16 text-center text-background sm:px-12 sm:py-24">
      <Eyebrow inverse>A place to begin</Eyebrow>
      <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">You can start exactly where you are.</h2>
      <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-background/75 sm:text-lg">Make a little room to reflect, write, or talk things through.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" className="h-12 rounded-full bg-background px-6 text-foreground hover:bg-background/90">
          <Link to="/auth">Get started <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-background/35 bg-transparent px-6 text-background hover:bg-background/10 hover:text-background">
          <Link to="/about">Learn about us</Link>
        </Button>
      </div>
    </Reveal>
  </section>
);

const footerGroups = [
  { title: "Explore", links: [{ label: "Conversation", to: "/chat/yaro" }, { label: "Journal", to: "/journal" }, { label: "Counselor sessions", to: "/consultation" }, { label: "Plans", to: "/plans" }] },
  { title: "WellMindAI", links: [{ label: "About", to: "/about" }, { label: "Research", to: "/research" }, { label: "Journal & stories", to: "/blog" }, { label: "Careers", to: "/careers" }] },
  { title: "Your space", links: [{ label: "Privacy", to: "/privacy" }, { label: "Terms", to: "/terms" }, { label: "Business", to: "/business/buy" }] },
];

export const WellnessFooter = () => (
  <footer className="bg-secondary/45 px-6 pb-8 pt-14 sm:pt-20">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-8">
        <div>
          <div className="inline-flex rounded-lg bg-card/90 p-1.5 shadow-soft backdrop-blur-md"><BrandLogo size={44} /></div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">A little more room for everyday emotional wellbeing.</p>
          <a href="mailto:support@wellmindai.in" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-foreground hover:text-primary">
            support@wellmindai.in
          </a>
        </div>
        {footerGroups.map((group) => (
          <div key={group.title}>
            <h2 className="text-sm font-semibold text-foreground">{group.title}</h2>
            <ul className="mt-4 space-y-1">
              {group.links.map((link) => <li key={link.to}><Link to={link.to} className="inline-flex min-h-9 items-center text-sm text-muted-foreground transition-colors hover:text-primary">{link.label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-col gap-3 border-t border-border/80 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} WellMindAI</p>
        <p className="inline-flex items-center gap-1.5">Made with <Heart className="h-3 w-3 fill-primary text-primary" aria-label="care" /> in India</p>
      </div>
    </div>
  </footer>
);
