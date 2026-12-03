"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { MoreHorizontalIcon } from "lucide-react"

import { Button } from "@/styles/aria-nova/ui/button"
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/styles/aria-nova/ui/table"

export function TableActions() {
  const { t } = useTranslations()

  return (
    <Table aria-label={t("examples.table.products")}>
      <TableHeader>
        <TableHead isRowHeader>{t("examples.table.product")}</TableHead>
        <TableHead>{t("examples.table.price")}</TableHead>
        <TableHead className="text-right">{t("examples.actions")}</TableHead>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">{t("examples.table.wirelessMouse")}</TableCell>
          <TableCell>$29.99</TableCell>
          <TableCell className="text-right">
            <DropdownMenuTrigger>
              <Button variant="ghost" size="icon" className="size-8">
                <MoreHorizontalIcon />
                <span className="sr-only">{t("examples.openMenu")}</span>
              </Button>
              <DropdownMenu placement="bottom end">
                <DropdownMenuItem>{t("examples.edit")}</DropdownMenuItem>
                <DropdownMenuItem>{t("examples.duplicate")}</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  {t("examples.delete")}</DropdownMenuItem>
              </DropdownMenu>
            </DropdownMenuTrigger>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">{t("examples.table.mechanicalKeyboard")}</TableCell>
          <TableCell>$129.99</TableCell>
          <TableCell className="text-right">
            <DropdownMenuTrigger>
              <Button variant="ghost" size="icon" className="size-8">
                <MoreHorizontalIcon />
                <span className="sr-only">{t("examples.openMenu")}</span>
              </Button>
              <DropdownMenu placement="bottom end">
                <DropdownMenuItem>{t("examples.edit")}</DropdownMenuItem>
                <DropdownMenuItem>{t("examples.duplicate")}</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  {t("examples.delete")}</DropdownMenuItem>
              </DropdownMenu>
            </DropdownMenuTrigger>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">{t("examples.table.usbCHub")}</TableCell>
          <TableCell>$49.99</TableCell>
          <TableCell className="text-right">
            <DropdownMenuTrigger>
              <Button variant="ghost" size="icon" className="size-8">
                <MoreHorizontalIcon />
                <span className="sr-only">{t("examples.openMenu")}</span>
              </Button>
              <DropdownMenu placement="bottom end">
                <DropdownMenuItem>{t("examples.edit")}</DropdownMenuItem>
                <DropdownMenuItem>{t("examples.duplicate")}</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  {t("examples.delete")}</DropdownMenuItem>
              </DropdownMenu>
            </DropdownMenuTrigger>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
