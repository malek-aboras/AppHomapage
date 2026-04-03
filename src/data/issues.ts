import type { Issue } from '../types/data';

export const ISSUES: Issue[] = [
  {
    id: 'i1', title: 'Login page crashes on Safari 17', description: 'Users on Safari 17 report a blank screen after entering credentials.',
    status: 'in_progress', priority: 'critical', productAreaId: 'pa1', reporterId: 'u1', assigneeId: 'u5',
    submittedAt: '2026-03-15T09:00:00Z', dueDate: '2026-03-17T17:00:00Z', tags: ['safari', 'auth'], attachments: [],
  },
  {
    id: 'i2', title: 'Payment fails with Amex cards', description: 'AMEX card payments return a 402 error at checkout.',
    status: 'in_progress', priority: 'critical', productAreaId: 'pa2', reporterId: 'u2', assigneeId: 'u5',
    submittedAt: '2026-03-16T11:30:00Z', dueDate: '2026-03-18T12:00:00Z', tags: ['payments', 'amex'], attachments: [],
  },
  {
    id: 'i3', title: 'Dashboard chart not loading for new workspaces', description: 'Newly created workspaces show empty charts even after adding data.',
    status: 'under_review', priority: 'high', productAreaId: 'pa3', reporterId: 'u1', assigneeId: 'u5',
    submittedAt: '2026-03-10T14:00:00Z', dueDate: '2026-03-25T17:00:00Z', tags: ['dashboard', 'charts'], attachments: [],
  },
  {
    id: 'i4', title: 'Mobile app freezes when uploading files > 10MB', description: 'App becomes unresponsive when uploading attachments larger than 10MB.',
    status: 'new', priority: 'high', productAreaId: 'pa4', reporterId: 'u2', assigneeId: undefined,
    submittedAt: '2026-03-20T08:45:00Z', dueDate: '2026-04-01T17:00:00Z', tags: ['mobile', 'upload'], attachments: [],
  },
  {
    id: 'i5', title: 'API rate limiting returns 500 instead of 429', description: 'When the API rate limit is hit, it throws a 500 error instead of the correct 429 status.',
    status: 'new', priority: 'high', productAreaId: 'pa5', reporterId: 'u3', assigneeId: undefined,
    submittedAt: '2026-03-21T10:00:00Z', dueDate: '2026-04-05T17:00:00Z', tags: ['api', 'rate-limit'], attachments: [],
  },
  {
    id: 'i6', title: 'Forgot password email not sent', description: 'Users report not receiving the forgot password email.',
    status: 'resolved', priority: 'high', productAreaId: 'pa1', reporterId: 'u1', assigneeId: 'u5',
    submittedAt: '2026-03-01T09:00:00Z', resolvedAt: '2026-03-05T15:00:00Z', tags: ['auth', 'email'], attachments: [],
  },
  {
    id: 'i7', title: 'Subscription upgrade page broken on Firefox', description: 'Clicking "Upgrade" on Firefox navigates to a 404 page.',
    status: 'in_progress', priority: 'medium', productAreaId: 'pa2', reporterId: 'u2', assigneeId: 'u4',
    submittedAt: '2026-03-18T11:00:00Z', dueDate: '2026-04-01T17:00:00Z', tags: ['payments', 'firefox'], attachments: [],
  },
  {
    id: 'i8', title: 'Dashboard filter resets on page refresh', description: 'Applied filters on the main dashboard are lost after a browser refresh.',
    status: 'in_progress', priority: 'medium', productAreaId: 'pa3', reporterId: 'u1', assigneeId: 'u4',
    submittedAt: '2026-03-14T13:00:00Z', dueDate: '2026-03-28T17:00:00Z', tags: ['dashboard', 'filters'], attachments: [],
  },
  {
    id: 'i9', title: 'Push notifications not working on iOS', description: 'iOS users do not receive push notifications even when enabled.',
    status: 'under_review', priority: 'medium', productAreaId: 'pa4', reporterId: 'u2', assigneeId: 'u5',
    submittedAt: '2026-03-12T10:30:00Z', dueDate: '2026-04-02T17:00:00Z', tags: ['mobile', 'ios', 'notifications'], attachments: [],
  },
  {
    id: 'i10', title: 'Webhook payload missing nested objects', description: 'Webhooks are not including nested object fields in the payload.',
    status: 'new', priority: 'medium', productAreaId: 'pa5', reporterId: 'u3', assigneeId: undefined,
    submittedAt: '2026-03-22T09:00:00Z', dueDate: '2026-04-08T17:00:00Z', tags: ['api', 'webhooks'], attachments: [],
  },
  {
    id: 'i11', title: '2FA setup wizard skips step 2', description: 'When setting up 2FA, step 2 is automatically skipped.',
    status: 'resolved', priority: 'medium', productAreaId: 'pa1', reporterId: 'u1', assigneeId: 'u5',
    submittedAt: '2026-02-28T11:00:00Z', resolvedAt: '2026-03-03T14:00:00Z', tags: ['auth', '2fa'], attachments: [],
  },
  {
    id: 'i12', title: 'Invoice PDF shows wrong currency symbol', description: 'Generated invoices show EUR symbol for USD transactions.',
    status: 'resolved', priority: 'medium', productAreaId: 'pa2', reporterId: 'u2', assigneeId: 'u4',
    submittedAt: '2026-02-25T09:30:00Z', resolvedAt: '2026-03-01T11:00:00Z', tags: ['payments', 'invoices'], attachments: [],
  },
  {
    id: 'i13', title: 'Dark mode contrast issues in sidebar', description: 'Several sidebar items have insufficient contrast in dark mode.',
    status: 'new', priority: 'low', productAreaId: 'pa3', reporterId: 'u1', assigneeId: undefined,
    submittedAt: '2026-03-23T14:00:00Z', tags: ['dashboard', 'accessibility', 'dark-mode'], attachments: [],
  },
  {
    id: 'i14', title: 'Offline mode does not sync on reconnect', description: 'Changes made while offline are not synced when the connection is restored.',
    status: 'under_review', priority: 'high', productAreaId: 'pa4', reporterId: 'u2', assigneeId: 'u5',
    submittedAt: '2026-03-17T08:00:00Z', dueDate: '2026-04-03T17:00:00Z', tags: ['mobile', 'offline', 'sync'], attachments: [],
  },
  {
    id: 'i15', title: 'GraphQL batch queries timeout', description: 'Batch queries with more than 10 operations consistently timeout after 5s.',
    status: 'in_progress', priority: 'high', productAreaId: 'pa5', reporterId: 'u3', assigneeId: 'u5',
    submittedAt: '2026-03-19T12:00:00Z', dueDate: '2026-03-31T17:00:00Z', tags: ['api', 'graphql', 'performance'], attachments: [],
  },
  {
    id: 'i16', title: 'Session expires too quickly on mobile', description: 'Mobile sessions expire after 15 minutes despite "Remember me" being checked.',
    status: 'resolved', priority: 'high', productAreaId: 'pa1', reporterId: 'u1', assigneeId: 'u5',
    submittedAt: '2026-02-20T09:00:00Z', resolvedAt: '2026-02-23T14:00:00Z', tags: ['auth', 'session', 'mobile'], attachments: [],
  },
  {
    id: 'i17', title: 'Refund flow fails silently', description: 'Refund requests complete without error but amount is not credited.',
    status: 'closed', priority: 'critical', productAreaId: 'pa2', reporterId: 'u2', assigneeId: 'u4',
    submittedAt: '2026-02-10T10:00:00Z', resolvedAt: '2026-02-14T16:00:00Z', tags: ['payments', 'refunds'], attachments: [],
  },
  {
    id: 'i18', title: 'Chart tooltip cut off at page edge', description: 'Dashboard chart tooltips are clipped at the right edge of the browser window.',
    status: 'closed', priority: 'low', productAreaId: 'pa3', reporterId: 'u1', assigneeId: 'u4',
    submittedAt: '2026-03-05T09:00:00Z', resolvedAt: '2026-03-08T11:00:00Z', tags: ['dashboard', 'charts', 'ui'], attachments: [],
  },
  {
    id: 'i19', title: 'Camera permission not requested on Android', description: 'Android users can not scan QR codes because camera permission is never requested.',
    status: 'new', priority: 'medium', productAreaId: 'pa4', reporterId: 'u2', assigneeId: undefined,
    submittedAt: '2026-03-24T08:30:00Z', dueDate: '2026-04-10T17:00:00Z', tags: ['mobile', 'android', 'permissions'], attachments: [],
  },
  {
    id: 'i20', title: 'OAuth token refresh race condition', description: 'Concurrent requests cause token refresh to execute multiple times.',
    status: 'under_review', priority: 'critical', productAreaId: 'pa5', reporterId: 'u3', assigneeId: 'u5',
    submittedAt: '2026-03-22T14:00:00Z', dueDate: '2026-03-26T17:00:00Z', tags: ['api', 'oauth', 'race-condition'], attachments: [],
  },
  {
    id: 'i21', title: 'SSO login loop for SAML providers', description: 'Users with SAML-based SSO are caught in a redirect loop after authentication.',
    status: 'in_progress', priority: 'critical', productAreaId: 'pa1', reporterId: 'u2', assigneeId: 'u5',
    submittedAt: '2026-03-23T11:00:00Z', dueDate: '2026-03-25T17:00:00Z', tags: ['auth', 'sso', 'saml'], attachments: [],
  },
  {
    id: 'i22', title: 'Export to CSV includes HTML entities', description: 'CSV exports replace special characters with HTML entities like &amp; instead of &.',
    status: 'closed', priority: 'low', productAreaId: 'pa3', reporterId: 'u1', assigneeId: 'u4',
    submittedAt: '2026-02-18T10:00:00Z', resolvedAt: '2026-02-21T13:00:00Z', tags: ['dashboard', 'export'], attachments: [],
  },
  {
    id: 'i23', title: 'Mobile date picker shows wrong month', description: 'The date picker component shows the next month on initial open.',
    status: 'resolved', priority: 'low', productAreaId: 'pa4', reporterId: 'u1', assigneeId: 'u4',
    submittedAt: '2026-03-07T09:00:00Z', resolvedAt: '2026-03-11T11:00:00Z', tags: ['mobile', 'ui', 'datepicker'], attachments: [],
  },
  {
    id: 'i24', title: 'Pagination breaks at exactly 100 records', description: 'When a list has exactly 100 records, clicking page 2 returns an empty page.',
    status: 'new', priority: 'medium', productAreaId: 'pa5', reporterId: 'u3', assigneeId: undefined,
    submittedAt: '2026-03-25T09:00:00Z', dueDate: '2026-04-12T17:00:00Z', tags: ['api', 'pagination'], attachments: [],
  },
  {
    id: 'i25', title: 'Team invites not working for Gmail aliases', description: 'Invitation emails sent to Gmail aliases are not received.',
    status: 'in_progress', priority: 'medium', productAreaId: 'pa1', reporterId: 'u1', assigneeId: 'u4',
    submittedAt: '2026-03-20T14:00:00Z', dueDate: '2026-04-02T17:00:00Z', tags: ['auth', 'invites', 'email'], attachments: [],
  },
  {
    id: 'i26', title: 'Recurring billing skips Feb 29', description: 'Annual subscriptions skip billing for users who signed up on Feb 29.',
    status: 'resolved', priority: 'low', productAreaId: 'pa2', reporterId: 'u2', assigneeId: 'u4',
    submittedAt: '2026-02-29T09:00:00Z', resolvedAt: '2026-03-04T11:00:00Z', tags: ['payments', 'billing', 'edge-case'], attachments: [],
  },
  {
    id: 'i27', title: 'Widget embed breaks on Content-Security-Policy headers', description: 'Embedded widgets fail to load when the host page has strict CSP headers.',
    status: 'under_review', priority: 'high', productAreaId: 'pa5', reporterId: 'u3', assigneeId: 'u5',
    submittedAt: '2026-03-16T09:00:00Z', dueDate: '2026-04-01T17:00:00Z', tags: ['api', 'embed', 'security'], attachments: [],
  },
  {
    id: 'i28', title: 'App icon missing on Android home screen', description: 'After installing the PWA, the home screen icon appears blank on Android.',
    status: 'new', priority: 'low', productAreaId: 'pa4', reporterId: 'u2', assigneeId: undefined,
    submittedAt: '2026-03-26T10:00:00Z', tags: ['mobile', 'android', 'pwa'], attachments: [],
  },
];

export const getIssueById = (id: string) => ISSUES.find(i => i.id === id);
