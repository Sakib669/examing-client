import { getApiJson } from "@/lib/api-server";

export type ExamCategory = "ADMISSION" | "HSC";

export type InstitutionType =
  | "UNIVERSITY"
  | "CLUSTER"
  | "EDUCATION_BOARD"
  | "NATIONAL_AUTHORITY";

export type AcademicGroup =
  | "SCIENCE"
  | "HUMANITIES"
  | "BUSINESS_STUDIES"
  | "INTERDISCIPLINARY";

export type QuestionLanguage = "BN" | "EN";

export type InstitutionCard = {
  id: number;
  slug: string;
  shortCode: string | null;
  logoUrl: string | null;
  nameBn: string;
  nameEn: string;
  category: ExamCategory;
  institutionType: InstitutionType;
  paperCount: number;
  firstSession: string | null;
  lastSession: string | null;
};

export type PaperSummary = {
  id: number;
  unitOrGroup: string;
  sessionLabel: string;
  shiftLabel: string;
  examStage: string;
  targetGroups: AcademicGroup[];
  language: QuestionLanguage;
  mcqDurationMinutes: number;
  totalPrintedQuestions: number;
  maxAnswerableQuestions: number;
  totalMcqMarks: string;
  overallPassMark: string | null;
  secondTimerPenalty: string | null;
  admittedSecondTimerPenalty: string | null;
  hasWrittenPartSkipped: boolean;
  sourceNoteBn: string | null;
  institution: {
    slug: string;
    shortCode: string | null;
    logoUrl: string | null;
    nameBn: string;
    nameEn: string;
  };
  viaCluster: { slug: string; nameBn: string; fromSession: string; toSession: string | null } | null;
};

export type InstitutionTimeline = {
  institution: {
    id: number;
    slug: string;
    shortCode: string | null;
    logoUrl: string | null;
    nameBn: string;
    nameEn: string;
    category: ExamCategory;
    institutionType: InstitutionType;
  };
  memberships: Array<{
    clusterSlug: string;
    clusterNameBn: string;
    fromSession: string;
    toSession: string | null;
  }>;
  papers: PaperSummary[];
  nextCursor: string | null;
  total: number;
};

export type PaperMetaResponse = {
  paper: {
    id: number;
    unitOrGroup: string;
    sessionLabel: string;
    shiftLabel: string;
    examStage: string;
    targetGroups: AcademicGroup[];
    language: QuestionLanguage;
    mcqDurationMinutes: number;
    totalPrintedQuestions: number;
    maxAnswerableQuestions: number;
    totalMcqMarks: string;
    overallPassMark: string | null;
    secondTimerPenalty: string | null;
    admittedSecondTimerPenalty: string | null;
    hasWrittenPartSkipped: boolean;
    sourceNoteBn: string | null;
    institution: PaperSummary["institution"];
  };
  sectionGroups: Array<{
    id: number;
    titleBn: string;
    applicantStream: AcademicGroup | null;
    ruleType: "MANDATORY" | "ELECTIVE_PICK_N";
    pickCount: number | null;
    sections: Array<{
      id: number;
      titleBn: string;
      subjectNameBn: string;
      questionCount: number;
      maxAnswerableCount: number | null;
      marksPerQuestion: string;
      negativeMark: string;
      passMark: string | null;
    }>;
  }>;
};

export async function listInstitutionCards(category?: ExamCategory): Promise<InstitutionCard[]> {
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  const payload = await getApiJson<{ items: InstitutionCard[] }>(`/api/v1/institutions${query}`);
  return payload?.items ?? [];
}

export async function getInstitutionTimeline(
  slug: string,
  options: { cursor?: string | null; limit?: number } = {},
): Promise<InstitutionTimeline | null> {
  const query = new URLSearchParams();
  if (options.cursor) query.set("cursor", options.cursor);
  if (options.limit) query.set("limit", String(options.limit));
  const suffix = query.toString() ? `?${query.toString()}` : "";
  return getApiJson<InstitutionTimeline>(
    `/api/v1/institutions/${encodeURIComponent(slug)}/papers${suffix}`,
    { allowNotFound: true },
  );
}
