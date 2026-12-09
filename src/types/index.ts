export type ItemReportType = "lost" | "found";

export type ItemStatus =
  | "open"
  | "under_review"
  | "matched"
  | "verified"
  | "recovered"
  | "closed";

export type MatchStatus =
  | "pending_review"
  | "verification_requested"
  | "verified"
  | "rejected";

export type VerificationStatus = "pending" | "passed" | "failed";

export interface DetectiveItem {
  id: string;
  userId: string;
  type: ItemReportType;
  title: string;
  category: string;
  description: string;
  imageUrl?: string | null;
  locationName: string;
  latitude?: number | null;
  longitude?: number | null;
  eventTimestamp: string;
  status: ItemStatus;
  aiTags?: string[];
  createdAt: string;
}

export interface ItemMatch {
  id: string;
  lostItemId: string;
  foundItemId: string;
  confidenceScore: number;
  reasoningSummary: string;
  signalBreakdown: {
    visual: number;
    semantic: number;
    spatiotemporal: number;
  };
  status: MatchStatus;
  createdAt: string;
}

export interface VerificationChallenge {
  id: string;
  matchId: string;
  questions: string[];
  status: VerificationStatus;
  createdAt: string;
}

export interface UserNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  actionUrl?: string | null;
  createdAt: string;
}
