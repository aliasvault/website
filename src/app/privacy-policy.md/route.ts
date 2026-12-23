import { pageMarkdownResponse } from '@/lib/pages'

// The page text lives in the Payload database (runtime-only) -> render on demand.
export const dynamic = 'force-dynamic'

/** Markdown version of the Privacy Policy. */
export function GET() {
  return pageMarkdownResponse('privacy-policy')
}
