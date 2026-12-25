// Shared by the local editor and its save endpoint.
export const sections = {
  profile: "Profile",
  about: "About",
  skills: "Skills",
  projects: "Projects",
  experience: "Experience",
  education: "Education",
  training: "Training",
  extra: "Extra sections",
  contact: "Contact",
  navigation: "Navigation & footer",
};

export const lists = {
  about: ["Fact", { label: "", value: "" }],
  skills: ["Skill", { name: "", category: "", mark: "", kind: "sql" }],
  projects: [
    "Project",
    { name: "", description: "", tags: "", url: "", codeUrl: "", art: "web", artLabel: "", image: "" },
  ],
  experience: [
    "Job",
    { role: "", company: "", dates: "", description: "", caption: "CAREER JOURNEY", years: "" },
  ],
  education: ["Degree", { degree: "", institution: "", dates: "", grade: "" }],
  training: [
    "Course",
    { name: "", eyebrow: "PROFESSIONAL TRAINING", description: "", status: "", mark: "" },
  ],
  extra: ["Section", { title: "", eyebrow: "", highlight: "", description: "", label: "", url: "" }],
  contact: ["Contact", { label: "", type: "Link", value: "", url: "" }],
};
export const options = {
  kind: {
    sql: "Violet",
    green: "Green",
    python: "Indigo",
    html: "Orange",
    css: "Blue",
    javascript: "Yellow",
    react: "Cyan",
    git: "Red",
    github: "Charcoal",
  },
  art: { chat: "Chat", food: "Food", learning: "Education", web: "Website" },
  type: { Link: "Website", Email: "Email", Phone: "Phone", GitHub: "GitHub" },
};
export const mediaFields = ["photo", "image", "resume"];
export const listKey = (tab) => (tab === "about" ? "facts" : "items");
export const isWeb = (value) => {
  try {
    return /^https?:\/\//i.test(value) && Boolean(new URL(value).hostname);
  } catch {
    return false;
  }
};
const mediaPath = /^(profile\.jpg|resume\.pdf|uploads\/[a-f0-9]{32}\.(png|jpg|webp|pdf))$/;
function checkKeys(value, template) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    Object.keys(value).length !== Object.keys(template).length ||
    !Object.keys(template).every((k) => Object.hasOwn(value, k))
  )
    throw Error("Invalid portfolio structure.");
}
function checkField(key, value) {
  if (typeof value !== "string") throw Error("Please enter text.");
  if (options[key] && !Object.hasOwn(options[key], value)) throw Error("Choose an available style.");
  if (!value) return;
  if (/url$/i.test(key) && !isWeb(value))
    throw Error("Use a full link starting with https:// or http://.");
  if (mediaFields.includes(key) && !isWeb(value) && !mediaPath.test(value)) {
    const prefix =
      key === "resume" ? /^data:application\/pdf;base64,/ : /^data:image\/(jpeg|png|webp);base64,/;
    if (!prefix.test(value)) throw Error("Choose a file or enter a full web address.");
  }
}
export function validate(data, reference) {
  let tab = "profile",
    index = -1;
  try {
    checkKeys(data, sections);
    for (tab of Object.keys(sections)) {
      index = -1;
      const page = data[tab];
      checkKeys(page, reference[tab]);
      for (const [key, value] of Object.entries(page)) {
        if (lists[tab] && key === listKey(tab)) {
          if (!Array.isArray(value)) throw Error("Invalid list.");
          value.forEach((item, i) => {
            index = i;
            const template = lists[tab][1];
            checkKeys(item, template);
            const first = Object.keys(template)[0];
            if (!item[first].trim()) throw Error("Enter a " + first + " or remove the empty item.");
            for (const [k, v] of Object.entries(item)) checkField(k, v);
            if (tab === "contact") {
              if (!item.value.trim()) throw Error("Enter the contact details.");
              if (item.type === "Email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.value))
                throw Error("Enter a valid email.");
              if (item.type === "Phone" && !/^\+?[0-9 ()-]+$/.test(item.value))
                throw Error("Enter a valid phone number.");
              if (["Link", "GitHub"].includes(item.type) && !item.url)
                throw Error("Enter the website address.");
            }
          });
          index = -1;
        } else checkField(key, value);
      }
      if (tab === "profile" && (!page.name.trim() || !page.title.trim()))
        throw Error("Enter your name and professional title.");
    }
  } catch (err) {
    return {
      tab,
      index,
      message: sections[tab] + (index >= 0 ? " · " + (index + 1) : "") + " — " + err.message,
    };
  }
  return null;
}
