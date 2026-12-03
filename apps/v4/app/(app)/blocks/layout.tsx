import { type Metadata } from "next"
import Link from "next/link"

import { Announcement } from "@/components/announcement"
import { getTranslator } from "@/lib/i18n/get-translator"
import { BlocksNav } from "@/components/blocks-nav"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { PageNav } from "@/components/page-nav"
import { Button } from "@/styles/radix-luma/ui/button"

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator()
  const title = t("blocks.title")
  const description = t("blocks.description")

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

export default async function BlocksLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { t } = await getTranslator()
  const title = t("blocks.title")
  const description = t("blocks.description")

  return (
    <>
      <PageHeader>
        <Announcement />
        <PageHeaderHeading>{title}</PageHeaderHeading>
        <PageHeaderDescription>{description}</PageHeaderDescription>
        <PageActions>
          <Button asChild className="h-[35px]">
            <a href="#blocks">{t("common.browseBlocks")}</a>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs/components">{t("common.viewComponents")}</Link>
          </Button>
        </PageActions>
      </PageHeader>
      <PageNav id="blocks">
        <BlocksNav />
        <Button
          asChild
          variant="secondary"
          size="sm"
          className="mr-7 hidden shadow-none lg:flex"
        >
          <Link href="/blocks/sidebar">{t("common.browseAllBlocks")}</Link>
        </Button>
      </PageNav>
      <div className="container-wrapper flex-1 section-soft md:py-12">
        <div className="container">{children}</div>
      </div>
    </>
  )
}
