"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import * as React from "react"

import { Button } from "@/registry/bases/radix/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/bases/radix/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/bases/radix/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/registry/bases/radix/ui/table"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export function RecentTransactions() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardHeader>
        <CardTitle>{copyText("Recent Transactions")}</CardTitle>
        <CardDescription>{copyText("Your latest account activity.")}</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            {copyText("View All")} </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell className="w-10">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <IconPlaceholder
                    className="size-4 shrink-0"
                    lucide="CoffeeIcon"
                    tabler="IconCoffee"
                    hugeicons="CoffeeIcon"
                    phosphor="CoffeeIcon"
                    remixicon="RiCupLine"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">Blue Bottle Coffee</span>
                  <span className="text-sm text-muted-foreground">
                    {copyText("Food & Drink")} </span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {copyText("Today, 10:24 AM")} </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-semibold tabular-nums">
                  -$6.50
                </span>
              </TableCell>
              <TableCell className="w-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDotsVertical"
                        hugeicons="MoreVerticalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        remixicon="RiMore2Line"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>{copyText("View details")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Add note")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Categorize")}</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>{copyText("Dispute")}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-10">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <IconPlaceholder
                    className="size-4 shrink-0"
                    lucide="ShoppingCartIcon"
                    tabler="IconShoppingCart"
                    hugeicons="ShoppingCart01Icon"
                    phosphor="ShoppingCartIcon"
                    remixicon="RiShoppingCartLine"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">Whole Foods Market</span>
                  <span className="text-sm text-muted-foreground">
                    {copyText("Groceries")} </span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {copyText("Yesterday")} </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-semibold tabular-nums">
                  -$142.30
                </span>
              </TableCell>
              <TableCell className="w-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDotsVertical"
                        hugeicons="MoreVerticalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        remixicon="RiMore2Line"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>{copyText("View details")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Add note")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Categorize")}</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>{copyText("Dispute")}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-10">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <IconPlaceholder
                    className="size-4 shrink-0"
                    lucide="WalletIcon"
                    tabler="IconWallet"
                    hugeicons="Wallet01Icon"
                    phosphor="WalletIcon"
                    remixicon="RiWalletLine"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">{copyText("Stripe Payout")}</span>
                  <span className="text-sm text-muted-foreground">{copyText("Income")}</span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                Oct 12
              </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-semibold text-emerald-500 tabular-nums">
                  +$4,200.00
                </span>
              </TableCell>
              <TableCell className="w-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDotsVertical"
                        hugeicons="MoreVerticalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        remixicon="RiMore2Line"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>{copyText("View details")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Add note")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Categorize")}</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>{copyText("Dispute")}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-10">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <IconPlaceholder
                    className="size-4 shrink-0"
                    lucide="CarIcon"
                    tabler="IconCar"
                    hugeicons="Car01Icon"
                    phosphor="CarIcon"
                    remixicon="RiCarLine"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">Uber Technologies</span>
                  <span className="text-sm text-muted-foreground">
                    {copyText("Transport")} </span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                Oct 11
              </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-semibold tabular-nums">
                  -$24.10
                </span>
              </TableCell>
              <TableCell className="w-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDotsVertical"
                        hugeicons="MoreVerticalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        remixicon="RiMore2Line"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>{copyText("View details")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Add note")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Categorize")}</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>{copyText("Dispute")}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-10">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <IconPlaceholder
                    className="size-4 shrink-0"
                    lucide="TvIcon"
                    tabler="IconDeviceTv"
                    hugeicons="Tv01Icon"
                    phosphor="TelevisionIcon"
                    remixicon="RiTvLine"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">{copyText("Netflix Subscription")}</span>
                  <span className="text-sm text-muted-foreground">
                    {copyText("Entertainment")} </span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                Oct 10
              </TableCell>
              <TableCell className="text-right">
                <span className="text-sm font-semibold tabular-nums">
                  -$19.99
                </span>
              </TableCell>
              <TableCell className="w-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <IconPlaceholder
                        lucide="MoreHorizontalIcon"
                        tabler="IconDotsVertical"
                        hugeicons="MoreVerticalCircle01Icon"
                        phosphor="DotsThreeIcon"
                        remixicon="RiMore2Line"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>{copyText("View details")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Add note")}</DropdownMenuItem>
                    <DropdownMenuItem>{copyText("Categorize")}</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>{copyText("Dispute")}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
