export type QuestionStatus = "answered" | "unanswered";

export interface Question {
  _id: string;
  question: string;
  displayName: string | null;
  askedBy: User;
  status: QuestionStatus;
  answer: string | null;
  answeredBy: User;
  createdAt: string;
}

export interface User {
  email: string;
  name: string;
  role: "user" | "admin";
  questions: Question[];
  createdAt: Date | string;
}

export interface DashboardStats {
  totalUsers: number;
  totalQuestions: number;
  totalAnswered: number;
  totalPending: number;
  responseRate: string;
  avgQuestionPerUser: number;
  recentQuestions: Question[];
  mostActiveDay: {
    day: string;
    questions: number;
  } | null;
  chartData: ChartData[];
}

export interface ChartData {
  name: string;
  questions: number;
  answered: number;
}
