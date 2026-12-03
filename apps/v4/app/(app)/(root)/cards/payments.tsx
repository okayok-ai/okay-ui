"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  ArrowRight01Icon,
  Calendar03Icon,
  MoreHorizontalCircle01Icon,
  RefreshIcon,
  Settings01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/styles/base-rhea/ui/breadcrumb"
import { Button } from "@/styles/base-rhea/ui/button"
import { Card, CardContent, CardHeader } from "@/styles/base-rhea/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/styles/base-rhea/ui/dropdown-menu"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/styles/base-rhea/ui/item"

export function Payments() {
  const { t } = useTranslations()
  return (
    <Card>
      <CardHeader className="flex flex-col gap-3">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">{t("nav.home")}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      aria-label={t("homeCards.accountOptions")}
                    />
                  }
                >
                  <HugeiconsIcon
                    icon={MoreHorizontalCircle01Icon}
                    strokeWidth={2}
                  />
<span className="sr-only">{t("homeCards.accountOptions")}</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuGroup>
<DropdownMenuItem>{t("examples.profile")}</DropdownMenuItem>
<DropdownMenuItem>{t("homeCards.statements")}</DropdownMenuItem>
<DropdownMenuItem>{t("examples.shared.documents")}</DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
<BreadcrumbPage>{t("homeCards.payments")}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </CardHeader>
      <CardContent>
        <ItemGroup>
          <div role="listitem" className="w-full">
            <Item variant="muted" render={<a href="#" />}>
              <ItemMedia variant="icon">
                <HugeiconsIcon icon={Settings01Icon} strokeWidth={2} />
              </ItemMedia>
              <ItemContent>
<ItemTitle>{t("homeCards.changeLimit")}</ItemTitle>
<ItemDescription>
                  {t("homeCards.changeLimitDescription")}
                </ItemDescription>
              </ItemContent>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                className="size-4 shrink-0 text-muted-foreground"
                strokeWidth={2}
              />
            </Item>
          </div>
          <div role="listitem" className="w-full">
            <Item variant="muted" render={<a href="#" />}>
              <ItemMedia variant="icon">
                <HugeiconsIcon icon={Calendar03Icon} strokeWidth={2} />
              </ItemMedia>
              <ItemContent>
<ItemTitle>{t("homeCards.scheduledTransfers")}</ItemTitle>
<ItemDescription>
                  {t("homeCards.scheduledTransfersDescription")}
                </ItemDescription>
              </ItemContent>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                className="size-4 shrink-0 text-muted-foreground"
                strokeWidth={2}
              />
            </Item>
          </div>
          <div role="listitem" className="w-full">
            <Item variant="muted" render={<a href="#" />}>
              <ItemMedia variant="icon">
                <HugeiconsIcon icon={RefreshIcon} strokeWidth={2} />
              </ItemMedia>
              <ItemContent>
<ItemTitle>{t("homeCards.recurringCards")}</ItemTitle>
<ItemDescription>
                  {t("homeCards.recurringCardsDescription")}
                </ItemDescription>
              </ItemContent>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                className="size-4 shrink-0 text-muted-foreground"
                strokeWidth={2}
              />
            </Item>
          </div>
        </ItemGroup>
      </CardContent>
    </Card>
  )
}
