export const INTERVIEW_STAGES = [
  {
    title: "Work experience",
    question: "Tell me about your work experience. Choose a job, class project, volunteer role, or product you built. What was your responsibility, what did you do, and what was the result?",
  },
  {
    title: "Favorite activities",
    question: "What activities do you most enjoy, at work or outside of it? Tell me about one and what makes it rewarding for you.",
  },
  {
    title: "Why product management",
    question: "Why do you want a job in product management? Connect your interest to an experience you have had and the kind of work you hope to do.",
  },
  {
    title: "Practice case",
    question: "Let’s try a product case. You’re the PM for a campus app that helps students discover clubs and events. Many students browse events, but few attend. What would you investigate, and what would you build or change to help more students attend? Talk through your target user, the problem you would prioritize, possible solutions, tradeoffs, and how you would measure success. State any assumptions you need.",
  },
] as const;

export const INTERVIEW_WRAP_UP = "You’ve completed the practice interview. Review your answers: did you explain your own contributions and results, describe what motivates you, and connect that to product management? For the case, check whether you chose a specific user, investigated the attendance problem before proposing features, considered tradeoffs, and defined a success metric. This is a guided practice session; your responses have not been automatically evaluated.";
