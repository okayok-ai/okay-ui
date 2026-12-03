import { DOCS_HTML } from "./docs"

/** 排版预览在中文下使用的样例。代码块保持原文，方便对照排版。 */
export const CHAT_QUESTION_ZH =
  "我的 Next.js 开发服务器启动特别慢。怎么找出到底慢在哪？"

export const CHAT_HTML_ZH = `
<p>Next.js 开发服务器启动慢，几乎总是这三件事之一：模块太多、启动时配置太重，或者慢的根本不是编译器。可以这样快速缩小范围。</p>
<h3>1. 先量一个基线</h3>
<p>打开性能分析再启动，记下它打印的两个数字：</p>
<pre><code>NEXT_TURBOPACK_TRACING=1 next dev</code></pre>
<ul>
<li><strong>启动时间</strong>：出现 “Ready” 之前的全部耗时。包括加载配置、环境变量和插件。</li>
<li><strong>首次编译</strong>：打开某个路由之后的时间。模块图的体积在这里。</li>
</ul>
<h3>2. 查常见原因</h3>
<table>
<thead>
<tr><th>现象</th><th>可能原因</th></tr>
</thead>
<tbody>
<tr><td>“Ready” 之前就慢</td><td><code>next.config</code> 太重、配置里有同步 I/O、<code>.env</code> 级联太大</td></tr>
<tr><td>第一页慢</td><td>桶文件把整份图标库或组件库都拉进来了</td></tr>
<tr><td>每次保存都慢</td><td>类型检查或 lint 跑在开发循环里</td></tr>
</tbody>
</table>
<p>桶文件是最典型的情况。一次 <code>import { Check } from "lucide-react"</code> 如果经过桶文件，可能把成千上万个模块拉进依赖图。可以这样修：</p>
<pre><code>// next.config.ts
const nextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react", "@acme/ui"],
  },
}</code></pre>
<h3>3. 测量，不要猜</h3>
<p>如果上面都看不出来，生成一份追踪，看实际的时间段：</p>
<pre><code>next dev
# reproduce the slow start, then:
next internal trace .next/trace</code></pre>
<blockquote><p>先和同一台机器上全新的 <code>create-next-app</code> 比。如果那个也慢，问题在机器或杀毒软件扫描 <code>node_modules</code>，不在你的应用。</p></blockquote>
<p>可以把追踪输出的前几行贴过来，我能指出具体是哪一段在吃时间。</p>
`

