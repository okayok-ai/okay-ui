type Translate = (key: string) => string

/** 顶栏 navItems 的 href 对应文案键。未知链接保留原 label。 */
export function navItemLabel(t: Translate, href: string, label: string) {
  switch (href) {
    case "/":
      return t("nav.home")
    case "/docs/installation":
      return t("nav.docs")
    case "/docs/components":
      return t("nav.components")
    case "/blocks":
      return t("nav.blocks")
    case "/charts/area":
      return t("nav.charts")
    case "/docs/directory":
      return t("nav.directory")
    case "/typeset":
      return t("nav.typeset")
    case "/create":
      return t("nav.create")
    default:
      return label
  }
}

/**
 * 文档树节点名。英文分区名走文案；中文标题和其他节点原样返回。
 * 非字符串（fumadocs 允许 React 节点）返回 null，调用方继续渲染原节点。
 */
export function treeLabel(t: Translate, name: unknown) {
  if (typeof name !== "string") {
    return null
  }
  return sectionLabel(t, name)
}

/** 文档侧栏和移动菜单里的固定分区名。未收录的名字原样显示。 */
export function sectionLabel(t: Translate, name: string) {
  switch (name) {
    case "Introduction":
      return t("nav.introduction")
    case "Components":
      return t("nav.components")
    case "AI Elements":
      return t("nav.aiElements")
    case "Installation":
      return t("nav.installation")
    case "Theming":
      return t("nav.theming")
    case "CLI":
      return t("nav.cli")
    case "RTL":
      return t("nav.rtl")
    case "Typeset":
      return t("nav.typeset")
    case "Skills":
      return t("nav.skills")
    case "MCP Server":
      return t("nav.mcpServer")
    case "Registry":
      return t("nav.registry")
    case "Forms":
      return t("nav.forms")
    case "Changelog":
      return t("nav.changelog")
    default:
      return name
  }
}

/** 创建页字体分组。sans / serif / mono 走文案，其余类型保持首字母大写。 */
export function fontGroupLabel(t: Translate, type: string) {
  switch (type) {
    case "sans":
      return t("create.sans")
    case "serif":
      return t("create.serif")
    case "mono":
      return t("create.mono")
    default:
      return `${type.charAt(0).toUpperCase()}${type.slice(1)}`
  }
}

/** 创建页模板标题。未知 value 用数据里的 title。 */
export function templateTitle(t: Translate, value: string, title: string) {
  switch (value) {
    case "next":
      return t("create.nextjs")
    case "vite":
      return t("create.vite")
    case "start":
      return t("create.tanstackStart")
    case "laravel":
      return t("create.laravel")
    case "react-router":
      return t("create.reactRouter")
    case "astro":
      return t("create.astro")
    default:
      return title
  }
}
