import { createChat } from "@shadcn/helpers/ai-sdk"
import { createChat as createTanStackChat } from "@shadcn/helpers/tanstack-ai"
import type { UIDataTypes, UIMessage } from "ai"

import { lookupCopy } from "@/lib/i18n/copy-keys"
import { type Locale } from "@/lib/i18n/locales"
import { getMessages, translate } from "@/lib/i18n/messages"

export type DemoCopy = (text: string) => string

export function demoCopyForLocale(locale: Locale): DemoCopy {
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
    .user(
      copy("Can user messages pop in like iMessage without breaking anchoring?")
    )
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

export type ChainOfThoughtMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    searchWeb: {
      input: { query: string }
      output: { results: { title: string; url: string }[] }
    }
    readBuildLog: {
      input: { deployment: string }
      output: { log: string }
    }
    searchCode: {
      input: { query: string }
      output: { files: string[] }
    }
  }
>

export function createChainOfThoughtDemoChat(copy: DemoCopy) {
  return createChat<ChainOfThoughtMessage>()
    .user(copy("Why is the checkout deploy so slow?"))
    .assistant(({ writer }) => {
      writer
        .tool("readBuildLog", { input: { deployment: "dpl_8Kx2" } })
        .sleep(900)
        .output({
          log: "install    41s\ncompile    38s\nimages   3m 52s",
        })
      writer
        .tool("searchWeb", { input: { query: "next.js image cache key" } })
        .sleep(900)
        .output({
          results: [
            {
              title: "Image component | nextjs.org",
              url: "https://nextjs.org/docs/app/api-reference/components/image",
            },
            {
              title: "Build cache | vercel.com",
              url: "https://vercel.com/docs/deployments/troubleshoot-a-build",
            },
          ],
        })
      writer
        .tool("searchCode", { input: { query: "cacheKey" } })
        .sleep(900)
        .output({ files: ["next.config.ts", "scripts/optimize-images.ts"] })
      writer.text(
        copy(
          "Image optimization takes almost four minutes because its cache key includes the commit hash. Key it on the image directory instead."
        )
      )
    })
}

export type ChatDemoMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    runCommand: {
      input: { command: string }
      output: { stdout: string }
    }
  }
>

/** Scripted dark-mode toggle conversation shared by the base/radix/aria chat demos. */
export function createChatDemoChat(copy: DemoCopy) {
  return createChat<ChatDemoMessage>()
    .user(copy("Add a dark mode toggle to the settings page."))
    .sleep(600)
    .assistant(({ writer }) => {
      writer.reasoning(
        copy(
          "I need to know how themes are set up before I add a toggle. If next-themes is already in the layout, the toggle only has to call setTheme."
        )
      )
      writer.sleep(400)
      writer
        .tool("runCommand", { input: { command: "rg -l ThemeProvider app" } })
        .sleep(800)
        .output({ stdout: "app/layout.tsx" })
      writer.sleep(500)
      writer.text(
        copy(`next-themes is already set up in \`app/layout.tsx\`, so the toggle only has to call \`setTheme\`.

**Changes**

- Added \`components/mode-toggle.tsx\` with a Light and Dark option.
- Put \`<ModeToggle />\` next to the Appearance heading in \`app/settings/page.tsx\`.

\`\`\`tsx
const { setTheme } = useTheme()
\`\`\`
`)
      )
    })
    .user(copy("Make it follow the system setting by default."))
    .sleep(600)
    .assistant(({ writer }) => {
      writer.reasoning(
        copy(
          "The default theme lives on the ThemeProvider. I should check what it is set to now."
        )
      )
      writer.sleep(400)
      writer
        .tool("runCommand", {
          input: { command: "rg -n defaultTheme app/layout.tsx" },
        })
        .sleep(800)
        .output({
          stdout: '12:  <ThemeProvider attribute="class" defaultTheme="light">',
        })
      writer.sleep(500)
      writer.text(
        copy(`It was set to \`light\`. I updated the \`ThemeProvider\` in \`app/layout.tsx\`:

\`\`\`tsx
<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
\`\`\`

New visitors now get the theme from their OS. The toggle also has a **System** option, so anyone who picked Light or Dark can switch back.
`)
      )
    })
    .user(copy("Run the build before I ship it."))
    .sleep(600)
    .assistant(({ writer }) => {
      writer
        .tool("runCommand", { input: { command: "pnpm build" } })
        .sleep(1600)
        .output({
          stdout:
            "▲ Next.js 16.0.0\n\n✓ Compiled successfully in 4.2s\n✓ Linting and checking validity of types\n✓ Generating static pages (12/12)",
        })
      writer.sleep(500)
      writer.text(
        copy(`The build passes, so it is ready to ship.

- Compiled in **4.2s**.
- No lint or type errors.
- Generated all **12** static pages.
`)
      )
    })
}

