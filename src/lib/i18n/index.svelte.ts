import { browser } from "$app/environment";
import type { Level } from "$lib/domain/types";

const en = {
  name: "English",
  locale: "en",
  ui: {
    "app.name": "Clock Literacy",
    "common.startPracticing": "Start practicing",
    "common.correct": "correct",
    "common.incorrect": "incorrect",
    "common.hour": "Hour",
    "common.minute": "Minute",
    "header.home": "Clock Literacy home",
    "footer.builtBy": "Built by the EdTech-a-thon",
    "footer.about": "about",
    "footer.privacy": "privacy",
    "seo.imageAlt":
      "Clock Literacy: practice reading an analog clock, beside a clock face showing ten past ten.",
    "home.pageTitle": "Practice Reading an Analog Clock — Clock Literacy",
    "home.pageDescription":
      "Build confidence reading analog clocks with focused, self-paced practice.",
    "home.titleLine1": "Practice Reading",
    "home.titleLine2": "an Analog Clock.",
    "home.lede": "Choose a level and get started.",
    "home.clockLabel": "An analog clock face showing ten past ten",
    "home.badge": "Take your time",
    "home.levelsTitle": "Three levels of difficulty",
    "home.questionsTitle": "Two kinds of questions",
    "home.questionsBody":
      "Students enter the time shown on a clock, or choose the clock face that matches a given time.",
    "home.reportTitle": "Save or print a report",
    "home.reportBody":
      "Save the Practice Report as a PDF to upload or email to a teacher.",
    "level.easy.name": "Easy",
    "level.easy.detail": "The clock only shows quarter hours.",
    "level.easy.blurb":
      "Questions and answers use times ending in :00, :15, :30, or :45, like 2:00 and 2:15.",
    "level.medium.name": "Medium",
    "level.medium.detail": "The clock only shows times on five-minute marks.",
    "level.medium.blurb":
      "Questions and answers use times in 5-minute steps, like 2:05, 2:10, and 2:15.",
    "level.hard.name": "Hard",
    "level.hard.detail": "The clock can show any time.",
    "level.hard.blurb":
      "Questions and answers can use any minute, like 2:07 or 2:43.",
    "input.check": "Check",
    "clock.description": "An analog clock. {hourHand} {minuteHand}",
    "clock.hourExact": "The hour hand points at the {hour}.",
    "clock.hourBetween": "The hour hand is between the {hour} and the {next}.",
    "clock.minuteExact": "The minute hand points at the {number}.",
    "clock.minuteBetween":
      "The minute hand is between the {before} and the {after}.",
    "clock.comparison":
      "Your answer: {answer}. Correct time: {time}. Hour {hourResult}. Minutes {minuteResult}. Colored hands show your answer; black hands show the correct positions.",
    "feedback.answer": "The time is {time}.",
    "feedback.hourExact":
      "The short hand points to {hour}, so the hour is {hour}.",
    "feedback.hourBetween":
      "The short hand is between {hour} and {next}. It has passed {hour}, so the hour is still {hour}.",
    "feedback.minuteZero":
      "The long minute hand points to 12. That means 00 minutes.",
    "feedback.minuteFives":
      "The long minute hand points to {number}. Each number is 5 minutes, so count by fives from 12 to get {minute} minutes.",
    "feedback.minuteTicks":
      "The long minute hand is {ticks} small {tickLabel} past {start}. Start at {base} minutes and count the small ticks: add {ticks} to get {minute} minutes.",
    "feedback.tick": "tick",
    "feedback.ticks": "ticks",
    "feedback.hourOnly": "{hourAdvice} {answer}",
    "feedback.swappedHands":
      "The short hand shows the hour; the long hand shows the minutes. {hourAdvice} {minuteAdvice} {answer}",
    "feedback.hourAndMinute": "{hourAdvice} {minuteAdvice} {answer}",
    "feedback.minuteOnly": "{minuteAdvice} {answer}",
    "practice.pageTitle": "Practice — Clock Literacy",
    "practice.resumeTitle": "Resume your round?",
    "practice.resumeProgress":
      "{level} level · {completed} of {total} questions completed",
    "practice.resumeYes": "Yes, resume",
    "practice.resumeNo": "No, start a new round",
    "practice.progress": "Question {current} of {total}",
    "practice.setupTitle": "What level practice do you want?",
    "practice.lengthTitle": "How many questions?",
    "practice.invalidHour": "The hour needs to be a number from 1 to 12.",
    "practice.invalidMinute": "The minutes need to be a number from 00 to 59.",
    "practice.correctAnswer": "Yes — {time}",
    "practice.yourAnswer": "Your answer:",
    "practice.hourLabel": "Hour: ",
    "practice.minutesLabel": "Minutes: ",
    "practice.gotIt": "Got it",
    "practice.clockToTime": "What time is it?",
    "practice.timeToClockBefore": "Which clock shows ",
    "practice.timeToClockAfter": "?",
    "practice.clockOption": "Clock {position} of {total}",
    "practice.score": "{score} out of {total}",
    "practice.reviewTitle": "The ones to look at again",
    "practice.youSaid": "you said {time}",
    "practice.allCorrect": "Every one right. That's the whole round.",
    "practice.again": "Practice again",
    "practice.printReport": "Print my report",
    "practice.unprintedPrevious":
      "You didn't print your last round. It's still here if you want it.",
    "report.pageTitle": "Practice report — Clock Literacy",
    "report.back": "Back to practice",
    "report.loading": "Loading your round…",
    "report.emptyTitle": "Nothing to report yet",
    "report.emptyBody":
      "Finish a round of practice and it will show up here, ready to print.",
    "report.nameLabel": "Your name",
    "report.namePlaceholder": "Type your name",
    "report.thisRound": "This round",
    "report.previousRound": "Your last round ({level}, {score}/{total})",
    "report.print": "Print / Save as PDF",
    "report.header": "Clock Literacy · Practice report",
    "report.nameFallback": "Name: ________________",
    "report.questionCount": "{level} · {count} questions",
    "report.outOf": "out of {total}",
    "report.correctTitle": "Questions answered correctly",
    "report.reviewTitle": "Questions to look at again",
    "report.answered": "answered {time}",
    "report.more": "and {count} more",
    "report.allCorrect": "Every question correct.",
    "report.answer.clockChoice": "Multiple choice (clock)",
    "report.answer.typed": "Typed input",
    "report.answer.timeChoice": "Multiple choice (time)",
    "about.pageTitle": "About — Clock Literacy",
    "about.pageDescription":
      "Learn about Clock Literacy and the EdTech-a-thon community that built it.",
    "about.title": "About",
    "about.lede":
      "A focused practice tool for students learning to read analog clocks.",
    "about.originTitle": "From the EdTech-a-thon",
    "about.origin.beforeLink": "Clock Literacy is a project from the ",
    "about.origin.link": "EdTech-a-thon",
    "about.origin.afterLink":
      ", a community of builders making free tools for classrooms. Learn more about who we are and what else we're building at ",
    "about.origin.domain": "edtechathon.com",
    "about.origin.afterDomain": ".",
    "about.photoAlt": "Participants of the 2026 EdTech-a-thon",
    "about.photoCaption": "EdTech-a-thon 2026",
    "about.promiseTitle": "Our promise",
    "about.promisePaywalls": "Zero paywalls.",
    "about.promiseAds": "Zero ads.",
    "about.promiseTracking": "Zero tracking of personal data.",
    "about.feedbackTitle": "Feedback & ideas",
    "about.feedbackBody":
      "We'd love to hear from you. Tell us what's working, what's not, or pitch us an idea for a tool you wish existed. We're here to help.",
    "about.email": "Email support@teacher.dev",
    "about.emailSubject": "Clock Literacy feedback",
    "privacy.pageTitle": "Privacy — Clock Literacy",
    "privacy.pageDescription":
      "What Clock Literacy collects, what it doesn't, and why.",
    "privacy.title": "Privacy",
    "privacy.lede": "What we collect, what we don't, and why.",
    "privacy.body.beforeLink":
      "Clock Literacy does not collect personal information from visitors or students. We use Cloudflare Web Analytics to anonymously count visits, which helps us understand how Clock Literacy is being used in classrooms. Cloudflare Web Analytics is cookieless, does not fingerprint visitors, and does not track users across other sites. See ",
    "privacy.body.link": "Cloudflare's privacy policy",
    "privacy.body.afterLink":
      " for details. We do not share, sell, or otherwise transfer any visitor data to third parties. Clock Literacy stores practice progress and the name entered for a Practice Report in your browser's local storage, and that information never leaves your device.",
    "privacy.contact.before": "Questions or concerns? Email ",
    "privacy.contact.email": "support@teacher.dev",
    "privacy.contact.after": ".",
    "privacy.emailSubject": "Clock Literacy privacy",
  },
} as const;

