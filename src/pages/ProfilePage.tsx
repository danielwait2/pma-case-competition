import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, FileText, Users, Send, MessageSquare, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { PLAYBOOK_STEPS } from "@/lib/apmPlaybook";
import { useAuth } from "@/contexts/AuthContext";

const SECTIONS = [
  { id: "experience", icon: Briefcase, label: "Your product experience", placeholder: "Project name, the user problem, your role, and the outcome…", tasks: ["Identify a real user problem", "Interview users and prioritize a solution", "Build, test, and document measurable outcomes"] },
  { id: "resume", icon: FileText, label: "Your strongest resume bullet", placeholder: "Led [work] with [team], resulting in [measurable impact]…", tasks: ["Frame previous experience through a PM lens", "Highlight cross-functional ownership and metrics", "Include PM projects and prototyping skills"] },
  { id: "networking", icon: Users, label: "Your networking plan", placeholder: "Target company, contact, coffee chat takeaways, and next follow-up…", tasks: ["Find alumni at target companies", "Have a coffee chat before asking for a referral", "Follow up ahead of recruiting season"] },
  { id: "applications", icon: Send, label: "Your application tracker", placeholder: "Company · role · opening date · referral · status · next action…", tasks: ["Make a shortlist of target roles", "Track opening dates and prepare referrals", "Tailor materials and apply promptly"] },
  { id: "interviews", icon: MessageSquare, label: "Your interview story bank", placeholder: "Situation → Task → Principle → Action → Result. Add stories about leadership, users, data, and learning from failure…", tasks: ["Prepare behavioral stories using STPAR", "Practice product sense, strategy, and metrics cases", "Practice aloud and capture feedback"] },
] as const;

const SKILL_EXAMPLES: Record<(typeof SECTIONS)[number]["id"], string[]> = {
  experience: [
    "Interview five classmates about a recurring campus problem, then choose one pain point to solve.",
    "Build a small prototype, test it with three people, and document what you changed after their feedback.",
  ],
  resume: [
    "Rewrite one bullet to explain the problem, your decision, and the result. Use real numbers when you have them.",
    "Ask a peer to read your resume for 10 seconds, then tell you which product skills stood out. Revise anything they missed.",
  ],
  networking: [
    "Invite a PM alum to a 15-minute coffee chat and prepare three questions about their work.",
    "Send a thank-you with one specific takeaway, then follow up after you have acted on their advice.",
  ],
  applications: [
    "Choose five target roles and track their requirements, opening dates, contacts, and next actions.",
    "Compare a job description with your resume and tailor two bullets to show relevant experience before applying.",
  ],
  interviews: [
    "Record a two-minute story about a difficult decision using Situation, Task, Principle, Action, and Result.",
    "Run a 20-minute product case with a partner. Ask for feedback on your user choice, tradeoffs, and success metrics, then try again.",
  ],
};

const TASK_RESOURCES: Record<string, { label: string; to: string }[]> = {
  experience: [
    { label: "PM project guide", to: "/resources?step=experience" },
    { label: "User research & prioritization", to: "/resources?step=experience" },
    { label: "Build with AI", to: "/resources?category=ai-tools" },
  ],
  resume: [
    { label: "Resume guide", to: "/resources?step=resume" },
    { label: "Write stronger PM bullets", to: "/resources?step=resume" },
    { label: "Portfolio Factory", to: "/resources?resource=Portfolio%20Factory" },
  ],
  networking: [
    { label: "Community & Networking", to: "/resources?category=networking" },
    { label: "Coffee Chat Guide", to: "/resources?resource=Coffee%20Chat%20Guide" },
    { label: "Referral & follow-up guide", to: "/resources?step=networking" },
  ],
  applications: [
    { label: "APM Job Postings", to: "/resources?category=job-search" },
    { label: "Recruiting calendar & deadlines", to: "/resources?step=applications" },
    { label: "Application guide", to: "/resources?step=applications" },
  ],
  interviews: [
    { label: "Behavioral interview guide", to: "/resources?step=interviews" },
    { label: "PM Interview Prep", to: "/resources?category=resume-interview" },
    { label: "Mock interview resources", to: "/resources?step=interviews" },
  ],
};

type ProfileDraft = { name: string; goal: string; notes: Record<string, string>; completed: string[] };
const emptyDraft: ProfileDraft = { name: "", goal: "", notes: {}, completed: [] };

