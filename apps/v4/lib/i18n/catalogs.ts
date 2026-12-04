import enBlocks from "@/messages/en/blocks.json"
import enCharts from "@/messages/en/charts.json"
import enChatPreview from "@/messages/en/chatPreview.json"
import enColors from "@/messages/en/colors.json"
import enCommand from "@/messages/en/command.json"
import enCommon from "@/messages/en/common.json"
import enCreate from "@/messages/en/create.json"
import enDirectory from "@/messages/en/directory.json"
import enDocs from "@/messages/en/docs.json"
import enExamples from "@/messages/en/examples.json"
import enFooter from "@/messages/en/footer.json"
import enHome from "@/messages/en/home.json"
import enHomeCards from "@/messages/en/homeCards.json"
import enNav from "@/messages/en/nav.json"
import enPages from "@/messages/en/pages.json"
import enSera from "@/messages/en/sera.json"
import enTheme from "@/messages/en/theme.json"
import enTypeset from "@/messages/en/typeset.json"
import enUi from "@/messages/en/ui.json"
import enVisitor from "@/messages/en/visitor.json"
import zhBlocks from "@/messages/zh/blocks.json"
import zhCharts from "@/messages/zh/charts.json"
import zhChatPreview from "@/messages/zh/chatPreview.json"
import zhColors from "@/messages/zh/colors.json"
import zhCommand from "@/messages/zh/command.json"
import zhCommon from "@/messages/zh/common.json"
import zhCreate from "@/messages/zh/create.json"
import zhDirectory from "@/messages/zh/directory.json"
import zhDocs from "@/messages/zh/docs.json"
import zhExamples from "@/messages/zh/examples.json"
import zhFooter from "@/messages/zh/footer.json"
import zhHome from "@/messages/zh/home.json"
import zhHomeCards from "@/messages/zh/homeCards.json"
import zhNav from "@/messages/zh/nav.json"
import zhPages from "@/messages/zh/pages.json"
import zhSera from "@/messages/zh/sera.json"
import zhTheme from "@/messages/zh/theme.json"
import zhTypeset from "@/messages/zh/typeset.json"
import zhUi from "@/messages/zh/ui.json"
import zhVisitor from "@/messages/zh/visitor.json"

/** 按键名前缀拆开的文案。合并后仍是扁平键，t("examples.foo") 不用改。 */
function mergeCatalogs(parts: Array<object>): Record<string, string> {
  const tree: Record<string, string> = {}
  for (const part of parts) {
    for (const [key, value] of Object.entries(part)) {
      if (typeof value === "string") {
        tree[key] = value
      }
    }
  }
  return tree
}

const enParts = [
  enBlocks,
  enCharts,
  enChatPreview,
  enColors,
  enCommand,
  enCommon,
  enCreate,
  enDirectory,
  enDocs,
  enExamples,
  enFooter,
  enHome,
  enHomeCards,
  enNav,
  enPages,
  enSera,
  enTheme,
  enTypeset,
  enUi,
  enVisitor,
]

const zhParts = [
  zhBlocks,
  zhCharts,
  zhChatPreview,
  zhColors,
  zhCommand,
  zhCommon,
  zhCreate,
  zhDirectory,
  zhDocs,
  zhExamples,
  zhFooter,
  zhHome,
  zhHomeCards,
  zhNav,
  zhPages,
  zhSera,
  zhTheme,
  zhTypeset,
  zhUi,
  zhVisitor,
]

export const enCatalog = mergeCatalogs(enParts)
export const zhCatalog = mergeCatalogs(zhParts)
