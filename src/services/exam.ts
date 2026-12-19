import type { AcademicGroup, QuestionLanguage } from "@/services/institutions";

export type CandidateType = "FIRST_TIMER" | "SECOND_TIMER" | "ADMITTED_SECOND_TIMER";

export type SolutionMethodType = "STANDARD" | "SHORTCUT" | "ALTERNATIVE" | "CONCEPTUAL";

export type OptionView = {
  key: string;
  text: string;
  imageUrl: string | null;
};

export type PassageView = {
  id: number;
  titleBn: string | null;
  contentText: string;
  imageUrl: string | null;
};

export type SolutionView = {
  id: number;
  methodType: SolutionMethodType;
  titleBn: string;
  contentText: string;
  imageUrl: string | null;
  sortOrder: number;
  isPrimary: boolean;
};

export type StartAttemptResponse = {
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
    institution: {
      slug: string;
      shortCode: string | null;
      logoUrl: string | null;
      nameBn: string;
      nameEn: string;
    };
  };
  attempt: {
    token: string;
    startedAt: number;
    expiresAt: number;
    serverNow: number;
    timeLimitSeconds: number;
    shuffleSeed: string;
    applicantStream: AcademicGroup;
    candidateType: CandidateType;
  };
  sections: Array<{
    id: number;
    groupId: number;
    groupTitleBn: string;
    titleBn: string;
    subjectNameBn: string;
    questionCount: number;
    maxAnswerableCount: number | null;
    marksPerQuestion: string;
    negativeMark: string;
    passMark: string | null;
    questions: Array<{
      id: number;
      questionNo: number;
      bodyText: string;
      imageUrl: string | null;
      options: OptionView[];
      passage: PassageView | null;
    }>;
  }>;
};

export type QuestionResultView = {
  questionId: number;
  questionNo: number;
  bodyText: string;
  imageUrl: string | null;
  options: OptionView[];
  passage: PassageView | null;
  selectedKey: string | null;
  correctKey: string;
  status: "correct" | "wrong" | "unanswered" | "ignored";
  marksAwarded: number;
  solutions: SolutionView[];
};

export type SubmitAttemptResponse = {
  paper: {
    id: number;
    unitOrGroup: string;
    sessionLabel: string;
    shiftLabel: string;
    mcqDurationMinutes: number;
    totalMcqMarks: string;
    overallPassMark: string | null;
    institution: {
      slug: string;
      shortCode: string | null;
      logoUrl: string | null;
      nameBn: string;
      nameEn: string;
    };
  };
  applicantStream: AcademicGroup;
  candidateType: CandidateType;
  startedAt: number;
  expiresAt: number;
  submittedAt: number;
  summary: {
    correct: number;
    wrong: number;
    unanswered: number;
    ignored: number;
    answered: number;
    totalServed: number;
    rawScore: number;
    penalty: number;
    netScore: number;
    totalMcqMarks: number;
    overallPassMark: number | null;
    passed: boolean | null;
    percentage: number;
  };
  sections: Array<{
    sectionId: number;
    titleBn: string;
    subjectNameBn: string;
    groupTitleBn: string;
    questionCount: number;
    maxAnswerableCount: number | null;
    marksPerQuestion: string;
    negativeMark: string;
    passMark: string | null;
    correct: number;
    wrong: number;
    unanswered: number;
    ignored: number;
    score: number;
    passedSection: boolean | null;
    questions: QuestionResultView[];
  }>;
};

export type PracticePageResponse = {
  paper: {
    id: number;
    unitOrGroup: string;
    sessionLabel: string;
    shiftLabel: string;
    examStage: string;
    language: QuestionLanguage;
    mcqDurationMinutes: number;
    totalMcqMarks: string;
    sourceNoteBn: string | null;
    institution: {
      slug: string;
      shortCode: string | null;
      logoUrl: string | null;
      nameBn: string;
      nameEn: string;
    };
  };
  totalQuestions: number;
  items: Array<{
    id: number;
    questionNo: number;
    bodyText: string;
    imageUrl: string | null;
    options: OptionView[];
    correctKey: string;
    passage: PassageView | null;
    solutions: SolutionView[];
    section: {
      id: number;
      titleBn: string;
      groupTitleBn: string;
      subjectNameBn: string;
      marksPerQuestion: string;
      negativeMark: string;
    };
  }>;
  nextCursor: string | null;
};
