import { website } from "./site";

export const releaseDate = "10 December 2026";

export const legalUpdated = "14 December 2026";

export const legalOwner = "Kars";

export const legalYear = 2026;

export const contactUrl = `${website.repoUrl}/issues`;

export const downloadFiles = [
  {
    name: `Kensa_${website.version}_universal.dmg`,
    target: "macOS · Apple silicon and Intel",
  },
  {
    name: `Kensa_${website.version}_universal.app.tar.gz`,
    target: "macOS · scripted installs",
  },
  {
    name: `Kensa_${website.version}_x64-setup.exe`,
    target: "Windows 10 and 11 · x64",
  },
  {
    name: `Kensa_${website.version}_x64_en-US.msi`,
    target: "Windows · managed installs",
  },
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

export const releaseHighlights = [
  "An inbox that sorts merge requests into needs you, waiting on others and snoozed",
  "Flags from .kensa.yml, plus starter rules for auth, migrations, CI and dependencies",
  "Files grouped into changes, tests, dependencies, generated code and binaries",
  "Split and unified diffs with word-level highlights",
  "Review commits on your machine before you push them",
  "Draft notes that publish to GitLab as one review",
  "See only what changed since your last review, using GitLab versions",
  "Pipelines, approvals and code owners on the merge request",
  "Self-managed GitLab with your own certificate authority",
  "GitHub.com and GitHub Enterprise Server",
  "A count in the menu bar and tray, and native notifications",
  "A command palette for checking out, opening in your editor and approving",
] as const;

export const knownIssues = [
  "Light theme is designed but not in this build.",
  "Windows on Arm runs the x64 build under emulation.",
] as const;
