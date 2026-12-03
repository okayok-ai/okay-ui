"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/registry/bases/ui-sdk/ui/avatar"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import { Card, CardContent } from "@/registry/bases/ui-sdk/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/bases/ui-sdk/ui/empty"

export function NoTeamMembers() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardContent>
        <Empty className="h-56 border">
          <EmptyHeader>
            <EmptyMedia>
              <AvatarGroup className="grayscale">
                <Avatar size="lg">
                  <AvatarImage
                    src="https://github.com/shadcn.png"
                    alt="@shadcn"
                  />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <Avatar size="lg">
                  <AvatarImage
                    src="https://github.com/maxleiter.png"
                    alt="@maxleiter"
                  />
                  <AvatarFallback>LR</AvatarFallback>
                </Avatar>
                <Avatar size="lg">
                  <AvatarImage
                    src="https://github.com/evilrabbit.png"
                    alt="@evilrabbit"
                  />
                  <AvatarFallback>ER</AvatarFallback>
                </Avatar>
              </AvatarGroup>
            </EmptyMedia>
            <EmptyTitle>{copyText("No Team Members")}</EmptyTitle>
            <EmptyDescription>
              {copyText("Invite your team to collaborate on this project.")} </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">{copyText("Invite Members")}</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
