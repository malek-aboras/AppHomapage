import type { AnyBlock } from '../types/blocks';

export const HOMEPAGE_BLOCKS: AnyBlock[] = [
  // ORIENT
  {
    id: 'h1',
    type: 'heading',
    level: 1,
    content: 'Issue Collector',
    subtitle: 'Track bugs, manage product areas, and resolve support tasks — all in one place.',
  },
  {
    id: 'intro-text',
    type: 'text',
    content: 'Welcome to the **Issue Collector** app. This workspace is shared by **Customer Success** and **Product** teams to capture, triage, and resolve product bugs reported by customers. Use this page as your starting point to understand current health, priorities, and workflows.',
  },
  { id: 'divider-1', type: 'divider' },

  // ONBOARD
  {
    id: 'checklist',
    type: 'onboarding_checklist',
    title: 'Getting Started',
    items: [
      { id: 'c1', label: 'Submit your first bug report', description: 'Use the Bug Submissions list to log a customer-reported issue.', completionKey: 'submitted_first_bug' },
      { id: 'c2', label: 'Explore the Product Areas list', description: 'Familiarise yourself with the 5 product areas and their owners.', completionKey: 'viewed_product_areas' },
      { id: 'c3', label: 'Assign an issue to a team member', description: 'Open an issue and set the Assignee field.', completionKey: 'assigned_issue' },
      { id: 'c4', label: 'Review the SLA policy', description: 'Understand resolution time targets for each priority level.', completionKey: 'reviewed_sla' },
      { id: 'c5', label: 'Check open critical issues', description: 'Filter by Critical priority to see what needs immediate attention.', completionKey: 'checked_critical' },
    ],
  },
  { id: 'spacer-1', type: 'spacer', size: 'md' },

  // MEASURE
  {
    id: 'kpis',
    type: 'kpi_row',
    metrics: [
      { id: 'k1', label: 'Total Issues', valueKey: 'total_issues', icon: 'LayoutList', color: 'slate', suffix: '' },
      { id: 'k2', label: 'Open Issues', valueKey: 'open_issues', icon: 'AlertCircle', color: 'blue', suffix: '' },
      { id: 'k3', label: 'Critical', valueKey: 'critical_count', icon: 'Flame', color: 'red', suffix: '' },
      { id: 'k4', label: 'Avg Resolution', valueKey: 'avg_resolution_days', icon: 'Clock', color: 'green', suffix: ' days' },
    ],
  },
  { id: 'spacer-2', type: 'spacer', size: 'lg' },

  // LEARN
  {
    id: 'how-to-heading',
    type: 'heading',
    level: 2,
    content: 'How to Use This App',
    subtitle: 'Follow this workflow to ensure every bug is captured, triaged, and resolved efficiently.',
  },
  {
    id: 'how-to-steps',
    type: 'list',
    variant: 'numbered',
    items: [
      '**Receive** — Customer Success logs bugs from customer calls/emails into the Bug Submissions list.',
      '**Triage** — Product Owner reviews new submissions, sets Priority, and assigns to a Product Area.',
      '**Assign** — The PO assigns the issue to a developer and sets the Due Date based on SLA targets.',
      '**Track** — Use the Kanban board below to monitor progress across all active issues.',
      '**Resolve** — Once fixed and verified, the issue is marked Resolved. Customer Success notifies the customer.',
      '**Close** — After a 3-day verification window with no regression, the issue is Closed.',
    ],
  },
  { id: 'sla-info', type: 'callout', variant: 'info', title: 'Tip for CS Team', content: 'When logging a bug, always fill in the **Description**, **Product Area**, and attach any screenshots. The more context you provide, the faster the development team can reproduce and fix the issue.' },
  { id: 'spacer-3', type: 'spacer', size: 'lg' },

  // EXPLORE
  {
    id: 'kanban-heading',
    type: 'heading',
    level: 2,
    content: 'Live Issue Board',
    subtitle: 'A real-time view of all issues grouped by their current status.',
  },
  {
    id: 'kanban-snap',
    type: 'view_snapshot',
    viewType: 'kanban',
    title: 'Issues by Status',
    description: 'Drag cards between columns to update status. Use the filter bar above to narrow down by product area or priority.',
    dataSource: 'issues',
    groupByField: 'status',
  },
  { id: 'spacer-4', type: 'spacer', size: 'md' },
  {
    id: 'charts-row',
    type: 'chart_row',
    left: {
      id: 'bar-chart',
      type: 'bar_chart',
      title: 'Issues per Product Area',
      subtitle: 'Which areas need the most attention?',
      dataKey: 'issues_by_area',
      height: 260,
    },
    right: {
      id: 'pie-chart',
      type: 'pie_chart',
      title: 'Issues by Priority',
      subtitle: 'Distribution of current open issues',
      dataKey: 'issues_by_priority',
      height: 260,
    },
  },
  { id: 'spacer-5', type: 'spacer', size: 'md' },
  {
    id: 'line-chart',
    type: 'line_chart',
    title: 'Bug Submissions Over Time',
    subtitle: 'Weekly submission trend over the past 8 weeks',
    dataKey: 'issues_over_time',
    height: 220,
  },
  { id: 'spacer-6', type: 'spacer', size: 'md' },
  {
    id: 'table-heading',
    type: 'heading',
    level: 2,
    content: 'Recent Submissions',
    subtitle: 'The 10 most recently submitted issues, sorted by submission date.',
  },
  {
    id: 'table-snap',
    type: 'view_snapshot',
    viewType: 'table',
    title: 'Bug Submissions — Recent',
    description: 'Click any row to open the full issue detail. Use column headers to sort.',
    dataSource: 'issues',
  },
  { id: 'spacer-7', type: 'spacer', size: 'md' },
  {
    id: 'timeline-snap',
    type: 'view_snapshot',
    viewType: 'timeline',
    title: 'Issue Timeline',
    description: 'See submission-to-due-date spans for open and in-progress issues.',
    dataSource: 'issues',
  },
  { id: 'spacer-8', type: 'spacer', size: 'lg' },

  // GOVERN
  {
    id: 'govern-heading',
    type: 'heading',
    level: 2,
    content: 'SLA Policy',
    subtitle: 'All team members are responsible for adhering to these resolution time targets.',
  },
  {
    id: 'sla-warning',
    type: 'callout',
    variant: 'warning',
    title: 'SLA Reminder',
    content: '**Critical** issues must be resolved within **4 hours** of submission. Escalate immediately to the Product Owner if a critical issue is unassigned for more than 30 minutes.',
  },
  {
    id: 'sla-table',
    type: 'table',
    headers: ['Priority', 'Target Resolution', 'First Response SLA', 'Escalation After'],
    rows: [
      ['🔴 Critical', '4 hours', '30 minutes', '2 hours'],
      ['🟠 High', '24 hours', '2 hours', '8 hours'],
      ['🟡 Medium', '3 business days', '4 hours', '1 business day'],
      ['⚪ Low', '2 weeks', '1 business day', '1 week'],
    ],
  },
  {
    id: 'sla-doc',
    type: 'attachment',
    attachments: [
      { id: 'a1', name: 'SLA Policy v2.3.pdf', url: '#', type: 'pdf', sizeKb: 245 },
      { id: 'a2', name: 'Issue Triage Runbook.doc', url: '#', type: 'doc', sizeKb: 88 },
    ],
  },
  { id: 'spacer-9', type: 'spacer', size: 'lg' },

  // ACT
  {
    id: 'act-heading',
    type: 'heading',
    level: 2,
    content: 'Take Action',
  },
  {
    id: 'act-text',
    type: 'text',
    content: 'Ready to log a new issue? Use the button below to open the bug submission form. All fields marked with * are required. The form is also shareable with external stakeholders.',
  },
  {
    id: 'open-count-mention',
    type: 'field_mention',
    fieldName: 'Open Issues',
    listName: 'Bug Submissions',
    displayValue: 'View all open issues',
    href: '#',
  },
  {
    id: 'act-callout',
    type: 'callout',
    variant: 'tip',
    title: 'Quick Tip',
    content: 'You can also submit a bug directly from the **Bug Submissions** list in the left sidebar, or share the public submission form link with customers at support@company.com.',
  },
];
