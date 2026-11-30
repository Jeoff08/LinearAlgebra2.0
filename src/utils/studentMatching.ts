// =====================================================================
// Student Name and ID Matching Utilities
// Handles flexible name matching (e.g. "Abad, James Val Pascual" vs "James Val Pascual Abad")
// and ensures students with matching or differing names/lastnames are accurately differentiated.
// =====================================================================

import { supabase } from "../lib/supabase";

export function normalizeNameTokens(name: string): string[] {
  return (name || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Compares two student names to determine if they refer to the same student.
 * - Handles differences in ordering (e.g. "Last, First Middle" vs "First Middle Last")
 * - Distinguishes students sharing the same surname (e.g. "Abad, James" vs "Abad, Maria" -> false)
 * - Tolerates middle initials or omitted middle names when first and last names match.
 */
export function isSameStudentName(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b) return false;
  const tA = normalizeNameTokens(a);
  const tB = normalizeNameTokens(b);
  if (tA.length === 0 || tB.length === 0) return false;

  // Direct sorted token match (handles "Abad, James Val Pascual" vs "James Val Pascual Abad")
  const sA = [...tA].sort().join(' ');
  const sB = [...tB].sort().join(' ');
  if (sA === sB) return true;

  const setA = new Set(tA);
  const setB = new Set(tB);
  const common = tA.filter((x) => setB.has(x));

  // Subset match with at least 2 common tokens (e.g. "Abad, James" inside "Abad, James Val Pascual")
  const aSubsetOfB = tA.every((x) => setB.has(x));
  const bSubsetOfA = tB.every((x) => setA.has(x));
  if ((aSubsetOfB || bSubsetOfA) && common.length >= 2) {
    return true;
  }

  // Handle single-letter initials (e.g. "James V. Abad" vs "Abad, James Val Pascual")
  const nonInitialA = tA.filter((t) => t.length > 1);
  const nonInitialB = tB.filter((t) => t.length > 1);
  if (nonInitialA.length >= 2 && nonInitialA.every((x) => setB.has(x))) {
    return true;
  }
  if (nonInitialB.length >= 2 && nonInitialB.every((x) => setA.has(x))) {
    return true;
  }

  // Single-word names only match if both are identical length 1
  if (tA.length === 1 && tB.length === 1 && tA[0] === tB[0]) {
    return true;
  }

  return false;
}

/**
 * Prioritizes the official Student ID (e.g. "2023-00076") from Excel / grading sheet
 * over generated fallbacks (e.g. "2026-xxxxx" or internal timestamps).
 */
export function resolveOfficialStudentId(
  excelStudentId?: string | null,
  profileStudentId?: string | null,
  fallbackId?: string | null
): string {
  const cleanExcel = (excelStudentId || '').toString().trim();
  if (cleanExcel && !cleanExcel.startsWith('2026-') && cleanExcel !== '2026-0000') {
    return cleanExcel;
  }
  const cleanProfile = (profileStudentId || '').toString().trim();
  if (cleanProfile && !cleanProfile.startsWith('2026-') && cleanProfile !== '2026-0000') {
    return cleanProfile;
  }
  return cleanExcel || cleanProfile || (fallbackId || '').toString().trim();
}

/**
 * Checks whether a quiz or item subject matches a student's enrolled subject.
 * Handles variants like "MATH 103" vs "MATH 103 - 80132", "GEC 4" vs "GEC 4 - 50371", etc.
 */
export function isSubjectMatch(subA?: string | null, subB?: string | null): boolean {
  if (!subA || !subB) return false;
  const a = subA.toUpperCase().trim();
  const b = subB.toUpperCase().trim();
  if (a === b) return true;
  if (a === "ALL" || b === "ALL") return true;

  // Direct substring inclusion (e.g. "MATH 103" in "MATH 103 - 80132")
  if (a.includes(b) || b.includes(a)) return true;

  // Split by hyphen to compare subject code (e.g. "MATH 103" vs "MATH 103 - 80132")
  const codeA = a.split("-")[0].trim();
  const codeB = b.split("-")[0].trim();
  if (codeA && codeB && (codeA === codeB || codeA.includes(codeB) || codeB.includes(codeA))) {
    return true;
  }

  // Compare course code digits if available (e.g. "103" in both)
  const digitsA = a.match(/\d+/)?.[0];
  const digitsB = b.match(/\d+/)?.[0];
  if (digitsA && digitsB && digitsA === digitsB) {
    return true;
  }

  return false;
}

/**
 * Connects a student user account with official records in the system:
 * - Scans local and cloud grading records to match student by studentId, name, email, or id
 * - Connects the student's auth UUID to their grading sheet roster entry across all subjects
 * - Migrates/mirrors activity scores and overrides so grades are instantly visible
 * - Connects attendance records (present, late, absent, excused) marked by admin
 * - Returns the updated user profile containing the official student ID, enrolled subject, and name
 */
export function connectStudentAccountToSystem(user: any): any {
  if (!user || user.role === "admin" || user.email?.toLowerCase().trim() === "admin@gmail.com") {
    return user;
  }

  const userId = user.id ? String(user.id).trim() : "";
  const userEmail = (user.email || "").trim().toLowerCase();
  const userName = (user.name || user.fullName || "").trim();
  const userStudentId = ((user as any).student_id || (user as any).id_number || "").toString().trim().toUpperCase();

  let matchedOfficialName = "";
  let matchedOfficialId = "";
  let matchedSubjectCode = "";
  let matchedOfferNumber = "";
  let matchedBlock = "";
  const matchedStudentKeys = new Set<string>();
  if (userId) matchedStudentKeys.add(userId.toLowerCase());
  if (userStudentId) matchedStudentKeys.add(userStudentId.toLowerCase());

  let gradingUpdated = false;

  // 1. Scan and link in mathworkspace_grading_data
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem("mathworkspace_grading_data") : null;
    if (raw) {
      const records = JSON.parse(raw);
      if (Array.isArray(records)) {
        for (const rec of records) {
          if (Array.isArray(rec.students)) {
            const matched = rec.students.find((s: any) => {
              const sId = (s.studentId || s.id_number || "").toString().trim().toUpperCase();
              const sInternalId = (s.id || "").toString().trim();
              const sUserId = (s.userId || "").toString().trim();
              const sEmail = (s.email || "").toString().trim().toLowerCase();
              const sName = (s.fullName || s.name || "").trim();

              if (userStudentId && sId && sId === userStudentId) return true;
              if (userId && (sInternalId === userId || sUserId === userId)) return true;
              if (userEmail && sEmail && sEmail === userEmail) return true;
              if (userName && sName && isSameStudentName(sName, userName)) return true;
              return false;
            });

            if (matched) {
              const oldId = matched.id;
              if (oldId) matchedStudentKeys.add(String(oldId).toLowerCase());
              if (matched.studentId) matchedStudentKeys.add(String(matched.studentId).toLowerCase());

              // Resolve official names and IDs
              if (matched.fullName && !matchedOfficialName) {
                matchedOfficialName = matched.fullName.trim();
              }
              if (matched.studentId && !matchedOfficialId) {
                if (!matched.studentId.startsWith("2026-") && matched.studentId !== "2026-0000") {
                  matchedOfficialId = matched.studentId.trim();
                }
              }
              if (rec.subject?.subjectCode && !matchedSubjectCode) {
                matchedSubjectCode = rec.subject.subjectCode.trim();
              }
              if (rec.subject?.offerNumber && !matchedOfferNumber) {
                matchedOfferNumber = rec.subject.offerNumber.trim();
              }
              if (matched.block && !matchedBlock) {
                matchedBlock = matched.block.trim();
              }

              // Connect to this user account
              if (userId) {
                matched.userId = userId;
                if (!matched.email && userEmail) matched.email = userEmail;

                // If matched.id is not yet user.id, migrate scores and overrides
                if (oldId && oldId !== userId) {
                  matched.id = userId;
                  gradingUpdated = true;

                  // Migrate scores in each period
                  if (rec.periods && typeof rec.periods === "object") {
                    Object.keys(rec.periods).forEach((pKey) => {
                      const p = rec.periods[pKey];
                      if (Array.isArray(p?.scores)) {
                        p.scores.forEach((sc: any) => {
                          if (sc.studentId === oldId) {
                            sc.studentId = userId;
                          }
                        });
                      }
                      if (p?.totalQuizOverrides && p.totalQuizOverrides[oldId] !== undefined) {
                        p.totalQuizOverrides[userId] = p.totalQuizOverrides[oldId];
                      }
                      if (p?.totalParticipationOverrides && p.totalParticipationOverrides[oldId] !== undefined) {
                        p.totalParticipationOverrides[userId] = p.totalParticipationOverrides[oldId];
                      }
                    });
                  }
                }
              }
            }
          }
        }

        if (gradingUpdated) {
          try {
            localStorage.setItem("mathworkspace_grading_data", JSON.stringify(records));
          } catch {}
          if (typeof window !== "undefined") {
            window.dispatchEvent(new Event("storage"));
            window.dispatchEvent(new CustomEvent("grading_data_updated"));
          }

          // Sync linked student grading records to cloud
          if (supabase) {
            for (const rec of records) {
              const rowId = rec.subject?.offerNumber
                ? `${rec.subject.subjectCode || "SUB"}_${rec.subject.offerNumber}`
                : rec.id || rec.subject?.subjectCode || "global_grades";
              supabase
                .from("grading_records")
                .upsert(
                  {
                    id: rowId,
                    subject_id: rec.subject?.id || rowId,
                    subject_code: rec.subject?.subjectCode || "",
                    offer_number: rec.subject?.offerNumber || "",
                    data: rec,
                    grades_published: Boolean(rec.subject?.gradesPublished),
                    updated_at: new Date().toISOString(),
                  },
                  { onConflict: "id" }
                )
                .then(() => {});
            }
          }
        }
      }
    }
  } catch (err) {
    console.error("Error connecting student to grading data:", err);
  }

  // 2. Connect Attendance Records
  try {
    const rawAtt = typeof window !== "undefined" ? localStorage.getItem("mathworkspace_attendance_records_v1") : null;
    if (rawAtt) {
      const attRecords = JSON.parse(rawAtt);
      if (Array.isArray(attRecords) && attRecords.length > 0) {
        let attUpdated = false;
        const targetName = matchedOfficialName || userName;
        const targetId = matchedOfficialId || userStudentId;

        for (const att of attRecords) {
          const rKey = (att.studentKey || "").trim().toLowerCase();
          const rId = (att.studentId || "").trim().toLowerCase();
          const rName = (att.studentName || "").trim();

          const keyMatches = rKey && matchedStudentKeys.has(rKey);
          const idMatches = rId && targetId && (rId === targetId.toLowerCase() || matchedStudentKeys.has(rId));
          const nameMatches = targetName && rName && isSameStudentName(rName, targetName);

          if (keyMatches || idMatches || nameMatches) {
            if (userId && att.studentKey !== userId) {
              att.studentKey = userId;
              attUpdated = true;
            }
            if (targetId && att.studentId !== targetId) {
              att.studentId = targetId;
              attUpdated = true;
            }
            if (targetName && att.studentName !== targetName) {
              att.studentName = targetName;
              attUpdated = true;
            }
          }
        }

        if (attUpdated) {
          try {
            localStorage.setItem("mathworkspace_attendance_records_v1", JSON.stringify(attRecords));
          } catch {}
          if (typeof window !== "undefined") {
            window.dispatchEvent(new Event("storage"));
            window.dispatchEvent(
              new CustomEvent("attendance_updated", {
                detail: { records: attRecords, timestamp: Date.now() },
              })
            );
          }

          // Sync linked student attendance records to cloud so incognito/other devices see it
          if (supabase) {
            supabase
              .from("grading_records")
              .upsert(
                {
                  id: "attendance_records_global",
                  subject_id: "attendance_records_global",
                  subject_code: "ALL",
                  offer_number: "ALL",
                  data: {
                    records: attRecords,
                    last_synced_at: new Date().toISOString(),
                  },
                  grades_published: true,
                  updated_at: new Date().toISOString(),
                },
                { onConflict: "id" }
              )
              .then(() => {});
          }
        }
      }
    }
  } catch (err) {
    console.error("Error connecting student to attendance records:", err);
  }

  // 3. Build updated user object with official student details
  const finalOfficialId = matchedOfficialId || userStudentId;
  const finalOfficialName = matchedOfficialName || userName;

  const updatedUser = {
    ...user,
    name: finalOfficialName || user.name,
    student_id: finalOfficialId || (user as any).student_id,
    id_number: finalOfficialId || (user as any).id_number,
    subject_code: matchedSubjectCode || (user as any).subject_code,
    offer_number: matchedOfferNumber || (user as any).offer_number,
    block: (user as any).block || matchedBlock,
  };

  return updatedUser;
}
