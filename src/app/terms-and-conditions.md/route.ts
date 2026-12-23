import { pageMarkdownResponse } from '@/lib/pages'

// The page text lives in the Payload database (runtime-only) -> render on demand.
export const dynamic = 'force-dynamic'

/** Markdown version of the Terms and Conditions; the AliasVault web app shows it during registration. */
export function GET() {
  return pageMarkdownResponse('terms-and-conditions')
}
