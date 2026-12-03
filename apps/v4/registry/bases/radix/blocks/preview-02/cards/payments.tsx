"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/bases/radix/ui/breadcrumb"
import { Button } from "@/registry/bases/radix/ui/button"
import { Card, CardContent, CardHeader } from "@/registry/bases/radix/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/bases/radix/ui/dropdown-menu"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/bases/radix/ui/item"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export function Payments() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">{copyText("Home")}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon-sm" variant="ghost">
                    <IconPlaceholder
                      lucide="MoreHorizontalIcon"
                      tabler="IconDots"
                      hugeicons="MoreHorizontalCircle01Icon"
                      phosphor="DotsThreeIcon"
                      remixicon="RiMoreLine"
                    />
                    <span className="sr-only">{copyText("Account options")}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuGroup>
                    <DropdownMenuItem>{copyText("Profile")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Statements")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Documents")}</DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{copyText("Payments")}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </CardHeader>
      <CardContent>
        <ItemGroup>
          <Item asChild variant="muted">
            <a href="#">
              <ItemMedia variant="icon">
                <IconPlaceholder
                  lucide="GaugeIcon"
                  tabler="IconGauge"
                  hugeicons="Settings01Icon"
                  phosphor="GaugeIcon"
                  remixicon="RiDashboardLine"
                />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{copyText("Change transfer limit")}</ItemTitle>
                <ItemDescription>
                  {copyText("Adjust how much you can send from your balance.")} </ItemDescription>
              </ItemContent>
              <IconPlaceholder
                lucide="ChevronRightIcon"
                tabler="IconChevronRight"
                hugeicons="ArrowRight01Icon"
                phosphor="CaretRightIcon"
                remixicon="RiArrowRightSLine"
                className="size-4 shrink-0 text-muted-foreground"
              />
            </a>
          </Item>
          <Item asChild variant="muted">
            <a href="#">
              <ItemMedia variant="icon">
                <IconPlaceholder
                  lucide="CalendarIcon"
                  tabler="IconCalendar"
                  hugeicons="Calendar03Icon"
                  phosphor="CalendarIcon"
                  remixicon="RiCalendarLine"
                />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{copyText("Scheduled transfers")}</ItemTitle>
                <ItemDescription>
                  {copyText("Set up a transfer to send at a later date.")} </ItemDescription>
              </ItemContent>
              <IconPlaceholder
                lucide="ChevronRightIcon"
                tabler="IconChevronRight"
                hugeicons="ArrowRight01Icon"
                phosphor="CaretRightIcon"
                remixicon="RiArrowRightSLine"
                className="size-4 shrink-0 text-muted-foreground"
              />
            </a>
          </Item>
          <Item asChild variant="muted">
            <a href="#">
              <ItemMedia variant="icon">
                <IconPlaceholder
                  lucide="RepeatIcon"
                  tabler="IconRepeat"
                  hugeicons="RepeatIcon"
                  phosphor="RepeatIcon"
                  remixicon="RiRepeatLine"
                />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{copyText("Direct Debits")}</ItemTitle>
                <ItemDescription>
                  {copyText("Set up and manage regular payments.")} </ItemDescription>
              </ItemContent>
              <IconPlaceholder
                lucide="ChevronRightIcon"
                tabler="IconChevronRight"
                hugeicons="ArrowRight01Icon"
                phosphor="CaretRightIcon"
                remixicon="RiArrowRightSLine"
                className="size-4 shrink-0 text-muted-foreground"
              />
            </a>
          </Item>
          <Item asChild variant="muted">
            <a href="#">
              <ItemMedia variant="icon">
                <IconPlaceholder
                  lucide="RefreshCwIcon"
                  tabler="IconRefresh"
                  hugeicons="RepeatIcon"
                  phosphor="ArrowsClockwiseIcon"
                  remixicon="RiRefreshLine"
                />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{copyText("Recurring card payments")}</ItemTitle>
                <ItemDescription>
                  {copyText("Manage your repeated card transactions.")} </ItemDescription>
              </ItemContent>
              <IconPlaceholder
                lucide="ChevronRightIcon"
                tabler="IconChevronRight"
                hugeicons="ArrowRight01Icon"
                phosphor="CaretRightIcon"
                remixicon="RiArrowRightSLine"
                className="size-4 shrink-0 text-muted-foreground"
              />
            </a>
          </Item>
        </ItemGroup>
      </CardContent>
    </Card>
  )
}
