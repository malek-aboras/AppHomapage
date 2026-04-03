export type Priority = 'critical' | 'high' | 'medium' | 'low';
export type IssueStatus = 'new' | 'in_progress' | 'under_review' | 'resolved' | 'closed';
export type UserRole = 'cs' | 'po' | 'admin' | 'dev';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  initials: string;
  color: string;
}

export interface ProductArea {
  id: string;
  name: string;
  color: string;
  ownerId: string;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: 'pdf' | 'image' | 'doc' | 'sheet' | 'other';
  sizeKb: number;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: IssueStatus;
  priority: Priority;
  productAreaId: string;
  reporterId: string;
  assigneeId?: string;
  submittedAt: string;
  resolvedAt?: string;
  dueDate?: string;
  tags: string[];
  attachments: Attachment[];
}

export interface ITSupportTask {
  id: string;
  title: string;
  assigneeId: string;
  status: 'open' | 'in_progress' | 'done';
  priority: Priority;
  dueDate: string;
}
