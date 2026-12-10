import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { INTERVIEW_STAGES, INTERVIEW_WRAP_UP } from "@/lib/practiceInterview";

export default function PracticeInterviewPage() {
  const [answers, setAnswers] = useState<string[]>([]);
  const [response, setResponse] = useState("");
  const latestMessage = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const complete = answers.length === INTERVIEW_STAGES.length;
  useEffect(() => {
    if (answers.length > 0) latestMessage.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (!complete) input.current?.focus({ preventScroll: true });
  }, [answers.length, complete]);
  const submitAnswer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!response.trim() || complete) return;
    setAnswers((previous) => previous.length < INTERVIEW_STAGES.length ? [...previous, response.trim()] : previous);
    setResponse("");
  };
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border bg-card px-5 py-5">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3"><span className="rounded-xl bg-primary/10 p-3 text-primary"><MessageSquare className="h-5 w-5" /></span><div><h1 className="text-lg font-bold">Practice interview</h1><p className="text-sm text-muted-foreground">Your PM interview coach</p></div></div>
          <Button variant="ghost" size="sm" asChild><Link to="/profile"><ArrowLeft className="mr-2 h-4 w-4" />Profile</Link></Button>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-5 py-8">
        <section aria-label="Interview chat" className="flex-1 space-y-5">
          <p className="text-sm text-muted-foreground">One question at a time. This is a guided practice session with preset questions. Your answers stay in this window.</p>
          {INTERVIEW_STAGES.slice(0, Math.min(answers.length + 1, INTERVIEW_STAGES.length)).map((stage, index) => <div key={stage.title} className="space-y-5">
            <div ref={index === answers.length ? latestMessage : undefined} className="max-w-xl rounded-2xl rounded-tl-sm border border-border bg-card p-5">
              <p className="mb-1 text-xs font-medium text-primary">Question {index + 1} of {INTERVIEW_STAGES.length} · {stage.title}</p>
              <p className="mb-2 text-sm font-semibold">PM interview coach</p><p className="text-base leading-relaxed text-muted-foreground">{stage.question}</p>
            </div>
            {answers[index] && <div className="ml-auto max-w-xl rounded-2xl rounded-tr-sm bg-primary/10 p-5"><p className="mb-2 text-sm font-semibold">You</p><p className="whitespace-pre-wrap break-words text-base leading-relaxed">{answers[index]}</p></div>}
          </div>)}
          {complete && <div ref={latestMessage} className="max-w-xl rounded-2xl border border-border bg-card p-5"><h2 className="mb-2 font-semibold">Practice complete</h2><p className="text-base leading-relaxed text-muted-foreground">{INTERVIEW_WRAP_UP}</p><Button className="mt-4" variant="outline" onClick={() => { setAnswers([]); setResponse(""); }}>Start another interview</Button></div>}
        </section>
        <p role="status" className="sr-only">{complete ? "Practice interview complete" : `Question ${answers.length + 1}: ${INTERVIEW_STAGES[answers.length].question}`}</p>
        {!complete && <form onSubmit={submitAnswer} className="rounded-2xl border border-border bg-card p-4">
          <label htmlFor="interview-message" className="sr-only">Your interview response</label>
          <Textarea ref={input} id="interview-message" value={response} onChange={(event) => setResponse(event.target.value)} placeholder="Write your answer…" className="min-h-24 resize-y" aria-describedby="chat-status" />
          <div className="mt-3 flex items-center justify-between gap-4"><p id="chat-status" className="text-xs text-muted-foreground">{answers.length === INTERVIEW_STAGES.length - 1 ? "Send your case response to finish." : "Send your answer to get the next question."}</p><Button type="submit" disabled={!response.trim()} size="sm"><Send className="mr-2 h-4 w-4" />Send</Button></div>
        </form>}
      </div>
    </main>
  );
}