export type CheckpointDemoMessage = UIMessage<
  unknown,
  {
    checkpoint: {
      label: string
    }
  }
>

/** Scripted rename-a-component conversation with a restoreable checkpoint. */
export function createCheckpointDemoChat(copy: DemoCopy) {
  return createChat<CheckpointDemoMessage>()
    .user(copy("Rename the button component to action."))
    .assistant(({ writer }) => {
      writer.text(copy("Renamed Button to Action in components/ui/button.tsx."))
      writer.data({
        type: "data-checkpoint",
        id: "rename",
        data: { label: copy("Button renamed") },
      })
    })
    .user(copy("Update the docs to match."))
    .assistant(({ writer }) => {
      writer.text(copy("Updated the Button page to say Action."))
    })
}

export type ConfirmationDemoMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    runCommand: {
      input: { command: string }
      output: { stdout: string }
    }
  }
>

/** Scripted request-approval conversation used by the confirmation demo. */
export function createConfirmationDemoChat(copy: DemoCopy) {
  return createChat<ConfirmationDemoMessage>()
    .user(copy("Clean up the build folder."))
    .sleep(600)
    .assistant(({ writer }) => {
      writer.reasoning(
        copy(
          "The build output lives in dist. Deleting it cannot be undone, so I should ask before I run the command."
        )
      )
      writer.sleep(400)
      writer.tool("runCommand", {
        input: { command: "rm -rf dist" },
        needsApproval: true,
        output: { stdout: "" },
      })
    })
    .assistant(({ writer, toolCall }) => {
      writer.sleep(600)
      writer.text(
        toolCall?.approved
          ? copy("Removed the dist folder.")
          : copy("Okay, I left the dist folder in place.")
      )
    })
}

export type PlanDemoMessage = UIMessage<
  unknown,
  {
    plan: {
      title: string
      steps: { title: string; status: "done" | "running" | "pending" }[]
    }
  }
>

type PlanDemoPart = Extract<
  PlanDemoMessage["parts"][number],
  { type: "data-plan" }
>

/**
 * Plan demo transcript: a migration plan that updates one step at a time as
 * the assistant works through it.
 */
export function createPlanDemoChat(copy: DemoCopy) {
  const steps = [
    copy("Install @base-ui/react"),
    copy("Replace the Radix imports"),
    copy("Rename asChild to render"),
    copy("Run the type checker"),
  ]

  function planAt(current: number) {
    return {
      title: copy("Plan: migrate to Base UI"),
      steps: steps.map((title, index) => ({
        title,
        status:
          index < current ? "done" : index === current ? "running" : "pending",
      })),
    } satisfies PlanDemoPart["data"]
  }

  return createChat<PlanDemoMessage>()
    .user(copy("Migrate the dialog components to Base UI."))
    .assistant(({ writer }) => {
      steps.forEach((_, index) => {
        writer
          .data({ type: "data-plan", id: "plan", data: planAt(index) })
          .sleep(1200)
      })
      writer.data({ type: "data-plan", id: "plan", data: planAt(steps.length) })
      writer.text(
        copy("Migrated Dialog and AlertDialog. The type checker passes.")
      )
    })
}

