import fs from "fs";
import * as icons from "@hugeicons/core-free-icons";

const preferredIcons = {
  home: "Home01Icon",
  user: "UserIcon",
  calendar: "Calendar03Icon",
  search: "Search01Icon",
  "arrow left": "ArrowLeft02Icon",
  notification: "Notification01Icon",
};

const keywords = fs
  .readFileSync("keywords.txt", "utf8")
  .split("\n")
  .map((x) => x.trim())
  .filter(Boolean);

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const iconNames = Object.keys(icons).filter((name) => name.endsWith("Icon"));

function findBestIcon(keyword) {
  const key = keyword.toLowerCase();

  if (preferredIcons[key] && icons[preferredIcons[key]]) {
    return preferredIcons[key];
  }

  const cleanKeyword = normalize(keyword);

  const candidates = iconNames.filter((name) => {
    const cleanName = normalize(name.replace("Icon", ""));
    return cleanName === cleanKeyword || cleanName.startsWith(cleanKeyword);
  });

  if (!candidates.length) return null;

  const icon01 = candidates.find((name) => name.endsWith("01Icon"));
  if (icon01) return icon01;

  return candidates[0];
}

const results = [];

for (const keyword of keywords) {
  const iconName = findBestIcon(keyword);

  if (iconName) {
    results.push(`${keyword}:<HugeiconsIcon icon={${iconName}} />`);
  } else {
    results.push(`${keyword}: Not Found`);
  }
}

fs.writeFileSync("result.txt", results.join("\n"));
console.log("Done. Check result.txt");