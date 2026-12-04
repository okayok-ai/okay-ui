import { lookupCopy } from "@/lib/i18n/copy-keys"
import { getMessages, translate } from "@/lib/i18n/messages"

import { createChat } from "@shadcn/helpers/ai-sdk"
import { createChat as createTanStackChat } from "@shadcn/helpers/tanstack-ai"

export type DemoCopy = (text: string) => string

export function demoCopyForLocale(locale: string): DemoCopy {
  const messages = getMessages(locale)
  return (text: string) =>
    lookupCopy(text, (key, fallback) => translate(messages, key, fallback))
}

const STREAMING_SCROLL_OPENING_USER =
  "I'm building a chat for our app and the scroll behavior is driving me nuts. Every time the AI streams a reply, the whole thread jumps around."

const STREAMING_SCROLL_OPENING_REPLY =
  "That's the classic streaming scroll problem. Wrap your message list in `MessageScroller` and turn on `autoScroll` — the viewport pins to the bottom as tokens arrive, so users always see the latest text land in place.\n\nThe important part: it only auto-scrolls while the reader is already at the bottom. The moment they scroll up to read something earlier, auto-scroll backs off and their position is preserved. You get smooth streaming without fighting the user's intent."

const STREAMING_SCROLL_OPENING_REASON =
  "They are describing a streaming transcript that keeps taking control of the viewport. I should explain when auto-scroll follows and when it stops."

function appendStreamingScrollFollowUpTurns(
  copy: DemoCopy,
  chat: ReturnType<typeof createChat>
) {
  return chat
    .user(
      copy(
        "Okay, but when someone sends a new message the view still feels jarring — like the whole conversation reloads from the top."
      )
    )
    .sleep(1000)
    .assistant(
      copy(
        "MessageScrollerItem fixes that with turn anchoring. Set `scrollAnchor` on the turn that should settle near the top instead of blindly snapping to the document bottom.\n\nIt also leaves a small peek of the previous exchange visible above the anchor, so context isn't lost. The reply starts in view without that disorienting jump you get from a plain overflow container."
      )
    )
    .user(
      copy(
        "And if they've scrolled up to re-read an older answer? I don't want to yank them back down."
      )
    )
    .sleep(1000)
    .assistant(
      copy(
        "You won't. Auto-scroll only runs when the viewport is already pinned to the bottom, so scrolling up is a deliberate opt-out — their place in the thread stays put even as new tokens keep arriving below.\n\nWhen there is content they haven't seen yet, `MessageScrollerButton` appears at the bottom of the viewport. One tap jumps them back to the newest message and re-engages auto-scroll. Same pattern as Slack or iMessage: quiet when you're caught up, helpful when you're not."
      )
    )
    .user(copy("Last one — does this work with assistive tech?"))
    .sleep(1000)
    .assistant(
      copy(
        '`MessageScrollerContent` sets `role="log"` and `aria-relevant="additions"` by default, so screen readers announce new messages as they stream in.\n\nThe scroll button is a real `<button>` with an sr-only label, and it\'s removed from the tab order when you\'re already at the bottom — no ghost focus stops.'
      )
    )
}

/** Scripted streaming-scroll conversation shared by demo / streaming / previous-context examples. */
export function createStreamingScrollDemoChat(copy: DemoCopy) {
  return appendStreamingScrollFollowUpTurns(
    copy,
    createChat()
      .user(copy(STREAMING_SCROLL_OPENING_USER))
      .sleep(1000)
      .assistant(copy(STREAMING_SCROLL_OPENING_REPLY))
  )
}

function createHelperDemoChatWithReasoningOpening<
  C extends ReturnType<typeof createChat>,
>(copy: DemoCopy, create: () => C): C {
  return appendStreamingScrollFollowUpTurns(
    copy,
    create()
      .user(copy(STREAMING_SCROLL_OPENING_USER))
      .sleep(1000)
      .assistant(({ writer }) => {
        writer.reasoning(copy(STREAMING_SCROLL_OPENING_REASON))
        writer.sleep(1000)
        writer.text(copy(STREAMING_SCROLL_OPENING_REPLY))
      })
  )
}

/** Ai-sdk helper docs demo: opening turn includes visible reasoning. */
export function createAiSdkHelperDemoChat(copy: DemoCopy) {
  return createHelperDemoChatWithReasoningOpening(copy, createChat)
}

/** TanStack AI helper docs demo — same script, tanstack transport types. */
export function createTanStackHelperDemoChat(copy: DemoCopy) {
  return createHelperDemoChatWithReasoningOpening(copy, createTanStackChat)
}

export function createReasoningDemoChat(copy: DemoCopy) {
  return createChat()
    .user(copy("Why is the checkout deploy so slow?"))
    .assistant(({ writer }) => {
      writer.reasoning(
        copy(
          "The deploy log has three phases. Install takes 38s and next build takes 52s, both normal for this repo.\n\nImage optimization takes 3m 50s. It reruns on every deploy because its cache key includes the commit hash, so the cache never hits."
        ),
        { delayMs: 40 }
      )
      writer.sleep(400)
      writer.text(
        copy(
          "Image optimization is the bottleneck. Key its cache on the lockfile and the image directory instead of the commit hash, and the deploy should take under two minutes."
        )
      )
    })
}

