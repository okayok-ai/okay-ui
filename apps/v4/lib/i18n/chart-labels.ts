const CHART_LABEL_KEYS: Record<string, string> = {
  Desktop: "common.desktop",
  Mobile: "charts.label.mobile",
  Visitors: "homeCards.visitors",
  Chrome: "charts.label.chrome",
  Safari: "charts.label.safari",
  Firefox: "charts.label.firefox",
  Edge: "charts.label.edge",
  Other: "charts.label.other",
  Activities: "charts.label.activities",
  Running: "charts.label.running",
  Swimming: "charts.label.swimming",
  "Page Views": "charts.label.pageViews",
  January: "charts.label.january",
  February: "charts.label.february",
  March: "charts.label.march",
  April: "charts.label.april",
  May: "charts.label.may",
  Activity: "charts.label.activity",
  Contribution: "charts.label.contribution",
  Dividend: "charts.label.dividend",
  Price: "charts.label.price",
  "Usage (kW)": "charts.label.usageKw",
}

function hasStringLabel(value: object): value is { label: string } {
  return "label" in value && typeof value.label === "string"
}

/** Copy a chart config and translate known legend labels. */
export function withChartLabels<T extends Record<string, object>>(
  config: T,
  t: (key: string) => string
): T {
  const next = { ...config }
  for (const key of Object.keys(config)) {
    const item = config[key]
    if (!item || typeof item !== "object" || !hasStringLabel(item)) {
      continue
    }
    const messageKey = CHART_LABEL_KEYS[item.label]
    if (!messageKey) {
      continue
    }
    next[key] = { ...item, label: t(messageKey) }
  }
  return next
}
