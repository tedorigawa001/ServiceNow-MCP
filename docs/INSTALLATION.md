# servicenow-mcp — Installation Guide

Complete setup instructions for connecting servicenow-mcp to ServiceNow and any AI client.

**Estimated Time**: 5 minutes (wizard) or 20-30 minutes (manual)
**Difficulty**: Beginner-friendly

---

## Table of Contents

- [Option A: Interactive Setup Wizard (Recommended)](#option-a-interactive-setup-wizard)
- [Option B: Manual Setup](#option-b-manual-setup)
- [System Prerequisites](#system-prerequisites)
- [ServiceNow OAuth 2.0 Setup](#servicenow-oauth-20-setup)
- [Streamable HTTP MCP transport](#streamable-http-mcp-transport)
- [Verification and Testing](#verification-and-testing)
- [Troubleshooting](#troubleshooting)
- [Environment Variables Reference](#environment-variables-reference)
- [Next Steps](#next-steps)

---

## Option A: Interactive Setup Wizard

The fastest way to get started — no config file editing required.

```bash
# Clone and build (Node.js 22.12+ required)
git clone https://github.com/tedorigawa001/ServiceNow-MCP.git
cd ServiceNow-MCP
npm install
npm run build

# Run the wizard
npm run setup
```

The wizard walks you through:

```
Welcome to servicenow-mcp
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Step 1/5 — ServiceNow Instance
  > Instance URL: https://yourcompany.service-now.com
  > Grant type: (1) client_credentials  (2) password  [1]

Step 2/5 — Credentials
  > Client ID: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
  > Client Secret: ••••••••

Step 3/5 — Testing connection...
  ✓ Connected to yourcompany.service-now.com (Yokohama)
  ✓ User: admin (System Administrator)

Step 4/5 — Permissions & Role
  > Tool package: (1) full  (2) service_desk  (3) platform_developer  ... [1]
  > Enable writes? (y/N): n

Step 5/5 — Install into AI client
  Detected: ✓ Claude Desktop  ✓ Cursor  ✗ VS Code (not found)
  > Install into: (1) Claude Desktop  (2) Cursor  (3) Both  (4) .env only
  ✓ Written: ~/Library/Application Support/Claude/claude_desktop_config.json
  ✓ Restart Claude Desktop to activate
```

**Additional commands:**

```bash
npm run setup -- --add             # Add a second instance
node dist/cli/index.js instances list    # List configured instances
node dist/cli/index.js instances remove dev # Remove an instance
node dist/cli/index.js auth login        # Per-user OAuth login
node dist/cli/index.js auth whoami       # Show active ServiceNow user
```

---

## Option B: Manual Setup

### Step 1: Clone and build

```bash
git clone https://github.com/tedorigawa001/ServiceNow-MCP.git
cd ServiceNow-MCP
npm install
npm run build
```

### Step 2: Configure

Create a file named `.env` in the repository root with your ServiceNow credentials (minimum required). It is read when the server starts with the repository as its working directory; otherwise set the values in `env` as in Step 3.

```env
SERVICENOW_INSTANCE_URL=https://yourcompany.service-now.com
SERVICENOW_OAUTH_CLIENT_ID=your_client_id
SERVICENOW_OAUTH_CLIENT_SECRET=your_client_secret
```

### Step 3: Point your AI client at the server

Add to your AI client config (`dist/server.js` is the MCP entry point):

```json
{
  "mcpServers": {
    "servicenow": {
      "command": "node",
      "args": ["/absolute/path/to/servicenow-mcp/dist/server.js"],
      "env": {
        "SERVICENOW_INSTANCE_URL": "https://yourcompany.service-now.com",
        "SERVICENOW_OAUTH_CLIENT_ID": "your_client_id",
        "SERVICENOW_OAUTH_CLIENT_SECRET": "your_client_secret"
      }
    }
  }
}
```

Config file locations by client:

| Client | Config path |
|--------|------------|
| Claude Desktop (macOS) | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Claude Desktop (Windows) | `%APPDATA%\Claude\claude_desktop_config.json` |
| Claude Desktop (Linux) | `~/.config/Claude/claude_desktop_config.json` |
| Cursor | `~/.cursor/mcp.json` |
| VS Code | `.vscode/mcp.json` (use `"servers"` key + `"type": "stdio"`) |
| Windsurf | `~/.codeium/windsurf/mcp_config.json` |
| Continue.dev | `~/.continue/config.json` |

Full per-client guides → [docs/CLIENT_SETUP.md](CLIENT_SETUP.md)

---

## System Prerequisites

- **Node.js 22.12.0 or higher** — [nodejs.org](https://nodejs.org/)
- A ServiceNow instance (admin access for OAuth setup)
- macOS: Homebrew `brew install node`; Linux: use your package manager

---

## ServiceNow OAuth 2.0 Setup

OAuth 2.0 is the recommended authentication method for production deployments.

**Full OAuth setup guide → [SERVICENOW_OAUTH_SETUP.md](SERVICENOW_OAUTH_SETUP.md)**

### Quick Setup

1. In ServiceNow: **System OAuth > Application Registry > New > New Inbound Integration Experience**  
   *(do **not** select the "[Deprecated UI]" options)*
2. Set **Name**: `servicenow-mcp`, **Token Format**: `JWT`, **Access Token Lifespan**: `1800`
3. For **Client Credentials** grant: set a **Default Grant user** (determines API user context)  
   For **Password Grant**: enable **Password Grant** and **Refresh Token** grant types
4. Copy the **Client ID** and **Client Secret** (shown only once)

Test client credentials:

```bash
curl -X POST "https://YOUR-INSTANCE.service-now.com/oauth_token.do" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=client_credentials&client_id=CLIENT_ID&client_secret=CLIENT_SECRET"
```

---

## Streamable HTTP MCP transport

By default the server uses stdio. To serve MCP over HTTP instead, set a random, high-entropy `MCP_HTTP_AUTH_TOKEN` as well; without it, every request to `/mcp` is rejected with HTTP 401.

```bash
MCP_TRANSPORT=http \
MCP_HTTP_AUTH_TOKEN=replace-with-a-random-secret \
node dist/server.js
```

HTTP clients must send `Authorization: Bearer <MCP_HTTP_AUTH_TOKEN>` on each `/mcp` request. For externally exposed deployments, also set explicit `MCP_HTTP_CORS_ORIGIN`, `MCP_HTTP_ALLOWED_HOSTS`, and `MCP_HTTP_ALLOWED_ORIGINS` values.

The transport limits each JSON-RPC request to 1 MiB, permits at most 100 active sessions, and expires idle sessions after 30 minutes by default. Tune `MCP_HTTP_MAX_BODY_BYTES`, `MCP_HTTP_MAX_SESSIONS`, and `MCP_HTTP_SESSION_IDLE_TIMEOUT_MS` only for a known workload.

---

## Verification and Testing

### Using the wizard

After `npm run setup` completes, restart your AI client and test:

```
List my 5 most recent open incidents
```

The AI should call `query_records` and return results.

### Manual verification

1. Restart your AI client (Claude Desktop, Cursor, etc.)
2. Ask: *"Get the schema for the incident table"* — should call `get_table_schema`
3. Ask: *"Show me 5 open P1 incidents"* — should call `query_records`
4. Ask: *"Create a test incident"* — should fail if `WRITE_ENABLED=false` (expected)

### Verify slash commands and @ mentions

In Claude Desktop or Cursor, type `/` — you should see the servicenow-mcp slash commands appear in the command palette.

Type `@my-incidents` in a message to pull your open incidents into context.

---

## Troubleshooting

### Issue 1: "Cannot find module 'dist/server.js'"

**Cause**: Incorrect path or build not completed

**Solution**:
1. Navigate to repository:
   ```bash
   cd /path/to/servicenow-mcp
   ```
2. Rebuild:
   ```bash
   npm run build
   ```
3. Get absolute path:
   ```bash
   pwd
   ```
4. Update `args` in configuration with correct absolute path

### Issue 2: "AUTHENTICATION_FAILED"

**Cause**: Invalid OAuth credentials

**Solution**:
1. Verify Client ID and Client Secret are correct
2. Test OAuth with curl command (see OAuth Setup section)
3. Check username and password are correct
4. Verify OAuth application is **Active** in ServiceNow
5. Ensure **Password Grant** is enabled in OAuth application

### Issue 3: MCP Server Not Showing in Claude Desktop

**Cause**: Configuration file syntax error or wrong location

**Solution**:
1. **Validate JSON syntax**: Use https://jsonlint.com/
2. **Check file location**: Ensure `claude_desktop_config.json` is in correct directory
3. **Check for trailing commas**: JSON doesn't allow trailing commas
4. **Restart completely**: Fully quit and relaunch Claude Desktop
5. **Check logs**: Look for error messages in Claude Desktop console

### Issue 4: "WRITE_NOT_ENABLED" When Creating Records

**Cause**: Write operations disabled by default (expected behavior)

**Solution**:
- This is **expected** for read-only mode
- To enable write operations: Set `WRITE_ENABLED=true` in configuration
- **Warning**: Only use in dev/test environments, not production

### Issue 5: "Request timeout" or Slow Responses

**Cause**: Network latency or complex queries

**Solution**:
```json
"env": {
  ...
  "REQUEST_TIMEOUT_MS": "60000",  // Increase to 60 seconds
  "MAX_RETRIES": "5"               // Increase retry attempts
}
```

---

## Next Steps

- Browse 120+ examples: [EXAMPLES.md](../EXAMPLES.md)
- Full client setup for every AI tool: [CLIENT_SETUP.md](CLIENT_SETUP.md)
- App builder (Lovable/Bolt/v0): [../clients/lovable/SETUP.md](../clients/lovable/SETUP.md)
- Issues: https://github.com/tedorigawa001/ServiceNow-MCP/issues

---

## Environment Variables Reference

### ServiceNow Connection (required)

| Variable | Description | Example |
|----------|-------------|---------|
| `SERVICENOW_INSTANCE_URL` | Instance URL (no trailing slash) | `https://yourco.service-now.com` |

### OAuth 2.0

| Variable | Description |
|----------|-------------|
| `SERVICENOW_OAUTH_CLIENT_ID` | OAuth Client ID |
| `SERVICENOW_OAUTH_CLIENT_SECRET` | OAuth Client Secret |
| `SERVICENOW_OAUTH_USERNAME` | Service account username |
| `SERVICENOW_OAUTH_PASSWORD` | Service account password |

### Permission Tiers

| Variable | Default | Description |
|----------|---------|-------------|
| `WRITE_ENABLED` | `false` | Create/update/delete operations |
| `CMDB_WRITE_ENABLED` | `false` | CMDB CI write (requires WRITE_ENABLED) |
| `SCRIPTING_ENABLED` | `false` | Business rules, script includes (requires WRITE_ENABLED) |
| `NOW_ASSIST_ENABLED` | `false` | Now Assist / Generative AI tools |
| `ATF_ENABLED` | `false` | ATF test execution |

### Tool Packaging

| Variable | Default | Description |
|----------|---------|-------------|
| `MCP_TOOL_PACKAGE` | `full` | `full`, `service_desk`, `platform_developer`, `portal_developer`, `integration_engineer`, `itom_engineer`, `agile_manager`, `ai_developer`, `devops_engineer`, `itam_analyst`, ... |

### Multi-Instance

| Variable | Description |
|----------|-------------|
| `SN_INSTANCES_CONFIG` | Path to `instances.json` |
| `SN_INSTANCE_<NAME>_URL` | Instance URL (env-var multi-instance) |

### Streamable HTTP transport

| Variable | Default | Description |
|----------|---------|-------------|
| `MCP_TRANSPORT` | `stdio` | Set to `http` for Streamable HTTP |
| `MCP_HTTP_AUTH_TOKEN` | (required for HTTP) | Bearer token for `/mcp` |
| `MCP_HTTP_PORT` | `3000` | Port to listen on |
| `MCP_HTTP_HOST` | `127.0.0.1` | Bind address |

All HTTP settings → [README](../README.md#transports-stdio--http)

---

**Need help?** Check [Troubleshooting](#troubleshooting) above or file an issue at https://github.com/tedorigawa001/ServiceNow-MCP/issues
