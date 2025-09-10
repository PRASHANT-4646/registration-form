export type ModerationItem = {
  _id: string;
  submitterId: string;
  contentType: "text" | "image" | "url";
  contentData: string;
  status: "pending" | "approved" | "rejected" | "escalated";
  createdAt: string;
};
