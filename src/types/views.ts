import type { Priority, IssueStatus } from './data';

export interface KanbanCard {
  id: string;
  title: string;
  priority: Priority;
  assigneeInitials?: string;
  assigneeColor?: string;
  areaName?: string;
  areaColor?: string;
  daysOpen?: number;
}

export interface KanbanColumn {
  id: IssueStatus;
  title: string;
  color: string;
  bgColor: string;
  count: number;
  cards: KanbanCard[];
}

export interface TableRow {
  id: string;
  title: string;
  status: IssueStatus;
  priority: Priority;
  assigneeName?: string;
  assigneeInitials?: string;
  assigneeColor?: string;
  areaName?: string;
  areaColor?: string;
  submittedAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  color: string;
  priority: Priority;
}

export interface TimelineItem {
  id: string;
  title: string;
  start: string;
  end: string;
  color: string;
  progress: number;
  priority: Priority;
  assigneeInitials?: string;
}

export interface OrgNode {
  id: string;
  name: string;
  role: string;
  initials: string;
  color: string;
  children?: OrgNode[];
}