export type QueueDemoMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    writeTodos: {
      input: {
        todos: {
          content: string
          status: "pending" | "in_progress" | "completed"
        }[]
      }
      output: string
    }
  }
>

type QueueDemoTodo = Extract<
  QueueDemoMessage["parts"][number],
  { type: "tool-writeTodos"; state: "input-available" }
>["input"]["todos"][number]

/** Scripted dark-mode task queue; todo titles are localized when the chat is built. */
export function createQueueDemoChat(copy: DemoCopy) {
  const todos = [
    copy("Add a dark variant to the theme tokens"),
    copy("Read the theme from a cookie"),
    copy("Add a toggle to the settings page"),
    copy("Check contrast on the charts"),
  ]

  function todosAt(current: number) {
    return todos.map(
      (content, index) =>
        ({
          content,
          status:
            index < current
              ? "completed"
              : index === current
                ? "in_progress"
                : "pending",
        }) satisfies QueueDemoTodo
    )
  }

  return createChat<QueueDemoMessage>()
    .user(copy("Add dark mode to the settings page."))
    .assistant(({ writer }) => {
      todos.forEach((_, index) => {
        writer
          .tool("writeTodos", { input: { todos: todosAt(index) } })
          .output(copy("Updated the todo list."))
        writer.sleep(1400)
      })
      writer
        .tool("writeTodos", { input: { todos: todosAt(todos.length) } })
        .output(copy("Updated the todo list."))
      writer.text(
        copy("Dark mode is in. The toggle is under Settings, Appearance.")
      )
    })
}

/**
 * Message type shared by the stack-trace demo family (base / radix / aria).
 * Kept here so the three demos can derive their `ToolPart` union from one
 * source.
 */
export type StackTraceDemoMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    runCommand: {
      input: { command: string }
      output: { stdout: string }
    }
  }
>

/** Code data: assertion error text and stack frames stay untranslated. */
const STACK_TRACE_DEMO_STACK = `TypeError: Cannot read properties of undefined (reading 'email')
    at seedUsers (prisma/seed.ts:27:34)
    at main (prisma/seed.ts:51:9)
    at Module._compile (node:internal/modules/cjs/loader:1554:14)
    at Object.transformer (node_modules/tsx/dist/register.cjs:3:1104)
    at Module.load (node:internal/modules/cjs/loader:1289:32)
    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)`

export function createStackTraceDemoChat(copy: DemoCopy) {
  return createChat<StackTraceDemoMessage>()
    .user(copy("Reset the database and seed it."))
    .assistant(({ writer }) => {
      writer
        .tool("runCommand", {
          input: { command: "pnpm prisma migrate reset --skip-seed" },
        })
        .sleep(900)
        .output({
          stdout: `Database reset successful

The following migrations have been applied:

migrations/
  └─ 20260912_init/
  └─ 20260920_add_profiles/`,
        })
      writer
        .tool("runCommand", { input: { command: "pnpm prisma db seed" } })
        .sleep(1200)
        .error(STACK_TRACE_DEMO_STACK)
      writer.text(
        copy(
          "The migrations ran, but the seed failed in seedUsers. One fixture has no profile, so profile.email is undefined."
        )
      )
    })
}

/** Nested message emitted by the research subagent tool. */
export type SubagentDemoReport = UIMessage<
  unknown,
  UIDataTypes,
  {
    runCommand: {
      input: { command: string }
      output: { stdout: string }
    }
  }
>

type SubagentDemoPart = SubagentDemoReport["parts"][number]

/** Transcript message for the subagent demo: one researchAgent tool call. */
export type SubagentDemoMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    researchAgent: {
      input: { task: string }
      output: SubagentDemoReport
    }
  }
>

