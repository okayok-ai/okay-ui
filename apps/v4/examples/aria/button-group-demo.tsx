"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import * as React from "react"
import {
  ArchiveIcon,
  ArrowLeftIcon,
  CalendarPlusIcon,
  ClockIcon,
  ListFilterIcon,
  MailCheckIcon,
  MoreHorizontalIcon,
  TagIcon,
  Trash2Icon,
} from "lucide-react"

import { Button } from "@/styles/aria-nova/ui/button"
import { ButtonGroup } from "@/styles/aria-nova/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"

export default function ButtonGroupDemo() {
  const { t } = useTranslations()

  const [label, setLabel] = React.useState("personal")

  return (
    <ButtonGroup>
      <ButtonGroup className="hidden sm:flex">
        <Button variant="outline" size="icon" aria-label={t("examples.buttonGroup.goBack")}>
          <ArrowLeftIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">{t("examples.archive")}</Button>
        <Button variant="outline">{t("examples.buttonGroup.report")}</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">{t("examples.buttonGroup.snooze")}</Button>
        <DropdownMenuTrigger>
          <Button variant="outline" size="icon" aria-label={t("examples.buttonGroup.moreOptions")}>
            <MoreHorizontalIcon />
          </Button>
          <DropdownMenu placement="bottom end" className="w-40">
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <MailCheckIcon />
                {t("homeCards.markAsRead")}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ArchiveIcon />
                {t("examples.archive")}</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <ClockIcon />
                {t("examples.buttonGroup.snooze")}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CalendarPlusIcon />
                {t("visitor.addToCalendar")}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ListFilterIcon />
                {t("visitor.addToList")}
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <TagIcon />
                  {t("visitor.labelAs")}
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent
                  selectionMode="single"
                  selectedKeys={[label]}
                  onSelectionChange={(keys) => setLabel([...keys][0] as string)}
                >
                  <DropdownMenuItem id="personal">{t("examples.buttonGroup.personal")}</DropdownMenuItem>
                  <DropdownMenuItem id="work">{t("examples.buttonGroup.work")}</DropdownMenuItem>
                  <DropdownMenuItem id="other">{t("charts.label.other")}</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem variant="destructive">
                <Trash2Icon />
                {t("ui.sidebar.trash")}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenu>
        </DropdownMenuTrigger>
      </ButtonGroup>
    </ButtonGroup>
  )
}