export const ARTICLE_HTML_ZH = `
<h1>活字印刷博物馆的一个早晨</h1>
<p>你先注意到的是气味：机油、纸屑，还有一百年也没干透的油墨。然后是声音。还在运转的印刷作坊并不安静。Greer 街这家博物馆留着三台印刷机继续工作，讲解员在我进门一分钟内就说：<em>安静的印刷机只是家具</em>。</p>
<p>我来是因为自己写的软件是在屏幕上排文字，而且开始怀疑：我这份工作里真正难的部分，一百年前那些用钢制工具、没有撤销键的人已经解决了。四小时后我离开，袖子上有墨，笔记本里写满了被证实的想法。</p>
<figure>
  <img class="grayscale dark:brightness-50" src="https://images.unsplash.com/photo-1629968417841-d87296c4205b?q=80&amp;w=1200&amp;h=675&amp;fit=crop" alt="用旧了的粗糙表面。" width="1200" height="675">
  <figcaption>还没变成语言的油墨。</figcaption>
</figure>
<h2>排字间</h2>
<p>铅字放在浅浅的木抽屉里，这些抽屉叫字盘。字盘的布局本身就是界面设计：最常用的字母离手最近，格子也最大。没有人按字母表排。这个安排按出现频率定下来，争论了一代人，然后就再也没改过。我交付过的每个好默认值，差不多都是这个故事。</p>
<p>熟练的排字工人一小时大约排两千个字符，一只眼睛读稿，另一只确认每一次取字。讲解员 <strong>Ruth Okafor</strong> 是退休排字工，示范时一次也没低头。我问要学多久，她说：“手要一年。知道一行哪里错了，要十年。”</p>
<blockquote>
  <p>这间屋子里每一 em 的空白都是实物。你想让两行之间多一点空气，就去拿铅条，再把它拿回来。这会让你对间距的看法非常老实。</p>
</blockquote>
<p>这句话把我脑子里的东西重新摆了一下。印刷工嵌在行与行之间的铅条，就是我们今天还说 <a href="#">leading</a>（行距）的原因。在我的屏幕上，间距是一个敲一下就能改的数字，所以我改得很随意。Ruth 的作坊正好有四种宽度的铅条，整个行业都认这四种，一百年的书照样排得很漂亮。限制不是手艺的障碍。限制就是手艺。</p>
<h2>金属知道的事</h2>
<figure>
  <img class="grayscale dark:brightness-50" src="https://images.unsplash.com/photo-1637325258040-d2f09636ecf6?q=80&amp;w=900&amp;h=1200&amp;fit=crop" alt="再生纸的近景。" width="900" height="1200">
  <figcaption>空白是材料。</figcaption>
</figure>
<p>金属坚持的三件事，屏幕让我们忘了：</p>
<ul>
  <li><strong>空白是材料。</strong>词间距、行距和页边都是有宽度的物体。没有“自动”。每一处都是有人选定的。</li>
  <li><strong>层级很贵。</strong>换字号意味着走到另一个字盘。印刷工先用字重和空白做强调，因为改字号成本最高，他们的页面也因此更好读。</li>
  <li><strong>付印之前，这一页已经完成。</strong>锁紧的版框要么撑得住，要么撑不住。这种收束感，没有任何一次部署给过我。</li>
</ul>
<p>这不全是怀旧。那些限制是真实成本，数字字体把它们拿掉是对的。但拿掉之后还有第二层效果：当什么都不贵，就没有东西逼你做决定，没被逼出来的决定会漂。印刷工的默认值活下来，是因为改它们要花力气。我们的默认值只能靠纪律活着，而纪律是更弱的材料。</p>
<hr>
<h2>现场笔记</h2>
<p>我按写下的顺序记下这些实用的事：</p>
<ol>
  <li>Ruth 只在短于字母表的行上用密排（不加行距）。更长的行都要透气。我们的行长规则和这一致，我高兴得有点过头。</li>
  <li>作坊的“社内风格”写在一张索引卡上，贴在柜门内侧。四种铅条、两套字体、三种字号。一整套设计系统，可以一件件数完。</li>
  <li>学徒先学还字，再学排字。你是通过把东西放回去来学会一套系统的。</li>
</ol>
<p>博物馆每个月第一个星期六开放工作室，你开口的话，他们会让你排自己的名字。我排出来是歪的。Ruth 看了一会儿，说这是新手常犯的错：我挑字母挑得太仔细，忘了检查空白。这件事我想了整整一周。</p>
<p><em>Greer Street Press Museum 周四到周日开放。去的话带件外套，排字间为了金属要保持低温。</em></p>
`

export const CHANGELOG_HTML_ZH = `
<h1>更新日志</h1>
<h2>v2.4.0</h2>
<p><em>June 18, 2026</em></p>
<ul>
  <li><strong>新增：</strong><code>store.batch(fn)</code> 把多次写入收成一次通知。监听者只看到最终状态。</li>
  <li><strong>新增：</strong>开发工具追踪可以设置 <code>name</code>。匿名 store 现在显示为 <code>store#3</code>，不再是 <code>undefined</code>。</li>
  <li><strong>变更：</strong>选择器按订阅者记忆，宽 store 上的重渲染大约少了一半。</li>
  <li><strong>修复：</strong>在通知过程中订阅，不会再漏掉下一次更新。</li>
  <li><strong>修复：</strong>首次 <code>useStore</code> 读取会尊重 <code>equals</code>，和文档一致。</li>
</ul>
<h3>破坏性变更</h3>
<p>已弃用的 <code>store.update()</code> 别名被移除。请改成 <code>store.set()</code>，签名相同：</p>
<pre><code>- store.update((s) =&gt; ({ count: s.count + 1 }))
+ store.set((s) =&gt; ({ count: s.count + 1 }))</code></pre>
<h2>v2.3.1</h2>
<p><em>May 30, 2026</em></p>
<ul>
  <li><strong>修复：</strong>同一个 tick 里两次同步写入，在 React 并发渲染下可能按相反顺序通知。</li>
  <li><strong>文档：</strong>写明 store 必须提到组件外面，并加了 lint 规则来抓住这种情况。</li>
</ul>
<h2>v2.3.0</h2>
<p><em>May 12, 2026</em></p>
<ul>
  <li><strong>新增：</strong>支持 React Native。<code>useStore</code> 不再碰 <code>window</code>。</li>
  <li><strong>弃用：</strong><code>store.update()</code>，将在 v2.4.0 移除。控制台警告会链到迁移说明。</li>
  <li><strong>性能：</strong>订阅记账从数组改成 Set，取消订阅现在是 O(1)。</li>
</ul>
`

