// =====================================================================
// Grading Data Persistence — localStorage with Supabase-ready design
// =====================================================================

import { useState, useEffect, useCallback, useRef } from "react";
import type { SubjectGradingRecord, GradingPeriod, GradingStudent } from "../types/grading";
import { createDefaultSubjectRecord, createQuizActivity, deduplicateAndReconcileRecords, compactGradingRecord } from "../types/grading";
import { setScore } from "../utils/gradingEngine";
import { supabase } from "../lib/supabase";
import { removeAttendanceForSubject, clearAllAttendanceRecords } from "../utils/attendanceManager";
import { isSameStudentName } from "../utils/studentMatching";

const STORAGE_KEY = "mathworkspace_grading_data";

/**
 * Load all grading records from localStorage.
 */
function reconcileStudentSubjects(records: SubjectGradingRecord[]): boolean {
  let modified = false;

  // Reconcile any quizzes accidentally placed in Quiz 10 instead of the incremental slot (e.g. Quiz 4)
  // across all periods (prelim, midterm, semi-final, final)
  records.forEach((record) => {
    if (!record || !record.subject || !record.periods) return;
    (Object.keys(record.periods || {}) as GradingPeriod[]).forEach((pKey) => {
      const periodData = record.periods?.[pKey];
      if (periodData && Array.isArray(periodData.quizActivities) && Array.isArray(periodData.scores)) {
        const qActs = periodData.quizActivities;
        if (qActs.length === 10) {
          const lastAct = qActs[9]; // Quiz 10
          const lastHasScore = periodData.scores.some((s) => s.activityId === lastAct.id && s.score !== null);
          if (lastAct && (lastAct.maxScore > 0 || lastHasScore)) {
            // Find the first empty slot before index 9
            const firstEmptyIdx = qActs.findIndex((act, idx) => {
              if (idx >= 9) return false;
              const hasScore = periodData.scores.some((s) => s.activityId === act.id && s.score !== null);
              return act.maxScore === 0 && !hasScore;
            });

            if (firstEmptyIdx >= 0) {
              const targetAct = qActs[firstEmptyIdx];
              targetAct.maxScore = lastAct.maxScore;
              lastAct.maxScore = 0;

              // Move all scores from Quiz 10 to targetAct
              periodData.scores.forEach((s) => {
                if (s.activityId === lastAct.id) {
                  s.activityId = targetAct.id;
                }
              });

              modified = true;
            }
          }
        }
      }
    });
  });

  // Ensure any activity with student scores (even if score is 0) has a non-zero maxScore
  records.forEach((record) => {
    if (!record || !record.subject || !record.periods) return;
    (Object.keys(record.periods || {}) as GradingPeriod[]).forEach((pKey) => {
      const periodData = record.periods?.[pKey];
      if (periodData && Array.isArray(periodData.quizActivities) && Array.isArray(periodData.scores)) {
        periodData.quizActivities.forEach((q) => {
          const activityScores = periodData.scores.filter((s) => s.activityId === q.id && s.score !== null);
          const hasAnyScoreEntry = activityScores.length > 0;
          const maxStudentScore = Math.max(
            0,
            ...activityScores.map((s) => Number(s.score || 0))
          );
          if (hasAnyScoreEntry && (q.maxScore === 0 || q.maxScore < maxStudentScore)) {
            q.maxScore = Math.max(maxStudentScore, 10);
            modified = true;
          }
        });
      }
    });
  });

  // Remove cross-contaminated ghost students (e.g. students from MATH 101 who were cloned into GEC 4 with 0 scores)
  const math101 = records.find((r) => (r.subject?.subjectCode || "").toUpperCase().includes("MATH 101"));
  if (math101 && Array.isArray(math101.students)) {
    const math101StudentIds = new Set(
      math101.students
        .map((s) => s.studentId?.toUpperCase().trim())
        .filter(Boolean)
    );
    const math101Names = new Set(
      math101.students
        .map((s) => s.fullName?.toLowerCase().trim())
        .filter(Boolean)
    );

    records.forEach((record) => {
      const code = (record.subject?.subjectCode || "").toUpperCase();
      if (code.includes("MATH 101")) return; // Don't clean from MATH 101 itself

      if (Array.isArray(record.students)) {
        const origCount = record.students.length;
        record.students = record.students.filter((st) => {
          const stId = (st.studentId || "").toUpperCase().trim();
          const stName = (st.fullName || "").toLowerCase().trim();
          const isMath101Student =
            (stId && math101StudentIds.has(stId)) ||
            (stName && math101Names.has(stName));

          if (!isMath101Student) return true;

          // Check if this student has any real scores in this other subject
          let hasScoresInOther = false;
          (Object.keys(record.periods || {}) as GradingPeriod[]).forEach((pKey) => {
            const p = record.periods?.[pKey];
            if (p && Array.isArray(p.scores)) {
              if (p.scores.some((s) => s.studentId === st.id && s.score !== null && s.score > 0)) {
                hasScoresInOther = true;
              }
            }
          });

          // If they have no real scores here, remove them from this non-MATH-101 subject
          return hasScoresInOther;
        });

        if (record.students.length !== origCount) {
          record.students.forEach((s, idx) => {
            s.studentNumber = String(idx + 1);
          });
          modified = true;
        }
      }
    });
  }

  return modified;
}

function loadFromStorage(): SubjectGradingRecord[] {
  const fallback = [
    createDefaultSubjectRecord("MATH 101", "Calculus with Analytic Geometry", "80062"),
    createDefaultSubjectRecord("MATH 102", "Integral Calculus", "80063"),
    createDefaultSubjectRecord("MATH 103", "Linear Algebra", "80064"),
  ];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    // If key has never been set, initialize with fallback defaults
    if (raw === null) {
      saveToStorage(fallback);
      return fallback;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    // Strictly validate that each item has a subject and subject.id
    const valid = parsed.filter(
      (r: any) => Boolean(r && r.subject && typeof r.subject.id === "string")
    ) as SubjectGradingRecord[];

    // If records were intentionally deleted, keep them empty instead of resurrecting fallback
    if (valid.length === 0) {
      return [];
    }

    // Deduplicate records by subjectCode + offerNumber so duplicates like MATH 103 - 80132 are never duplicated
    const { records: deduplicated } = deduplicateAndReconcileRecords(valid);

    // Reconcile activities in valid records
    reconcileStudentSubjects(deduplicated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(deduplicated));
    } catch {}
    return deduplicated;
  } catch {
    return [];
  }
}

