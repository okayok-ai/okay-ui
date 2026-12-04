// Compatibility bridge for v4 examples that still import from `@/lib/ai`.
// The public chat API lives in `@shadcn/helpers/ai-sdk`; `getMessageText`
// remains local to the app.
import type { UIMessage } from "ai"

export * from "@shadcn/helpers/ai-sdk"

export {
  CODE_BLOCK_DEBOUNCE_RESPONSE,
  createAiSdkHelperDemoChat,
  createTanStackHelperDemoChat,
  createAnimationDemoChat,
  createChainOfThoughtDemoChat,
  createChatDemoChat,
  createCheckpointDemoChat,
  createCodeBlockMarkdownDemoChat,
  createConfirmationDemoChat,
  createPlanDemoChat,
  createQueueDemoChat,
  createReasoningDemoChat,
  createSourcesDemoChat,
  createStackTraceDemoChat,
  createStreamingScrollDemoChat,
  createSubagentDemoChat,
  createTaskDemoChat,
  createTerminalDemoChat,
  createTestResultsDemoChat,
  createToolApprovalDemoChat,
  createToolSheetDemoChat,
  createTraceDemoChat,
  createTraceThinkingDemoChat,
  createToolDemoChat,
  createTraceToolCallsDemoChat,
  demoCopyForLocale,
  type ChainOfThoughtMessage,
  type ChatDemoMessage,
  type CheckpointDemoMessage,
  type ConfirmationDemoMessage,
  type DemoCopy,
  type PlanDemoMessage,
  type QueueDemoMessage,
  type StackTraceDemoMessage,
  type SubagentDemoMessage,
  type SubagentDemoReport,
  type TaskDemoMessage,
  type TerminalDemoMessage,
  type TestResultsDemoMessage,
  type TestResultsDemoTest,
  type ToolApprovalDemoMessage,
  type ToolSheetDemoMessage,
  type TraceDemoMessage,
} from "@/lib/ai/message-scroller-transcripts"

export function getMessageText(message: Pick<UIMessage, "parts">) {
  return message.parts.reduce(
    (text, part) => (part.type === "text" ? text + part.text : text),
    ""
  )
}