function ProfileEditor({ storageKey, defaultName }: { storageKey: string; defaultName: string }) {
  const [draft, setDraft] = useState<ProfileDraft>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (!saved) return emptyDraft;
      return { name: typeof saved.name === "string" ? saved.name : "", goal: typeof saved.goal === "string" ? saved.goal : "", notes: Object.fromEntries(SECTIONS.map(({ id }) => [id, typeof saved.notes?.[id] === "string" ? saved.notes[id] : ""])), completed: Array.isArray(saved.completed) ? saved.completed.filter((id: unknown) => typeof id === "string" && SECTIONS.some((section) => section.tasks.some((_, index) => id === `${section.id}-${index}`))) : [] };
    } catch { return emptyDraft; }
  });
  const [saveError, setSaveError] = useState(false);
  const update = (next: ProfileDraft) => {
    setDraft(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setSaveError(false); }
    catch { setSaveError(true); }
  };
  const total = SECTIONS.reduce((count, section) => count + section.tasks.length, 0);
  return (
    <main className="min-h-screen bg-background pb-20 pt-24 text-foreground">
      <div className="container mx-auto max-w-5xl px-4 md:px-6">
        <div className="mb-8 flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary"><UserRound className="h-7 w-7" /></div>
          <div><p className="mb-1 text-sm font-semibold text-primary">YOUR PM JOURNEY</p><h1 className="text-3xl font-bold md:text-4xl">Build your next chapter.</h1><p className="mt-3 text-muted-foreground">Turn the APM playbook into a plan that’s yours.</p></div>
        </div>
        <section aria-label="Profile details" className="mb-8 rounded-2xl border border-border bg-card p-6 md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium" htmlFor="profile-name">Name<Input id="profile-name" className="mt-2" value={draft.name} placeholder={defaultName || "Your name"} onChange={(e) => update({ ...draft, name: e.target.value })} /></label>
            <label className="text-sm font-medium" htmlFor="profile-goal">Career goal<Input id="profile-goal" className="mt-2" value={draft.goal} placeholder="e.g. APM internship in consumer tech" onChange={(e) => update({ ...draft, goal: e.target.value })} /></label>
          </div>
          <div className="mt-6 flex justify-between gap-4 text-sm"><span className="font-medium">Your preparation progress</span><span className="text-muted-foreground">{draft.completed.length} of {total} steps</span></div>
          <Progress className="mt-3 h-2 bg-muted" value={draft.completed.length / total * 100} aria-label="Preparation progress" />
          <p role="status" className="mt-3 text-xs text-muted-foreground">{saveError ? "Changes could not be saved. Keep this page open to retain your notes." : "Changes save automatically in this browser. They do not sync across devices."}</p>
        </section>
        <nav aria-label="Profile sections" className="mb-8 flex flex-wrap gap-2">{SECTIONS.map(({ id }) => <Button key={id} variant="outline" size="sm" asChild><a href={`#profile-${id}`}>{PLAYBOOK_STEPS.find((step) => step.id === id)?.shortTitle}</a></Button>)}</nav>
        <div className="space-y-6">
          {SECTIONS.map(({ id, icon: Icon, label, placeholder, tasks }, index) => {
            const step = PLAYBOOK_STEPS.find((step) => step.id === id)!;
            return <section key={id} id={`profile-${id}`} className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 md:p-8">
              <div className="mb-4 flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span><div><p className="text-xs font-medium text-muted-foreground">STEP 0{index + 1}</p><h2 className="text-xl font-bold">{step.shortTitle}</h2></div></div>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{step.lede}</p>
              <div className="grid gap-6 md:grid-cols-2"><div className="space-y-3"><h3 className="text-sm font-semibold">Tips</h3>{tasks.map((task, taskIndex) => {
                const taskId = `${id}-${taskIndex}`;
                const resource = TASK_RESOURCES[id][taskIndex];
                return <div key={taskId} className="text-sm leading-relaxed">
                  <label className="flex cursor-pointer items-start gap-3"><input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-primary" checked={draft.completed.includes(taskId)} onChange={(e) => update({ ...draft, completed: e.target.checked ? [...draft.completed, taskId] : draft.completed.filter((value) => value !== taskId) })} /><span>{task}</span></label>
                  <Link to={resource.to} className="ml-7 mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary underline underline-offset-4 hover:text-primary/80">{resource.label}<ArrowRight aria-hidden="true" className="h-3 w-3" /></Link>
                </div>;
              })}<p className="border-l-2 border-primary/40 pl-3 pt-1 text-sm text-muted-foreground">{step.callout}</p></div>
                <div className="min-w-0 space-y-4">
                  <aside aria-labelledby={`examples-${id}`} className="rounded-xl border border-primary/10 bg-primary/5 p-4">
                    <h3 id={`examples-${id}`} className="text-sm font-semibold">Ways to build this skill</h3>
                    <ul className="mt-2 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted-foreground">
                      {SKILL_EXAMPLES[id].map((example) => <li key={example}>{example}</li>)}
                    </ul>
                  </aside>
                  <label htmlFor={`notes-${id}`} className="block text-sm font-medium">{label}<Textarea id={`notes-${id}`} className="mt-2 min-h-36 resize-y font-normal" placeholder={placeholder} value={draft.notes[id] || ""} onChange={(e) => update({ ...draft, notes: { ...draft.notes, [id]: e.target.value } })} /></label>
                </div>
              </div>
            </section>;
          })}
        </div>
        <section className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center md:p-12">
          <MessageSquare className="mx-auto mb-4 h-8 w-8 text-primary" /><h2 className="text-2xl font-bold">Put your preparation into practice.</h2><p className="mx-auto mb-6 mt-3 max-w-lg text-muted-foreground">Open your practice interview chat in a separate window.</p>
          <Button size="lg" onClick={() => window.open("/practice-interview", "_blank", "noopener,noreferrer,popup,width=900,height=800")} aria-label="Start a practice interview (opens a new window)">Start a practice interview<ArrowRight className="ml-2 h-4 w-4" /></Button>
        </section>
      </div>
    </main>
  );
}

export default function ProfilePage() {
  const { user, profile, loading } = useAuth();
  if (loading) return <main className="min-h-screen px-6 pt-28" role="status">Loading your profile…</main>;
  const storageKey = `pma-career-profile-v1:${user?.id ?? "guest"}`;
  return <ProfileEditor key={storageKey} storageKey={storageKey} defaultName={profile?.full_name || ""} />;
}
