import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import * as service from "./geminiService";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("closing the assistant", () => {
  const chat = read("../components/ChatInterface.tsx");

  it("only ends the session and hides the panel", () => {
    const body = chat.match(/const handleClose = \(\) => \{([\s\S]*?)\n {2}\};/)?.[1] ?? "";
    expect(body.split("\n").map((line) => line.trim()).filter(Boolean)).toEqual([
      "stopLiveSession();",
      "setIsOpen(false);",
    ]);
  });

  it("has no transcript sender left to call", () => {
    expect(Object.keys(service)).not.toContain("sendTranscript");
    expect(Object.keys(service)).not.toContain("sendEmailData");
    expect(chat).not.toContain("Archiving session");
  });
});

describe("privacy page", () => {
  const page = read("../../public/privacy.html");

  it("names both chat providers and says closing sends nothing", () => {
    expect(page).toContain("Google's Gemini service");
    expect(page).toContain("Groq as a backup");
    expect(page).toContain("Closing the assistant does not send us your conversation.");
  });
});