export function createTraceThinkingDemoChat(copy: DemoCopy) {
  return createChat()
    .user(copy("Why is the checkout deploy so slow?"))
    .assistant(({ writer }) => {
      writer.reasoning(
        copy(
          "The build log shows install and compile finish in under a minute. Image optimization takes almost four, and it reruns on every deploy because the cache key includes the commit hash."
        ),
        { delayMs: 60 }
      )
      writer.sleep(400)
      writer.text(
        copy(
          "Image optimization is the bottleneck. Key its cache on the lockfile and the image directory instead of the commit hash."
        )
      )
    })
}

export function createAnimationDemoChat(copy: DemoCopy) {
  return createChat()
    .user(copy("Can user messages pop in like iMessage without breaking anchoring?"))
    .sleep(1000)
    .assistant(
      copy(
        "Yes. Animate the user row with transform and opacity, and let the assistant response stream normally below it.\n\nThat keeps the row measurement predictable while still giving the newly sent bubble a more tactile entrance."
      )
    )
    .user(copy("What makes the animation feel more like iMessage?"))
    .sleep(1000)
    .assistant(
      copy(
        "Use a quick spring from the trailing edge: a little scale, a small upward move, and no layout animation.\n\nThe bubble feels tactile, but the measured row stays predictable, so anchoring and auto-scroll do not have to fight a changing layout."
      )
    )
    .user(copy("Can I switch between presets while testing the same thread?"))
    .sleep(1000)
    .assistant(
      copy(
        "Yes. Keep the conversation in place while you change the preset, then send the next message to compare the new entrance against the same context.\n\nThat makes it easier to judge the difference between a subtle fade, a snappy pop, and a more dramatic 3D tilt without rebuilding the scenario each time."
      )
    )
}

export const CODE_BLOCK_DEBOUNCE_RESPONSE = `Wrap the value in a \`useDebounce\` hook. It returns the latest value once it stops changing for \`delay\` milliseconds.

\`\`\`tsx
export function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = React.useState(value)

  React.useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timeout)
  }, [value, delay])

  return debounced
}
\`\`\`

Pass the debounced value to your fetch instead of the raw input.`

export function createTraceToolCallsDemoChat(copy: DemoCopy) {
  return createChat()
    .user(copy("Which package managers are installed?"))
    .assistant(({ writer }) => {
      writer
        .tool("runCommand", {
          dynamic: true,
          input: { command: "node --version" },
        })
        .sleep(900)
        .output({ stdout: "v24.18.0" })
      writer
        .tool("runCommand", {
          dynamic: true,
          input: { command: "npm --version" },
        })
        .sleep(900)
        .output({ stdout: "11.6.2" })
      writer
        .tool("runCommand", {
          dynamic: true,
          input: { command: "pnpm --version" },
        })
        .sleep(900)
        .error("command not found: pnpm")
      writer.text(copy("Node 24 and npm 11 are installed. pnpm is not."))
    })
}

export function createSourcesDemoChat(copy: DemoCopy) {
  return createChat()
    .user(copy("How do I start an Astro project with pnpm?"))
    .assistant(({ writer }) => {
      writer.text(
        copy(
          "Run pnpm create astro@latest and follow the prompts. It scaffolds the project and installs the dependencies."
        )
      )
      writer.sourceUrl({
        url: "https://docs.astro.build/en/install-and-setup/",
        title: "Install Astro | docs.astro.build",
      })
      writer.sourceUrl({
        url: "https://www.npmjs.com/package/create-astro",
        title: "create-astro | npmjs.com",
      })
      writer.sourceUrl({
        url: "https://docs.astro.build/en/install-and-setup/",
        title: "Install Astro | docs.astro.build",
      })
      writer.sourceUrl({
        url: "https://pnpm.io/cli/create",
        title: "pnpm create | pnpm.io",
      })
    })
}

export function createCodeBlockMarkdownDemoChat(copy: DemoCopy) {
  return createChat()
    .user(copy("How do I debounce a search input in React?"))
    .assistant(({ writer }) => {
      writer.text(copy(CODE_BLOCK_DEBOUNCE_RESPONSE))
    })
}

/** Static tool parts for tool-demo (non-dynamic trace). */
export function createToolDemoChat(copy: DemoCopy) {
  return createChat()
    .user(copy("Which package managers are installed?"))
    .assistant(({ writer }) => {
      writer
        .tool("runCommand", { input: { command: "node --version" } })
        .sleep(900)
        .output({ stdout: "v24.18.0" })
      writer
        .tool("runCommand", { input: { command: "npm --version" } })
        .sleep(900)
        .output({ stdout: "11.6.2" })
      writer
        .tool("runCommand", { input: { command: "pnpm --version" } })
        .sleep(900)
        .error("command not found: pnpm")
      writer.text(copy("Node 24 and npm 11 are installed. pnpm is not."))
    })
}