# Lovable + servicenow-mcp Setup Guide

Use servicenow-mcp with app builders such as [Lovable](https://lovable.dev), [Bolt](https://bolt.new), [v0](https://v0.dev), or [Replit](https://replit.com).

servicenow-mcp is an MCP server. It has no REST API, so an app cannot call its tools with a plain HTTP request; it needs an MCP client.

## Use it as an MCP server in the builder (build time)

If your builder lets you configure MCP servers, add servicenow-mcp so that its AI assistant can look at your ServiceNow instance while it generates code. The AI can then:

- Query your actual table schemas to generate correct field names
- Look up real records for realistic UI states

How to connect depends on what the builder supports:

- **The builder runs on your PC and can start a stdio server**: use the same `command`, `args` and `env` as in the [Claude Desktop setup](../claude-desktop/SETUP.md) or [Cursor setup](../cursor/SETUP.md).
- **The builder connects to a URL**: start the Streamable HTTP transport and give the builder the `/mcp` URL and the bearer token.

  ```bash
  MCP_TRANSPORT=http \
  MCP_HTTP_AUTH_TOKEN=replace-with-a-random-secret \
  node dist/server.js
  # → http://127.0.0.1:3000/mcp
  ```

  A builder that runs in the cloud cannot reach `127.0.0.1` on your PC. Before exposing the server to a network, read [Streamable HTTP MCP transport](../../docs/INSTALLATION.md#streamable-http-mcp-transport).

Start with `WRITE_ENABLED=false` (the default) so that the builder can only read.

## Calling ServiceNow from the app you build

Do not put `MCP_HTTP_AUTH_TOKEN` or ServiceNow credentials in browser code. Anything in the front end, including variables with the `VITE_` prefix, can be read by every user of the app.

Call ServiceNow from the app's server side instead, for example from a backend or edge function that keeps the credentials as secrets. That code can use the ServiceNow REST API directly, or an MCP client library connected to `/mcp`.
