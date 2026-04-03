import { useMemo } from 'react';
import { useFilters } from '../context/FilterContext';
import { ISSUES } from '../data/issues';
import { PRODUCT_AREAS } from '../data/productAreas';
import { USERS } from '../data/users';
import type { Issue, Priority } from '../types/data';

export interface DerivedMetrics {
  totalIssues: number;
  openIssues: number;
  closedIssues: number;
  criticalCount: number;
  avgResolutionDays: number;
  issuesByArea: { areaId: string; areaName: string; color: string; count: number; openCount: number }[];
  issuesByPriority: { priority: Priority; label: string; count: number; color: string }[];
  issuesByStatus: { status: string; label: string; count: number; color: string }[];
  issuesOverTime: { week: string; count: number }[];
  recentIssues: Issue[];
}

const OPEN_STATUSES = new Set(['new', 'in_progress', 'under_review']);
const CLOSED_STATUSES = new Set(['resolved', 'closed']);

const PRIORITY_CHART_COLORS: Record<Priority, string> = {
  critical: '#ef4444',
  high: '#f97316',
  medium: '#f59e0b',
  low: '#94a3b8',
};

const PRIORITY_LABELS: Record<Priority, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  new: { label: 'New', color: '#64748b' },
  in_progress: { label: 'In Progress', color: '#3b82f6' },
  under_review: { label: 'Under Review', color: '#f59e0b' },
  resolved: { label: 'Resolved', color: '#10b981' },
  closed: { label: 'Closed', color: '#94a3b8' },
};

function applyFilters(issues: Issue[], filters: ReturnType<typeof useFilters>['filters']): Issue[] {
  return issues.filter(issue => {
    if (filters.statuses.length && !filters.statuses.includes(issue.status)) return false;
    if (filters.assigneeIds.length) {
      if (!issue.assigneeId || !filters.assigneeIds.includes(issue.assigneeId)) return false;
    }
    if (filters.productAreaIds.length && !filters.productAreaIds.includes(issue.productAreaId)) return false;
    if (filters.priorities.length && !filters.priorities.includes(issue.priority)) return false;
    if (filters.dateRange.from) {
      if (issue.submittedAt < filters.dateRange.from) return false;
    }
    if (filters.dateRange.to) {
      if (issue.submittedAt > filters.dateRange.to) return false;
    }
    return true;
  });
}

function getWeekLabel(date: Date): string {
  const d = new Date(date);
  d.setDate(d.getDate() - d.getDay());
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function buildIssuesOverTime(issues: Issue[]): { week: string; count: number }[] {
  const weeks: Map<string, number> = new Map();
  const now = new Date('2026-03-26');

  for (let i = 7; i >= 0; i--) {
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - i * 7);
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const label = getWeekLabel(weekStart);
    if (!weeks.has(label)) weeks.set(label, 0);
  }

  for (const issue of issues) {
    const label = getWeekLabel(new Date(issue.submittedAt));
    if (weeks.has(label)) weeks.set(label, (weeks.get(label) ?? 0) + 1);
  }

  return Array.from(weeks.entries()).map(([week, count]) => ({ week, count }));
}

export function useFilteredData(): { filteredIssues: Issue[]; derivedMetrics: DerivedMetrics } {
  const { filters } = useFilters();

  return useMemo(() => {
    const filteredIssues = applyFilters(ISSUES, filters);

    const openIssues = filteredIssues.filter(i => OPEN_STATUSES.has(i.status)).length;
    const closedIssues = filteredIssues.filter(i => CLOSED_STATUSES.has(i.status)).length;
    const criticalCount = filteredIssues.filter(i => i.priority === 'critical').length;

    // Avg resolution days
    const resolved = filteredIssues.filter(i => i.resolvedAt);
    const avgResolutionDays = resolved.length === 0 ? 0 : Math.round(
      resolved.reduce((sum, i) => {
        const diff = new Date(i.resolvedAt!).getTime() - new Date(i.submittedAt).getTime();
        return sum + diff / (1000 * 60 * 60 * 24);
      }, 0) / resolved.length
    );

    // Issues by area
    const issuesByArea = PRODUCT_AREAS.map(area => {
      const areaIssues = filteredIssues.filter(i => i.productAreaId === area.id);
      return {
        areaId: area.id,
        areaName: area.name,
        color: area.color,
        count: areaIssues.length,
        openCount: areaIssues.filter(i => OPEN_STATUSES.has(i.status)).length,
      };
    }).filter(a => a.count > 0).sort((a, b) => b.count - a.count);

    // Issues by priority
    const priorityOrder: Priority[] = ['critical', 'high', 'medium', 'low'];
    const issuesByPriority = priorityOrder.map(p => ({
      priority: p,
      label: PRIORITY_LABELS[p],
      count: filteredIssues.filter(i => i.priority === p).length,
      color: PRIORITY_CHART_COLORS[p],
    })).filter(p => p.count > 0);

    // Issues by status
    const issuesByStatus = Object.keys(STATUS_LABELS).map(status => ({
      status,
      label: STATUS_LABELS[status].label,
      count: filteredIssues.filter(i => i.status === status).length,
      color: STATUS_LABELS[status].color,
    })).filter(s => s.count > 0);

    // Issues over time
    const issuesOverTime = buildIssuesOverTime(filteredIssues);

    // Recent issues (latest 10)
    const recentIssues = [...filteredIssues]
      .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
      .slice(0, 10);

    return {
      filteredIssues,
      derivedMetrics: {
        totalIssues: filteredIssues.length,
        openIssues,
        closedIssues,
        criticalCount,
        avgResolutionDays,
        issuesByArea,
        issuesByPriority,
        issuesByStatus,
        issuesOverTime,
        recentIssues,
      },
    };
  }, [filters]);
}

// Re-export for convenience in components
export { USERS, PRODUCT_AREAS };