export const NOTES_HTML_ZH = `
<h1>平台同步：第 27 周</h1>
<p><em>July 3, 2026 · 25 分钟 · 有录音</em></p>
<h2>决定</h2>
<ul>
  <li>周二把流式接口放在功能开关后面发布；全面放开要等 p95 延迟连续 48 小时低于 800ms。</li>
  <li>动态信息流改用游标分页。偏移分页只留在管理表格，最多到第 500 页。</li>
  <li>队列迁移推迟到第三季度。没有人能说出它能修好的现有故障。</li>
</ul>
<h2>行动项</h2>
<ul class="contains-task-list">
  <li class="task-list-item"><input type="checkbox" checked disabled> <strong>Mia：</strong>流式接口的开关配置和紧急关闭</li>
  <li class="task-list-item"><input type="checkbox" disabled> <strong>Devon：</strong>延迟看板，上面画出 800ms 那条线</li>
  <li class="task-list-item"><input type="checkbox" disabled> <strong>Sam：</strong>写游标编码的 RFC，最多一页</li>
  <li class="task-list-item"><input type="checkbox" disabled> <strong>Priya：</strong>周五前收掉三篇过期的运维手册</li>
</ul>
<h2>讨论</h2>
<ul>
  <li>流式发布
    <ul>
      <li>断开后的重试仍由客户端自己决定；服务端会发 <code>retry-after</code>，但没人读。</li>
      <li>一致意见：SDK 应该遵守它，自己手写 fetch 的应用自行负责。
        <ul>
          <li>Devon 愿意在 SDK 更新日志里把它标成“行为变化”。</li>
        </ul>
      </li>
    </ul>
  </li>
  <li>值班负担
    <ul>
      <li>告警去重之后，页面量下降了 40%。剩下的告警里有两条已知吵闹，而且没有负责人。</li>
      <li>两条都由 Priya 接手；如果每条不能在一小时内修好，就删掉。</li>
    </ul>
  </li>
</ul>
<blockquote>
  <p>“一条告警响了十二次、处理了零次，它就不是告警，是屏保。”</p>
</blockquote>
`