const SUBAGENT_DEMO_STEPS = [
  {
    command: "grep -rn cacheKey scripts",
    stdout:
      "scripts/optimize-images.ts:14:  const cacheKey = process.env.COMMIT_SHA",
  },
  {
    command: "sed -n 13,15p scripts/optimize-images.ts",
    stdout:
      'const cacheDir = ".next/cache/images"\nconst cacheKey = process.env.COMMIT_SHA\nconst cached = await restoreCache(cacheDir, cacheKey)',
  },
  {
    command: "ls public/images | wc -l",
    stdout: "1240",
  },
]

function getSubagentDemoMessage(
  done: number,
  report?: string
): SubagentDemoReport {
  const parts = SUBAGENT_DEMO_STEPS.slice(0, done).map(
    (step, index): SubagentDemoPart => ({
      type: "tool-runCommand",
      toolCallId: `step-${index}`,
      state: "output-available",
      input: { command: step.command },
      output: { stdout: step.stdout },
    })
  )

  if (done < SUBAGENT_DEMO_STEPS.length) {
    parts.push({
      type: "tool-runCommand",
      toolCallId: `step-${done}`,
      state: "input-available",
      input: { command: SUBAGENT_DEMO_STEPS[done].command },
    })
  }

  if (report) {
    parts.push({ type: "text", text: report })
  }

  return { id: "research-agent", role: "assistant", parts }
}

/** Scripted research-subagent conversation shared by the subagent demo variants. */
export function createSubagentDemoChat(copy: DemoCopy) {
  return createChat<SubagentDemoMessage>()
    .user(copy("Why does image optimization rerun on every deploy?"))
    .assistant(({ writer }) => {
      const subagent = writer
        .tool("researchAgent", {
          input: {
            task: copy(
              "Find out why image optimization reruns on every deploy."
            ),
          },
        })
        .sleep(600)
      SUBAGENT_DEMO_STEPS.forEach((_, index) => {
        subagent
          .output(getSubagentDemoMessage(index), { preliminary: true })
          .sleep(1000)
      })
      subagent
        .output(
          getSubagentDemoMessage(
            SUBAGENT_DEMO_STEPS.length,
            copy(
              "The cache is keyed on the commit SHA, so every deploy misses it and optimizes all 1,240 images again."
            )
          )
        )
        .sleep(400)
      writer.text(
        copy(
          "Image optimization reruns because its cache is keyed on the commit SHA, which changes on every deploy. Key the cache on a hash of public/images instead, and unchanged images will be skipped."
        )
      )
    })
}

export type TaskDemoMessage = UIMessage<
  unknown,
  {
    task: {
      title: string
      steps: { title: string; status: "done" | "running" | "error" }[]
    }
  }
>

type TaskPart = Extract<TaskDemoMessage["parts"][number], { type: "data-task" }>

const TASKS = [
  {
    id: "find",
    title: ["Finding the project files", "Found the project files"],
    steps: [
      ["Searching for generateMetadata", "Searched for generateMetadata"],
      ["Reading app/layout.tsx", "Read app/layout.tsx"],
      ["Reading app/page.tsx", "Read app/page.tsx"],
    ],
  },
  {
    id: "update",
    title: ["Updating the page metadata", "Updated the page metadata"],
    steps: [
      ["Editing app/layout.tsx", "Edited app/layout.tsx"],
      ["Editing app/page.tsx", "Edited app/page.tsx"],
    ],
  },
]

function taskAt(task: (typeof TASKS)[number], done: number, copy: DemoCopy) {
  return {
    title: copy(task.title[done < task.steps.length ? 0 : 1]),
    steps: task.steps.slice(0, done + 1).map(([running, finished], index) => ({
      title: copy(index < done ? finished : running),
      status: index < done ? "done" : "running",
    })),
  } satisfies TaskPart["data"]
}

