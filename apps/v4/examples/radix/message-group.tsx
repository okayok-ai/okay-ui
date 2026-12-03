"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/styles/radix-rhea/ui/avatar"
import { Bubble, BubbleContent } from "@/styles/radix-rhea/ui/bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
} from "@/styles/radix-rhea/ui/message"

export function MessageGroupDemo() {
  const { t } = useTranslations()
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 py-12">
      <MessageGroup>
        <Message>
          <MessageAvatar />
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>{t("examples.message.checkedTheRegistryAddresses")}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarImage src="/avatars/02.png" alt="@avatar" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble variant="muted">
              <BubbleContent>
                {t("visitor.theComponentAndExampleJsonNow")}
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </MessageGroup>
    </div>
  )
}