export const DOCS_HTML_ZH = DOCS_HTML
  .replace("<h1>Building a Streaming Chatbot</h1>", "<h1>做一个流式聊天机器人</h1>")
  .replace(
    "The <code>useChat</code> hook makes it effortless to create a conversational user interface for your chatbot application. It enables the streaming of chat messages from your AI provider, manages the chat state, and updates the UI automatically as new messages arrive.",
    "<code>useChat</code> 让聊天应用的对话界面很容易做。它会把模型服务的消息流出来，管好聊天状态，并在新消息到达时自动更新界面。"
  )
  .replace(
    "To summarize, the <code>useChat</code> hook provides the following features:",
    "概括来说，<code>useChat</code> 提供这些能力："
  )
  .replace(
    "<strong>Message Streaming</strong>: All the messages from the AI provider are streamed to the chat UI in real-time.",
    "<strong>消息流</strong>：模型服务的消息会实时流到聊天界面。"
  )
  .replace(
    "<strong>Managed States</strong>: The hook manages the states for input, messages, status, error and more for you.",
    "<strong>托管状态</strong>：输入、消息、状态、错误等都由这个 hook 管。"
  )
  .replace(
    "<strong>Seamless Integration</strong>: Easily integrate your chat AI into any design or layout with minimal effort.",
    "<strong>容易接入</strong>：花很少的力气，就能把聊天接进任何版式。"
  )
  .replace(
    'In this guide, you will learn how to use the <code>useChat</code> hook to create a chatbot application with real-time message streaming. Check out our <a href="/docs/ai-sdk-ui/chatbot-tool-usage">chatbot with tools guide</a> to learn how to use tools in your chatbot.',
    '这篇指南讲怎么用 <code>useChat</code> 做带实时消息流的聊天应用。工具用法见 <a href="/docs/ai-sdk-ui/chatbot-tool-usage">带工具的聊天机器人</a>。'
  )
  .replace("<h2>Example</h2>", "<h2>示例</h2>")
  .replace("<p>The request flow works like this:</p>", "<p>请求是这样走的：</p>")
  .replace(
    "The user submits a message and <code>sendMessage</code> posts it to your API route.",
    "用户提交一条消息，<code>sendMessage</code> 把它发到你的接口。"
  )
  .replace(
    "Your route calls the provider and returns a UI message stream.",
    "你的接口调用模型服务，并返回界面消息流。"
  )
  .replace(
    "The hook appends chunks to the last message as they arrive, re-rendering as it goes.",
    "数据块到达时，hook 会追加到最后一条消息上，并一边追加一边重绘。"
  )
  .replace(
    "The UI messages have a new <code>parts</code> property that contains the message parts. We recommend rendering the messages using the <code>parts</code> property instead of the <code>content</code> property. The parts property supports different message types, including text, tool invocation, and tool result, and allows for more flexible and complex chat UIs.",
    "界面消息有了新的 <code>parts</code> 属性，里面是消息片段。建议用 <code>parts</code> 而不是 <code>content</code> 来渲染。它支持文本、工具调用和工具结果等类型，界面可以更灵活。"
  )
  .replace(
    "In the <code>Page</code> component, the <code>useChat</code> hook will request to your AI provider endpoint whenever the user sends a message using <code>sendMessage</code>. The messages are then streamed back in real-time and displayed in the chat UI.",
    "在 <code>Page</code> 组件里，用户通过 <code>sendMessage</code> 发消息时，<code>useChat</code> 会请求你的模型接口。消息再实时流回来，显示在聊天界面上。"
  )
  .replace("<h2>Customized UI</h2>", "<h2>自定义界面</h2>")
  .replace(
    "<code>useChat</code> also provides ways to manage the chat message states via code, show status, and update messages without being triggered by user interactions.",
    "<code>useChat</code> 也可以用代码管理消息状态、显示状态，并在没有用户操作时更新消息。"
  )
  .replace("<h3>Status</h3>", "<h3>状态</h3>")
  .replace(
    "The <code>useChat</code> hook returns a <code>status</code>. It has the following possible values:",
    "<code>useChat</code> 会返回 <code>status</code>。可能的值是："
  )
  .replace(
    "<code>submitted</code>: The message has been sent to the API and we're awaiting the start of the response stream.",
    "<code>submitted</code>：消息已发给接口，正在等响应流开始。"
  )
  .replace(
    "<code>streaming</code>: The response is actively streaming in from the API, receiving chunks of data.",
    "<code>streaming</code>：响应正在从接口流入，持续收到数据块。"
  )
  .replace(
    "<code>ready</code>: The full response has been received and processed; a new user message can be submitted.",
    "<code>ready</code>：完整响应已经收到并处理完，可以再发一条用户消息。"
  )
  .replace(
    "<code>error</code>: An error occurred during the API request, preventing successful completion.",
    "<code>error</code>：请求出错，没能完成。"
  )
  .replace("<h3>Error State</h3>", "<h3>错误状态</h3>")
  .replace(
    "Similarly, the <code>error</code> state reflects the error object thrown during the fetch request. It can be used to display an error message, disable the submit button, or show a retry button:",
    "同样，<code>error</code> 是请求过程中抛出的错误对象。可以用它显示错误、禁用提交，或给出重试按钮："
  )
  .replace(
    'We recommend showing a generic error message to the user, such as "Something went wrong." This is a good practice to avoid leaking information from the server.',
    "建议给用户看一句笼统的错误，比如“出了点问题”。这样不会把服务端的信息漏出去。"
  )
  .replace("<h3>Cancellation and regeneration</h3>", "<h3>取消与重新生成</h3>")
  .replace(
    "It's also a common use case to abort the response message while it's still streaming back from the AI provider. You can do this by calling the <code>stop</code> function returned by the <code>useChat</code> hook.",
    "响应还在从模型服务往回流时把它停掉，也很常见。调用 <code>useChat</code> 返回的 <code>stop</code> 即可。"
  )
  .replace("<h2>API reference</h2>", "<h2>接口参考</h2>")
  .replace("<h3>useChat(options)</h3>", "<h3>useChat(options)</h3>")
  .replace(
    "Creates a chat helper. All options are optional; the defaults talk to <code>/api/chat</code> and render at native stream speed.",
    "创建一个聊天辅助。选项都可省略；默认会请求 <code>/api/chat</code>，并按流的原始速度渲染。"
  )
  .replace("<th>Prop</th><th>Type</th><th>Description</th>", "<th>属性</th><th>类型</th><th>说明</th>")
  .replace("How messages reach your API route", "消息如何到达你的接口")
  .replace("Initial messages to seed the conversation", "用来铺垫对话的初始消息")
  .replace("Runs when the assistant response completes", "助手回复完成时运行")
  .replace("Runs when the fetch request fails", "请求失败时运行")
  .replace("Milliseconds between UI updates while streaming", "流式过程中两次界面更新的间隔，单位毫秒")
  .replace("<h2>Event Callbacks</h2>", "<h2>事件回调</h2>")
  .replace(
    "<code>useChat</code> provides optional event callbacks that you can use to handle different stages of the chatbot lifecycle:",
    "<code>useChat</code> 提供可选的事件回调，用来处理聊天生命周期的不同阶段："
  )
  .replace(
    "<code>onFinish</code>: Called when the assistant response is completed. The event includes the response message, all messages, and flags for abort, disconnect, and errors.",
    "<code>onFinish</code>：助手回复完成时调用。事件里有这条回复、全部消息，以及中止、断开和错误标记。"
  )
  .replace(
    "<code>onError</code>: Called when an error occurs during the fetch request.",
    "<code>onError</code>：请求出错时调用。"
  )
  .replace(
    "<code>onData</code>: Called whenever a data part is received.",
    "<code>onData</code>：每收到一个数据片段就调用。"
  )
  .replace(
    "These callbacks can be used to trigger additional actions, such as logging, analytics, or custom UI updates.",
    "这些回调可以用来做额外的事，比如记录、统计，或自定义界面更新。"
  )
  .replace("<h2>Math</h2>", "<h2>数学</h2>")
  .replace(
    "Display math sits in the flow rhythm and scrolls when it runs long. Inline math like ",
    "块级公式跟着段落节奏走，太长时在自己的区域里滚动。行内公式比如 "
  )
  .replace(
    " rides the line without stretching it.",
    " 贴着这一行走，不会把行撑高。"
  )
  .replace("<h3>Display</h3>", "<h3>块级</h3>")
  .replace("<p>The quadratic formula, as a block:</p>", "<p>一元二次方程求根公式，作为一块：</p>")
  .replace(
    "Prose continues after the block at the normal distance, so equations read as part of the argument, not decoration.",
    "公式块后面的正文仍按正常间距接上，所以公式是论述的一部分，不是装饰。"
  )
  .replace("<h3>Overflow</h3>", "<h3>溢出</h3>")
  .replace(
    "A long expansion scrolls inside its own box instead of breaking the column:",
    "很长的展开式在自己的盒子里滚动，不会把栏撑破："
  )

export const FIXTURES_ZH = {
  docs: DOCS_HTML_ZH,
  chat: CHAT_HTML_ZH,
  article: ARTICLE_HTML_ZH,
  changelog: CHANGELOG_HTML_ZH,
  notes: NOTES_HTML_ZH,
} as const
