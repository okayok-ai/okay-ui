import { type Metadata } from "next"
import Link from "next/link"

import { Announcement } from "@/components/announcement"
import { getTranslator } from "@/lib/i18n/get-translator"
import { ColorsNav } from "@/components/colors-nav"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { Button } from "@/styles/radix-luma/ui/button"

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator()
  const title = t("colors.title")
  const description = t("colors.description")

  return {
    title,
    description,
    openGraph: {
      images: [
        {
          url: `/og?title=${encodeURIComponent(
            title
          )}&description=${encodeURIComponent(description)}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [
        {
          url: `/og?title=${encodeURIComponent(
            title
          )}&description=${encodeURIComponent(description)}`,
        },
      ],
    },
  }
}

export default async function ColorsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { t } = await getTranslator()
  const title = t("colors.title")
  const description = t("colors.description")

  return (
    <div>
      <PageHeader>
        <Announcement />
        <PageHeaderHeading>{title}</PageHeaderHeading>
        <PageHeaderDescription>{description}</PageHeaderDescription>
        <PageActions>
          <Button asChild className="h-[35px]">
            <a href="#colors">{t("common.browseColors")}</a>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs/theming">{t("common.documentation")}</Link>
          </Button>
        </PageActions>
      </PageHeader>
      <div className="hidden">
        <div className="container-wrapper">
          <div className="container flex items-center justify-between gap-8 py-4">
            <ColorsNav className="flex-1 overflow-hidden [&>a:first-child]:text-primary" />
          </div>
        </div>
      </div>
      <div className="container-wrapper">
        <div className="container py-6">
          <section id="colors" className="scroll-mt-20">
            {children}
          </section>
        </div>
      </div>
    </div>
  )
}
