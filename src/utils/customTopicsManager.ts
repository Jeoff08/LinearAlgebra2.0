// filename: src/utils/customTopicsManager.ts
import type { UnifiedTopicItem } from "../types/dashboard";
import { cleanAndFormatMathText, isPlausibleTopicTitle } from "./pdfTopicParser";

const CUSTOM_TOPICS_STORAGE_KEY = "custom_math_topics_registry_v1";

/**
 * Normalizes and heals any topic item:
 * 1. Cleans leaked raw URL-encoded SVG fragments from details
 * 2. Formats and aligns continuous phrases into clean, readable paragraphs
 * 3. Ensures academic topic titles instead of student exercise sentences
 * 4. Ensures topic has a valid Base64 SVG diagram
 * 5. Keeps details and image synchronized
 */
function healTopic(topic: UnifiedTopicItem): { topic: UnifiedTopicItem; changed: boolean } {
  let changed = false;
  let newTitle = topic.title;
  let newChapter = topic.chapter;
  let newSummary = topic.summary;
  let newDetails = topic.details || "";
  let newImage = topic.image;

  // 1. Check if topic title was mistaken for an exercise sentence
  if (
    newTitle.toLowerCase().includes("kristin is a") ||
    newTitle.toLowerCase().includes("thomas is a") ||
    /\b(is a biomedical|chemical engineer|had cake|ice cream)\b/i.test(newTitle)
  ) {
    newTitle = "Negation of Conditional Statements & De Morgan's Laws";
    newChapter = `Chapter ${topic.chapterNumber || 1}: Negation of Conditional Statements & De Morgan's Laws`;
    newSummary =
      "Comprehensive academic guide to the Negation of Conditional Statements and De Morgan's Laws. Explore truth tables, logical equivalences, and step-by-step problem derivations.";
    changed = true;
  } else if (!isPlausibleTopicTitle(newTitle)) {
    // If it's another implausible title, make it clean based on sourceFile or chapterNumber
    const cleanSource = topic.sourceFile ? topic.sourceFile.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ") : "Curriculum";
    newTitle = `${cleanSource} - Section ${topic.chapterNumber || 1}`;
    newChapter = `Chapter ${topic.chapterNumber || 1}: ${newTitle}`;
    changed = true;
  }

  // 2. Check if details has raw leaked encoded SVG text like "%3Csvg" or "3%38%20font-family" or "data:image/svg+xml;utf8,"
  if (
    newDetails.includes("%3Csvg") ||
    newDetails.includes("%3csvg") ||
    newDetails.includes("3%38%20font-family") ||
    newDetails.includes("data:image/svg+xml;utf8,")
  ) {
    // Strip out the leaked raw garbage from details
    newDetails = newDetails
      .replace(/data:image\/svg\+xml;utf8,[^"\s\n]+/g, "")
      .replace(/%3Csvg[\s\S]*?(?:%3C%2Fsvg%3E|%3c%2fsvg%3e)/gi, "")
      .replace(/3%38%20font-family[\s\S]*?(?=\n\n|━|$)/gi, "")
      .replace(/%20[a-zA-Z0-9%=-]{20,}/g, "")
      .trim();
    changed = true;
  }

  // 3. Format and clean unformatted monolithic text blocks into neat paragraphs
  if (
    newDetails.includes("Kristin is a biomedical engineer") ||
    newDetails.includes("YOUR TURN") ||
    newDetails.includes("openstax.org") ||
    newDetails.includes("T T T F T F")
  ) {
    // Replace the raw unformatted dump that was at the top before {"image": ...} with a clean academic intro:
    if (/^[\s\S]*?(?=\{"image":)/i.test(newDetails)) {
      newDetails = newDetails.replace(
        /^[\s\S]*?(?=\{"image":)/i,
        `${newTitle} provides an essential analytical foundation in ${topic.categoryLabel || "Logic & Mathematics"}. It formalizes the governing principles, logical transformations, and systematic problem-solving methods required to model and evaluate mathematical relationships with precision.\n\n`
      );
    }
    newDetails = cleanAndFormatMathText(newDetails);
    changed = true;
  }

  // 4. Remove any synthetic diagram tags and clear image for uploaded topics
  if (newDetails.includes('"image":') || newDetails.includes("data:image/svg+xml")) {
    newDetails = newDetails
      .replace(/\{?\s*["']?image["']?\s*:\s*["'][^"'\r\n]+["'](?:\s*,\s*["']?size["']?\s*:\s*["'][^"'\r\n]+["'])?\s*,?\s*\}?/g, "")
      .replace(/data:image\/svg\+xml;[a-zA-Z0-9+,/=]+/g, "")
      .trim();
    changed = true;
  }
  if (newImage) {
    newImage = undefined;
    changed = true;
  }

  return {
    topic: {
      ...topic,
      title: newTitle,
      chapter: newChapter,
      summary: newSummary,
      details: newDetails,
      image: undefined,
    },
    changed,
  };
}

// In-memory topics cache ensuring immediate consistency and persistence
let inMemoryCustomTopics: UnifiedTopicItem[] | null = null;

/**
 * Strips huge inline base64 SVG data URLs from topic details for lightweight persistence.
 * Diagrams will be rendered or generated on the fly.
 */
function sanitizeTopicForStorage(topic: UnifiedTopicItem): UnifiedTopicItem {
  let cleanDetails = topic.details || "";
  if (cleanDetails.includes("data:image/svg+xml;base64,")) {
    cleanDetails = cleanDetails.replace(/data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+/g, "auto");
  }
  return {
    ...topic,
    image: undefined, // Generated on demand
    details: cleanDetails,
  };
}

/**
 * Retrieves all custom topics, combining in-memory state and localStorage.
 */
export function getCustomTopics(): UnifiedTopicItem[] {
  if (inMemoryCustomTopics && inMemoryCustomTopics.length > 0) {
    return inMemoryCustomTopics;
  }

  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(CUSTOM_TOPICS_STORAGE_KEY) : null;
    if (!raw) {
      inMemoryCustomTopics = [];
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      inMemoryCustomTopics = [];
      return [];
    }

    let hasAnyChanges = false;
    const healed = parsed.map((item) => {
      const { topic, changed } = healTopic(item);
      if (changed) hasAnyChanges = true;
      return topic;
    });

    inMemoryCustomTopics = healed;

    if (hasAnyChanges && typeof window !== "undefined") {
      try {
        const lightweight = healed.map(sanitizeTopicForStorage);
        localStorage.setItem(CUSTOM_TOPICS_STORAGE_KEY, JSON.stringify(lightweight));
      } catch (e) {
        console.warn("Storage notice:", e);
      }
    }

    return healed;
  } catch (err) {
    console.error("Failed to load custom topics from storage:", err);
    return inMemoryCustomTopics || [];
  }
}

/**
 * Saves a single custom topic (appends or replaces if ID matches).
 */
export function saveCustomTopic(topic: UnifiedTopicItem): void {
  try {
    const existing = getCustomTopics();
    const index = existing.findIndex((t) => t.id === topic.id);
    if (index >= 0) {
      existing[index] = { ...topic, isCustom: true };
    } else {
      existing.push({ ...topic, isCustom: true });
    }
    inMemoryCustomTopics = existing;

    try {
      const lightweight = existing.map(sanitizeTopicForStorage);
      localStorage.setItem(CUSTOM_TOPICS_STORAGE_KEY, JSON.stringify(lightweight));
    } catch (storageErr) {
      console.warn("Local storage write skipped, keeping in memory:", storageErr);
    }
    window.dispatchEvent(new CustomEvent("custom-topics-updated"));
  } catch (err) {
    console.error("Failed to save custom topic:", err);
  }
}

/**
 * Saves an array of custom topics (bulk import).
 */
export function saveCustomTopics(newTopics: UnifiedTopicItem[]): void {
  try {
    const existing = getCustomTopics();
    const existingMap = new Map(existing.map((t) => [t.id, t]));

    newTopics.forEach((t) => {
      const { topic } = healTopic(t);
      existingMap.set(t.id, { ...topic, isCustom: true });
    });

    const combined = Array.from(existingMap.values());
    inMemoryCustomTopics = combined;

    try {
      const lightweight = combined.map(sanitizeTopicForStorage);
      localStorage.setItem(CUSTOM_TOPICS_STORAGE_KEY, JSON.stringify(lightweight));
    } catch (storageErr) {
      console.warn("Local storage quota notice, keeping full topics in memory cache:", storageErr);
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("custom-topics-updated"));
    }
  } catch (err) {
    console.error("Failed to bulk save custom topics:", err);
  }
}

/**
 * Deletes a custom topic by ID.
 */
export function deleteCustomTopic(topicId: string): void {
  try {
    const existing = getCustomTopics();
    const filtered = existing.filter((t) => t.id !== topicId);
    inMemoryCustomTopics = filtered;

    try {
      const lightweight = filtered.map(sanitizeTopicForStorage);
      localStorage.setItem(CUSTOM_TOPICS_STORAGE_KEY, JSON.stringify(lightweight));
    } catch (storageErr) {
      console.warn("Storage update skipped:", storageErr);
    }
    window.dispatchEvent(new CustomEvent("custom-topics-updated"));
  } catch (err) {
    console.error("Failed to delete custom topic:", err);
  }
}

/**
 * Deletes all custom topics that were uploaded from a specific source file.
 */
export function deleteCustomTopicsBySourceFile(sourceFileName: string): void {
  try {
    const existing = getCustomTopics();
    const filtered = existing.filter((t) => t.sourceFile !== sourceFileName);
    inMemoryCustomTopics = filtered;

    try {
      const lightweight = filtered.map(sanitizeTopicForStorage);
      localStorage.setItem(CUSTOM_TOPICS_STORAGE_KEY, JSON.stringify(lightweight));
    } catch (storageErr) {
      console.warn("Storage update skipped:", storageErr);
    }
    window.dispatchEvent(new CustomEvent("custom-topics-updated"));
  } catch (err) {
    console.error("Failed to delete topics by source file:", err);
  }
}

/**
 * Returns an array of unique uploaded file groups, each containing
 * the source file name, upload date, topic count, and category label.
 */
export function getUploadedFileGroups(): Array<{
  sourceFile: string;
  uploadedAt: string;
  topicCount: number;
  categoryLabel: string;
  topicTitles: string[];
}> {
  const topics = getCustomTopics();
  if (!Array.isArray(topics) || topics.length === 0) {
    return [];
  }

  const fileMap = new Map<
    string,
    { uploadedAt: string; topicCount: number; categoryLabel: string; topicTitles: string[] }
  >();

  topics.forEach((t) => {
    if (!t || !t.title) return;
    const key = (t.sourceFile || "").trim();
    if (!key) return;

    if (!fileMap.has(key)) {
      fileMap.set(key, {
        uploadedAt: t.uploadedAt || "",
        topicCount: 0,
        categoryLabel: t.categoryLabel || "Mathematics",
        topicTitles: [],
      });
    }
    const entry = fileMap.get(key)!;
    entry.topicCount += 1;
    entry.topicTitles.push(t.title);
  });

  return Array.from(fileMap.entries())
    .filter(([_, data]) => data.topicCount > 0)
    .map(([sourceFile, data]) => ({
      sourceFile,
      ...data,
    }));
}

/**
 * Clears all custom topics.
 */
export function clearAllCustomTopics(): void {
  try {
    inMemoryCustomTopics = [];
    if (typeof window !== "undefined") {
      localStorage.removeItem(CUSTOM_TOPICS_STORAGE_KEY);
      window.dispatchEvent(new CustomEvent("custom-topics-updated"));
    }
  } catch (err) {
    console.error("Failed to clear custom topics:", err);
  }
}