export type UiKey = keyof typeof en.ui;

type Language = {
  readonly name: string;
  readonly locale: string;
  readonly ui: Record<UiKey, string>;
};

const languages = { en } satisfies Record<string, Language>;

export type LanguageCode = keyof typeof languages;

const STORAGE_KEY = "clock-literacy:language";

export const languageOptions = (Object.keys(languages) as LanguageCode[]).map(
  (code) => ({ code, name: languages[code].name }),
);

export const language = $state<{ code: LanguageCode }>({ code: "en" });
let initialized = false;

function browserCode(): LanguageCode | null {
  const preferred = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  for (const tag of preferred) {
    const code = String(tag ?? "")
      .toLowerCase()
      .split("-")[0];
    if (code in languages) return code as LanguageCode;
  }
  return null;
}

function storedCode(): LanguageCode | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && saved in languages ? (saved as LanguageCode) : null;
  } catch {
    return null;
  }
}

export function initializeLanguage() {
  if (!browser || initialized) return;
  initialized = true;
  language.code = storedCode() ?? browserCode() ?? "en";
}

export function setLanguage(code: string) {
  if (!(code in languages)) return;
  language.code = code as LanguageCode;
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    return;
  }
}

export function current(): Language {
  return languages[language.code] ?? en;
}

function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (match, name) =>
    values[name] === undefined ? match : String(values[name]),
  );
}

export function t(
  key: UiKey,
  values: Record<string, string | number> = {},
): string {
  return fill(current().ui[key] ?? en.ui[key] ?? key, values);
}

export function levelName(level: Level): string {
  return t(`level.${level}.name`);
}
