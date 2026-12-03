import { type Metadata } from "next"
import Link from "next/link"

import { Announcement } from "@/components/announcement"
import { getTranslator } from "@/lib/i18n/get-translator"
import { ChartsNav } from "@/components/charts-nav"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { PageNav } from "@/components/page-nav"
import { ThemeSelector } from "@/components/theme-selector"
import { Button } from "@/styles/radix-luma/ui/button"

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator()
  const title = t("charts.title")
  const description = t("charts.description")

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

export default async function ChartsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { t } = await getTranslator()
  const title = t("charts.title")
  const description = t("charts.description")

  return (
    <>
      <PageHeader>
        <Announcement />
        <PageHeaderHeading>{title}</PageHeaderHeading>
        <PageHeaderDescription>{description}</PageHeaderDescription>
        <PageActions>
          <Button asChild className="h-[35px]">
            <a href="#charts">{t("common.browseCharts")}</a>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs/components/chart">{t("common.documentation")}</Link>
          </Button>
        </PageActions>
      </PageHeader>
      <PageNav id="charts">
        <ChartsNav />
      </PageNav>
      <div className="container-wrapper flex-1">
        <div className="container pb-6">
          <section className="theme-container">{children}</section>
        </div>
      </div>
    </>
  )
}