/** Scripted Open Graph metadata task with streaming task/step data parts. */
export function createTaskDemoChat(copy: DemoCopy) {
  return createChat<TaskDemoMessage>()
    .user(copy("Add Open Graph metadata to the home page."))
    .assistant(({ writer }) => {
      TASKS.forEach((task) => {
        for (let done = 0; done <= task.steps.length; done++) {
          writer
            .data({
              type: "data-task",
              id: task.id,
              data: taskAt(task, done, copy),
            })
            .sleep(900)
        }
      })
      writer.text(
        copy(
          "Added Open Graph defaults to app/layout.tsx and a title, description and image for the home page in app/page.tsx."
        )
      )
    })
}

export type TerminalDemoMessage = UIMessage<
  unknown,
  {
    terminal: { output: string }
  },
  {
    runCommand: {
      input: { command: string }
      output: { exitCode: number }
    }
  }
>

const COMMANDS = [
  {
    id: "lint",
    command: "pnpm lint",
    output: ["> acme-chat@0.1.0 lint", "> eslint ."],
  },
  {
    id: "test",
    command: "pnpm test",
    output: [
      "> acme-chat@0.1.0 test",
      "> vitest run",
      "",
      " ✓ lib/ai.test.ts (6 tests) 41ms",
      " ✓ components/chat.test.tsx (9 tests) 212ms",
      "",
      " Test Files  2 passed (2)",
      "      Tests  15 passed (15)",
    ],
  },
  {
    id: "build",
    command: "pnpm build",
    output: [
      "> acme-chat@0.1.0 build",
      "> next build",
      "",
      "   ▲ Next.js 16.3.0",
      "   Creating an optimized production build ...",
      " ✓ Compiled successfully in 4.2s",
      " ✓ Generating static pages (12/12)",
      "",
      "Route (app)                Size  First Load JS",
      "┌ ○ /                     1.9 kB       112 kB",
      "└ ƒ /api/chat              141 B       102 kB",
    ],
  },
]

/** Scripted terminal transcript shared by the base / radix / aria terminal demos. */
export function createTerminalDemoChat(copy: DemoCopy) {
  return createChat<TerminalDemoMessage>()
    .user(copy("Run the checks, then build the app."))
    .assistant(({ writer }) => {
      for (const { id, command, output } of COMMANDS) {
        const tool = writer.tool("runCommand", {
          toolCallId: id,
          input: { command },
        })

        // The tool streams its output as a data part with the tool call's id.
        output.forEach((_, index) => {
          writer
            .data({
              type: "data-terminal",
              id,
              data: { output: output.slice(0, index + 1).join("\n") },
            })
            .sleep(200)
        })

        tool.output({ exitCode: 0 })
      }

      writer.text(
        copy("Lint and tests pass, and the build compiled both routes.")
      )
    })
}

export type TestResultsDemoTest = {
  name: string
  status: "passed" | "failed" | "skipped"
  error?: string
}

export type TestResultsDemoMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    runTests: {
      input: { command: string }
      output: { suites: { name: string; tests: TestResultsDemoTest[] }[] }
    }
  }
>

/** Scripted checkout test-run transcript shared by the base / radix / aria test-results demos. */
export function createTestResultsDemoChat(copy: DemoCopy) {
  return createChat<TestResultsDemoMessage>()
    .user(copy("Run the checkout tests."))
    .assistant(({ writer }) => {
      writer
        .tool("runTests", { input: { command: "pnpm test checkout" } })
        .sleep(1500)
        .output({
          suites: [
            {
              name: "cart.test.ts",
              tests: [
                { name: copy("adds an item"), status: "passed" },
                { name: copy("removes an item"), status: "passed" },
                { name: copy("applies a discount code"), status: "passed" },
              ],
            },
            {
              name: "payment.test.ts",
              tests: [
                { name: copy("charges the saved card"), status: "passed" },
                {
                  name: copy("retries a declined card"),
                  status: "failed",
                  error: `Expected 2 charge attempts, received 1

  at Object.<anonymous> (src/payment.test.ts:58:22)`,
                },
              ],
            },
          ],
        })
      writer.text(
        copy(
          "One test failed. The payment client does not retry a declined card, so the second charge attempt never happens."
        )
      )
    })
}

