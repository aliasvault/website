/** Published security audits, newest first. Texts live in the messages under `securityAudits.items.<key>`. */

const REPO = 'https://github.com/aliasvault/aliasvault'
const commit = (hash: string): AuditLink => ({ label: hash, href: `${REPO}/commit/${hash}` })
const issue = (number: number): AuditLink => ({ label: `#${number}`, href: `${REPO}/issues/${number}` })

export const releaseUrl = (version: string) => `${REPO}/releases/tag/${version}`

export interface AuditLink {
  label: string
  href: string
}

export interface AuditFinding {
  id: string
  severity: 'moderate' | 'low'
  status: 'fixed' | 'planned'
  /** Version with the fix. */
  fixedIn?: string
  /** The commits with the fix, or the issue that tracks it. */
  links: AuditLink[]
}

export interface Audit {
  key: string
  /** Page of the audit: /audits/<slug>. */
  slug: string
  /** Date of the final report. */
  date: string
  report: string
  article: string
  findings: AuditFinding[]
  /** General remarks from the report, with our response in one or more paragraphs. */
  remarks?: { id: string; paragraphs: string[] }[]
}

export const AUDITS: readonly Audit[] = [
  {
    key: 'ros2026',
    slug: 'radically-open-security-2026',
    date: '2026-12-19',
    report: '/audits/AliasVault-code-audit-report-20261219.pdf',
    article: '/blog/first-security-audit',
    findings: [
      { id: 'ASV-010', severity: 'moderate', status: 'fixed', fixedIn: '0.33.0', links: [commit('6ede83cc2')] },
      { id: 'ASV-009', severity: 'low', status: 'fixed', fixedIn: '0.33.0', links: [commit('1c86b79d1'), commit('97a9496b0')] },
      { id: 'ASV-008', severity: 'low', status: 'fixed', fixedIn: '0.33.0', links: [commit('ea2f8b174')] },
      { id: 'ASV-007', severity: 'low', status: 'fixed', fixedIn: '0.33.0', links: [commit('e71df0bbf')] },
      { id: 'ASV-006', severity: 'low', status: 'fixed', fixedIn: '0.33.0', links: [commit('9da6beef3')] },
      { id: 'ASV-005', severity: 'low', status: 'planned', links: [issue(2745)] },
      { id: 'ASV-004', severity: 'low', status: 'planned', links: [issue(2744)] },
      { id: 'ASV-003', severity: 'low', status: 'planned', links: [issue(2746)] },
      { id: 'ASV-002', severity: 'low', status: 'planned', links: [issue(2746)] },
      { id: 'ASV-001', severity: 'low', status: 'planned', links: [issue(2746)] },
    ],
    remarks: [
      { id: 'email', paragraphs: ['why', 'risk', 'optional'] },
      { id: 'cryptography', paragraphs: ['response', 'commitment'] },
      { id: 'readability', paragraphs: ['response', 'design'] },
      { id: 'futureAudits', paragraphs: ['response'] },
    ],
  },
]

export const getAudit = (slug: string) => AUDITS.find((audit) => audit.slug === slug)

export const auditPath = ({ slug }: Audit) => `/audits/${slug}`

/** Noon UTC, so the date is the same in every time zone. */
export const auditDate = ({ date }: Audit) => new Date(`${date}T12:00:00Z`)
