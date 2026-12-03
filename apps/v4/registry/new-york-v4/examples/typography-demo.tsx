"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
export default function TypographyDemo() {
  const { t } = useTranslations()

  return (
    <div>
      <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">
        {t("ui.typography.taxingLaughterJokeTax")}
      </h1>
      <p className="text-xl leading-7 text-muted-foreground [&:not(:first-child)]:mt-6">
        {t("ui.typographyDemo.onceUponTimeFar")}
      </p>
      <h2 className="mt-10 scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight transition-colors first:mt-0">
        {t("ui.typographyDemo.kingsPlan")}
      </h2>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        The king thought long and hard, and finally came up with{" "}
        <a
          href="#"
          className="font-medium text-primary underline underline-offset-4"
        >
          {t("ui.typographyDemo.brilliantPlan")}
        </a>
        {t("ui.typographyDemo.heWouldTaxJokes")}
      </p>
      <blockquote className="mt-6 border-l-2 pl-6 italic">
        {t("ui.typography.afterAllHeSaid")}
      </blockquote>
      <h3 className="mt-8 scroll-m-20 text-2xl font-semibold tracking-tight">
        {t("ui.typography.jokeTax")}
      </h3>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        {t("ui.typographyDemo.kingsSubjectsAmusedGrumbled")}
      </p>
      <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
        <li>{t("ui.typography.levelPuns51st")}</li>
        <li>{t("ui.typography.levelJokes102nd")}</li>
        <li>{t("ui.typography.levelOneLiners3rd")}</li>
      </ul>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        {t("ui.typographyDemo.resultPeopleStoppedTelling")}
      </p>
      <h3 className="mt-8 scroll-m-20 text-2xl font-semibold tracking-tight">
        {t("ui.typographyDemo.jokestersRevolt")}
      </h3>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        {t("ui.typographyDemo.jokesterBeganSneakingCastle")}
      </p>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        {t("ui.typographyDemo.oneDayPeopleKingdom")}
      </p>
      <h3 className="mt-8 scroll-m-20 text-2xl font-semibold tracking-tight">
        {t("ui.typographyDemo.peoplesRebellion")}
      </h3>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        {t("ui.typographyDemo.peopleKingdomFeelingUplifted")}
      </p>
      <div className="my-6 w-full overflow-y-auto">
        <table className="w-full">
          <thead>
            <tr className="m-0 border-t p-0 even:bg-muted">
              <th className="border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right">
                {t("ui.typography.kingsTreasury")}
              </th>
              <th className="border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right">
                {t("ui.typography.peoplesHappiness")}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="m-0 border-t p-0 even:bg-muted">
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {t("ui.typography.empty")}
              </td>
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {t("ui.typography.overflowing")}
              </td>
            </tr>
            <tr className="m-0 border-t p-0 even:bg-muted">
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {t("ui.typography.modest")}
              </td>
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {t("ui.typography.satisfied")}
              </td>
            </tr>
            <tr className="m-0 border-t p-0 even:bg-muted">
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {t("ui.typography.full")}
              </td>
              <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
                {t("ui.typography.ecstatic")}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        {t("ui.typographyDemo.kingSeeingHowMuch")}
      </p>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        {t("ui.typographyDemo.moralStoryNeverUnderestimate")}
      </p>
    </div>
  )
}