export type ToolApprovalDemoMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    runCommand: {
      input: { command: string }
      output: { stdout: string }
    }
  }
>

/** Scripted tool-approval conversation used by the tool-approval demo. */
export function createToolApprovalDemoChat(copy: DemoCopy) {
  return createChat<ToolApprovalDemoMessage>()
    .user(copy("Clean up the build folder."))
    .sleep(600)
    .assistant(({ writer }) => {
      writer.reasoning(
        copy(
          "The build output lives in dist. Deleting it cannot be undone, so I should ask before I run the command."
        )
      )
      writer.sleep(400)
      writer.tool("runCommand", {
        input: { command: "rm -rf dist" },
        needsApproval: true,
        output: { stdout: "" },
      })
    })
    .assistant(({ writer, toolCall }) => {
      writer.sleep(600)
      writer.text(
        toolCall?.approved
          ? copy("Removed the dist folder.")
          : copy("Okay, I left the dist folder in place.")
      )
    })
}

export type ToolSheetDemoMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    readFile: {
      input: { path: string }
      output: { path: string; content: string }
    }
  }
>

const PACKAGE_JSON = `{
  "name": "acme-chat",
  "private": true,
  "dependencies": {
    "@ai-sdk/react": "^4.0.0",
    "ai": "^7.0.0",
    "next": "^16.3.0"
  }
}`

/** Scripted readFile conversation shown in the tool-sheet demos (base / radix / aria). */
export function createToolSheetDemoChat(copy: DemoCopy) {
  return createChat<ToolSheetDemoMessage>()
    .user(copy("Which AI SDK version does this app use?"))
    .assistant(({ writer }) => {
      writer
        .tool("readFile", { input: { path: "package.json" } })
        .sleep(900)
        .output({ path: "package.json", content: PACKAGE_JSON })
      writer.text(copy("It uses ai 7 with @ai-sdk/react 4."))
    })
}

export type TraceDemoMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    runCommand: {
      input: { command: string }
      output: { stdout: string }
    }
  }
>

/** Scripted pnpm CI trace conversation shared by the base/radix/aria trace demos. */
export function createTraceDemoChat(copy: DemoCopy) {
  return createChat<TraceDemoMessage>()
    .user(copy("Why does pnpm install fail in CI?"))
    .assistant(({ writer }) => {
      writer.reasoning(
        copy(
          "CI installs with a frozen lockfile, so the install stops when package.json and pnpm-lock.yaml disagree. I should check what the last commit changed, then reproduce the install."
        ),
        { delayMs: 40 }
      )
      writer
        .tool("runCommand", { input: { command: "pnpm --version" } })
        .sleep(700)
        .output({ stdout: "10.18.0" })
      writer
        .tool("runCommand", {
          input: {
            command: "git diff --stat HEAD~1 -- package.json pnpm-lock.yaml",
          },
        })
        .sleep(900)
        .output({
          stdout:
            " package.json | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)",
        })
      writer
        .tool("runCommand", {
          input: { command: "pnpm install --frozen-lockfile" },
        })
        .sleep(1200)
        .error(
          'ERR_PNPM_OUTDATED_LOCKFILE  Cannot install with "frozen-lockfile" because pnpm-lock.yaml is not up to date with package.json'
        )
      writer.sourceUrl({
        url: "https://pnpm.io/cli/install#--frozen-lockfile",
        title: "pnpm install | pnpm.io",
      })
      writer.sourceUrl({
        url: "https://pnpm.io/continuous-integration",
        title: copy("Continuous Integration | pnpm.io"),
      })
      writer.sleep(1000)
      writer.text(
        copy(
          "The last commit bumped a version in package.json without updating pnpm-lock.yaml, so the frozen install fails. Run pnpm install locally and commit the lockfile."
        )
      )
    })
}