/**
 * Save all grading records to localStorage.
 */
function saveToStorage(records: SubjectGradingRecord[]): void {
  try {
    const valid = records
      .filter((r) => Boolean(r?.subject?.id))
      .map((r) => compactGradingRecord(r));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(valid));
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("grading_data_updated", {
          detail: { records: valid, timestamp: Date.now() },
        })
      );
    }
  } catch (e) {
    console.error("Failed to save grading data:", e);
  }
}

/**
 * Custom hook for managing grading data with automatic persistence.
 */
export function useGradingData() {
  const [records, setRecords] = useState<SubjectGradingRecord[]>(() =>
    loadFromStorage()
  );
  const [activeSubjectId, setActiveSubjectIdState] = useState<string | null>(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("mathworkspace_active_subject_id") : null;
    const loaded = loadFromStorage();
    if (saved && loaded.some((r) => r.subject?.id === saved)) {
      return saved;
    }
    return loaded.length > 0 && loaded[0]?.subject?.id ? loaded[0].subject.id : null;
  });
  const [activePeriod, setActivePeriod] = useState<GradingPeriod>("prelim");
  const lastSyncedPayloadsRef = useRef<Map<string, string>>(new Map());

  const setActiveSubjectId = useCallback((id: string | null) => {
    setActiveSubjectIdState(id);
    if (id && typeof window !== "undefined") {
      try {
        localStorage.setItem("mathworkspace_active_subject_id", id);
      } catch {}
    }
  }, []);

  // Keep activeSubjectId valid if records change
  useEffect(() => {
    const valid = records.filter((r) => Boolean(r?.subject?.id));
    if (valid.length > 0) {
      if (!activeSubjectId || !valid.some((r) => r.subject.id === activeSubjectId)) {
        const saved = typeof window !== "undefined" ? localStorage.getItem("mathworkspace_active_subject_id") : null;
        if (saved && valid.some((r) => r.subject.id === saved)) {
          setActiveSubjectIdState(saved);
        } else {
          setActiveSubjectIdState(valid[0].subject.id);
        }
      }
    } else {
      if (activeSubjectId !== null) {
        setActiveSubjectIdState(null);
      }
    }
  }, [records, activeSubjectId]);

  // Auto-save whenever records change (both localStorage & Supabase)
  useEffect(() => {
    saveToStorage(records);

    // Sync records to Supabase grading_records table
    if (supabase) {
      const activeClient = supabase;
      if (records.length === 0) {
        // When records are intentionally deleted (empty), clear Supabase grading records table
        const cleanupSupabase = async () => {
          try {
            await activeClient.rpc("delete_all_grading_subjects");
          } catch {}
          try {
            await activeClient.from("grading_records").delete().neq("id", "attendance_records_global");
          } catch {}
        };
        const timer = setTimeout(cleanupSupabase, 300);
        return () => clearTimeout(timer);
      } else {
        const syncToSupabase = async () => {
          try {
            const changedRows: any[] = [];
            for (const rawRec of records) {
              if (!rawRec?.subject?.id) continue;
              const compactRec = compactGradingRecord(rawRec);
              const serialized = JSON.stringify(compactRec);
              if (lastSyncedPayloadsRef.current.get(compactRec.subject.id) === serialized) {
                continue;
              }
              lastSyncedPayloadsRef.current.set(compactRec.subject.id, serialized);
              changedRows.push({
                id: compactRec.subject.id,
                subject_id: compactRec.subject.id,
                subject_code: compactRec.subject.subjectCode || "",
                offer_number: compactRec.subject.offerNumber || "",
                grades_published: Boolean(compactRec.subject.gradesPublished),
                data: compactRec,
                updated_at: new Date().toISOString(),
              });
            }

            if (changedRows.length > 0) {
              await activeClient.from("grading_records").upsert(changedRows, { onConflict: "id" });
            }
          } catch (err) {
            console.warn("Could not sync grading records to Supabase:", err);
          }
        };

        const timer = setTimeout(syncToSupabase, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [records]);

  // Load from Supabase on initial mount if available
  useEffect(() => {
    if (!supabase) return;
    const activeClient = supabase;
    let isCancelled = false;

    async function loadFromSupabase() {
      try {
        // If local storage was intentionally cleared (user deleted all subjects),
        // do not resurrect old cloud records
        const localRaw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
        if (localRaw === "[]") {
          return;
        }

        const { data, error } = await activeClient
          .from("grading_records")
          .select("id, grades_published, data, updated_at");

        if (error || !data || data.length === 0 || isCancelled) return;

        // Sync attendance records if returned in global records
        const attRow = data.find((row: any) => row.id === "attendance_records_global");
        if (attRow?.data?.records) {
          const recs = attRow.data.records;
          try {
            localStorage.setItem("mathworkspace_attendance_records_v1", JSON.stringify(recs));
            if (attRow.data.config) {
              localStorage.setItem("mathworkspace_attendance_config_v1", JSON.stringify(attRow.data.config));
            }
          } catch {}
          if (typeof window !== "undefined") {
            window.dispatchEvent(new Event("storage"));
            window.dispatchEvent(new CustomEvent("attendance_updated", { detail: { records: recs } }));
            if (attRow.data.config) {
              window.dispatchEvent(new CustomEvent("attendance_config_updated", { detail: { config: attRow.data.config } }));
            }
          }
        }

        const cloudRecords: SubjectGradingRecord[] = data
          .filter((row: any) => row.id !== "attendance_records_global" && row.data?.subject?.id)
          .map((row: any) => {
            const rec = row.data as SubjectGradingRecord;
            if (rec?.subject) {
              rec.subject.gradesPublished = Boolean(row.grades_published ?? rec.subject.gradesPublished);
              if (rec.subject.publishedTerms === undefined && (row.data as any)?.subject?.publishedTerms) {
                rec.subject.publishedTerms = (row.data as any).subject.publishedTerms;
              }
            }
            return rec;
          })
          .filter((r): r is SubjectGradingRecord => Boolean(r?.subject?.id));

        if (cloudRecords.length > 0) {
          const { records: dedupedCloud, duplicateIds } = deduplicateAndReconcileRecords(cloudRecords);
          if (duplicateIds.length > 0 && activeClient) {
            activeClient.from("grading_records").delete().in("id", duplicateIds).then(() => {});
          }

          reconcileStudentSubjects(dedupedCloud);
          setRecords((prev) => {
            const merged = dedupedCloud.map((cloudRec) => {
              if (!cloudRec?.subject?.id) return cloudRec;
              const localRec = prev.find((p) => p?.subject?.id === cloudRec.subject.id);
              if (!localRec) return cloudRec;

              const mergedPeriods = { ...cloudRec.periods };
              (Object.keys(mergedPeriods) as GradingPeriod[]).forEach((pKey) => {
                const cloudP = mergedPeriods[pKey];
                const localP = localRec.periods?.[pKey];
                if (cloudP && localP) {
                  // Preserve maxScores if local has higher or active maxScore (e.g. Quiz 2 maxScore: 10)
                  cloudP.quizActivities = cloudP.quizActivities.map((cAct, idx) => {
                    const lAct = localP.quizActivities?.[idx];
                    return lAct && lAct.maxScore > cAct.maxScore ? { ...cAct, maxScore: lAct.maxScore } : cAct;
                  });
                  // Merge scores: keep any local scores not present or null in cloud
                  const cloudScores = [...(cloudP.scores || [])];
                  (localP.scores || []).forEach((lScore) => {
                    const existingIdx = cloudScores.findIndex(
                      (cs) => cs.studentId === lScore.studentId && cs.activityId === lScore.activityId
                    );
                    if (existingIdx === -1) {
                      cloudScores.push(lScore);
                    } else if (cloudScores[existingIdx].score === null && lScore.score !== null) {
                      cloudScores[existingIdx] = lScore;
                    }
                  });
                  cloudP.scores = cloudScores;
                }
              });

              return {
                ...cloudRec,
                periods: mergedPeriods,
                students: localRec.students.length > cloudRec.students.length ? localRec.students : cloudRec.students,
                sermsRawGrades: { ...(cloudRec.sermsRawGrades || {}), ...(localRec.sermsRawGrades || {}) },
              };
            });

            // ALSO preserve local records that are not yet in cloud (e.g. MATH 101 or newly added local subjects)
            prev.forEach((localRec) => {
              if (!localRec?.subject) return;
              const lCode = (localRec.subject.subjectCode || "").trim().toUpperCase();
              const lOffer = (localRec.subject.offerNumber || "").trim().toUpperCase();
              const lKey = lOffer ? `${lCode}_${lOffer}` : lCode;
              const inCloud = merged.some((m) => {
                const mCode = (m.subject?.subjectCode || "").trim().toUpperCase();
                const mOffer = (m.subject?.offerNumber || "").trim().toUpperCase();
                return (mOffer ? `${mCode}_${mOffer}` : mCode) === lKey;
              });
              if (!inCloud) {
                merged.push(localRec);
              }
            });

            const { records: finalRecords } = deduplicateAndReconcileRecords(merged);
            reconcileStudentSubjects(finalRecords);
            saveToStorage(finalRecords);
            return finalRecords;
          });
        }
      } catch (err) {
        console.warn("Could not load grading records from Supabase:", err);
      }
    }

    loadFromSupabase();
    return () => {
      isCancelled = true;
    };
  }, []);

  // Listen for cross-tab storage and local quiz submission events
  useEffect(() => {
    const handleStorageChange = (e: Event) => {
      // Only react to real StorageEvent from OTHER browser windows/tabs
      if (e instanceof StorageEvent) {
        if (e.key && e.key !== STORAGE_KEY) return;
        const loaded = loadFromStorage();
        setRecords(loaded);
      }
    };
    const handleGradingUpdated = (e: any) => {
      if (e.detail && Array.isArray(e.detail.records)) {
        setRecords(e.detail.records);
      } else {
        const loaded = loadFromStorage();
        setRecords(loaded);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("grading_data_updated", handleGradingUpdated);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("grading_data_updated", handleGradingUpdated);
    };
  }, []);

  // Sync Supabase profiles with local grading data on mount
  useEffect(() => {
    const client = supabase;
    if (!client) return;
    const activeClient = client;
    let isCancelled = false;

    async function syncProfiles() {
      try {
        const { data: profiles, error } = await activeClient
          .from("profiles")
          .select("id, name, email, student_id, id_number, subject_code, offer_number, role");

        if (error || !profiles || isCancelled) return;

        setRecords((prevRecords) => {
          let hasUpdates = false;
          const updatedRecords = prevRecords.map((rec) => {
            let updatedStudents = false;
            let currentScores = [...rec.periods.prelim.scores];
            const subCode = (rec.subject.subjectCode || "").toLowerCase().trim();
            const recOffer = (rec.subject.offerNumber || "").toLowerCase().trim();
            const subDigits = subCode.match(/\d+/)?.[0];

            // Existing students enrolled in rec.students are preserved
            const newStudents = [...rec.students];

            profiles.forEach((p: any) => {
              if (p.role === "admin" || p.email?.toLowerCase().trim() === "admin@gmail.com") return;
              const pSub = (p.subject_code || "").toLowerCase().trim();
              const pOffer = (p.offer_number || "").toLowerCase().trim();
              const pName = (p.name || "").toLowerCase();

              const profId = (p.student_id || p.id_number || `2026-${p.id.slice(0, 5)}`).toUpperCase().trim();
              const profName = p.name || "Student";
              const existingIdx = newStudents.findIndex(
                (st) =>
                  st.id === p.id ||
                  (profId && !profId.startsWith("2026-") && st.studentId && st.studentId.toUpperCase() === profId) ||
                  isSameStudentName(st.fullName, profName)
              );

              // Check if student profile matches this subject
              let belongs = false;
              if (existingIdx >= 0) {
                // Already in this sheet - lock them in!
                belongs = true;
              } else if (pSub && subCode && (pSub === subCode || pSub.replace(/\s+/g, "") === subCode.replace(/\s+/g, ""))) {
                if (pOffer && recOffer) {
                  belongs = pOffer === recOffer;
                } else {
                  belongs = true;
                }
              } else if (pOffer && recOffer && pOffer === recOffer) {
                belongs = true;
              } else if (subDigits && subDigits.length >= 3 && pSub.includes(subDigits)) {
                // e.g. "101", "102", "103" with offer match
                if (pOffer && recOffer) {
                  belongs = pOffer === recOffer;
                } else {
                  belongs = true;
                }
              }

              if (belongs) {
                if (existingIdx >= 0) {
                  if (newStudents[existingIdx].id !== p.id && p.id && p.id.length > 10) {
                    newStudents[existingIdx].id = p.id;
                    updatedStudents = true;
                    hasUpdates = true;
                  }
                  if (
                    profId &&
                    (!newStudents[existingIdx].studentId ||
                      newStudents[existingIdx].studentId.startsWith("2026-") ||
                      newStudents[existingIdx].studentId === "2026-0000")
                  ) {
                    newStudents[existingIdx].studentId = profId;
                    updatedStudents = true;
                    hasUpdates = true;
                  }
                  if (
                    profName &&
                    (!newStudents[existingIdx].fullName || newStudents[existingIdx].fullName === "Student")
                  ) {
                    newStudents[existingIdx].fullName = profName;
                    updatedStudents = true;
                    hasUpdates = true;
                  }
                } else {
                  newStudents.push({
                    id: p.id,
                    studentNumber: String(newStudents.length + 1),
                    studentId: profId,
                    fullName: profName,
                  });
                  updatedStudents = true;
                  hasUpdates = true;
                }
              }
            });

            if (!updatedStudents) return rec;

            return {
              ...rec,
              students: newStudents,
              periods: {
                ...rec.periods,
                prelim: {
                  ...rec.periods.prelim,
                  scores: currentScores,
                },
              },
            };
          });

          return hasUpdates ? updatedRecords : prevRecords;
        });
      } catch (err) {
        console.warn("Could not sync supabase profiles to grading sheet:", err);
      }
    }

    syncProfiles();
    return () => {
      isCancelled = true;
    };
  }, []);

  // Sync Supabase quiz attempts to Grading Sheet quizzes automatically
  useEffect(() => {
    const client = supabase;
    if (!client) return;
    const activeClient = client;
    let isCancelled = false;

    async function syncQuizAttemptsToGrading() {
      try {
        // 1. Fetch quizzes ordered chronologically with their questions
        let quizzesData: any[] = [];
        const resWithSubject = await activeClient
          .from("quizzes")
          .select("id, title, topic, created_at, points_per_item, subject_id, period, quiz_number, quiz_questions(id)")
          .order("created_at", { ascending: true });

        if (resWithSubject.error) {
          const resFallback = await activeClient
            .from("quizzes")
            .select("id, title, topic, created_at, points_per_item, quiz_questions(id)")
            .order("created_at", { ascending: true });
          quizzesData = resFallback.data || [];
        } else {
          quizzesData = resWithSubject.data || [];
        }

        if (quizzesData.length === 0 || isCancelled) return;

        // 2. Fetch all quiz attempts
        const { data: attemptsData, error: aErr } = await activeClient
          .from("quiz_attempts")
          .select("id, quiz_id, user_id, score, total_questions, submitted_at, answers_json")
          .order("submitted_at", { ascending: true });

        if (aErr || !attemptsData || attemptsData.length === 0 || isCancelled) return;

        // 3. Fetch profiles to match auth user_id to student name/id
        const { data: profilesData, error: pErr } = await activeClient
          .from("profiles")
          .select("id, name, email, student_id, id_number, subject_code, offer_number");

        if (pErr || !profilesData || isCancelled) return;

        // Map quiz ID to its assigned subject ID (if any)
        const quizSubjectMap = new Map<string, string | null>();
        quizzesData.forEach((q: any) => {
          const subId = q.subject_id || localStorage.getItem(`quiz_subject_${q.id}`) || null;
          quizSubjectMap.set(q.id, subId);
        });

        setRecords((prevRecords) => {
          let hasAnyUpdates = false;

          const updatedRecords = prevRecords.map((rec) => {
            let recordModified = false;
            let updatedStudents = [...rec.students];
            const subCode = (rec.subject.subjectCode || "").toLowerCase().trim();
            const subDigits = subCode.match(/\d+/)?.[0];
            // Period-aware records: clone all periods
            const updatedPeriods = { ...rec.periods };
            (Object.keys(updatedPeriods) as GradingPeriod[]).forEach((pKey) => {
              const currentPeriod = { ...updatedPeriods[pKey] };
              let qActs = Array.isArray(currentPeriod.quizActivities) ? [...currentPeriod.quizActivities] : [];
              if (qActs.length === 0) {
                qActs = Array.from({ length: 10 }, (_, i) => createQuizActivity(i, 0));
                recordModified = true;
              } else if (qActs.length < 10) {
                while (qActs.length < 10) {
                  qActs.push(createQuizActivity(qActs.length, 0));
                }
                recordModified = true;
              } else if (qActs.length > 10) {
                qActs = qActs.slice(0, 10);
                recordModified = true;
              }
              currentPeriod.quizActivities = qActs;
              currentPeriod.scores = Array.isArray(currentPeriod.scores) ? [...currentPeriod.scores] : [];
              updatedPeriods[pKey] = currentPeriod;
            });

            // Filter quizzes relevant to this subject record
            const isQuizForThisSubject = (q: any) => {
              if (q.subject_id && (q.subject_id === rec.subject.id || q.subject_id.toLowerCase() === rec.subject.subjectCode.toLowerCase())) {
                return true;
              }

              const assigned = (
                quizSubjectMap.get(q.id) ||
                q.subject_id ||
                localStorage.getItem(`quiz_subject_${q.id}`) ||
                localStorage.getItem(`quiz_subject_code_${q.id}`) ||
                ""
              ).toLowerCase().trim();
              const fullOffer = `${rec.subject.subjectCode} - ${rec.subject.offerNumber}`.toLowerCase().trim();

              const title = (q.title || "").toLowerCase();
              const topic = (q.topic || "").toLowerCase();

              // Explicit assigned check
              if (assigned) {
                if (
                  assigned === rec.subject.id.toLowerCase() ||
                  assigned === fullOffer ||
                  assigned === subCode ||
                  assigned.replace(/\s+/g, "") === subCode.replace(/\s+/g, "")
                ) {
                  return true;
                }
                if (subDigits && subDigits.length >= 3 && assigned.includes(subDigits)) {
                  return true;
                }
              }

              // Check if quiz topic/title mentions another subject's digits
              const matchesOtherSubject = prevRecords.some((other) => {
                if (other.subject.id === rec.subject.id) return false;
                const otherDigits = other.subject.subjectCode.match(/\d+/)?.[0];
                if (!otherDigits || otherDigits.length < 3) return false;
                const otherPat = new RegExp(`\\b${otherDigits}\\b|math\\s*${otherDigits}|\\[math\\s*${otherDigits}\\]`, "i");
                return otherPat.test(title) || otherPat.test(topic) || (assigned && assigned.includes(otherDigits));
              });

              if (matchesOtherSubject) return false;

              // Check if code digits match (e.g. 102 in MATH 102, only 3+ digits)
              if (subDigits && subDigits.length >= 3) {
                const pat = new RegExp(`\\b${subDigits}\\b|math\\s*${subDigits}|\\[math\\s*${subDigits}\\]`, "i");
                if (pat.test(title) || pat.test(topic)) {
                  return true;
                }
              }

              // Topic-based matching
              if (subCode.includes("102") && (topic.includes("calculus-2") || topic.includes("calculus 2") || topic.includes("integral"))) {
                return true;
              }
              if (subCode.includes("101") && (topic.includes("calculus-1") || topic.includes("calculus 1") || topic.includes("differential"))) {
                return true;
              }
              if (subCode.includes("103") && (topic.includes("linear-algebra") || topic.includes("linear algebra"))) {
                return true;
              }

              return false;
            };

            const subjectQuizzes = quizzesData.filter(isQuizForThisSubject);

            // Group attempts by student
            const studentAttemptsMap = new Map<string, any[]>();
            const cleanId = (s: string) => (s || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

            attemptsData.forEach((att: any) => {
              const parentQuiz = subjectQuizzes.find((q: any) => q.id === att.quiz_id);
              if (!parentQuiz) return;

              // Match profile or extract student info
              const matchedProf = profilesData.find((p: any) => p.id === att.user_id);
              let parsedAnswers: any = {};
              try {
                parsedAnswers = JSON.parse(att.answers_json || "{}");
              } catch {}

              const studentName =
                parsedAnswers?.student_name ||
                matchedProf?.name ||
                `Student ${att.user_id.slice(0, 6)}`;
              const studentIdNum =
                parsedAnswers?.student_id ||
                matchedProf?.student_id ||
                matchedProf?.id_number ||
                `2026-${att.user_id.slice(0, 5).toUpperCase()}`;

              const list = studentAttemptsMap.get(att.user_id) || [];
              list.push({ att, parentQuiz, studentName, studentIdNum });
              studentAttemptsMap.set(att.user_id, list);
            });

            // Ensure any student who attempted a quiz is enrolled in the subject roster
            studentAttemptsMap.forEach((studentQuizItems, userId) => {
              const firstItem = studentQuizItems[0];
              const firstClean = cleanId(firstItem.studentIdNum);

              let studentIdx = updatedStudents.findIndex(
                (st) =>
                  st.id === userId ||
                  (st.studentId && firstClean && cleanId(st.studentId) === firstClean) ||
                  isSameStudentName(st.fullName, firstItem.studentName) ||
                  st.fullName.toLowerCase().trim() === firstItem.studentName.toLowerCase().trim()
              );

              if (studentIdx === -1) {
                // Only enroll student if the parent quiz explicitly belongs to this subject
                // AND student is not already enrolled in another subject with different subjectCode
                const isEnrolledInDifferentSubject = prevRecords.some(
                  (otherRec) =>
                    otherRec.subject.id !== rec.subject.id &&
                    (otherRec.subject.subjectCode || "").toUpperCase() !== (rec.subject.subjectCode || "").toUpperCase() &&
                    Array.isArray(otherRec.students) &&
                    otherRec.students.some(
                      (st) =>
                        st.id === userId ||
                        (st.studentId && firstClean && cleanId(st.studentId) === firstClean) ||
                        isSameStudentName(st.fullName, firstItem.studentName)
                    )
                );

                if (!isEnrolledInDifferentSubject) {
                  const newStudent: GradingStudent = {
                    id: userId,
                    studentNumber: String(updatedStudents.length + 1),
                    studentId: firstItem.studentIdNum,
                    fullName: firstItem.studentName,
                  };
                  updatedStudents.push(newStudent);
                  recordModified = true;
                  hasAnyUpdates = true;
                }
              } else {
                if (updatedStudents[studentIdx].id !== userId && userId && userId.length > 10) {
                  if (updatedStudents[studentIdx].id.startsWith("st-") || updatedStudents[studentIdx].id.includes("stu_")) {
                    updatedStudents[studentIdx].id = userId;
                    recordModified = true;
                    hasAnyUpdates = true;
                  }
                }
              }
            });

            // Process each period's quiz activities and scores deterministically
            (Object.keys(updatedPeriods) as GradingPeriod[]).forEach((pKey) => {
              const currentPeriod = { ...updatedPeriods[pKey] };
              let qActs = Array.isArray(currentPeriod.quizActivities) ? [...currentPeriod.quizActivities] : [];
              while (qActs.length < 10) {
                qActs.push(createQuizActivity(qActs.length, 0));
                recordModified = true;
              }
              if (qActs.length > 10) {
                qActs = qActs.slice(0, 10);
                recordModified = true;
              }

              // 1. Detect pre-existing Excel quizzes in this sheet (e.g. Quiz 1 and Quiz 2 already filled from Excel)
              let preExistingCount = 0;
              for (let i = 0; i < 2; i++) {
                const act = qActs[i];
                const hasScores = act && Array.isArray(currentPeriod.scores) && currentPeriod.scores.some(
                  (s: any) => s.activityId === act.id && s.score !== null && s.score !== undefined
                );
                if (hasScores || (act && act.maxScore > 0)) {
                  preExistingCount = i + 1;
                }
              }

              // 2. Filter quizzes published for this period and sort chronologically
              const quizzesForThisPeriod = subjectQuizzes.filter((q: any) => {
                const rawP = String(q.period || localStorage.getItem(`quiz_period_${q.id}`) || "prelim").toLowerCase().trim();
                const qPeriodKey: GradingPeriod =
                  rawP === "midterm" || rawP === "semi-final" || rawP === "semifinal" || rawP === "final"
                    ? (rawP.replace("semifinal", "semi-final") as GradingPeriod)
                    : "prelim";
                return qPeriodKey === pKey;
              });
              quizzesForThisPeriod.sort(
                (a, b) => new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime()
              );

              // 3. Map each published quiz to a FIXED, constant column slot (starting at preExistingCount)
              const quizSlotMap = new Map<string, number>();
              const allowedOnlineSlots = new Set<number>();

              quizzesForThisPeriod.forEach((q: any, qIdx: number) => {
                let slot = preExistingCount + qIdx;
                if (typeof q.quiz_number === "number" && q.quiz_number >= preExistingCount + 1 && q.quiz_number <= 10) {
                  slot = q.quiz_number - 1;
                } else {
                  const storedQuizNum = localStorage.getItem(`quiz_number_${q.id}`);
                  if (storedQuizNum) {
                    const p = parseInt(storedQuizNum, 10);
                    if (p >= preExistingCount + 1 && p <= 10) slot = p - 1;
                  }
                }
                if (slot >= 10) slot = 9;

                quizSlotMap.set(q.id, slot);
                allowedOnlineSlots.add(slot);
                try {
                  localStorage.setItem(`quiz_number_${q.id}`, String(slot + 1));
                } catch {}

                const qCount = Array.isArray(q.quiz_questions) ? q.quiz_questions.length : (q.questionsCount || 0);
                const ppi = Number(q.points_per_item || 1);
                const quizMax = qCount > 0 ? qCount * ppi : 10;

                if (qActs[slot] && qActs[slot].maxScore !== quizMax) {
                  qActs = qActs.map((act, i) => (i === slot ? { ...act, maxScore: quizMax } : act));
                  recordModified = true;
                  hasAnyUpdates = true;
                }
              });

              // 4. CRITICAL HEALING: Reset any online slot that has NO published quiz!
              // (e.g. if only 1 quiz exists, slot 2 is Quiz 3, and slots 3..9 must have maxScore = 0 and no scores)
              let currentScores = Array.isArray(currentPeriod.scores) ? [...currentPeriod.scores] : [];
              for (let i = preExistingCount; i < 10; i++) {
                if (!allowedOnlineSlots.has(i)) {
                  const act = qActs[i];
                  if (act && act.maxScore > 0) {
                    qActs = qActs.map((a, idx) => (idx === i ? { ...a, maxScore: 0 } : a));
                    currentScores = currentScores.filter((s: any) => s.activityId !== act.id);
                    recordModified = true;
                    hasAnyUpdates = true;
                  }
                }
              }

              // 5. Apply student scores for the quizzes in this period to their EXACT target column
              studentAttemptsMap.forEach((studentQuizItems, userId) => {
                const firstItem = studentQuizItems[0];
                const firstClean = cleanId(firstItem.studentIdNum);
                const currentStudent = updatedStudents.find(
                  (st) =>
                    st.id === userId ||
                    (st.studentId && firstClean && cleanId(st.studentId) === firstClean) ||
                    isSameStudentName(st.fullName, firstItem.studentName) ||
                    st.fullName.toLowerCase().trim() === firstItem.studentName.toLowerCase().trim()
                );
                if (!currentStudent) return;

                quizzesForThisPeriod.forEach((q: any) => {
                  const slot = quizSlotMap.get(q.id);
                  if (slot === undefined || !qActs[slot]) return;

                  const attemptsForQuiz = studentQuizItems.filter((item) => item.parentQuiz.id === q.id);
                  if (attemptsForQuiz.length === 0) return;

                  const bestScore = Math.max(...attemptsForQuiz.map((item) => Number(item.att.score ?? 0)));
                  const targetAct = qActs[slot];

                  const existingScoreEntry = currentScores.find(
                    (s: any) => s.studentId === currentStudent.id && s.activityId === targetAct.id
                  );

                  if (!existingScoreEntry || existingScoreEntry.score === null || existingScoreEntry.score !== bestScore) {
                    currentScores = setScore(currentScores, currentStudent.id, targetAct.id, bestScore);
                    recordModified = true;
                    hasAnyUpdates = true;
                  }
                });
              });

              currentPeriod.quizActivities = qActs;
              currentPeriod.scores = currentScores;
              updatedPeriods[pKey] = currentPeriod;
            });

            if (!recordModified) return rec;

            return {
              ...rec,
              students: updatedStudents,
              periods: updatedPeriods,
            };
          });

          if (hasAnyUpdates) {
            saveToStorage(updatedRecords);
            return updatedRecords;
          }
          return prevRecords;
        });
      } catch (syncErr) {
        console.warn("Could not sync quiz attempts to grading sheet:", syncErr);
      }
    }

    syncQuizAttemptsToGrading();

    // Direct helper to apply an incoming submission immediately to records in memory
    const applySubmissionToRecords = (payload: any) => {
      if (!payload || payload.score === undefined) return;
      setRecords((prev) => {
        const cleanId = (s: string) => (s || "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
        let targetRecIdx = prev.findIndex((r) =>
          (payload.subjectId && r.subject.id === payload.subjectId) ||
          (payload.subjectId && r.subject.subjectCode && payload.subjectId.toLowerCase().includes(r.subject.subjectCode.toLowerCase()))
        );
        if (targetRecIdx === -1 && prev.length > 0) {
          targetRecIdx = 0;
        }
        if (targetRecIdx === -1) return prev;

        const rec = prev[targetRecIdx];
        const pKey: GradingPeriod = payload.period || "prelim";
        const targetPeriod = rec.periods[pKey];
        if (!targetPeriod) return prev;

        let updatedStudents = [...rec.students];
        let student = updatedStudents.find(
          (st) =>
            (payload.userId && st.id === payload.userId) ||
            (payload.studentId && cleanId(st.studentId) === cleanId(payload.studentId)) ||
            isSameStudentName(st.fullName, payload.studentName)
        );

        if (!student) {
          student = {
            id: payload.userId || Date.now().toString(),
            studentNumber: String(updatedStudents.length + 1),
            studentId: payload.studentId || "",
            fullName: payload.studentName || "Student",
          };
          updatedStudents.push(student);
        }

        let qActs = [...targetPeriod.quizActivities];
        while (qActs.length < 10) {
          qActs.push(createQuizActivity(qActs.length, 0));
        }

        // Count pre-existing Excel quizzes in this sheet (e.g. Quiz 1 and Quiz 2)
        let preExistingExcelCount = 0;
        for (let i = 0; i < 2; i++) {
          const act = qActs[i];
          const hasScores = act && Array.isArray(targetPeriod.scores) && targetPeriod.scores.some(
            (s: any) => s.activityId === act.id && s.score !== null && s.score !== undefined
          );
          if (hasScores || (act && act.maxScore > 0)) {
            preExistingExcelCount = i + 1;
          }
        }

        let slotIdx = Math.max(0, Math.min(9, (payload.quizNumber || 1) - 1));
        if (slotIdx < preExistingExcelCount) {
          slotIdx = preExistingExcelCount;
        }

        const targetAct = qActs[slotIdx];
        if (targetAct) {
          if (targetAct.maxScore < (payload.totalQuestions || 10) || targetAct.maxScore === 0) {
            qActs[slotIdx] = {
              ...targetAct,
              maxScore: Math.max(targetAct.maxScore, payload.totalQuestions || 10),
            };
          }
        }

        const updatedScores = setScore(targetPeriod.scores, student.id, qActs[slotIdx].id, payload.score);

        const nextRec: SubjectGradingRecord = {
          ...rec,
          students: updatedStudents,
          periods: {
            ...rec.periods,
            [pKey]: {
              ...targetPeriod,
              quizActivities: qActs,
              scores: updatedScores,
            },
          },
        };

        const nextRecords = prev.map((r, i) => (i === targetRecIdx ? nextRec : r));
        saveToStorage(nextRecords);
        return nextRecords;
      });
    };

    // Listen on multiple channels for realtime synchronization
    const subBroadcast = activeClient
      .channel("quiz-submissions-broadcast")
      .on("broadcast", { event: "new-quiz-submission" }, (msg: any) => {
        if (msg?.payload) {
          applySubmissionToRecords(msg.payload);
        }
        syncQuizAttemptsToGrading();
      })
      .subscribe();

    const subDbChanges = activeClient
      .channel("grading-quiz-attempts-sync")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "quiz_attempts" },
        () => {
          syncQuizAttemptsToGrading();
        }
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "quiz_attempts" },
        () => {
          syncQuizAttemptsToGrading();
        }
      )
      .subscribe();

    const subGradingRecords = activeClient
      .channel("grading-records-cloud-sync")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "grading_records" },
        (payload: any) => {
          if (payload?.eventType === "DELETE") {
            const deletedId = payload?.old?.id;
            if (deletedId) {
              setRecords((prev) => {
                const next = prev.filter((r) => r?.subject?.id !== deletedId);
                saveToStorage(next);
                return next;
              });
            }
            return;
          }
          if (payload?.new?.data && payload.new.id !== "attendance_records_global") {
            const updatedRec = payload.new.data as SubjectGradingRecord;
            if (updatedRec?.subject?.id) {
              setRecords((prev) => {
                const idx = prev.findIndex((r) => r.subject?.id === updatedRec.subject.id);
                if (idx === -1) return prev;
                const next = [...prev];
                next[idx] = updatedRec;
                saveToStorage(next);
                return next;
              });
            }
          }
        }
      )
      .subscribe();

    const handleLocalSubmission = (e: any) => {
      if (e?.detail) {
        applySubmissionToRecords(e.detail);
      }
      syncQuizAttemptsToGrading();
    };
    window.addEventListener("mathworkspace-quiz-submitted", handleLocalSubmission);

    return () => {
      isCancelled = true;
      subBroadcast.unsubscribe();
      subDbChanges.unsubscribe();
      subGradingRecords.unsubscribe();
      window.removeEventListener("mathworkspace-quiz-submitted", handleLocalSubmission);
    };
  }, []);

  // Get the active subject record safely
  const activeRecord = records.find((r) => r?.subject?.id === activeSubjectId) ?? null;

  // Get active period data safely
  const activePeriodData = activeRecord?.periods ? activeRecord.periods[activePeriod] ?? null : null;

  // ========== Subject CRUD ==========

  const addSubject = useCallback(() => {
    const newRecord = createDefaultSubjectRecord();
    setRecords((prev) => [...prev, newRecord]);
    setActiveSubjectId(newRecord.subject.id);
    setActivePeriod("prelim");
    return newRecord;
  }, []);

  const updateSubject = useCallback(
    (subjectId: string, updates: Partial<SubjectGradingRecord["subject"]>) => {
      setRecords((prev) =>
        prev.map((r) =>
          r?.subject?.id === subjectId
            ? {
                ...r,
                subject: {
                  ...r.subject,
                  ...updates,
                  updatedAt: new Date().toISOString(),
                },
              }
            : r
        )
      );
    },
    []
  );

  const deleteSubject = useCallback(
    (subjectId: string) => {
      // 1. Locate subject record to cascade attendance and cloud delete
      const targetRec = records.find((r) => r?.subject?.id === subjectId);
      const subCode = targetRec?.subject?.subjectCode || "";
      const offerNum = targetRec?.subject?.offerNumber || "";

      if (targetRec) {
        const students = (targetRec.students || []).map((s: any) => ({
          studentKey: s.userId || s.id,
          studentId: s.studentId,
          studentName: s.fullName,
          id: s.id,
        }));
        removeAttendanceForSubject(subCode, offerNum, students);

        // Delete from Supabase cloud (both RPC and direct delete)
        if (supabase) {
          const client = supabase;
          (async () => {
            try {
              await client.rpc("delete_grading_subject", {
                target_subject_id: subjectId,
                target_subject_code: subCode,
                target_offer_number: offerNum,
              });
            } catch {
              try {
                await client.rpc("delete_grading_subject", { target_subject_id: subjectId });
              } catch {}
            }
            try {
              await client.from("grading_records").delete().eq("id", subjectId);
            } catch {}
            try {
              await client.from("grading_records").delete().eq("subject_id", subjectId);
            } catch {}
            if (subCode && offerNum) {
              try {
                await client
                  .from("grading_records")
                  .delete()
                  .eq("subject_code", subCode)
                  .eq("offer_number", offerNum);
              } catch {}
            }
          })();
        }
      }

      const filtered = records.filter(
        (r) =>
          r?.subject?.id !== subjectId &&
          !(
            subCode &&
            offerNum &&
            r?.subject?.subjectCode?.trim().toUpperCase() === subCode.trim().toUpperCase() &&
            r?.subject?.offerNumber?.trim().toUpperCase() === offerNum.trim().toUpperCase()
          )
      );

      // 2. Synchronously write to localStorage FIRST
      saveToStorage(filtered);

      // 3. Update React state immediately
      setRecords(filtered);
      if (activeSubjectId === subjectId) {
        setActiveSubjectId(filtered.length > 0 && filtered[0]?.subject?.id ? filtered[0].subject.id : null);
      }

      // 4. Dispatch custom event with the new data
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("grading_data_updated", { detail: { records: filtered } }));
        window.dispatchEvent(new CustomEvent("attendance_updated"));
      }
    },
    [records, activeSubjectId]
  );

  // ========== Generic record updater ==========

  const updateRecord = useCallback(
    (subjectId: string, updater: (record: SubjectGradingRecord) => SubjectGradingRecord) => {
      setRecords((prev) =>
        prev.map((r) => (r?.subject?.id === subjectId ? updater(r) : r))
      );
    },
    []
  );

  // ========== Import ==========
  const importRecord = useCallback((record: SubjectGradingRecord) => {
    if (!record?.subject?.id) return;
    setRecords((prev) => {
      // Check if subject already exists (by subjectCode + offerNumber)
      const existingIdx = prev.findIndex(
        (r) =>
          r?.subject?.subjectCode === record.subject.subjectCode &&
          r?.subject?.offerNumber === record.subject.offerNumber
      );
      if (existingIdx >= 0) {
        // Merge/replace
        const updated = [...prev];
        updated[existingIdx] = record;
        return updated;
      }
      return [...prev, record];
    });
    setActiveSubjectId(record.subject.id);
  }, []);

  const togglePublishGrades = useCallback(
    (subjectId: string, terms?: GradingPeriod[], publishCumulative?: boolean) => {
      setRecords((prev) =>
        prev.map((r) => {
          if (r?.subject?.id !== subjectId) return r;
          
          let nextState: boolean;
          let nextTerms: GradingPeriod[];

          if (terms !== undefined) {
            // Explicit terms specified
            nextTerms = terms;
            nextState = terms.length > 0;
          } else {
            // Simple toggle
            nextState = !Boolean(r.subject.gradesPublished);
            nextTerms = nextState
              ? (r.subject.publishedTerms && r.subject.publishedTerms.length > 0
                  ? r.subject.publishedTerms
                  : ["prelim", "midterm", "semi-final", "final"])
              : [];
          }

          const nextCumulative =
            publishCumulative !== undefined
              ? publishCumulative
              : Boolean(r.subject.publishedCumulative);

          const updatedSubject = {
            ...r.subject,
            gradesPublished: nextState,
            publishedTerms: nextTerms,
            publishedCumulative: nextState ? nextCumulative : false,
            updatedAt: new Date().toISOString(),
          };
          const updatedRec = { ...r, subject: updatedSubject };

          // Sync directly to Supabase
          if (supabase) {
            supabase
              .from("grading_records")
              .upsert({
                id: r.subject.id,
                subject_id: r.subject.id,
                subject_code: r.subject.subjectCode,
                offer_number: r.subject.offerNumber,
                grades_published: nextState,
                data: updatedRec,
                updated_at: new Date().toISOString(),
              })
              .then(({ error }) => {
                if (error) {
                  console.warn("Could not toggle grades publish status in Supabase:", error);
                }
              });
          }

          return updatedRec;
        })
      );
    },
    []
  );

  const clearAllGradingScores = useCallback(() => {
    setRecords((prev) =>
      prev.map((rec) => {
        const resetPeriods = { ...rec.periods };
        for (const pKey of Object.keys(resetPeriods) as GradingPeriod[]) {
          const currentP = resetPeriods[pKey];
          resetPeriods[pKey] = {
            ...currentP,
            quizActivities: currentP.quizActivities.map((act) => ({
              ...act,
              maxScore: 0,
            })),
            participationActivities: currentP.participationActivities.map((act) => ({
              ...act,
              maxScore: 0,
            })),
            examActivity: {
              ...currentP.examActivity,
              maxScore: 0,
            },
            scores: [],
            totalQuizOverrides: {},
            totalParticipationOverrides: {},
          };
        }
        return {
          ...rec,
          periods: resetPeriods,
          sermsRawGrades: {},
        };
      })
    );
  }, []);

  const setSermsRawGrade = useCallback(
    (
      studentId: string,
      field: "prelim" | "qg2" | "qg3" | "qg4",
      value: number | null
    ) => {
      setRecords((prev) =>
        prev.map((r) => {
          if (r?.subject?.id !== activeSubjectId) return r;
          const currentSerms = { ...(r.sermsRawGrades || {}) };
          const studentEntry = { ...(currentSerms[studentId] || {}) };
          if (value === null || isNaN(value)) {
            delete studentEntry[field];
          } else {
            studentEntry[field] = value;
          }
          if (Object.keys(studentEntry).length === 0) {
            delete currentSerms[studentId];
          } else {
            currentSerms[studentId] = studentEntry;
          }
          return {
            ...r,
            sermsRawGrades: currentSerms,
          };
        })
      );
    },
    [activeSubjectId]
  );

  const deleteAllSubjects = useCallback(async () => {
    // 1. Cascade delete all attendance records
    clearAllAttendanceRecords();

    // 2. Synchronously write empty array to localStorage FIRST
    saveToStorage([]);
    try {
      localStorage.setItem(STORAGE_KEY, "[]");
    } catch {}

    // 3. Update React state immediately
    setRecords([]);
    setActiveSubjectId(null);

    // 4. Delete all grading_records from Supabase (both RPC and direct delete)
    if (supabase) {
      const activeClient = supabase;
      try {
        await activeClient.rpc("delete_all_grading_subjects");
      } catch (err) {
        console.warn("RPC delete_all_grading_subjects error:", err);
      }
      try {
        await activeClient.from("grading_records").delete().neq("id", "attendance_records_global");
      } catch (err) {
        console.warn("Direct delete grading_records error:", err);
      }
      // Also delete each record individually by ID as safety fallback
      for (const r of records) {
        if (r?.subject?.id) {
          try {
            await activeClient.from("grading_records").delete().eq("id", r.subject.id);
          } catch {}
        }
      }
    }

    // 5. Dispatch custom events
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("grading_data_updated", { detail: { records: [] } }));
      window.dispatchEvent(new CustomEvent("attendance_updated"));
    }
  }, [records]);

  return {
    records,
    setRecords,
    activeSubjectId,
    setActiveSubjectId,
    activePeriod,
    setActivePeriod,
    activeRecord,
    activePeriodData,
    addSubject,
    updateSubject,
    deleteSubject,
    deleteAllSubjects,
    updateRecord,
    importRecord,
    togglePublishGrades,
    clearAllGradingScores,
    setSermsRawGrade,
  };
}
