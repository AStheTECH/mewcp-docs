import type { ZudokuConfig } from "zudoku";
import { Head } from "zudoku/components";
import { Home } from "./src/Home";

const SITE_URL = "https://docs.mewcp.com";
const SOCIAL_IMAGE = `${SITE_URL}/og-image.png`;
const ORG_LOGO = `${SITE_URL}/favicon.png`;

const config: ZudokuConfig = {
  canonicalUrlOrigin: SITE_URL,
  slots: {
    "layout-after-head": ({ location }: { location: { pathname: string } }) => (
      <Head>
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="MewCP Docs" />
        <meta property="og:url" content={`${SITE_URL}${location.pathname}`} />
        <meta property="og:image" content={SOCIAL_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@mewcp_ai" />
        <meta name="twitter:image" content={SOCIAL_IMAGE} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "MewCP",
            url: SITE_URL,
            logo: ORG_LOGO,
            sameAs: ["https://github.com/AStheTECH", "https://x.com/mewcp_ai"],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "MewCP Docs",
            url: SITE_URL,
          })}
        </script>
      </Head>
    ),
  },
  site: {
    footer: {
      position: "center",
      columns: [
        {
          title: "Have a question?",
          links: [
            {
              label:
                "✉ Contact us - our dev team will reach out as soon as possible",
              href: "mailto:contact@mewcp.com",
            },
          ],
        },
      ],
      social: [
        { icon: "github", href: "https://github.com/AStheTECH" },
        { icon: "x", href: "https://x.com/mewcp_ai" },
        // { icon: "reddit", href: "https://www.reddit.com/user/mewcpai/" },
      ],
      copyright: `© ${new Date().getFullYear()} MewCP. All rights reserved.`,
    },
    title: "MewCP Docs",
    logo: {
      src: {
        light:
          "https://res.cloudinary.com/da3kyd9r4/image/upload/f_auto,q_auto/v1774472375/MewCP_stbj4u.svg",
        dark: "https://res.cloudinary.com/da3kyd9r4/image/upload/f_auto,q_auto/v1785945274/mewcp-logo-o_daomec.svg",
      },
      alt: "MewCP",
      width: "66px",
      href: "https://docs.mewcp.com/",
    },
  },
  theme: {
    light: {
      background: "oklch(100% 0 none)",
      foreground: "oklch(14.7% 0.004 49.3)",
      card: "oklch(100% 0 none)",
      cardForeground: "oklch(14.7% 0.004 49.3)",
      popover: "oklch(100% 0 none)",
      popoverForeground: "oklch(14.7% 0.004 49.3)",
      primary: "oklch(65.3% 0.151 60.2)",
      primaryForeground: "oklch(98.5% 0.001 106)",
      secondary: "oklch(97% 0.001 106)",
      secondaryForeground: "oklch(21.6% 0.006 56)",
      muted: "oklch(97% 0.001 106)",
      mutedForeground: "oklch(55.3% 0.012 58.1)",
      accent: "oklch(97% 0.001 106)",
      accentForeground: "oklch(21.6% 0.006 56)",
      destructive: "oklch(63.7% 0.208 25.3)",
      destructiveForeground: "oklch(98.5% 0.001 106)",
      border: "oklch(92.3% 0.003 48.7)",
      input: "oklch(92.3% 0.003 48.7)",
      ring: "oklch(65.3% 0.151 60.2)",
      radius: "0px",
    },
    dark: {
      background: "oklch(14.7% 0.004 49.3)",
      foreground: "oklch(98.5% 0.001 106)",
      card: "oklch(14.7% 0.004 49.3)",
      cardForeground: "oklch(98.5% 0.001 106)",
      popover: "oklch(14.7% 0.004 49.3)",
      popoverForeground: "oklch(98.5% 0.001 106)",
      primary: "oklch(65.3% 0.151 60.2)",
      primaryForeground: "oklch(98.5% 0.001 106)",
      secondary: "oklch(26.9% 0.006 34.3)",
      secondaryForeground: "oklch(98.5% 0.001 106)",
      muted: "oklch(26.9% 0.006 34.3)",
      mutedForeground: "oklch(71.6% 0.009 56.3)",
      accent: "oklch(26.9% 0.006 34.3)",
      accentForeground: "oklch(98.5% 0.001 106)",
      destructive: "oklch(57.7% 0.215 27.3)",
      destructiveForeground: "oklch(98.5% 0.001 106)",
      border: "oklch(26.9% 0.006 34.3)",
      input: "oklch(26.9% 0.006 34.3)",
      ring: "oklch(65.3% 0.151 60.2)",
      radius: "0px",
    },
  },
  metadata: {
    // %s is the page's own title; pages without one get defaultTitle.
    title: "%s | MewCP Docs",
    defaultTitle: "Official documentation for MewCP",
    description:
      "MewCP is a platform that allows you to connect to any LLM and agent, enabling you to build AI-powered applications with ease.",
    favicon: "/favicon.png",
    keywords: [
      // Category / core concept
      "MCP",
      "Model Context Protocol",
      "MewCP",
      "MCP gateway",
      "MCP server hosting",
      "hosted MCP",
      "AI agent tools",
      "agent authentication",
      "agent credentials",
      "OAuth for AI agents",
      "AI tool calling",
      "function calling API",
      "LLM tool use",
      "agent observability",
      "AI usage controls and rate limits",
      "team AI access management",
      // MCP clients
      "Claude Desktop MCP",
      "Claude MCP setup",
      "MCP for VS Code",
      "MCP for Cursor",
      "Codex MCP",
      "MCP TypeScript SDK",
      "MCP Python SDK",
      // Agent frameworks
      "Google ADK MCP integration",
      "CrewAI MCP",
      "LangChain MCP",
      "OpenAI Agents SDK MCP",
      "Claude Agent SDK",
      // Connected apps / integrations
      "Google Calendar AI agent",
      "Gmail AI agent",
      "Notion AI agent",
      "Slack AI agent",
      "connect LLM to Google Workspace",
      "connect LLM to Slack",
      "connect LLM to Notion",
    ],
    applicationName: "MewCP Docs",
    publisher: "AstheTech",
  },
  header: {
    navigation: [
      {
        label: "AstheTech",
        icon: "external-link",
        to: "https://github.com/asthetech",
        target: "_blank",
      },
      {
        label: "Contact Us",
        icon: "mail",
        to: "mailto:contact@mewcp.com",
        target: "_self",
      },
    ],
  },
  search: {
    type: "pagefind",
  },
  navigation: [
    {
      type: "custom-page",
      path: "/",
      element: <Home />,
      display: "hide",
    },
    {
      type: "category",
      label: "Documentation",
      icon: "book-open",
      items: [
        "/mewcp/getting-started",
        {
          type: "category",
          label: "Connect AI Apps",
          icon: "plug",
          link: {
            type: "doc",
            file: "mewcp/connect-agents/index",
            path: "/mewcp/connect-agents",
          },
          items: [
            {
              type: "category",
              label: "Chat apps",
              items: [
                "/mewcp/connect-agents/claude-desktop",
                "/mewcp/connect-agents/chatgpt",
                "/mewcp/connect-agents/grok",
                "/mewcp/connect-agents/mistral-vibe",
              ],
            },
            {
              type: "category",
              label: "Editors",
              items: [
                "/mewcp/connect-agents/vscode",
                "/mewcp/connect-agents/cursor",
                "/mewcp/connect-agents/antigravity",
                "/mewcp/connect-agents/devin-desktop",
                "/mewcp/connect-agents/zed",
                "/mewcp/connect-agents/kilo-code",
                "/mewcp/connect-agents/kiro",
              ],
            },
            {
              type: "category",
              label: "CLI agents",
              items: [
                "/mewcp/connect-agents/claude-code",
                "/mewcp/connect-agents/codex",
                "/mewcp/connect-agents/opencode",
                "/mewcp/connect-agents/openclaw",
                "/mewcp/connect-agents/hermes",
                "/mewcp/connect-agents/deepseek-harness",
                "/mewcp/connect-agents/kimi-code",
                "/mewcp/connect-agents/grok-build",
                "/mewcp/connect-agents/muse-code",
                "/mewcp/connect-agents/cline",
                "/mewcp/connect-agents/junie",
                "/mewcp/connect-agents/amp",
                "/mewcp/connect-agents/qwen-code",
                "/mewcp/connect-agents/goose",
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Frameworks & SDKs",
          icon: "bot",
          link: {
            type: "doc",
            file: "mewcp/frameworks/index",
            path: "/mewcp/frameworks",
          },
          items: [
            "/mewcp/frameworks/vercel-ai-sdk",
            "/mewcp/frameworks/google-adk",
            "/mewcp/frameworks/crewai",
            "/mewcp/frameworks/langchain-python",
            "/mewcp/frameworks/langchain-typescript",
            "/mewcp/frameworks/langgraph",
            "/mewcp/frameworks/openai-agents",
            "/mewcp/frameworks/claude-sdk",
            "/mewcp/frameworks/python",
            "/mewcp/frameworks/typescript",
          ],
        },
        {
          type: "category",
          label: "Authentication",
          icon: "key",
          items: [
            "/mewcp/authentication/oauth-sign-in",
            "/mewcp/authentication/mewcp-key",
            "/mewcp/authentication/account-api-keys",
          ],
        },
        {
          type: "category",
          label: "Auth API Guides",
          icon: "shield",
          items: [
            "/mewcp/auth-api/oauth-integration",
            "/mewcp/auth-api/static-credentials",
          ],
        },
      ],
    },
    {
      type: "link",
      to: "/mewcp-auth",
      label: "MewCP Auth API",
      icon: "code",
    },
  ],
  redirects: [
    { from: "/introduction", to: "/mewcp/getting-started" },
    { from: "/mewcp/mcp-api-keys", to: "/mewcp/authentication/mewcp-key" },
    {
      from: "/mewcp/account-api-keys",
      to: "/mewcp/authentication/account-api-keys",
    },
    { from: "/mewcp/authentication", to: "/mewcp/authentication/oauth-sign-in" },
    {
      from: "/mewcp/connect-agents/vscode-cursor",
      to: "/mewcp/connect-agents/vscode",
    },
    // Old /connect app guides and /connect-agents framework guides.
    { from: "/mewcp/connect", to: "/mewcp/connect-agents" },
    { from: "/mewcp/connect/overview", to: "/mewcp/connect-agents" },
    {
      from: "/mewcp/connect/claude-desktop",
      to: "/mewcp/connect-agents/claude-desktop",
    },
    {
      from: "/mewcp/connect/vscode-cursor",
      to: "/mewcp/connect-agents/vscode",
    },
    { from: "/mewcp/connect/codex", to: "/mewcp/connect-agents/codex" },
    { from: "/mewcp/connect/python", to: "/mewcp/frameworks/python" },
    { from: "/mewcp/connect/typescript", to: "/mewcp/frameworks/typescript" },
    {
      from: "/mewcp/connect-agents/google-adk",
      to: "/mewcp/frameworks/google-adk",
    },
    { from: "/mewcp/connect-agents/crewai", to: "/mewcp/frameworks/crewai" },
    {
      from: "/mewcp/connect-agents/langchain-python",
      to: "/mewcp/frameworks/langchain-python",
    },
    {
      from: "/mewcp/connect-agents/langchain-typescript",
      to: "/mewcp/frameworks/langchain-typescript",
    },
    {
      from: "/mewcp/connect-agents/openai-agents",
      to: "/mewcp/frameworks/openai-agents",
    },
    {
      from: "/mewcp/connect-agents/claude-sdk",
      to: "/mewcp/frameworks/claude-sdk",
    },
  ],
  docs: {
    files: "pages/**/*.{md,mdx}",
    llms: {
      llmsTxt: true,
      llmsTxtFull: true,
    },
  },
  apis: [
    {
      type: "file",
      input: "./apis/mewcp-auth.yaml",
      path: "/mewcp-auth",
    },
  ],
  sitemap: {
    siteUrl: SITE_URL,
    changefreq: "weekly",
    priority: 0.7,
    autoLastmod: true,
  },
};

export default config;
