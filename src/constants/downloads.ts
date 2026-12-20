import { website } from "./site";

export const legalUpdated = "14 December 2026";

export const legalOwner = "Kars";

export const legalYear = 2026;

export const contactUrl = `${website.repoUrl}/issues`;

export const downloadFormats = [
  { suffix: ".dmg", target: "macOS · Apple silicon and Intel" },
  { suffix: ".app.tar.gz", target: "macOS · scripted installs" },
  { suffix: "-setup.exe", target: "Windows 10 and 11 · x64" },
  { suffix: ".msi", target: "Windows · managed installs" }
] as const;

export const unsignedMacSteps = [
  {
    title: "Open the .dmg and drag Kensa to Applications",
    body: "Then open it from Applications. macOS will say it can't check it for malware.",
  },
  {
    title: "Open System Settings › Privacy & Security",
    body: "Scroll to the Security section. You'll see a line about Kensa being blocked.",
  },
  {
    title: "Click Open Anyway, then confirm",
    body: "You only do this once. After that Kensa opens like any other app.",
  },
] as const;

export const unsignedWindowsSteps = [
  {
    title: "Run the installer",
    body: "Windows SmartScreen may say it protected your PC from an unrecognised app.",
  },
  {
    title: "Click More info",
    body: "The dialog expands and shows the app name and an unknown publisher.",
  },
  {
    title: "Click Run anyway",
    body: "The installer continues. Kensa appears in the Start menu when it's done.",
  },
] as const;

export const roadmap = [
  "Signed and notarised builds",
  "Light theme",
  "Automatic updates",
] as const;
