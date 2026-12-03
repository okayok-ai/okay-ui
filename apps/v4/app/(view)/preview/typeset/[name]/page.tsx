import { notFound } from "next/navigation"

import { getLocale } from "@/lib/i18n/get-locale"
import {
  AVAILABLE_CONTENT_OPTIONS,
  FIXTURES,
} from "@/app/(app)/(typeset)/lib/fixtures"
import { CHAT_QUESTION } from "@/app/(app)/(typeset)/lib/fixtures/chat"
import {
  CHAT_QUESTION_ZH,
  FIXTURES_ZH,
} from "@/app/(app)/(typeset)/lib/fixtures/zh"

export const dynamicParams = false

export function generateStaticParams() {
  return AVAILABLE_CONTENT_OPTIONS.map((option) => ({ name: option.value }))
}

export default async function TypesetFixturePage({
  params,
}: {
  params: Promise<{ name: string }>
}) {
  const { name } = await params
  const locale = await getLocale()

  if (!AVAILABLE_CONTENT_OPTIONS.some((option) => option.value === name)) {
    notFound()
  }

  if (
    name !== "docs" &&
    name !== "chat" &&
    name !== "article" &&
    name !== "changelog" &&
    name !== "notes" &&
    name !== "recipe" &&
    name !== "elements" &&
    name !== "tailwind"
  ) {
    notFound()
  }
  const english = FIXTURES[name]
  const chinese = name in FIXTURES_ZH ? FIXTURES_ZH[name] : english
  const html = locale === "zh" ? chinese : english

  const content = (
    <div
      className="typeset w-full"
      dangerouslySetInnerHTML={{
        __html: html,
      }}
    />
  )

  if (name === "chat") {
    return (
      <div className="flex w-full flex-col gap-10">
        <div className="ml-auto w-fit max-w-[65%] rounded-3xl bg-muted px-4 py-2.5">
          {locale === "zh" ? CHAT_QUESTION_ZH : CHAT_QUESTION}
        </div>
        {content}
      </div>
    )
  }

  return content
}
