// filename: gec4-topics.ts

export type Gec4SubCategoryId =
  | "all"
  | "chapter-1"
  | "chapter-2"
  | "chapter-3"
  | "chapter-4"
  | "chapter-5"
  | "chapter-6"
  | "chapter-7"
  | "chapter-8"
  | "chapter-9"
  | "chapter-10"
  | "chapter-11"
  | "chapter-12"
  | "chapter-13";

export interface Gec4TopicItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  image?: string;
  examples: string[];
  category: "gec-4";
  categoryLabel: string;
  subCategory: string;
  subCategoryLabel: string;
  chapterNumber: number;
}

export const CHAPTER_INFO: Record<number, { id: string; label: string; shortLabel: string }> = {
  1: { id: "chapter-1", label: "Chapter 1: Set Theory", shortLabel: "Chapter 1" },
  2: { id: "chapter-2", label: "Chapter 2: Logic", shortLabel: "Chapter 2" },
  3: { id: "chapter-3", label: "Chapter 3: Number Theory and the Real Number System", shortLabel: "Chapter 3" },
  4: { id: "chapter-4", label: "Chapter 4: Numeration Systems", shortLabel: "Chapter 4" },
  5: { id: "chapter-5", label: "Chapter 5: Algebra, Equations, Inequalities, and Functions", shortLabel: "Chapter 5" },
  6: { id: "chapter-6", label: "Chapter 6: Consumer Mathematics and Personal Finance", shortLabel: "Chapter 6" },
  7: { id: "chapter-7", label: "Chapter 7: Counting Methods and Probability", shortLabel: "Chapter 7" },
  8: { id: "chapter-8", label: "Chapter 8: Statistics and Data Analysis", shortLabel: "Chapter 8" },
  9: { id: "chapter-9", label: "Chapter 9: Measurement and the Metric System", shortLabel: "Chapter 9" },
  10: { id: "chapter-10", label: "Chapter 10: Geometry and Right Triangle Trigonometry", shortLabel: "Chapter 10" },
  11: { id: "chapter-11", label: "Chapter 11: Voting and Apportionment", shortLabel: "Chapter 11" },
  12: { id: "chapter-12", label: "Chapter 12: Graph Theory", shortLabel: "Chapter 12" },
  13: { id: "chapter-13", label: "Chapter 13: Mathematics in the Modern World", shortLabel: "Chapter 13" },
};

const topicModules = import.meta.glob("./GEC_4/Chapter_*/*.ts", {
  eager: true,
}) as Record<string, { default: any } | any>;

export const ALL_GEC_4_TOPICS: Gec4TopicItem[] = Object.keys(topicModules)
  .sort((a, b) => {
    const chapterA = parseInt(a.match(/Chapter_(\d+)/)?.[1] || "0", 10);
    const chapterB = parseInt(b.match(/Chapter_(\d+)/)?.[1] || "0", 10);
    if (chapterA !== chapterB) {
      return chapterA - chapterB;
    }
    return a.localeCompare(b);
  })
  .map((path) => {
    const mod = topicModules[path];
    const raw = mod && mod.default ? mod.default : mod;
    const chapterNum = parseInt(path.match(/Chapter_(\d+)/)?.[1] || "3", 10);
    const chapter = CHAPTER_INFO[chapterNum] || {
      id: `chapter-${chapterNum}`,
      label: `Chapter ${chapterNum}`,
      shortLabel: `Chapter ${chapterNum}`,
    };

    return {
      id: raw?.id || path,
      title: raw?.title || "Topic",
      summary: raw?.summary || "",
      details: raw?.details || "",
      image: raw?.image || undefined,
      examples: Array.isArray(raw?.examples) ? raw.examples : [],
      category: "gec-4" as const,
      categoryLabel: "GEC 4",
      subCategory: chapter.id,
      subCategoryLabel: chapter.label,
      chapterNumber: chapterNum,
    };
  })
  .filter((t) => Boolean(t && t.id && t.title));

export const GEC_4_SUB_CATEGORIES = [
  { id: "all", label: "All Topics" },
  { id: "chapter-1", label: "Chapter 1: Set Theory" },
  { id: "chapter-2", label: "Chapter 2: Logic" },
  { id: "chapter-3", label: "Chapter 3: Number Theory and the Real Number System" },
  { id: "chapter-4", label: "Chapter 4: Numeration Systems" },
  { id: "chapter-5", label: "Chapter 5: Algebra, Equations, Inequalities, and Functions" },
  { id: "chapter-6", label: "Chapter 6: Consumer Mathematics and Personal Finance" },
  { id: "chapter-7", label: "Chapter 7: Counting Methods and Probability" },
  { id: "chapter-8", label: "Chapter 8: Statistics and Data Analysis" },
  { id: "chapter-9", label: "Chapter 9: Measurement and the Metric System" },
  { id: "chapter-10", label: "Chapter 10: Geometry and Right Triangle Trigonometry" },
  { id: "chapter-11", label: "Chapter 11: Voting and Apportionment" },
  { id: "chapter-12", label: "Chapter 12: Graph Theory" },
  { id: "chapter-13", label: "Chapter 13: Mathematics in the Modern World" },
] as const;

export default ALL_GEC_4_TOPICS;
