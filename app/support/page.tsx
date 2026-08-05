import type { Metadata } from 'next'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'

export const metadata: Metadata = {
  "title": "supapaint — Support",
  "description": "Get help with supapaint through our shared Slack support channel or by emailing support@supapaint.com, and learn how to report security and privacy concerns.",
  "alternates": {
    "canonical": "https://supapaint.com/support"
  },
  "openGraph": {
    "title": "supapaint — Support",
    "description": "Get help with supapaint through our shared Slack support channel or by emailing support@supapaint.com, and learn how to report security and privacy concerns.",
    "type": "website",
    "url": "https://supapaint.com/support",
    "images": [
      "https://supapaint.com/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@supapainthq",
    "title": "supapaint — Support",
    "description": "Get help with supapaint through our shared Slack support channel or by emailing support@supapaint.com, and learn how to report security and privacy concerns.",
    "images": [
      "https://supapaint.com/og.jpg"
    ]
  }
}

export default function Support() {
  return (
    <>
<div hidden={true}></div><div className="relative z-10 flex min-h-screen flex-col overflow-x-clip bg-sand-1"><div><div className="fixed inset-x-0 top-0 z-40 bg-sand-1 transition-transform duration-300"><SiteHeader /></div></div><main className="flex-1"><section className="mx-auto mt-[140px] mb-[160px] w-full max-w-[820px] px-[30px] max-md:mt-[96px] max-md:mb-[100px] max-sm:px-5"><h1 className="text-[56px] font-semibold leading-[1.05] tracking-[-0.04em] text-black max-xl:text-[44px] max-md:text-[34px]">Customer Support</h1><div className="mt-12 flex flex-col gap-5 text-[17px] leading-[1.6] tracking-[-0.01em] text-black/70 max-md:text-[16px] [&amp;_h2]:mt-10 [&amp;_h2]:text-[24px] [&amp;_h2]:font-semibold [&amp;_h2]:leading-[1.2] [&amp;_h2]:tracking-[-0.03em] [&amp;_h2]:text-black max-md:[&amp;_h2]:text-[21px] [&amp;_h3]:mt-6 [&amp;_h3]:text-[19px] [&amp;_h3]:font-semibold [&amp;_h3]:tracking-[-0.02em] [&amp;_h3]:text-black [&amp;_ul]:flex [&amp;_ul]:list-disc [&amp;_ul]:flex-col [&amp;_ul]:gap-2 [&amp;_ul]:pl-6 [&amp;_strong]:font-semibold [&amp;_strong]:text-black [&amp;_a]:underline [&amp;_a]:underline-offset-2 [&amp;_a]:transition-opacity [&amp;_a]:duration-200"><h2>How to Get Support</h2><h3>Slack Support Channel</h3><p>If you&#x27;re connected to our Slack workspace, you can get real-time support through our dedicated support channel. This is the fastest way to get help and connect with our team.</p><p>To access the support channel:</p><ul><li>Navigate to the shared channel between your organization and supapaint</li><li>Post your question or concern</li><li>Our team will respond as quickly as possible</li></ul><h3>Email Support</h3><p>If you&#x27;re not connected to Slack or prefer email communication, you can reach our support team at: <a className="hover:underline" href="mailto:support@supapaint.com">support@supapaint.com</a></p><p>When emailing support, please include:</p><ul><li>A clear description of your issue or question</li><li>Screenshots or error messages if applicable</li></ul><h2>Security</h2><p>Found a security issue? Please report it responsibly to <a className="hover:underline" href="mailto:security@supapaint.com">security@supapaint.com</a>.</p><h2>Privacy</h2><p>Contact <a className="hover:underline" href="mailto:privacy@supapaint.com">privacy@supapaint.com</a> for any privacy-related questions or concerns.</p><h2>Feedback</h2><p>We&#x27;re always looking to improve our support services. If you have any feedback about your support experience, please let us know at <a className="hover:underline" href="mailto:support@supapaint.com">support@supapaint.com</a> with &quot;Feedback&quot; in the subject line.</p></div></section></main></div><div className="fixed inset-x-0 bottom-0 z-0"><SiteFooter /></div>
    </>
  )
}
