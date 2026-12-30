"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { saveRequest } from "./saveRequest";

type Key = "email" | "industry" | "company" | "name" | "note";

// One question per screen, in this order
const steps: { key: Key; question: string; hint?: string; type?: string; autoComplete?: string; placeholder?: string }[] = [
  { key: "email", question: "What's your work email?", hint: "We'll send the info here.", type: "email", autoComplete: "email", placeholder: "you@company.com" },
  { key: "industry", question: "What industry are you in?" },
  { key: "company", question: "What's your company name?", autoComplete: "organization", placeholder: "Company name" },
  { key: "name", question: "What's your name?", autoComplete: "name", placeholder: "Your name" },
  { key: "note", question: "Anything you'd like to tell us?", hint: "Optional. For example, the roles you need.", placeholder: "Line cook and server, weekends" },
];

const industries = ["Restaurant or café", "Bar or nightlife", "Hotel", "Retail", "Events", "Warehouse or logistics", "Cleaning", "Construction", "Other"];

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-4 text-lg text-black placeholder:text-gray-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black";

export default function EmployerForm({ contactEmail, privacyUrl }: { contactEmail: string; privacyUrl: string }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<Key, string>>({ email: "", industry: "", company: "", name: "", note: "" });
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const questionRef = useRef<HTMLHeadingElement>(null);
  const fieldRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const moved = useRef(false);
  const sentRef = useRef<HTMLHeadingElement>(null);

  const step = steps[index];
  const isLast = index === steps.length - 1;
  const set = (value: string) => setAnswers((prev) => ({ ...prev, [step.key]: value }));

  // Move focus to the new question, but not when the page first loads
  useEffect(() => {
    if (!moved.current) return;
    (fieldRef.current ?? questionRef.current)?.focus({ preventScroll: true });
  }, [index]);

  const goTo = (next: number) => {
    moved.current = true;
    setStatus("idle");
    setIndex(next);
  };

  // Announce the result once the request is saved
  useEffect(() => {
    if (status === "sent") sentRef.current?.focus({ preventScroll: true });
  }, [status]);

  const request = {
    email: answers.email.trim(),
    industry: answers.industry,
    company: answers.company.trim(),
    name: answers.name.trim(),
    note: answers.note.trim(),
  };

  // Fallback if saving fails: the same answers as a ready-to-send email
  const mailUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(`Free info request: ${request.company}`)}&body=${encodeURIComponent(
    [
      "Please send me the free info on Flexo.",
      "",
      `Email: ${request.email}`,
      `Industry: ${request.industry}`,
      `Company: ${request.company}`,
      `Name: ${request.name}`,
      `Note: ${request.note || "-"}`,
    ].join("\r\n")
  )}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isLast) {
      if (answers[step.key].trim()) goTo(index + 1);
      return;
    }
    if (status === "sending") return;
    setStatus("sending");
    setStatus((await saveRequest(request)) ? "sent" : "failed");
  };

  if (status === "sent") {
    return (
      <div id="form" className="scroll-mt-6 rounded-3xl border border-gray-200 bg-white p-8 md:p-12 text-center">
        <h2 ref={sentRef} tabIndex={-1} className="text-2xl md:text-3xl font-bold text-black focus:outline-none">
          Request received. Thank you!
        </h2>
        <p className="mt-4 text-gray-600 leading-relaxed">
          We&apos;ll email the info to <span className="font-semibold text-black break-all">{request.email}</span>.
        </p>
      </div>
    );
  }

  return (
    <form id="form" onSubmit={handleSubmit} className="scroll-mt-6 rounded-3xl border border-gray-200 bg-white p-6 md:p-10">
      <div className="mb-3 flex items-center justify-between text-sm font-semibold">
        <span className="text-blue-600">Free to request</span>
        <span className="text-gray-500">Step {index + 1} of {steps.length}</span>
      </div>
      <div className="mb-10 h-1.5 overflow-hidden rounded-full bg-gray-100" aria-hidden="true">
        <div className="h-full rounded-full bg-blue-600 transition-all duration-300" style={{ width: `${((index + 1) / steps.length) * 100}%` }} />
      </div>

      <h2 ref={questionRef} id="question" tabIndex={-1} className="text-2xl md:text-3xl font-bold text-black focus:outline-none">
        {step.question}
      </h2>
      {step.hint && <p id="hint" className="mt-2 text-gray-600">{step.hint}</p>}

      <div className="mt-6">
        {step.key === "industry" ? (
          <div role="group" aria-labelledby="question" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {industries.map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={answers.industry === v}
                onClick={() => {
                  set(v);
                  goTo(index + 1);
                }}
                className={`rounded-xl border px-4 py-3.5 text-left font-medium transition ${
                  answers.industry === v ? "border-blue-600 bg-blue-50 text-blue-600" : "border-gray-300 text-black hover:border-black"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        ) : step.key === "note" ? (
          <textarea
            key={step.key}
            ref={fieldRef}
            name={step.key}
            rows={4}
            maxLength={800}
            aria-labelledby="question"
            aria-describedby="hint"
            placeholder={step.placeholder}
            value={answers.note}
            onChange={(e) => set(e.target.value)}
            className={inputClass}
          />
        ) : (
          <input
            key={step.key}
            ref={fieldRef}
            name={step.key}
            type={step.type ?? "text"}
            required
            maxLength={step.key === "email" ? 200 : 100}
            autoComplete={step.autoComplete}
            aria-labelledby="question"
            aria-describedby={step.hint ? "hint" : undefined}
            placeholder={step.placeholder}
            value={answers[step.key]}
            onChange={(e) => set(e.target.value)}
            className={inputClass}
          />
        )}
      </div>

      {isLast && (
        <label className="mt-6 flex items-start gap-3 text-sm text-gray-600">
          <input type="checkbox" required checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 accent-black" />
          <span>
            I agree to the{" "}
            <a href={privacyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-black transition">
              Privacy Policy
            </a>
            .
          </span>
        </label>
      )}

      <div className="mt-8 flex items-center gap-3">
        {index > 0 && (
          <button type="button" disabled={status === "sending"} onClick={() => goTo(index - 1)} className="disabled:opacity-50 rounded-full border border-gray-300 px-6 py-4 font-semibold text-black hover:border-black transition">
            Back
          </button>
        )}
        {(step.key !== "industry" || answers.industry) && (
          <button type="submit" disabled={status === "sending"} className="disabled:opacity-50 flex-1 rounded-full bg-black px-6 py-4 font-semibold text-white hover:bg-gray-800 transition">
            {!isLast ? "Next" : status === "sending" ? "Sending..." : "Request free info"}
          </button>
        )}
      </div>

      <div role="alert">
        {status === "failed" && (
          <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700 leading-relaxed">
            We couldn&apos;t send your request. Please try again, or{" "}
            <a href={mailUrl} className="font-semibold underline">send it by email</a> to {contactEmail}.
          </p>
        )}
      </div>
    </form>
  );
}
