"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "cn"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ScrollArea, ScrollBar } from "@/registry/new-york-v4/ui/scroll-area"

const links = [
  {
    nameKey: "charts.nav.area",
    href: "/charts/area#charts",
  },
  {
    nameKey: "charts.nav.bar",
    href: "/charts/bar#charts",
  },
  {
    nameKey: "charts.nav.line",
    href: "/charts/line#charts",
  },
  {
    nameKey: "charts.nav.pie",
    href: "/charts/pie#charts",
  },
  {
    nameKey: "charts.nav.radar",
    href: "/charts/radar#charts",
  },
  {
    nameKey: "charts.nav.radial",
    href: "/charts/radial#charts",
  },
  {
    nameKey: "charts.nav.tooltip",
    href: "/charts/tooltip#charts",
  },
]

export function ChartsNav({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const pathname = usePathname()
  const { t } = useTranslations()

  return (
    <div className="relative overflow-hidden">
      <ScrollArea className="max-w-[600px] lg:max-w-none">
        <div className={cn("flex items-center", className)} {...props}>
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              data-active={link.href.startsWith(pathname)}
              className={cn(
                "flex h-7 shrink-0 items-center justify-center px-4 text-center text-base font-medium text-muted-foreground transition-colors hover:text-primary data-[active=true]:text-primary"
              )}
            >
              {t(link.nameKey)}
            </Link>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </div>
  )
}
