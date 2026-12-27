<div align="center">

```text
         />_________________________________
[########[]_________________________________>
         \>
```

# ⛩️ servicenow-mcp ⛩️
### ⚔️ BUSHIDO (武士道) Edition ⚔️

<br/>

[![AI-Powered](https://img.shields.io/badge/AI--Powered-Claude%20%7C%20ChatGPT%20%7C%20Gemini%20%7C%20Cursor%20%7C%20Copilot-00D4AA?style=flat-square)](https://github.com/tedorigawa001/ServiceNow-MCP)
[![Tools](https://img.shields.io/badge/503%20Tools-47%20Modules-0F4C81?style=flat-square)](docs/TOOLS.md)
[![npm](https://img.shields.io/npm/v/%40tedorigawa001%2Fservicenow-mcp?style=flat-square&logo=npm&color=CB3837)](https://www.npmjs.com/package/@tedorigawa001/servicenow-mcp)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/license-MIT-f59e0b?style=flat-square)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-22.12%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![MCP](https://img.shields.io/badge/MCP-Model%20Context%20Protocol-0F4C81?style=flat-square)](https://modelcontextprotocol.io)

<br/>

## An MCP server for working with ServiceNow in natural language

> **Runs on your own PC · 503 tools · 5-minute setup · MIT license**

Work with ServiceNow incidents, changes, CMDB, scripts and more in natural language from AI tools such as Claude, Cursor and VS Code.

### What's new in v1.18

- The read-only best-practice review now supports Brazil instances (previously Australia only)
  - 11 of the 14 rules, including the three defaults, run on Brazil, and their findings cite the Brazil documentation
  - `AU-BR-004`, `AU-BR-005` and `AU-BR-007` do not run on Brazil because no Brazil source could be confirmed for them; the result records that they were skipped. See the [Brazil register](docs/BEST_PRACTICE_REGISTER_BRAZIL.md) (Japanese)
  - Results can now carry the register version `br-register-0.1`. If you validate results against an older copy of the JSON Schema, replace it with the files in [schemas/](schemas/). Australia results are unchanged
- The review's internals were reworked. No tools or rules were added, and the default rules, limits and deadlines are unchanged
- When the first authentication attempt fails, the review's read session now stops immediately. Review outcomes are unchanged
- The following matters only if you import internal paths under `dist/` directly. These existed in development builds and were never published as a supported feature (the deprecated 1.16.1 accidentally contained development files)
  - `takeStatusAcceptanceProbe` and `takeNativeStatusCompositionProbe` are not exported
  - `BoundedReadSession.prepareNewReviewComposition` does not accept `synthetic_io` and throws `invalid_input` synchronously. Earlier development builds returned a Promise, and failures arrived later as a rejection
- Files under `dist/` are internal, not a public API, and may change or be removed without notice. See the [CHANGELOG](CHANGELOG.md) for details

### Best-practice review (added in v1.16–v1.17)

The rule documents linked below are in Japanese.

- `review_update_set_best_practices` is a read-only PoC. It reviews Update Set payloads on Australia and Brazil (v1.18+) instances and returns candidates for three default rules, with official sources, as JSON that contains no source code.
  - To evaluate the Business Rule (BR) and Client Script rules, set `selection_mode=review_targets` explicitly and check the limitations and coverage in the 0.3 JSON.
  - The [target-selection E2E on a PDI passed 5 tests with 0 skipped](docs/E2E_BEST_PRACTICE_TARGET_SELECTION_2026-10-18.md): it reached analysis of 10 existing BRs and confirmed 0.2 compatibility when the option is omitted. The [E2E with an inactive synthetic Client Script](docs/E2E_BEST_PRACTICE_CLIENT_FIXTURE_2026-10-18.md) also confirmed one AU-CL-004 candidate.
  - The limits on record count, bytes received and total time (60 seconds) are unchanged. Running it from the UI, human approval of the rules and independent quality evaluation have not been verified. A result does not mean "safe" or "confirmed violation". See [usage and limitations](docs/BEST_PRACTICE_BP5_MCP_REGISTRATION.md).
- The following rules run only when you request them explicitly. The three default rules and the limits stay the same.

| Rule | What it returns as a candidate for review | Not claimed / not done | Verification |
|------|-------------------------------------------|------------------------|--------------|
| [AU-CL-002](docs/BEST_PRACTICE_CLIENT_LOOKUPS.md) | `getReference` and GlideRecord `get` / `query` lookups in Client Scripts, distinguished by receiver | Does not call a lookup unnecessary; frequency, needed columns and business need are items to check | Not verified on a real PDI |
| [AU-CL-003](docs/BEST_PRACTICE_ONLOAD_SCRATCHPAD.md) | onLoad lookups, with inputs classified as constant, runtime-dependent or insufficient information, for checking availability, freshness and exposure | Does not recommend scratchpad across the board, add sensitive data or migrate automatically | Not verified on a real PDI |
| [AU-CL-005](docs/BEST_PRACTICE_SETVALUE_CLIENT.md) | Two-argument `setValue` calls from `g_form`, distinguished from custom methods and three-argument calls | Does not assert reference columns, display-value availability or extra traffic; adds no lookups or arguments | Not verified on a real PDI |
| [AU-CL-006](docs/BEST_PRACTICE_UI_POLICY_CLIENT.md) | Mandatory, visible and read-only control through `g_form` that may fit a UI Policy | Does not treat complex logic or UI constraints as violations; suitability is an item to check | Synthetic data only |
| [AU-CL-007](docs/BEST_PRACTICE_DOM_CLIENT.md) | DOM lookups, distinguishing document-derived from `createElement`-derived | Does not decide whether the DOM is standard UI or custom; excludes custom methods of the same name; unknown receivers stay unresolved; no automatic removal or replacement | Not verified on a real PDI |
| [AU-CL-008](docs/BEST_PRACTICE_ONCHANGE_LOADING.md) | Lookups in onChange Client Scripts, with the loading-flag guard distinguished, for checking whether they are needed during load | Does not equate a mere mention of `isLoading` or another event with a guard; adds no `return` | Synthetic data only |
| [AU-BR-004](docs/BEST_PRACTICE_TOP_LEVEL_BINDINGS_BR.md) | Top-level variables in BRs, distinguished from function- and block-local ones | Intent to share is an item to check; does not confuse the Global table with global scope; no automatic exclusion or approval | Synthetic data only; does not run on Brazil |
| [AU-BR-005](docs/BEST_PRACTICE_ABORT_ACTION_BR.md) | Calls and property writes after an abort in a before BR, considering receiver, order, early return and `if` branches | Does not call necessary follow-up processing a violation; unsupported paths stay unresolved | Synthetic data only; does not run on Brazil |
| [AU-BR-007](docs/BEST_PRACTICE_DISPLAY_WRITE_BR.md) | Direct writes to `current` and a limited set of setters in BRs stored as `before_display` | Does not call changes made for display a violation; persistence requirements are an item to check | Synthetic data only; does not run on Brazil |
| [AU-QRY-001](docs/BEST_PRACTICE_QUERY_LIKE_BR.md) | Three-argument `addQuery` with a literal `LIKE` on local GlideRecord-family objects in BRs | `LIKE` in encoded queries is out of scope; unresolved cases are returned as limitations | Ran on a Brazil PDI (v1.18), but no finding has been observed on a real instance |
| [AU-QRY-002](docs/BEST_PRACTICE_FULLTEXT_QUERY_BR.md) | Full-text search conditions in two-argument `addQuery` and fixed `addEncodedQuery` calls in BRs, for checking index and search settings | Does not assert whether an index exists, whether search works or whether it is a violation; creates no index and changes no query | Ran on a Brazil PDI (v1.18), but no finding has been observed on a real instance |

### v1.13 highlights

- **Node.js 22.12 or later is required** (since v1.12.0). Node 20 reached end of life in April 2026. Check that the `command` in your MCP client configuration starts Node 22.12 or later
- Excel import (`import_excel_to_import_set`) now uses a read-only parser of its own instead of an external Excel library. Installed dependencies went from 231 to 137 packages and from 65 MB to 31 MB, and `npm audit` reported 0 issues at that release
- Excel import improvements: rows after a blank row are now imported (they used to be dropped), formulas in the header row are rejected, and built-in Japanese date formats, including the Japanese era calendar, are imported as dates
- Fixed `.env` loading messages leaking into stdout and breaking the protocol when started over stdio (v1.11.8)

### v1.11.7 highlights

- `list_active_events` now returns unprocessed events (`Ready` / `Error`) newest first. To search every state, including processed events, pass `state: "all"`
- Added read-only E2E tests for Smart Query, USEM, Now Assist metadata and the ServiceNow Store. The tests added on 2026-09-26 finished with **21 passed and 4 skipped** (not enough target data). They did not invoke AI or update records
- See the [CHANGELOG](CHANGELOG.md) and the [E2E record](docs/E2E_READ_COVERAGE_2026-09-26.md)

### Main changes up to v1.11.6

- Added `scan_update_set_sca`, a read-only SCA tool that detects npm components with fixed versions in the script-type Customer Updates of an Update Set and checks them against OSV advisories
- The SCA tool returns only metadata, hashes, PURLs and evidence, never source code, payloads or matched text. Its JSON contract keeps unresolved references and failed lookups from being mistaken for "no vulnerabilities"
- Added six Event Management alert tools: list, get, summarize, acknowledge, close and update (`itom_engineer` package)
- Fixed mismatches found on real instances in SOAP, Security Incident Response, vulnerability scanning, background script execution and Agile epics
- v1.11.6 pinned the `uuid` under ExcelJS, but npm `overrides` do not apply where the package is installed, so `npm audit` warnings remained in user environments until v1.13.0 removed ExcelJS from the dependencies

</div>

---

## What this tool does (for beginners)

```mermaid
flowchart TD
    subgraph PC["💻 Your PC"]
        direction TB
        AI["🤖 AI client<br/>(Claude Desktop / Cursor / VS Code)"]
        MCP["⚙️ servicenow-mcp server<br/>(this tool)"]
        AI <-->|"MCP protocol (stdio)"| MCP
    end
    
    SN["☁️ ServiceNow instance<br/>(developer PDI or company instance)"]
    
    MCP <-->|"HTTPS / REST API<br/>(over the internet)"| SN

    style PC fill:#f0f7ff,stroke:#00509E,stroke-width:2px,color:#333,stroke-dasharray: 5 5
    style AI fill:#ffffff,stroke:#333,stroke-width:2px,color:#000
    style MCP fill:#e6ffe6,stroke:#008000,stroke-width:2px,color:#000
    style SN fill:#fff0f0,stroke:#cc0000,stroke-width:2px,color:#000
```

**Key points:**
- The server is a Node.js process that **runs on your PC**. Ordinary tools communicate only with ServiceNow. Tools that contact another service, such as the SCA tool's OSV vulnerability lookup, say so individually
- It talks to the AI client over stdio (standard input/output), so there are no ports to open and no network settings to change
- It connects to ServiceNow over HTTPS, the same route your browser already uses

---

## Recommended environment

> **Start with a developer instance (PDI).**  
> Connecting to production is technically possible, but to avoid AI mistakes and unintended record updates,  
> **check the behavior in read-only mode (`WRITE_ENABLED=false`) before using it in production.**

| Environment | Recommendation | Notes |
|------|--------|------|
| **PDI (free developer instance)** | ★★★ Recommended | Free, and your actions affect nobody else. Start here if you are new |
| **Company development / test instance** | ★★☆ OK | If you share it with a team, start read-only |
| **Production instance** | ★☆☆ Caution | `WRITE_ENABLED=false` and a dedicated service account are a must |

Get a free PDI → [developer.servicenow.com](https://developer.servicenow.com)

---

## How it works

```mermaid
sequenceDiagram
    participant U as You
    participant AI as AI client<br/>(Claude / Cursor)
    participant MCP as servicenow-mcp<br/>(your PC)
    participant SN as ServiceNow<br/>(cloud)

    U->>AI: "List the P1 incidents"
    AI->>MCP: Calls query_records(table=incident, query=priority=1)
    MCP->>MCP: Permission check (reads are always allowed)
    MCP->>SN: GET /api/now/table/incident?sysparm_query=priority=1
    SN-->>MCP: Returns the incidents as JSON
    MCP-->>AI: Returns the tool result
    AI-->>U: "There are currently 3 P1 incidents..."
```

---

## Getting started — 5-minute setup

```mermaid
flowchart TD
    A([Start]) --> B{Do you have a<br/>ServiceNow instance?}
    B -->|No| C[Get a free PDI at<br/>developer.servicenow.com<br/>about 10 minutes]
    B -->|Yes| D
    C --> D{Is Node.js 22.12+<br/>installed?}
    D -->|No| E[Install the LTS version<br/>from nodejs.org]
    E --> F
    D -->|Yes| F[Run the commands in a terminal]

    F --> G["npm install -g @tedorigawa001/servicenow-mcp"]
    G --> H["servicenow-mcp setup"]
    H --> I{Setup<br/>wizard}
    I --> J["Enter the instance URL<br/>e.g. https://dev12345.service-now.com"]
    J --> K[Choose the OAuth grant type<br/>client_credentials or password]
    K --> L[Enter the OAuth credentials]
    L --> M[Connection test]
    M -->|Failed| N[Check the URL and credentials]
    N --> L
    M -->|Succeeded| O[AI clients are detected automatically]
    O --> P[Configuration files are written automatically]
    P --> Q([Done!<br/>Your AI is connected to ServiceNow])
```

### Step 1 — Install

**Option A: Install from npm (recommended, fastest)**

```bash
# Check the Node.js version (22.12 or later is required)
node --version

# Install globally
npm install -g @tedorigawa001/servicenow-mcp

# Start the setup wizard
servicenow-mcp setup
```

**Option B: Build from source (for development and customization)**

```bash
# Clone the repository
git clone https://github.com/tedorigawa001/ServiceNow-MCP.git
cd ServiceNow-MCP

# Install dependencies and compile
npm install
npm run build

# Start the setup wizard
npm run setup
```

Either way, the wizard detects Claude Desktop, Cursor, VS Code and other clients and writes their configuration files for you. VS Code is set up to start with `npx ... server` and to keep the secrets in `inputs`; the others use the absolute path to `dist/server.js`.

### Step 2 — Restart your AI client

After the configuration files are written, **fully quit and restart** Claude Desktop or Cursor.

### Step 3 — Check that it works

Try asking your AI:
```
"Connect to ServiceNow and show me the 5 most recent incidents"
```

---

## Running with Docker

![Docker architecture](docs/images/docker-architecture.svg)

### Source build or Docker?

| | Source build (`node dist/server.js`) | Docker (`docker run`) |
|---------|--------------------------------------|----------------------|
| **Startup speed** | ✅ Immediate | ⚠️ Adds container startup overhead |
| **Simple configuration** | ⚠️ Needs an absolute path | ✅ Only the `docker` command |
| **Requirements** | Node.js 22.12+ | Docker |
| **Consistent environment** | ⚠️ Depends on the host | ✅ The same on every PC |
| **Team distribution, CI/CD** | ⚠️ Everyone has to build it | ✅ Just share the image |
| **Best for** | Personal use, development | Team distribution, production |

### Build and run the image

```bash
# Build the image
docker build -t servicenow-mcp .

# Run it
docker run --rm -i \
  -e SERVICENOW_INSTANCE_URL=https://yourinstance.service-now.com \
  -e SERVICENOW_OAUTH_CLIENT_ID=your_client_id \
  -e SERVICENOW_OAUTH_CLIENT_SECRET=your_client_secret \
  servicenow-mcp
```

For the Password Grant, also add these options before the image name:

```bash
  -e SERVICENOW_OAUTH_USERNAME=service_account_user \
  -e SERVICENOW_OAUTH_PASSWORD=service_account_password \
```

### Connect from an AI client (Claude Desktop)

Set `command` and `args` in `claude_desktop_config.json` as follows.
For Client Credentials, leave out `SERVICENOW_OAUTH_USERNAME` and `SERVICENOW_OAUTH_PASSWORD` together with the `-e` in front of each.

```json
{
  "mcpServers": {
    "servicenow": {
      "command": "docker",
      "args": [
        "run", "--rm", "-i",
        "-e", "SERVICENOW_INSTANCE_URL=https://yourinstance.service-now.com",
        "-e", "SERVICENOW_OAUTH_CLIENT_ID=your_client_id",
        "-e", "SERVICENOW_OAUTH_CLIENT_SECRET=your_client_secret",
        "-e", "SERVICENOW_OAUTH_USERNAME=service_account_user",
        "-e", "SERVICENOW_OAUTH_PASSWORD=service_account_password",
        "servicenow-mcp"
      ]
    }
  }
}
```

> **Note**: The `-i` flag is required. MCP communicates over stdio (standard input/output), so the container must keep stdin open.

> **To run in HTTP mode**: inside the container the server binds to `127.0.0.1` by default, so the published port cannot reach it.
> Add `-e MCP_TRANSPORT=http -e MCP_HTTP_HOST=0.0.0.0 -e MCP_HTTP_AUTH_TOKEN=replace-with-a-random-secret -p 3000:3000`.
> Without `MCP_HTTP_AUTH_TOKEN`, every request to `/mcp` is rejected with 401.
> The image runs as a non-root user (`node`) and already has `EXPOSE 3000`.

---

## Authentication (OAuth 2.0 only)

This server supports **OAuth 2.0 only**. Basic Auth was removed as a security risk.

There are two grant types for a service account. The server chooses one depending on whether a username and password are set.

```mermaid
flowchart TD
    START([OAuth configuration]) --> Q1{Set a username<br/>and password?}
    Q1 -->|No| CC["Client Credentials Grant<br/>grant_type=client_credentials<br/><br/>client_id + client_secret only<br/>Recommended: service integration, automation"]
    Q1 -->|Yes| PW["Password Grant<br/>grant_type=password<br/><br/>client_id + client_secret<br/>+ username + password<br/>To use an existing user's permissions"]
    CC --> CC_NOTE["Runs the API as the Default Grant user<br/>set in the Application Registry"]
    PW --> PW_NOTE["Runs the API with the given user's permissions<br/>(ACLs and roles apply as they are)"]
```

> The setup wizard also offers per-user and impersonation modes under "Execution context". This README covers the default, a service account.

### Client Credentials (recommended)

Needs only `client_id` and `client_secret`. No user credentials are stored, which suits service integration.

```bash
SERVICENOW_INSTANCE_URL=https://dev12345.service-now.com
SERVICENOW_OAUTH_CLIENT_ID=your_client_id
SERVICENOW_OAUTH_CLIENT_SECRET=your_client_secret
```

### Password Grant (to use a user's permissions)

Use this to run the API with a particular user's ACLs and roles.

```bash
SERVICENOW_INSTANCE_URL=https://dev12345.service-now.com
SERVICENOW_OAUTH_CLIENT_ID=your_client_id
SERVICENOW_OAUTH_CLIENT_SECRET=your_client_secret
SERVICENOW_OAUTH_USERNAME=svc_mcp
SERVICENOW_OAUTH_PASSWORD=your_password
```

---

## OAuth setup

> OAuth setup needs ServiceNow administrator rights. On a PDI you can do it yourself.

### In ServiceNow

**Step 1 — Create an entry in the OAuth Application Registry**

1. Log in to ServiceNow
2. Search for "Application Registry" in the left-hand menu
3. Choose "New" → **"New Inbound Integration Experience"**

> ⚠️ "[Deprecated UI] Create an OAuth API endpoint for external clients" is the **old UI**.  
> On current versions, use **New Inbound Integration Experience**.

The settings depend on the grant type.

#### Client Credentials Grant (recommended)

> **Important**: for the Client Credentials Grant you must specify a user on the ServiceNow side.  
> This is a ServiceNow requirement that goes beyond standard OAuth.  
> ServiceNow uses it to decide which user the API calls run as.

```
Name:              servicenow-mcp
Token Format:      JWT                ← required
Client ID:         (generated)
Client Secret:     (generated → copy and save it)
Redirect URL:      http://localhost
Access Token Lifespan: 1800 (seconds)
Default Grant user: svc_mcp          ← required: the service account that runs the API calls
```

The **roles and ACLs** of the `Default Grant user` apply to the API calls.  
Give this user only the ServiceNow roles it needs (for example `itil`).

#### Password Grant

```
Name:              servicenow-mcp
Token Format:      JWT                ← required
Client ID:         (generated)
Client Secret:     (generated → copy and save it)
Redirect URL:      http://localhost
Access Token Lifespan: 1800 (seconds)
Default Grant user: (not needed — the user given by username/password is used)
```

Save with "Submit".

**Step 2 — Get the generated Client ID and Secret**

Open the entry you created and note the `Client ID` and `Client Secret`.

```mermaid
flowchart LR
    A[Open the Application Registry] --> B[Copy the Client ID]
    A --> C[Copy the Client Secret<br/>click Show]
    B & C --> D[Set them as environment variables]
```

### On the MCP server

Set the environment variables shown in [Authentication](#authentication-oauth-20-only) for your grant type, or enter the same values in the setup wizard.

To check the connection of an instance saved by the setup wizard:
```bash
servicenow-mcp auth test
```

With a source build, use `node dist/cli/index.js auth test`. This command reads only the instances saved by the wizard; it does not read the environment variables above.

---

## Setup by AI client

### Claude Desktop

Configuration file:

- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "servicenow": {
      "command": "node",
      "args": ["/path/to/servicenow-mcp/dist/server.js"],
      "env": {
        "SERVICENOW_INSTANCE_URL": "https://dev12345.service-now.com",
        "SERVICENOW_OAUTH_CLIENT_ID": "your_client_id",
        "SERVICENOW_OAUTH_CLIENT_SECRET": "your_client_secret",
        "WRITE_ENABLED": "false"
      }
    }
  }
}
```

> `WRITE_ENABLED: "false"` keeps the server read-only. Change it to `"true"` once you have checked that everything works.  
> To use a user's permissions, also add `SERVICENOW_OAUTH_USERNAME` and `SERVICENOW_OAUTH_PASSWORD`.

### Claude Code CLI

```bash
claude mcp add servicenow \
  --env SERVICENOW_INSTANCE_URL=https://dev12345.service-now.com \
  --env SERVICENOW_OAUTH_CLIENT_ID=your_client_id \
  --env SERVICENOW_OAUTH_CLIENT_SECRET=your_client_secret \
  --env WRITE_ENABLED=false \
  -- node /path/to/servicenow-mcp/dist/server.js
```

### Cursor

Configuration file: `.cursor/mcp.json`

```json
{
  "mcpServers": {
    "servicenow": {
      "command": "node",
      "args": ["/path/to/servicenow-mcp/dist/server.js"],
      "env": {
        "SERVICENOW_INSTANCE_URL": "https://dev12345.service-now.com",
        "SERVICENOW_OAUTH_CLIENT_ID": "your_client_id",
        "SERVICENOW_OAUTH_CLIENT_SECRET": "your_client_secret",
        "WRITE_ENABLED": "false"
      }
    }
  }
}
```

### VS Code (1.99+)

Configuration file: `.vscode/mcp.json` (workspace root)

`.vscode/` often gets committed, so do not write secrets there in plain text. Use VS Code `inputs` instead: VS Code asks for the value on first start and stores it encrypted. The setup wizard writes this format too.

```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "servicenow-client-secret",
      "description": "ServiceNow OAuth client secret",
      "password": true
    }
  ],
  "servers": {
    "servicenow-mcp": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@tedorigawa001/servicenow-mcp", "server"],
      "env": {
        "SERVICENOW_INSTANCE_URL": "https://dev12345.service-now.com",
        "SERVICENOW_OAUTH_CLIENT_ID": "your_client_id",
        "SERVICENOW_OAUTH_CLIENT_SECRET": "${input:servicenow-client-secret}"
      }
    }
  }
}
```

### Supported clients

| Client | Type | How to set up |
|------------|------|--------|
| Claude Desktop | Desktop | [Guide](clients/claude-desktop/SETUP.md) |
| Claude Code CLI | Terminal | [Command above](#claude-code-cli) |
| Cursor | AI editor | [Guide](clients/cursor/SETUP.md) |
| Windsurf | AI editor | Setup wizard |
| VS Code (native MCP, 1.99+) | IDE | [Guide](clients/vscode/SETUP.md) |
| VS Code + GitHub Copilot | IDE | [Guide](clients/vscode/SETUP.md) |
| VS Code + Continue.dev | IDE | Setup wizard |
| VS Code + Cline | IDE | Manual (see below) |
| JetBrains AI | IDE | Manual (see below) |
| Amazon Q Developer | IDE / CLI | Manual (see below) |
| ChatGPT / OpenAI API | API | [Guide](clients/codex/SETUP.md) |
| Google Gemini API | API | [Guide](clients/gemini/SETUP.md) |
| Ollama (local LLM) | Local | Manual (see below) |

There is no dedicated guide for the clients marked "Manual". In an MCP client that can start a stdio server, use the same `command`, `args` and `env` as in the [Claude Desktop](#claude-desktop) example; where they go depends on the client.

More on Claude, Cursor, OpenAI and Gemini → [docs/CLIENT_SETUP.md](docs/CLIENT_SETUP.md)

---

## Transports (stdio / HTTP)

The default is **stdio** (standard input/output), which needs no open ports or network settings.
Switch to the **Streamable HTTP** transport if you need browser-based connections (the Claude.ai web UI), a published Docker container,
one server shared by several clients, or calls from CI/CD.

```bash
# Start with the HTTP transport (use a random, sufficiently long token)
MCP_TRANSPORT=http MCP_HTTP_AUTH_TOKEN=replace-with-a-random-secret node dist/server.js
# → listens on http://127.0.0.1:3000/mcp; GET /health is the health check
```

| Environment variable | Default | Description |
|---|---|---|
| `MCP_TRANSPORT` | `stdio` | Set to `http` for Streamable HTTP |
| `MCP_HTTP_PORT` | `3000` | Port to listen on |
| `MCP_HTTP_HOST` | `127.0.0.1` | Bind address (`0.0.0.0` to expose it externally) |
| `MCP_HTTP_PATH` | `/mcp` | Path of the MCP endpoint |
| `MCP_HTTP_AUTH_TOKEN` | (required) | Bearer token for the MCP endpoint. If it is not set, every request to `/mcp` is rejected with 401 |
| `MCP_HTTP_CORS_ORIGIN` | `*` | Allowed CORS origin |
| `MCP_HTTP_ALLOWED_HOSTS` | (none) | Comma-separated. Setting it enables DNS rebinding protection |
| `MCP_HTTP_ALLOWED_ORIGINS` | (none) | Comma-separated allowlist for the Origin header |
| `MCP_HTTP_MAX_BODY_BYTES` | `1048576` | Maximum size of a JSON-RPC request body, in bytes |
| `MCP_HTTP_MAX_SESSIONS` | `100` | Maximum number of concurrent HTTP MCP sessions |
| `MCP_HTTP_SESSION_IDLE_TIMEOUT_MS` | `1800000` | Milliseconds before an unused session is closed |

As the MCP specification defines, a session is issued in the `Mcp-Session-Id` header of the `initialize` response
and reused in later requests (`DELETE /mcp` ends it). Example configuration for a client that connects over HTTP:

```json
{
  "mcpServers": {
    "servicenow": {
      "url": "http://localhost:3000/mcp",
      "headers": { "Authorization": "Bearer replace-with-a-random-secret" }
    }
  }
}
```

> **Security note**: MCP over HTTP requires `MCP_HTTP_AUTH_TOKEN`. By default the server binds to loopback (`127.0.0.1`). If you expose it
> with `MCP_HTTP_HOST=0.0.0.0`, we recommend TLS termination and authentication at a reverse proxy, plus protection with
> `MCP_HTTP_ALLOWED_HOSTS` and `MCP_HTTP_ALLOWED_ORIGINS`.

---

## Permissions (controlling what it can do)

The default is **read-only**. To allow more, enable it step by step with environment variables.

```mermaid
graph TD
    T0["🛡️ Tier 0: always on (default)<br/>View incidents / search KB / read records..."]
    T1["✏️ Tier 1: WRITE_ENABLED=true<br/>Create and update incidents / manage change requests..."]
    T2["🧩 Tier 2: CMDB_WRITE_ENABLED=true (also needs Tier 1)<br/>Create and update CIs / manage relationships..."]
    T3["⚙️ Tier 3: SCRIPTING_ENABLED=true (also needs Tier 1)<br/>Business rules / scripts / Update Sets..."]
    TAI["🤖 Tier AI: NOW_ASSIST_ENABLED=true<br/>NLQ / AI summaries / Agentic Playbooks..."]
    TATF["🧪 Tier ATF: ATF_ENABLED=true<br/>Run ATF tests and suites"]
    
    T0 --> T1
    T1 --> T2
    T1 --> T3
    T0 -.->|"separate option"| TAI
    T0 -.->|"separate option"| TATF

    style T0 fill:#f5f5f5,stroke:#999,stroke-width:2px,color:#333
    style T1 fill:#e3f2fd,stroke:#2196f3,stroke-width:2px,color:#000
    style T2 fill:#fff3e0,stroke:#ff9800,stroke-width:2px,color:#000
    style T3 fill:#ffebee,stroke:#f44336,stroke-width:2px,color:#000
    style TAI fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px,color:#000
    style TATF fill:#e8f5e9,stroke:#4caf50,stroke-width:2px,color:#000
```

**Recommended settings for production:**
```bash
WRITE_ENABLED=false          # start with reads only
CMDB_WRITE_ENABLED=false
SCRIPTING_ENABLED=false      # as a rule, keep this false in production
ATF_ENABLED=false            # tests can change data
```

---

## Role-based tool packages

The `MCP_TOOL_PACKAGE` environment variable narrows down the tools. A set that fits the job makes it easier for the AI to pick the right tool than loading everything.

| Package | For | Tools | Main contents |
|------------|----------|------:|-----------|
| `full` (default) | Administrators | 503 | Every tool |
| `service_desk` | L1/L2 agents | 28 | Incidents, tasks, approvals, KB, SLAs |
| `change_coordinator` | Change managers | 19 | Change requests, CAB, CMDB lookup |
| `knowledge_author` | KB authors | 13 | Writing and publishing KB articles |
| `catalog_builder` | Catalog administrators | 20 | Catalog, approval rules |
| `system_administrator` | System administrators | 85 | Users, groups, reports, logs, PA dashboards |
| `platform_developer` | Developers | 45 | Scripts, ACLs, UI Policies, ATF, changesets, Update Set SCA and best-practice review |
| `portal_developer` | Portal developers | 34 | Portals, widgets, UX |
| `integration_engineer` | Integration engineers | 32 | REST, transforms, events |
| `itom_engineer` | ITOM engineers | 40 | CMDB, Discovery (run history, error analysis), MID Server health, ACC, Event Management alerts |
| `agile_manager` | Scrum masters | 13 | Stories, epics |
| `ai_developer` | AI developers | 15 | Now Assist, NLQ, playbooks |
| `itam_analyst` | Asset managers | 23 | Assets, licenses, contracts, SAM Pro (software asset management) |
| `secops_analyst` | SecOps analysts | 103 | Vulnerabilities (VI/RT), cross-RT search, grouping diagnosis, USEM, SLAs, exception approvals |
| `devops_engineer` | DevOps | 21 | Pipelines, deployments |

Details → [docs/TOOL_PACKAGES.md](docs/TOOL_PACKAGES.md)

---

## Examples

### Working in natural language

```
"Show me all P1 incidents for the Network Operations group"

"Add a work note to INC0012345: 'Investigating. Next update within 30 minutes'"

"Create an incident for an outage of the SAP production system.
  Priority Critical, assigned to the Network Ops group"

"Give me last month's incident counts by priority, as data for a chart"
```

### A typical exchange

```mermaid
sequenceDiagram
    participant U as You
    participant AI as AI assistant
    participant MCP as servicenow-mcp
    participant SN as ServiceNow

    U->>AI: "Create a P1 incident for SAP"
    AI->>MCP: Calls create_incident
    MCP->>MCP: WRITE_ENABLED check ✅
    MCP->>SN: POST /api/now/table/incident
    SN-->>MCP: INC0099001 created
    MCP-->>AI: Returns the result
    AI-->>U: "I created INC0099001"

    U->>AI: "Check the SAP server's CMDB dependencies too"
    AI->>MCP: search_cmdb_ci + list_relationships
    MCP->>SN: Queries the CMDB
    SN-->>MCP: 8 dependent CIs
    MCP-->>AI: List of dependencies
    AI-->>U: "SAP-PROD-DB01 depends on 8 CIs"
```

### SCA for third-party components in an Update Set

`scan_update_set_sca` is **read-only**. It collects the script-type Customer Updates in an Update Set and detects npm components whose fixed version can be confirmed. By default it queries [OSV](https://osv.dev) and returns the advisories as JSON. It does not return source code, payloads or matched text.

```
"Run an SCA scan on the Release 1.12 Update Set. Report the components found,
the vulnerabilities, anything that could not be looked up, and the next steps,
using only the evidence in the JSON"
```

To check only the local collection first, tell the AI to pass `lookup_vulnerabilities: false`.

```json
{
  "update_set": "46f0...",
  "max_records": 50,
  "lookup_vulnerabilities": false
}
```

Example prompt for a report:

```
Report using only the scan_update_set_sca JSON as evidence.
Put critical / high first. For each finding give component, installed_version,
advisory_id, fixed_versions, and the asset_type and asset_name from evidence.
Always check summary.assessment, lookup.status, errors, unresolved_references and truncated,
and never describe out-of-scope, not-looked-up or failed items as "no vulnerabilities".
Do not apply fixes automatically; propose Update Set changes and how to verify them.
```

> **Limitations**: empty `findings` do not prove that the Update Set is safe. Version ranges, CDN aliases such as `latest` and module references without a version cannot be matched to CVEs and are returned as `unresolved_references`. Detecting a CDN URL does not show that the library was actually loaded or run. SCA covers third-party components; it does not replace SAST, permission design review or query safety review of ServiceNow custom scripts.

### Slash commands and @ mentions

```
/morning-standup  → summary of open P1/P2 incidents, today's changes and SLA breaches
/my-tickets       → open tasks assigned to you
/p1-alerts        → active P1 incidents

@my-incidents     → add your incidents to the context
@ci:web-prod-01   → add a CMDB CI record to the context
@kb:VPN-setup     → add a KB article to the context
```

120+ worked examples → [EXAMPLES.md](EXAMPLES.md)

---

## Multiple instances

```mermaid
graph LR
    User["Your PC<br/>(AI + MCP server)"] -->|dev| DEV[("Developer PDI<br/>dev12345.service-now.com")]
    User -->|staging| STG[("Staging<br/>stg.company.com")]
    User -->|prod| PRD[("Production<br/>acme.service-now.com")]
```

```json
{
  "default_instance": "dev",
  "instances": {
    "dev": {
      "instance_url": "https://dev12345.service-now.com",
      "client_id": "dev-client-id",
      "client_secret": "dev-client-secret"
    },
    "prod": {
      "instance_url": "https://acme.service-now.com",
      "client_id": "xxx",
      "client_secret": "yyy",
      "username": "svc_account",
      "password": "zzz"
    }
  }
}
```

```bash
SN_INSTANCES_CONFIG=/path/to/instances.json
```

This file contains secrets, so do not commit it. Details → [docs/MULTI_INSTANCE.md](docs/MULTI_INSTANCE.md)

---

## Module coverage

```mermaid
graph TB
    subgraph ITSM["ITSM & service management"]
        I1[Incident management]
        I2[Problem management]
        I3[Change management]
        I4[Task management]
        I5[Knowledge base]
        I6[Service catalog]
    end

    subgraph PLATFORM["Platform & development"]
        P1[Scripts / business rules]
        P2[Flow Designer]
        P3[Service Portal / UIB]
        P4[ATF tests]
        P5[Update Set management]
        P6[App Studio]
    end

    subgraph OPS["Operations & analytics"]
        O1[CMDB / ITOM]
        O2[Performance Analytics]
        O3[Reports / aggregation]
        O4[Notifications / attachments]
        O5[System properties]
        O6[DevOps pipelines]
        O7[Instance diagnostics / performance history]
    end

    subgraph EXTENDED["Extended modules"]
        E1[HRSD]
        E2[CSM]
        E3[SecOps / GRC]
        E4[Agile / Scrum]
        E5[IT asset management]
        E6[Virtual Agent]
    end

    subgraph AI["AI & integration"]
        A1[Now Assist / AI]
        A2[Integration Hub]
        A3[Machine Learning]
        A4[Mobile]
        A5[Workspaces]
    end
```

---

## Project structure

```
servicenow-mcp/
├── src/
│   ├── server.ts                   # MCP server entry point
│   ├── server-http.ts              # Streamable HTTP transport
│   ├── servicenow/
│   │   ├── client.ts               # REST API client (OAuth)
│   │   ├── instances.ts            # Multi-instance manager
│   │   └── types.ts                # TypeScript types
│   ├── tools/                      # 47 domain modules (503 tools)
│   │   ├── index.ts                # Tool router & package definitions
│   │   ├── incident.ts
│   │   ├── change.ts
│   │   ├── knowledge.ts
│   │   └── ...
│   ├── review/                     # Best-practice review
│   ├── prompts/                    # Slash command definitions
│   ├── resources/                  # @ mention definitions
│   ├── cli/                        # Setup wizard and CLI
│   └── utils/
│       ├── permissions.ts          # Permission gates (Tier 0–3, AI, ATF)
│       └── errors.ts
├── schemas/                        # JSON Schemas for review results
├── tests/                          # Regular tests and live E2E (Vitest)
├── docs/                           # Documentation
└── instances.example.json
```

---

## Development

```bash
npm install          # install dependencies
npm run build        # compile TypeScript → dist/
npm test             # run the regular tests (live E2E is a separate opt-in)
npm run dev          # watch mode
npm run type-check   # type check only
npm run lint         # ESLint
```

### What the live E2E tests cover

The additional read-only E2E tests (2026-09-26) finished with **21 passed and 4 skipped** out of 25 cases in 4 suites.
The skipped cases are detail lookups for which no VI, RT or group record was available, and they are not counted as passed.
For Now Assist, only metadata retrieval was tested; AI inference, generation and playbook runs are not verified.

A static count of the E2E code, taken when the best-practice review tool was registered, gives **241 of 503 tools (about 47.9%)**. It has not been recounted to include tests added since.
As of 2026-10-18, the best-practice review had 2 live retrieval/aggregation tests passed and 1 payload-analysis test skipped; see the [record](docs/E2E_BEST_PRACTICE_REVIEW_2026-10-18.md) (Japanese).
For v1.18, the read-only review ran five times on a Brazil PDI and all six tests passed (2026-12-17). It analyzed 10 Business Rules and reported 0 findings. The rules that ran were `AU-BR-001`, `AU-BR-002`, `AU-QRY-001` and `AU-QRY-002`; no Client Script rule ran in that check. See §13 of the [1.18.0 release record](docs/BEST_PRACTICE_RELEASE_1_18_0_RECORD.md) (Japanese).
These numbers are not line or branch coverage, and they do not mean that all 241 tools succeeded on a live instance.
The number of tests changes over time; run `npm test` for the current count of regular tests.

To run only these read-only suites after setting up a PDI and OAuth:

```bash
RUN_E2E=true WRITE_ENABLED=false SCRIPTING_ENABLED=false \
  npx vitest run -c vitest.e2e.config.ts \
  tests/e2e/smart-query.e2e.test.ts \
  tests/e2e/usem-read.e2e.test.ts \
  tests/e2e/now-assist-read.e2e.test.ts \
  tests/e2e/store-read.e2e.test.ts
```

The Now Assist metadata tests run only with `NOW_ASSIST_ENABLED=true`.
Missing plugins or test data are skipped with a reason; API and ACL errors count as failures.
See the [E2E record](docs/E2E_READ_COVERAGE_2026-09-26.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

---

## FAQ

**Do I need to know the ServiceNow API?**  
No. Just ask in your own words, for example "List the P1 incidents". The server makes the API calls.

**Is it safe to connect to production?**  
With `WRITE_ENABLED=false` (the default), the server's write tools are disabled and it only reads. Before enabling writes, always check the behavior in a development environment.

**Is it free?**  
The server itself is free under the MIT license. You can also get a free ServiceNow PDI (Personal Developer Instance) at [developer.servicenow.com](https://developer.servicenow.com). Charges for the AI client (such as Claude Pro) depend on that service.

**What is MCP?**  
MCP stands for Model Context Protocol, a standard way for AI clients to call external tools. Claude, Cursor and others support it. This server follows MCP, so a compatible AI can discover and use its tools once it is configured.

**Can I connect to more than one instance?**  
Yes. Define dev / staging / prod in `instances.json`, then just say "Switch to the production instance".

---

## Documentation

| Guide | Contents |
|-------|------|
| [docs/INSTALLATION.md](docs/INSTALLATION.md) | Installation and environment variable reference |
| [docs/CLIENT_SETUP.md](docs/CLIENT_SETUP.md) | Setup for Claude, Cursor, OpenAI and Gemini |
| [docs/SERVICENOW_OAUTH_SETUP.md](docs/SERVICENOW_OAUTH_SETUP.md) | Creating the ServiceNow OAuth application (detailed) |
| [docs/TOOL_PACKAGES.md](docs/TOOL_PACKAGES.md) | Role-based packages in detail |
| [docs/TOOLS.md](docs/TOOLS.md) | Parameters and permission requirements of all tools |
| [docs/MULTI_INSTANCE.md](docs/MULTI_INSTANCE.md) | Multi-instance configuration |
| [docs/NOW_ASSIST.md](docs/NOW_ASSIST.md) | Now Assist / AI integration |
| [docs/ATF.md](docs/ATF.md) | ATF testing guide |
| [EXAMPLES.md](EXAMPLES.md) | 120+ practical examples |
| [SECURITY.md](SECURITY.md) | Security policy and vulnerability reporting (Japanese) |
| [CHANGELOG.md](CHANGELOG.md) | Change history |

---

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before sending a pull request.  
Bug reports and feature requests → [open an issue](https://github.com/tedorigawa001/ServiceNow-MCP/issues)

---

## Security

If you find a vulnerability, **do not post it in a public issue**. Follow the responsible disclosure process in [SECURITY.md](SECURITY.md).

---

## License

[MIT](LICENSE) — free for personal and commercial use.

---

<div align="center">

**503 tools · 47 modules · runs on your own PC · open source forever**

If this helped you, please give it a ⭐ star — it helps others find it.

[![GitHub Stars](https://img.shields.io/github/stars/tedorigawa001/ServiceNow-MCP?style=social)](https://github.com/tedorigawa001/ServiceNow-MCP/stargazers)

</div>
