"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/styles/aria-nova/ui/breadcrumb"

export function BreadcrumbLinkDemo() {
  const { t } = useTranslations()

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            href="#link-component"
            render={(props) =>
              "href" in props ? <Link {...props} /> : <span {...props} />
            }
          >
            {t("examples.home")}</BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbItem>
          <BreadcrumbLink
            href="#link-component"
            render={(props) =>
              "href" in props ? <Link {...props} /> : <span {...props} />
            }
          >
            {t("examples.components")}</BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbItem>
          <BreadcrumbPage>{t("examples.breadcrumb")}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
