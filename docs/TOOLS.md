# Tool Reference — servicenow-mcp

Complete reference for all tools across all ServiceNow modules. A `table` parameter is available only where shown below.

**Records looked up by number.** Every tool that accepts a record number (INC, CHG, PRB, TASK, KB, REQ, RITM, HR and CSM cases, Discovery runs, alerts, GRC risks / indicators / policies / controls / exceptions / issues / audit engagements and control tests, and the USEM / VR / security records) also accepts a sys_id. Record numbers are not guaranteed unique — a reset number counter or loaded demo data can issue numbers that already exist — so when a number matches more than one record the tool fails with **`AMBIGUOUS_NUMBER`** and lists the candidates (sys_id, created date, short description, newest first) instead of acting on the first match. Pass the sys_id. Write tools that take a number (`schedule_cab_meeting`, `retire_knowledge_article`, `acknowledge_alert` and the other alert actions) change nothing in that case.

## Permission Tiers

| Tier | Requirement | Applies To |
|------|-------------|------------|
| Read | None (default) | All query/get/list tools |
| Write | `WRITE_ENABLED=true` | Create, update, resolve, order, approve |
| CMDB Write | `WRITE_ENABLED=true` + `CMDB_WRITE_ENABLED=true` | CI create/update/relate |
| Scripting | `WRITE_ENABLED=true` + `SCRIPTING_ENABLED=true` | Business rules, script includes, changesets |
| Now Assist | `NOW_ASSIST_ENABLED=true` | AI summaries, NLQ, agentic playbooks |
| ATF | `ATF_ENABLED=true` | Run test suites and individual tests |

`import_cmdb_data`, `create_ci_relationship`, and `run_discovery_scan` use the CMDB Write tier. `create_import_set_row` must include the owning `import_set_sys_id`; ServiceNow system fields cannot be supplied. Both Import Set write tools verify through `sys_db_object` that `staging_table` extends `sys_import_set_row` before writing, so they cannot be used to write to arbitrary tables.

---

## Core & CMDB (25 tools)

### query_records
Query records from any ServiceNow table with filtering, sorting and pagination.

**Parameters**:
- `table` (required) — Table name (e.g. `incident`, `sys_user`)
- `query` — Encoded query string (e.g. `state=1^priority=1`)
- `fields` — Comma-separated list of fields to return
- `limit` — Max records to return (default: 100)
- `offset` — Pagination offset

### get_record
Retrieve a single record by sys_id.

**Parameters**:
- `table` (required) — Table name
- `sys_id` (required) — Record sys_id

### get_table_schema
Get field definitions and metadata for a table.

**Parameters**:
- `table` (required) — Table name

### get_user
Look up a ServiceNow user by username, email, or sys_id.

**Parameters**:
- `user_identifier` (required) — Username, email, or sys_id

### get_group
Look up a ServiceNow group by name or sys_id.

**Parameters**:
- `group_identifier` (required) — Group name or sys_id

### search_cmdb_ci
Search CMDB configuration items by name or class.

**Parameters**:
- `query` — CI name or encoded search query
- `limit` — Max records (default: 25)

### get_cmdb_ci
Get full details of a CMDB configuration item.

**Parameters**:
- `sys_id` (required) — CI sys_id

### list_relationships
List relationships for a CMDB CI.

**Parameters**:
- `ci_sys_id` (required) — CI sys_id
- `relationship_type` — Filter by relationship type

### list_discovery_schedules
List active Discovery schedules and their status.

**Parameters**:
- `active` — Filter by active status (default: true)
- `limit` — Max records

### list_mid_servers
List MID server status and version information.

**Parameters**:
- `status` — Filter by status (`up`, `down`)

### list_active_events
List Event Management **events** (`em_event`), newest first. By default only **unprocessed** events are returned — state `Ready` (not yet turned into an alert) or `Error` (processing failed). For the alerts operators act on, see [Event Management — Alerts](#event-management--alerts-6-tools). Requires the Event Management plugin.

**Parameters**:
- `state` — `unprocessed` (default), `Ready`, `Processed`, `Error`, `Ignored`, or `all`
- `query` — Additional encoded query (e.g. `severity=1`); a state clause here overrides the `state` default
- `limit` — Max records (default 10)

### cmdb_health_dashboard
Get CMDB health metrics and stale CI counts.

**Parameters**: None

### service_mapping_summary
Get Service Mapping application service summaries.

**Parameters**:
- `limit` — Max services to return

### natural_language_search
Search records using a plain English question.

**Parameters**:
- `query` (required) — Natural language question

### natural_language_update
Update a record using natural language instructions. **[Write]**

**Parameters**:
- `table` (required)
- `instruction` (required) — Plain English update instruction

### list_instances
List configured ServiceNow instances.

**Parameters**: None

### switch_instance
Switch the active instance for this MCP connection.

**Parameters**:
- `name` (required) — Configured instance name

### get_current_instance
Get the active instance name and URL for this MCP connection.

**Parameters**: None

### create_ci_relationship
Create a relationship between two CIs. **[CMDB Write]**

**Parameters**:
- `parent` (required) — Parent CI sys_id
- `child` (required) — Child CI sys_id
- `type` (required) — Relationship type, e.g. `Runs on::Runs`

### cmdb_impact_analysis
Trace downstream impact through CI relationships.

**Parameters**:
- `ci_sys_id` (required)
- `depth` — Traversal depth (default 2)

### run_discovery_scan
Schedule a one-time Discovery scan. **[CMDB Write]**

**Parameters**:
- `schedule_id` (required) — Discovery schedule sys_id
- `mid_server` — Optional MID server sys_id

### describe_table
Return a full `sys_dictionary` schema, including inherited fields when requested.

**Parameters**:
- `table` (required)
- `include_inherited` — Include parent-table fields (default false)

### check_table_access
Safely probe the configured account's read and write access for up to 20 tables. Each result carries a `status` that explains *why* access failed: `not_installed` (Invalid table — the providing plugin/app is absent), `no_access` (table exists but ACL denies this account), `empty` (readable but zero rows — truly empty or ACL row filtering), or `accessible`. Doubles as a plugin-installation check.

**Parameters**:
- `tables` (required) — Table names
- `check_write` — Perform the non-destructive write probe (default true)

### get_integration_health
Report Vulnerability Response integration-run health and silent stalls.

**Parameters**:
- `days` — Look-back window (default 7, max 365)
- `source` — Integration source filter

---

## Natural-language Query (1 tool)

### smart_query
Resolve natural-language requests into a ServiceNow table and encoded query, then optionally execute it. Japanese input is supported; unmatched conditions are returned in `unmatched_intents`.

**Parameters**:
- `description` (required) — Natural-language request
- `table` — Override the resolved table
- `limit` — Result limit when executing (default 10, max 1000)
- `execute` — Set `false` to preview only (default true)

---

## ServiceNow Store (3 tools)

These call store.servicenow.com's public catalog API. Per-version release notes are not stored in any instance table (App Manager also fetches them remotely), so this is the only programmatic source. `search_store_apps` / `get_store_app_versions` never touch the instance; `check_app_upgrade` also reads `sys_scope` on the configured instance.

### search_store_apps
Search the public ServiceNow Store catalog by keyword.

**Parameters**:
- `query` (required) — Search keywords, e.g. `vulnerability response`
- `limit` — Max results (default 10, max 50)

### get_store_app_versions
Get version history with release notes (new features / bug fixes) for a Store app. Useful for upgrade planning: compare against the installed version from `sys_app_version` / `sys_scope`.

**Parameters**:
- `listing_id` (required) — 32-char Store listing sys_id (from `search_store_apps`)
- `limit` — Max versions, newest first (default 5, max 20)
- `include_notes` — Include release-notes text (default true)

### check_app_upgrade
Compare the installed version of a scoped app (`sys_scope`) against the public Store version history and return release notes for every newer version. Store apps (VR, ACC Framework, ...) upgrade independently of platform releases, so this is the upgrade-planning primitive. When resolved via search, `matched_by`/`matched_title` show how the listing was chosen — verify on `first_result` matches.

**Parameters**:
- `scope` (required) — App scope on the instance (e.g. "sn_vul", "sn_agent")
- `listing_id` — Skip the catalog search
- `store_query` — Override the search keywords (default: app name from sys_scope)
- `include_notes` — Release notes for newer versions (default true)
- `max_newer` — Max newer versions returned (default 10, max 20)

---

## Incident Management (7 tools)

### create_incident
Create a new incident. **[Write]**

**Parameters**:
- `short_description` (required)
- `urgency` — `1` (High), `2` (Medium), `3` (Low)
- `impact` — `1`, `2`, `3`
- `description`
- `assignment_group`
- `caller_id`

### get_incident
Get incident details by number or sys_id.

**Parameters**:
- `identifier` (required) — Incident number (INC0001234) or sys_id

### update_incident
Update an existing incident. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — Object with fields to update

### resolve_incident
Resolve an incident with resolution code and notes. **[Write]**

**Parameters**:
- `sys_id` (required)
- `close_code` (required) — Resolution code
- `close_notes` (required) — Resolution notes

### close_incident
Close a resolved incident. **[Write]**

**Parameters**:
- `sys_id` (required)

### add_work_note
Add a work note (internal) to any task record. **[Write]**

**Parameters**:
- `table` (required) — e.g. `incident`
- `sys_id` (required)
- `note` (required)

### add_comment
Add a customer-visible comment to a task record. **[Write]**

**Parameters**:
- `table` (required)
- `sys_id` (required)
- `comment` (required)

---

## Problem Management (4 tools)

### create_problem
Create a new problem record. **[Write]**

**Parameters**:
- `short_description` (required)
- `description`
- `assignment_group`

### get_problem
Get problem details by number or sys_id.

**Parameters**:
- `identifier` (required)

### update_problem
Update an existing problem. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `name`, `script`, `run_type`, `run_time`, `run_period`, `active`

### resolve_problem
Mark a problem as resolved with fix notes. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fix_notes` (required)

---

## Change Management (6 tools)

### create_change_request
Create a new change request record. **[Write]**

**Parameters**:
- `short_description` (required)
- `description`
- `type` — `normal`, `standard`, `emergency`
- `assignment_group`
- `risk` — `1` (High) to `4` (Low)

### get_change_request
Get change request details by number or sys_id.

**Parameters**:
- `identifier` (required)

### list_change_requests
List change requests with optional filters.

**Parameters**:
- `state` — Change state filter
- `type` — `normal`, `standard`, `emergency`
- `limit`

### update_change_request
Update an existing change request. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `name`, `id`, `template`, `css`, `client_script`, `script`, `server_script`, `option_schema`, `demo_data`

### submit_change_for_approval
Move a change request to the approval state. **[Write]**

**Parameters**:
- `sys_id` (required)

### close_change_request
Close a change request after implementation. **[Write]**

**Parameters**:
- `sys_id` (required)
- `close_code`
- `close_notes`

---

## Task Management (4 tools)

### get_task
Get task details by number or sys_id.

**Parameters**:
- `identifier` (required)

### list_my_tasks
List tasks assigned to the current user.

**Parameters**:
- `state` — Filter by state
- `limit`

### update_task
Update a task record. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `short_description`, `description`, `state`, `priority`, `assigned_to`, `assignment_group`, `work_notes`, `comments`, `close_notes`, `due_date`, `active`

### complete_task
Mark a task as complete. **[Write]**

**Parameters**:
- `sys_id` (required)
- `close_notes`

---

## Knowledge Base (6 tools)

### list_knowledge_bases
List available knowledge bases.

**Parameters**:
- `active` — Filter by active (default: true)

### search_knowledge
Search knowledge articles across all bases.

**Parameters**:
- `query` (required) — Search text
- `kb_sys_id` — Limit to specific knowledge base
- `limit`

### get_knowledge_article
Get full knowledge article content.

**Parameters**:
- `sys_id` (required)

### create_knowledge_article
Create a new knowledge article. **[Write]**

**Parameters**:
- `short_description` (required) — Article title
- `text` (required) — Article body (HTML)
- `kb_knowledge_base` — Knowledge base sys_id
- `category`

### update_knowledge_article
Update an existing knowledge article. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required)

### publish_knowledge_article
Publish a draft knowledge article. **[Write]**

**Parameters**:
- `sys_id` (required)

---

## Service Catalog, Approvals & SLA (21 tools)

### list_catalog_items
List service catalog items.

**Parameters**:
- `category` — Filter by category
- `limit`

### search_catalog
Search for catalog items by name or description.

**Parameters**:
- `query` (required)
- `limit`

### get_catalog_item
Get full details of a catalog item including variables.

**Parameters**:
- `sys_id_or_name` (required)

### order_catalog_item
Place an order for a catalog item. **[Write]**

**Parameters**:
- `sys_id` (required) — Catalog item sys_id
- `quantity` — Default: 1
- `variables` — Key/value pairs for item variables

### create_catalog_item
Create a new service catalog item. **[Write]**

**Parameters**:
- `name` (required)
- `short_description` (required)
- `description`
- `category`
- `price`
- `delivery_time`
- `active`
- `roles`

### update_catalog_item
Update an existing catalog item. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — Key/value fields to update

### create_catalog_variable
Create a variable for a catalog item. **[Write]**

**Parameters**:
- `cat_item_id` (required)
- `name` (required)
- `question_text` (required)
- `type`
- `mandatory`
- `order`
- `default_value`

### create_catalog_ui_policy
Create a catalog UI policy for a catalog item. **[Write]**

**Parameters**:
- `cat_item_id` (required)
- `short_description` (required)
- `conditions`
- `reverse_if_false`

### list_requests
List service catalog requests (`sc_request`) with optional filters.

**Parameters**:
- `state` — `open`, `closed_complete`, `closed_incomplete`, `closed_cancelled`
- `requested_for` — User sys_id or username
- `query` — Additional encoded query filter
- `limit`

### get_request
Get a service catalog request by REQ number or sys_id, including requested items.

**Parameters**:
- `number_or_sysid` (required) — REQ number or 32-character sys_id

### list_request_items
List requested items (`sc_req_item`) for a request or catalog item.

**Parameters**:
- `request_sysid` — Parent request sys_id
- `cat_item_sysid` — Catalog item sys_id
- `stage` — `request`, `approval`, `fulfillment`, `delivery`, `closed`
- `query` — Additional encoded query filter
- `limit`

### get_request_item
Get a requested item by RITM number or sys_id, including fulfillment tasks.

**Parameters**:
- `number_or_sysid` (required) — RITM number or 32-character sys_id

### cancel_request
Cancel an open service catalog request. **[Write]**

**Parameters**:
- `sys_id` (required) — Request sys_id
- `comments`

### update_request_item
Update a requested item's stage, state, assignment, or work notes. **[Write]**

**Parameters**:
- `sys_id` (required) — Requested item sys_id
- `stage`
- `state`
- `assigned_to`
- `assignment_group`
- `work_notes`

### create_approval_rule
Create an approval rule for matching records. **[Write]**

**Parameters**:
- `name` (required)
- `table` (required)
- `conditions`
- `approver`
- `group`

### get_my_approvals
List pending approval requests for the current user.

**Parameters**:
- `limit`

### list_approvals
List all approval requests with optional filters.

**Parameters**:
- `state` — `requested`, `approved`, `rejected`
- `limit`

### approve_request
Approve a pending approval request. **[Write]**

**Parameters**:
- `sys_id` (required) — Approval record sys_id
- `comments`

### reject_request
Reject a pending approval request. **[Write]**

**Parameters**:
- `sys_id` (required)
- `comments`

### get_sla_details
Get SLA information for a task record.

**Parameters**:
- `task_sys_id` (required)

### list_active_slas
List active SLA records approaching breach.

**Parameters**:
- `table` — Task table (default: `incident`)
- `limit`

---

## User & Group Management (8 tools)

### list_users
List ServiceNow users with optional filters.

**Parameters**:
- `query` — Encoded query
- `active` — Filter by active (default: true)
- `limit`

### create_user
Create a new user. **[Write]**

**Parameters**:
- `user_name` (required)
- `first_name`, `last_name`, `email`, `title`, `department`

### update_user
Update user record fields. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed: `user_name`, `email`, `first_name`, `last_name`, `title`, `department`

### list_groups
List user groups.

**Parameters**:
- `query`
- `limit`

### create_group
Create a new user group. **[Write]**

**Parameters**:
- `name` (required)
- `description`
- `manager`

### update_group
Update a user group. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed: `name`, `description`, `manager`

### add_user_to_group
Add a user to a group. **[Write]**

**Parameters**:
- `user_sys_id` (required)
- `group_sys_id` (required)

### remove_user_from_group
Remove a user from a group. **[Write]**

**Parameters**:
- `user_sys_id` (required)
- `group_sys_id` (required)

---

## Reporting & Analytics (13 tools)

### list_reports
List saved reports in ServiceNow.

**Parameters**:
- `query` — Filter by name or category
- `limit`

### get_report
Get a report definition by sys_id or name.

**Parameters**:
- `identifier` (required)

### run_aggregate_query
Run an aggregate (GROUP BY + COUNT/SUM) query.

**Parameters**:
- `table` (required)
- `group_by` (required) — Field to group by
- `query` — Filter query
- `aggregate` — `COUNT`, `SUM`, `AVG` (default: `COUNT`)

### trend_query
Query record counts over time periods (monthly buckets).

**Parameters**:
- `table` (required)
- `date_field` (required) — Date field to bucket by
- `group_by` — Secondary grouping field
- `query` — Base filter
- `periods` — Number of months to include (default: 6)

### get_performance_analytics
Get Performance Analytics widget data (ServiceNow PA API).

**Parameters**:
- `widget_sys_id` (required) — PA widget sys_id
- `time_range` — e.g. `last_30_days`

### export_report_data
Export records as structured data for a given query.

**Parameters**:
- `table` (required)
- `query`
- `fields` — Comma-separated list
- `format` — `json` (default)

### get_sys_log
Retrieve system log entries.

**Parameters**:
- `level` — `error`, `warning`, `info`
- `source`
- `limit`

### list_scheduled_jobs
List scheduled jobs (sys_trigger records).

**Parameters**:
- `active` — Filter by active
- `limit`

### get_scheduled_job
Get details of a specific scheduled job. **[Read]**

**Parameters**:
- `sys_id` (required)

### create_scheduled_job
Create a new scheduled script job. **[Scripting]**

**Parameters**:
- `name` (required)
- `script` (required) — JavaScript to execute
- `run_type` — `daily`, `weekly`, `monthly`, `periodically`, `once`
- `run_time` — Time to run (HH:MM:SS)
- `active`

### update_scheduled_job
Update a scheduled job's script or schedule. **[Scripting]**

**Parameters**:
- `sys_id` (required)
- `fields` (required)

### trigger_scheduled_job
Trigger a scheduled job to run immediately. **[Write]**

**Parameters**:
- `sys_id` (required) — Scheduled job sys_id

### list_job_run_history
Read **scheduler aggregate history**, not individual job success/failure logs.
The retained tool name is for compatibility; its corrected data contract is
`sys_scheduler_job_history`, grouped by classification and time window.

**Parameters**:

- `job_classification` — Exact classification value, e.g. `Recurring.<job name>`;
  omit to include all classifications. This is not a `sysauto` sys_id.
- `limit` — Integer 1–1000, default 25 aggregate rows.

Compatibility change: `job_sys_id`, `status`, and other unknown arguments are
rejected with `INVALID_REQUEST`, not silently ignored. Those columns do not exist
on this aggregate model. Individual execution outcomes remain unsupported.

Returns `{ count, history, source_table, data_kind, note }`, with
`source_table: "sys_scheduler_job_history"` and `data_kind: "scheduler_aggregate"`.
Outer `count` is the returned **row count**; `history[].count` is each aggregate's
execution count. Rows expose native `job_classification`, `time_range_start`,
`time_range_end`, `average`, `total`, `max_duration`, and `priority` fields, sorted
by `time_range_end` descending. Values are returned in native API form without
unit conversion. Do not infer success/failure or treat overlapping aggregates as
independent execution logs. An empty result does not prove a job never ran.

---

## ATF Testing (9 tools) — Requires `ATF_ENABLED=true`

### list_atf_suites
List Automated Test Framework test suites.

**Parameters**:
- `active` — Filter by active
- `query`
- `limit`

### get_atf_suite
Get ATF test suite details.

**Parameters**:
- `identifier` (required) — sys_id or name

### run_atf_suite
Execute a test suite and return the result sys_id. **[ATF_ENABLED]**

**Parameters**:
- `sys_id` (required) — Suite sys_id

### list_atf_tests
List ATF test cases.

**Parameters**:
- `suite_sys_id` — Filter by suite
- `active`
- `limit`

### get_atf_test
Get ATF test case details.

**Parameters**:
- `sys_id` (required)

### run_atf_test
Execute a single ATF test. **[ATF_ENABLED]**

**Parameters**:
- `sys_id` (required)

### get_atf_suite_result
Get results of an ATF suite run.

**Parameters**:
- `result_sys_id` (required)

### list_atf_test_results
List individual test results within a suite run.

Reads `sys_atf_test_result`; `suite_result_sys_id` filters its `parent` reference.
Returns `{ count, results }` with native `test`, `status`, `output`,
`message_reference`, and `parent` fields (not the former invalid `message` /
`test_suite_result` column names). Empty results are valid; this tool does not run tests.

**Parameters**:
- `suite_result_sys_id`
- `limit`

### get_atf_failure_insight
**Latest release**: Get Failure Insight report showing metadata changes between the last successful and failed run — surfaces role changes and field value changes that caused test failures.

**Parameters**:
- `result_sys_id` (required)

---

## Now Assist / AI (10 tools) — Requires `NOW_ASSIST_ENABLED=true`

### nlq_query
Send a natural language question and get structured query results.

**Parameters**:
- `question` (required) — Plain English question
- `table` — Scope to a specific table

### ai_search
Semantic AI search across knowledge, catalog, and records (ServiceNow AI Search API).

**Parameters**:
- `query` (required)
- `sources` — Array: `kb`, `catalog`, `incident`, etc.
- `limit`

### generate_summary
Generate an AI summary of any record using Now Assist. **[NOW_ASSIST_ENABLED]**

**Parameters**:
- `table` (required)
- `sys_id` (required)

### suggest_resolution
Get AI-powered resolution suggestions based on similar past incidents. **[NOW_ASSIST_ENABLED]**

**Parameters**:
- `incident_sys_id` (required)

### categorize_incident
Predict incident category, assignment group, and priority using Predictive Intelligence. **[NOW_ASSIST_ENABLED]**

**Parameters**:
- `short_description` (required)
- `description`

### get_pi_models
List available Predictive Intelligence models.

**Parameters**: None

### get_virtual_agent_topics
List Virtual Agent topics.

**Parameters**:
- `active`
- `category`
- `limit`

### trigger_agentic_playbook
**Latest release**: Invoke a Now Assist Agentic Playbook. **[NOW_ASSIST_ENABLED]**

**Parameters**:
- `playbook_sys_id` (required)
- `context` — Key/value context object

### get_ms_copilot_topics
**Latest release**: List topics exposed to Microsoft Copilot 365.

**Parameters**: None

### generate_work_notes
Generate AI-drafted work notes for a record based on its current context. **[NOW_ASSIST_ENABLED]**

**Parameters**:
- `table` (required) — Table name
- `sys_id` (required) — Record sys_id
- `context` — Additional context to include in the draft

---

## Scripting (27 tools) — Requires `SCRIPTING_ENABLED=true`

All scripting tools require `WRITE_ENABLED=true` + `SCRIPTING_ENABLED=true`.

### list_business_rules
List business rule definitions.

**Parameters**:
- `table` — Filter by target table
- `active`
- `limit`

### get_business_rule
Get full business rule record including script body.

**Parameters**:
- `sys_id` (required)

### create_business_rule
Create a new business rule. **[Scripting]**

**Parameters**:
- `name` (required)
- `table` (required)
- `when` (required) — `before`, `after`, `async`, `display`
- `script` (required)
- `condition`
- `active`
- `order`
- `action_insert` — fire on insert (default: `true`)
- `action_update` — fire on update (default: `true`)
- `action_delete` — fire on delete (default: `false`, matching the ServiceNow UI default)

For `when` of `before`/`after`/`async`, the rule only fires on operations where the matching `action_*` flag is `true`. A rule with all three false never fires regardless of `when`/`condition`.

### update_business_rule
Update a business rule. **[Scripting]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `name`, `collection`, `when`, `script`, `condition`, `active`, `order`, `action_insert`, `action_update`, `action_delete`

### list_script_includes
List script includes.

**Parameters**:
- `query`
- `active`
- `limit`

### get_script_include
Get full script include record with script body.

**Parameters**:
- `identifier` (required) — sys_id or API name

### create_script_include
Create a new script include. **[Scripting]**

**Parameters**:
- `name` (required)
- `script` (required)
- `api_name`
- `access` — `public` or `package_private`
- `active`

### update_script_include
Update a script include. **[Scripting]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `name`, `script`, `api_name`, `access`, `active`

### list_client_scripts
List client scripts.

**Parameters**:
- `table`
- `type` — `onLoad`, `onChange`, `onSubmit`, `onCellEdit`
- `active`
- `limit`

### get_client_script
Get client script details and body.

**Parameters**:
- `sys_id` (required)

### create_client_script
Create a new client script. **[Scripting]**

**Parameters**:
- `name` (required)
- `table` (required)
- `type` (required)
- `script` (required)
- `field_name`
- `active`
- `global`

### update_client_script
Update a client script. **[Scripting]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `name`, `table`, `type`, `script`, `field_name`, `active`, `global`

### list_changesets
List update sets (changesets).

**Parameters**:
- `state` — `in progress`, `complete`, `ignore`
- `limit`

### get_changeset
Get changeset details.

**Parameters**:
- `identifier` (required) — sys_id or name

### commit_changeset
Commit a changeset. **[Scripting]**

**Parameters**:
- `sys_id` (required)

### publish_changeset
Publish a changeset to the target instance. **[Scripting]**

**Parameters**:
- `sys_id` (required)

### list_ui_policies
List UI policies. **[Scripting]**

**Parameters**:
- `table` — Filter by target table
- `active`
- `limit`

### get_ui_policy
Get UI policy details and actions. **[Scripting]**

**Parameters**:
- `sys_id` (required)

### create_ui_policy
Create a new UI policy. **[Scripting]**

**Parameters**:
- `short_description` (required)
- `table` (required)
- `conditions` — JSON condition string
- `active`

### list_ui_actions
List UI actions (buttons, context menu items). **[Scripting]**

**Parameters**:
- `table` — Filter by target table
- `active`
- `limit`

### get_ui_action
Get UI action details and script. **[Scripting]**

**Parameters**:
- `sys_id` (required)

### create_ui_action
Create a new UI action. **[Scripting]**

**Parameters**:
- `name` (required)
- `table` (required)
- `action_name` (required)
- `script`
- `type`
- `condition`
- `active`
- `form_button`
- `list_button`

### update_ui_action
Update a UI action script or properties. **[Scripting]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `name`, `table`, `action_name`, `script`, `condition`, `action_type`, `active`, `form_button`, `list_button`

### list_acls
List Access Control List rules. **[Scripting]**

**Parameters**:
- `table` — Filter by target table
- `operation` — `read`, `write`, `create`, `delete`
- `active`
- `limit`

### get_acl
Get ACL rule details and condition scripts. **[Scripting]**

**Parameters**:
- `sys_id` (required)

### create_acl
Create a new ACL rule. **[Scripting]**

**Parameters**:
- `name` (required) — `table.operation` format (e.g. `incident.write`)
- `operation` (required) — `read`, `write`, `create`, `delete`
- `active`
- `condition` — Condition script
- `script` — Advanced condition script

### update_acl
Update an existing ACL rule. **[Scripting]**

**Parameters**:
- `sys_id` (required)
- `fields` (required)

---

## Agile / Scrum (9 tools)

Table names use the `AGILE_TABLE_PREFIX` env var (default: `rm_`).

### create_story
Create an agile user story. **[Write]**

**Parameters**:
- `short_description` (required)
- `description`
- `story_points`
- `sprint`
- `epic`
- `assigned_to`

### update_story
Update a user story. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `short_description`, `story_points`, `sprint`, `epic`, `description`, `assigned_to`

### list_stories
List user stories with optional filters.

**Parameters**:
- `sprint`
- `epic`
- `state`
- `limit`

### create_epic
Create an epic. **[Write]**

`rm_epic` has no `project` column (there is no `rm_project` table); epics group by product, theme and parent epic.

**Parameters**:
- `short_description` (required)
- `description`
- `product` — `cmdb_model` sys_id
- `theme` — `scrum_theme` sys_id
- `parent_epic` — `rm_epic` sys_id

### update_epic
Update an epic. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `short_description`, `description`, `product`, `theme`, `parent_epic`

### list_epics
List epics.

**Parameters**:
- `product` — `cmdb_model` sys_id
- `theme` — `scrum_theme` sys_id
- `state`
- `limit`

### create_scrum_task
Create a scrum task. **[Write]**

**Parameters**:
- `short_description` (required)
- `story_sys_id`
- `assigned_to`

### update_scrum_task
Update a scrum task. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `short_description`, `story`, `assigned_to`

### list_scrum_tasks
List scrum tasks.

**Parameters**:
- `story_sys_id`
- `assigned_to`
- `limit`

---

## HR Service Delivery (12 tools)

### create_hr_case
Create a new HR case. **[Write]**

**Parameters**:
- `short_description` (required)
- `hr_service` — HR service sys_id
- `opened_for` — Subject person sys_id
- `description`

### get_hr_case
Get HR case details by number or sys_id.

**Parameters**:
- `identifier` (required)

### update_hr_case
Update an HR case. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required)

### list_hr_cases
List HR cases with optional filters.

**Parameters**:
- `state` — Case state filter
- `hr_service`
- `limit`

### close_hr_case
Close an HR case. **[Write]**

**Parameters**:
- `sys_id` (required)
- `close_notes`

### list_hr_services
List available HR services.

**Parameters**:
- `active` — Filter by active (default: true)
- `limit`

### get_hr_service
Get HR service details.

**Parameters**:
- `sys_id` (required)

### get_hr_profile
Get HR profile for a user.

**Parameters**:
- `user_identifier` (required) — Username, email, or sys_id

### update_hr_profile
Update an HR profile record. **[Write]**

**Parameters**:
- `user_sys_id` (required) — 32-character user sys_id
- `fields` (required) — `department`, `manager`, `location`, `job_title`

### list_hr_tasks
List HR tasks associated with a case.

**Parameters**:
- `case_sys_id` — Filter by parent case
- `limit`

### create_hr_task
Create an HR task. **[Write]**

**Parameters**:
- `short_description` (required)
- `case_sys_id` — Parent HR case
- `assigned_to`

### get_hr_case_activity
Get the activity log for an HR case.

**Parameters**:
- `case_sys_id` (required)

---

## Customer Service Management (11 tools)

### create_csm_case
Create a new CSM case. **[Write]**

**Parameters**:
- `short_description` (required)
- `account` — Account sys_id
- `contact` — Contact sys_id
- `description`
- `priority`

### get_csm_case
Get CSM case details by number or sys_id.

**Parameters**:
- `identifier` (required)

### update_csm_case
Update a CSM case. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required)

### list_csm_cases
List CSM cases with optional filters.

**Parameters**:
- `account` — Filter by account
- `state`
- `limit`

### close_csm_case
Close a CSM case. **[Write]**

**Parameters**:
- `sys_id` (required)
- `close_notes`

### get_csm_account
Get CSM account details.

**Parameters**:
- `sys_id` (required)

### list_csm_accounts
List CSM accounts.

**Parameters**:
- `query`
- `limit`

### get_csm_contact
Get CSM contact details.

**Parameters**:
- `sys_id` (required)

### list_csm_contacts
List CSM contacts.

**Parameters**:
- `account_sys_id` — Filter by account
- `limit`

### get_csm_case_sla
Get SLA details for a CSM case.

**Parameters**:
- `case_sys_id` (required)

### list_csm_products
List products associated with CSM cases.

**Parameters**:
- `limit`

---

## Security Operations (12 tools)

### create_security_incident
Create a security incident. **[Write]**

**Parameters**:
- `short_description` (required)
- `severity` — `1` (Critical) to `4` (Low)
- `category`
- `description`

### get_security_incident
Get security incident details.

**Parameters**:
- `identifier` (required)

### update_security_incident
Update a security incident. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required)

### list_security_incidents
List security incidents.

**Parameters**:
- `state`
- `severity`
- `limit`

### list_vulnerabilities
List vulnerability entries.

**Parameters**:
- `state` — `open`, `in_progress`, `resolved`
- `risk_rating`
- `limit`

### get_vulnerability
Get vulnerability details.

**Parameters**:
- `sys_id` (required)

### update_vulnerability
Update a vulnerability record. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required)

### get_threat_intelligence
Get threat intelligence entries from the ServiceNow threat feed.

**Parameters**:
- `type` — Indicator type (e.g. `IP`, `URL`)
- `limit`

### get_security_dashboard
Security posture summary: open security incidents by severity, open vulnerability entries, incidents resolved in the period.

**Parameters**:
- `days` — Look-back period (default 30)

### list_security_playbooks
List Security Incident Response playbooks. These are Process Automation Designer definitions (`sys_pd_process_definition`) shipped in the `sn_si_aw` (SIR Analyst Workspace) scope — the stock Malware / Phishing / Failed Login templates. Requires the SIR plugin.

**Parameters**:
- `active` — Default true
- `query` — Match on playbook label or name
- `limit` — Default 25

### run_security_playbook
Start a SIR playbook on a security incident the way the Analyst Workspace does (`sn_playbook.PlaybookExperience.triggerPlaybook('<package>.<name>', incident)`). The call is made from a run-once Scheduled Script Execution, so the tool needs `SCRIPTING_ENABLED=true`. **[Scripting]**

Guards: drafts and inactive definitions are refused (`CONFLICT`) — the stock templates ship as `status=draft` and must be published (or copied and published) first; a playbook that is already queued or in progress on the incident returns `already_running`; a start that is scheduled but not yet executed returns `already_scheduled`.

**Parameters**:
- `playbook` (required) — sys_id or scoped name (`sys_pd_process_definition.name`); `playbook_sys_id` is accepted as an alias
- `incident_sys_id` (required) — `sn_si_incident` sys_id
- `wait_seconds` — 0–180 (default 0). Polls for the execution (`sys_pd_context`) and returns `playbook_started` with it, otherwise `playbook_scheduled` with the job

### scan_vulnerabilities
Create a Vulnerability Response scan (`sn_vul_scan`) for a set of CIs or Vulnerable Items and hand it to the scanner integration, like the "Initiate Scan" / "Rescan" actions. The scan record, its target links (`sn_vul_m2m_scan_configuration_item` / `sn_vul_m2m_scan_source`) and the move to `processing` are written by a run-once server script, because neither the state (dictionary read-only) nor the links (write ACL) can be set through the Table API — so `SCRIPTING_ENABLED=true` is required. **[Scripting]**

Guards: every target must exist; a target already in a queued/processing/scanning scan returns `already_running`; initiating with no active scanner (`sn_vul_scanner` — Qualys, Tenable, Rapid7, …) is refused (`CONFLICT`) rather than creating a scan that errors out.

**Parameters**:
- `ci_sys_ids` — `cmdb_ci` sys_ids (max 200) — **or**
- `vulnerable_item_sys_ids` — `sn_vul_vulnerable_item` sys_ids (max 200); one source table per scan
- `scanner_sys_id` — Defaults to the active default scanner
- `initiate` — Default true. `false` leaves a Draft scan to launch from the UI (no scanner needed)
- `wait_seconds` — 0–120 (default 30). Returns `scan_initiated` / `scan_drafted` with the scan, or `scan_scheduled` with the job if the scheduler has not run it yet

---

## GRC — Audit Management (5 tools)

Covers the ServiceNow Audit Management app (`sn_audit_*`). Verified against a live PDI — see [GRC_DESIGN.md](GRC_DESIGN.md). Note: `sn_audit_task` itself has 0 direct records; real data lives in its subclasses (`sn_audit_control_test`, `sn_audit_activity`, `sn_audit_interview`, `sn_audit_walkthrough`).

### list_audit_engagements
List Audit Engagements (`sn_audit_engagement`) — the top-level audit project record.

**Parameters**:
- `state` — -5=Scope, 1=Validate, 2=Fieldwork, 3=Closed Complete, 4=Closed Incomplete, 5=Follow Up, 6=Awaiting Approval
- `engagement_type`, `query`, `limit`, `display_value`

### get_audit_engagement
Get a single Audit Engagement by sys_id or number (e.g. `ENG0000104`).

**Parameters**:
- `number_or_sysid` (required)

### list_audit_control_tests
List Control Tests (`sn_audit_control_test`) — the real "audit result" record (there is no `sn_audit_result` table).

**Parameters**:
- `state`, `control`, `test_plan`, `design_effectiveness`, `operation_effectiveness` (`none`/`effective`/`ineffective`), `query`, `limit`, `display_value`

### get_audit_control_test
Get a single Control Test by sys_id or number (e.g. `CTR0000153`).

**Parameters**:
- `number_or_sysid` (required)

### get_grc_audit_dashboard
Summarize Audit posture: Engagement counts by state, Control Test counts by effectiveness, and the top open engagements by high-priority issues.

**Parameters**:
- `top` — default 5, max 50

---

## GRC — Policy and Compliance Management (21 tools)

Covers Entities, Policies, Controls, Control Objectives, Policy Exceptions, and Issues (`sn_grc_*` / `sn_compliance_*`). Verified against a live PDI — see [GRC_DESIGN.md](GRC_DESIGN.md).

### list_grc_entities / get_grc_entity
List/get GRC Entities (`sn_grc_profile`) — the "thing being assessed". No number/state field on this table.

**Parameters** (list): `profile_class`, `cmdb_ci`, `name`, `query`, `limit`, `display_value`
**Parameters** (get): `sys_id` (required)

### create_grc_entity / update_grc_entity
Create/update a GRC Entity. **[Write]** `profile_class` must be a valid `sn_grc_profile_class` sys_id (NOT `sn_grc_profile_type`, a separate unrelated table). `owned_by` is dictionary-mandatory but not enforced by the REST API (the Entity is created with no owner if omitted) — set it to avoid an unowned Entity.

**Parameters** (create): `name` (required), `profile_class` (required), `owned_by` (dictionary-mandatory; recommended), `description`, `cmdb_ci`, `framework`, `functional_domain`
**Parameters** (update): `sys_id` (required), `fields` — allowed: `name`, `description`, `profile_class`, `owned_by`, `cmdb_ci`, `framework`, `functional_domain`

### list_compliance_policies / get_compliance_policy
List/get Compliance Policies (`sn_compliance_policy`, number prefix `POL`).

**Parameters** (list): `state` (draft/review/awaiting_approval/published/retired), `category`, `query`, `limit`, `display_value`
**Parameters** (get): `number_or_sysid` (required)

### create_compliance_policy / update_compliance_policy
Create/update a Compliance Policy. **[Write]** `kb_knowledge_base`, `approval_method`, and `article_template` are dictionary-mandatory on this table; the platform silently defaults them if omitted (does not fail), but pass them explicitly for a specific KB/approval method/template.

**Parameters** (create): `name` (required), `description`, `policy_category`, `category`, `owner`, `owning_group`, `kb_knowledge_base`, `approval_method`, `article_template`
**Parameters** (update): `sys_id` (required), `fields` — allowed: `name`, `description`, `state`, `policy_category`, `category`, `classification`, `owner`, `owning_group`, `kb_knowledge_base`, `approval_method`, `article_template`, `audience`, `valid_from`, `valid_to`

### list_compliance_controls / get_compliance_control
List/get Compliance Controls (`sn_compliance_control`, number prefix `CTRL`).

**Parameters** (list): `state` (draft/attest/review/monitor/retired), `category`, `profile` (Entity sys_id), `key_control`, `query`, `limit`, `display_value`
**Parameters** (get): `number_or_sysid` (required)

### create_compliance_control / update_compliance_control
Create/update a Compliance Control. **[Write]** `implementation_statement` is dictionary-mandatory on this table but not enforced by the REST API (left blank if omitted). **`state` is not writable via REST** — confirmed live (2026-07-13) that PATCHing `state` (e.g. to `attest`) returns HTTP 200 but the value never persists; only the in-app "Attest" UI Action can move a Control into the `attest` state, which is what actually triggers assessment generation (see `list_grc_indicators`-adjacent note in [GRC_DESIGN.md](GRC_DESIGN.md) and the "issuing an assessment" investigation).

**Parameters** (create): `name` (required), `description`, `category`, `key_control`, `frequency`, `profile`, `owner`, `implementation_statement`
**Parameters** (update): `sys_id` (required), `fields` — allowed: `name`, `description`, `category`, `classification`, `key_control`, `frequency`, `assessment_method`, `enforcement`, `owner`, `owning_group`, `profile`, `supplemental_guidance`, `discussion`, `implementation_statement`

### list_control_objectives / get_control_objective
List/get Control Objectives (`sn_compliance_policy_statement`) — sits between Policy and Control. Read-only. No number field.

**Parameters** (list): `state` (draft/review/approved/published/retired), `category`, `query`, `limit`, `display_value`
**Parameters** (get): `sys_id` (required)

### list_policy_exceptions / get_policy_exception
List/get Policy Exceptions (`sn_compliance_policy_exception`, number prefix `PER`). Read-only.

**Parameters** (list): `state` — numeric: 1=New, 2=Analyze, 10=Risk Assessment, 12=Review, 6=Awaiting Approval, 8=Approved, 7=Rejected, 3=Closed
**Parameters** (get): `number_or_sysid` (required)

### list_grc_issues / get_grc_issue
List/get GRC Issues (`sn_grc_issue`, number prefix `IPT`) — the generic finding/gap record for compliance gaps and audit findings.

**Parameters** (list): `state` — numeric: 0=Review, 1=New, 2=Analyze, 5=Respond, 3=Closed Complete, 4=Closed Incomplete
**Parameters** (get): `number_or_sysid` (required)

### create_grc_issue / update_grc_issue
Create/update a GRC Issue. **[Write]**

**Parameters** (create): `short_description` (required), `description`, `profile`, `issue_type`, `classification`, `impact`, `urgency`, `assignment_group`
**Parameters** (update): `sys_id` (required), `fields` — allowed: `short_description`, `description`, `state`, `profile`, `issue_type`, `issue_source`, `classification`, `impact`, `urgency`, `assignment_group`, `assigned_to`, `due_date`, `action_plan`, `recommendation`, `close_notes`

### get_grc_compliance_dashboard
Summarize Compliance posture: Policy/Control/Issue counts by state, and the highest-risk open Policy Exceptions.

**Parameters**:
- `top` — default 5, max 50

---

## GRC — Risk Management (8 tools)

Covers Risks and the Risk Statement library (`sn_risk_*`). Verified against a live PDI — see [GRC_DESIGN.md](GRC_DESIGN.md).

> **Important**: `impact`/`likelihood`/`residual_impact`/`residual_likelihood`/`score`/`residual_score` are NOT writable via these tools. Confirmed live (2026-07-12) that a business rule unconditionally overwrites them on every insert/update regardless of client input. `justification`, `response`, and `classification` return HTTP 200 on write but silently fail to persist. `owner` is auto-synced from the related Entity. Use `list_risk_criteria` to inspect the impact/likelihood/score scale for reference only.

### list_risks / get_risk
List/get Risks (`sn_risk_risk`, number prefix `RK`).

**Parameters** (list): `state` (draft/assess/review/respond/monitor/retired), `profile`, `category`, `query`, `limit`, `display_value`
**Parameters** (get): `number_or_sysid` (required)

### create_risk / update_risk
Create/update a Risk. **[Write]** Only fields confirmed to persist on this instance are exposed.

**Parameters** (create): `statement` (required, sys_id of `sn_risk_definition`), `profile`, `category`, `owning_group`
**Parameters** (update): `sys_id` (required), `fields` — allowed: `statement`, `profile`, `category`, `owning_group`, `apply_reason`

### list_risk_statements / get_risk_statement
List/get the Risk Statement library (`sn_risk_definition`) — 63 seeded rows, reusable risk descriptions referenced by Risk records.

**Parameters** (list): `name`, `limit`
**Parameters** (get): `sys_id` (required)

### list_risk_criteria
List the Impact/Likelihood/Score scale (`sn_risk_criteria`) — 5 rows per type. Reference only.

**Parameters**:
- `type` — `impact`, `likelihood`, or `score`

### get_grc_risk_dashboard
Summarize Risk posture: Risk counts by state, and the highest-scored open risks.

**Parameters**:
- `top` — default 5, max 50

---

## GRC — Indicator / KRI (7 tools)

Covers Indicators (KRI/KPI) measuring a Control or Risk for a given Entity (`sn_grc_indicator`, number prefix `IND`). Verified against a live PDI — see [GRC_DESIGN.md](GRC_DESIGN.md).

> **Important**: `item` on `create_grc_indicator` looks like it should reference a separate "item" table, but `sn_grc_item` turned out to be an abstract base that `sn_compliance_control` and `sn_risk_risk` themselves extend — pass the Control's or Risk's own sys_id directly. `entity` must be the specific Entity already associated with that item (e.g. the Control/Risk's own `profile` field) — confirmed live that a validation business rule rejects (HTTP 403) any other pairing.

### list_grc_indicators / get_grc_indicator
List/get GRC Indicators.

**Parameters** (list): `entity`, `item`, `category`, `last_result_passed`, `active`, `query`, `limit`, `display_value`
**Parameters** (get): `number_or_sysid` (required)

### create_grc_indicator
Create a GRC Indicator. **[Write]** `item` = sys_id of an existing `sn_compliance_control` or `sn_risk_risk` record; `entity` must match that item's own `profile`.

**Parameters**: `entity` (required), `item` (required), `short_description`, `category`, `collection_frequency`, `owner`, `owning_group`

### update_grc_indicator
Update a GRC Indicator by sys_id. **[Write]** `entity`/`item` are intentionally not updatable — recreate the Indicator if it needs to measure a different Control/Risk or Entity.

**Parameters**: `sys_id` (required), `fields` — allowed: `short_description`, `category`, `collection_frequency`, `active`, `owner`, `owning_group`, `instructions`

### list_indicator_results / get_indicator_result
List/get Indicator Results (`sn_grc_indicator_result`) — individual pass/fail collection events. Empty on dev400464 at verification time; included for instances where collection has run.

**Parameters** (list): `indicator`, `passed`, `query`, `limit`, `display_value`
**Parameters** (get): `sys_id` (required)

### get_grc_indicator_dashboard
Summarize Indicator posture: counts by category and by last-result pass/fail.

**Parameters**: None

---

## USEM / Vulnerability Response (38 tools)

USEM (Unified Security Exposure Management) — the modern successor to Vulnerability Response. Covers Vulnerable Items (VI), Remediation Tasks (RT), Vulnerability Groups, NVD entries, automation rules, integrations, remediation SLA (TTR), and approval workflows. Configuration rules and integrations use the new `sn_sec_*` tables (post-USEM-migration).

**Looking up by number.** Tools that accept a VIT / VUL / run number also accept a sys_id. Record numbers are not guaranteed unique — after a number counter reset or a demo-data load, new records can be issued numbers that already exist (seen on a PDI: three Vulnerable Items numbered VIT0010001). When a number matches more than one record, these tools fail with **`AMBIGUOUS_NUMBER`** and list the candidates (sys_id, created date, short description, newest first) instead of silently returning the first match; pass the sys_id. The same applies to `get_security_incident` and `get_vulnerability`.

### list_vulnerable_items
List USEM Vulnerable Items (`sn_vul_vulnerable_item`), ordered by descending risk score.

**Parameters**:
- `state` — Single value or comma list (1=Open, 2=Under Investigation, 10=Awaiting Implementation, …)
- `risk_score_min` — Only VIs with `risk_score` >= this value
- `cmdb_ci` — Affected CI sys_id
- `assignment_group` — Assignment group sys_id
- `query` — Additional raw encoded query appended with `^`
- `limit` (default 25, max 1000)
- `display_value` — Human-readable reference/choice values (`true`) or both (`"all"`)

### get_vulnerable_item
Get a single Vulnerable Item by VI number (`VITxxxxxxx`) or sys_id.

**Parameters**:
- `number_or_sysid` (required)

### list_remediation_tasks
List USEM Remediation Tasks across **both** backing tables — `sn_vul_remediation_task` and `sn_vul_vulnerability` (where the rule engine actually creates RTs; number prefix VUL). Each record carries a `source_table` marker; `by_table` gives per-table counts. Ordered by descending risk score.

**Parameters**:
- `state`, `assignment_group`, `assigned_to`, `query`, `limit`, `display_value`

### get_remediation_task
Get a single Remediation Task by number or sys_id, looking in both backing tables: VUL-prefixed numbers target `sn_vul_vulnerability`; other identifiers try `task_number` on `sn_vul_remediation_task` first, then `number` on `sn_vul_vulnerability`. The result includes `source_table`.

**Parameters**:
- `number_or_sysid` (required)

### list_vulnerability_groups
List Vulnerability Groups (`sn_vul_vulnerability`) — the task-based remediation entity (number prefix VUL).

**Parameters**:
- `state`, `risk_score_min`, `assignment_group`, `query`, `limit`, `display_value`

### get_vulnerability_group
Get a single Vulnerability Group by VUL number or sys_id.

**Parameters**:
- `number_or_sysid` (required)

### create_vulnerability_group
Create a Vulnerability Group / Remediation Task (`sn_vul_vulnerability`). **[Write]**

**Parameters**:
- `short_description` (required), `description`, `assignment_group`, `assigned_to`, `state`, `ttr_target_date`

### update_vulnerability_group
Update a Vulnerability Group — state transitions, (re)assignment, target date. **[Write]**

**Parameters**:
- `sys_id` (required), `state`, `assignment_group`, `assigned_to`, `short_description`, `ttr_target_date`

### create_remediation_task
Create a Remediation Task (`sn_vul_remediation_task`). **[Write]**

**Parameters**:
- `short_description` (required), `description`, `assignment_group`, `assigned_to`, `cmdb_ci`, `sn_vul_entry`, `state`, `ttr_target_date`

### update_remediation_task
Update a Remediation Task by sys_id. **[Write]**

**Parameters**:
- `sys_id` (required), `state`, `assignment_group`, `assigned_to`, `short_description`, `ttr_target_date`

### add_vi_to_remediation_task
Associate a Vulnerable Item with a remediation group via the `sn_vul_m2m_vul_group_item` m2m. **[Write]**

**Parameters**:
- `remediation_group` (required) — sys_id of the backing `sn_vul_vulnerability` group
- `vulnerable_item` (required) — sys_id of the VI

### create_vulnerable_item
Create a Vulnerable Item (`sn_vul_vulnerable_item`) with the `vulnerability` reference intact. A before business rule clears the reference on REST inserts (which silently disables the "Link to Remediation Tasks" automation); the tool re-applies it via PATCH after insert and verifies it stuck (`vulnerability_set` / `vulnerability_restored_via_patch` in the result). **[Write]**

**Parameters**:
- `vulnerability` (required) — sys_id of the vulnerability entry (`sn_vul_entry`, e.g. an NVD entry)
- `cmdb_ci` (required) — sys_id of the affected CI
- `short_description`, `description`, `assignment_group`, `assigned_to`, `state`, `source`

**`short_description` does not stick.** The "Update short description" business rule (sn_vul, before insert) regenerates it as `<vulnerability> detected on <CI>`, so a value passed here cannot be used to tag items or to select them later in a remediation task rule condition (a condition on the generated text — for example the CVE id — still matches). Use **`source`**, which is stored as sent. Fields that a business rule rewrote are reported in the result as `overwritten_fields` with a `warning`.

### list_remediation_task_findings
List VI ↔ Remediation Task links in the `sn_vul_m2m_vul_group_item` m2m, in either direction: give `remediation_task` to list its member VIs, or `vulnerable_item` to list the Remediation Tasks it belongs to (including each task's `auto_vi_refresh`).

**Parameters** (exactly one of the first two):
- `remediation_task` — VUL number or sys_id of the `sn_vul_vulnerability` group
- `vulnerable_item` — VIT number or sys_id
- `limit`

### get_finding_grouping_status
Diagnose why a Vulnerable Item is (not) grouped into a Remediation Task. Returns the VI's grouping preconditions (`vulnerability` / `cmdb_ci` references, `is_in_group`), its m2m links with each task's `auto_vi_refresh`, the active remediation task rules (`sn_sec_rem_task_rule`), and an ordered `diagnosis` (empty vulnerability → no active rules → rule mismatch / not triggered / `auto_vi_refresh=false`).

**Parameters**:
- `vulnerable_item` (required) — VIT number or sys_id

### list_nvd_entries
List NVD entries (`sn_vul_nvd_entry`). Filter by CVE id substring or minimum CVSS v3 base score.

**Parameters**:
- `cve` — CVE id or substring (LIKE match), e.g. `"CVE-2018"`
- `score_min` — Only entries with `v3_base_score` >= this value
- `query`, `limit`

### get_nvd_entry_by_cve
Look up a single NVD entry by exact CVE id.

**Parameters**:
- `cve` (required) — e.g. `"CVE-2018-1002203"`

### get_usem_dashboard
Summarize the USEM posture: VI counts by state, RT counts by state, and the highest-risk open VIs (exact counts via the aggregate API).

**Parameters**:
- `top` — Top-risk VIs to include (default 5, max 50)

### list_usem_rules
List USEM/VR automation rules and configs of a given family. Rule types map to the post-migration `sn_sec_*` tables (e.g. assignment → `sn_sec_wf_assign_rule`, rollup → `sn_sec_wf_rollup_config`).

**Parameters**:
- `rule_type` (required) — `assignment`, `remediation_task`, `remediation_target` (TTR), `risk_calculator`, `calculator_rule`, `risk_field`, `risk_score_weight`, `calculator_config`, `classification`, `classification_rule`, `exception_rule`, `exception_config`, `rollup`, `approval`, `auto_close`, `exclusion`
- `active`, `query`, `limit`, `display_value`

### get_usem_rule
Get the full definition of a single USEM/VR rule.

**Parameters**:
- `rule_type` (required), `sys_id` (required)

### create_usem_rule
Create a USEM/VR automation rule. **[Write — admin-level config change]**

**Parameters**:

- `rule_type` (required), `fields` (required) — allowlisted column/value map for the selected rule type
- `wait_seconds` — Only for script-written fields (`assignment_group_fields`): how long to wait for the run-once job (0–120, default 60)

Every field in `fields` is read back after the write. If ServiceNow did not store one of them,
the tool fails with **`FIELDS_NOT_SAVED`** and names the field, the value sent and the value
stored — the Table API answers 200 even when it drops a value (a read-only option, a field
ACL, or a value outside a choice list), so a successful HTTP response alone is not proof.

For `remediation_task`, writable fields are `rule_name`, `active`, `order`, `table`,
`condition`, `description`, `applies_to`, `assignment_group`, `assignment_type`,
`assignment_group_fields`, and grouping slots `field_1`–`field_6`, `table_1`–`table_6`,
`extended_table_1`–`extended_table_6`. System metadata and lifecycle fields such as
`sys_id`, `sys_domain`, and `marked_for_deletion` are not writable through this tool.
Both write-tool schemas retain `additionalProperties: false`; runtime validation
additionally enforces the selected rule type's allowlist.

`applies_to` is a comma-separated list of **sys_ids from `sn_vul_cmn_finding_table`**,
not a table name. Resolve the record with `table=sn_vul_vulnerable_item` on the target
instance; do not reuse an ID from another instance. The PDI dictionary requires
`rule_name`, `table`, and `applies_to`. For Group by field assignment, the verified
`assignment_type` is `5`, and `assignment_group_fields` contains the finding field
path (for example, `assignment_group`). Choice values may vary by platform version;
verify them on the target instance.

Example (replace the placeholder with the resolved finding-table sys_id):

```json
{
  "rule_type": "remediation_task",
  "fields": {
    "rule_name": "MCP UI E2E - VI to RT",
    "active": false,
    "order": 1000,
    "table": "sn_vul_vulnerable_item",
    "applies_to": "<finding-table-sys-id>",
    "condition": "source=MCP E2E",
    "field_1": "assignment_group",
    "table_1": "sn_vul_vulnerable_item",
    "assignment_type": 5,
    "assignment_group_fields": "assignment_group"
  }
}
```

Create inactive, read back with `get_usem_rule`, then enable with
`set_usem_rule_active` after verifying the scope and grouping configuration.
Successful rule creation alone does not prove automatic VI → RT grouping.

**Choose a `condition` on a field the platform keeps.** A Vulnerable Item's
`short_description` is regenerated on insert (`<vulnerability> detected on <CI>`), so a
condition on a test string supplied at creation, such as `short_descriptionSTARTSWITHMCP-UI-E2E-`,
never matches — this is exactly why the 2026-09-15 test rule grouped nothing. (A condition on the
generated text, such as the CVE id, does match.) The example selects test items by `source`, which
`create_vulnerable_item` stores as sent.

PDI verification (2026-10-14): with this rule active and three Vulnerable Items for the same
CVE created with `source` "MCP E2E" — two assigned to Network, one to Database — the
"Link to Remediation Tasks" business rule grouped the two Network items into one remediation
task and the Database item into a second, each task assigned to its group. The evaluation is
triggered by the VI insert or by an update that changes the CI, state, vulnerability or number,
including updates made through REST.

**`assignment_group_fields` is written by a server-side script, so it also requires
`SCRIPTING_ENABLED=true`.** It is a choice field ("Group by field") with no `sys_choice`
rows — the workspace builds its options from `field_1`–`field_6` at runtime — and the
Table API ignores any value that is not in a field's choice list while still answering 200.
The tool therefore sends every other field over REST and sets `assignment_group_fields`
from a run-once Scheduled Script Execution with a plain `GlideRecord` (the same mechanism
`execute_background_script` uses), then reads the rule back. That part takes as long as the
scheduler needs to pick the job up (about 30 s on the PDI). The value must be a field path
(letters, digits, underscores and dots); per `sn_sec_rem.RemediationTaskRule` it is read on
the finding and should match one of the `field_N` grouping keys. If the scheduler does not
run the job within `wait_seconds`, the tool returns `SCRIPT_SCHEDULED` with the job's sys_id;
if the script part of a create fails, the error names the rule that was created so it can be
fixed with `update_usem_rule` or deleted.

PDI history: on 2026-09-15 `assignment_group_fields` came back empty after both POST and
PATCH on dev441827 and the cause was open. Re-investigated on 2026-10-14 after the USEM
upgrade (`sn_vul` 30.8.7; `sn_sec_rem` 31.0.12 unchanged): the dictionary entry is not
read-only, there are no field ACLs, business rules or data policies on the table, and both
`GlideRecord` and `GlideRecordSecure` persist the value — only the Table API drops it,
which reproduces on any choice field (e.g. an out-of-list `incident.category`). Creating,
updating and reading back a Group by field rule through this tool was then verified live.

### update_usem_rule
Update a USEM/VR automation rule. **[Write — admin-level config change]** Fields are read back
after the write (`FIELDS_NOT_SAVED` on a mismatch); setting `remediation_task`
`assignment_group_fields` runs a server-side script and requires `SCRIPTING_ENABLED=true`
(see `create_usem_rule`). An update that only changes that field makes no REST PATCH.

**Parameters**:
- `rule_type` (required), `sys_id` (required), `fields` (required) — allowlisted column/value map for the selected rule type
- `wait_seconds` — Only for script-written fields (0–120, default 60)

### set_usem_rule_active
Enable/disable a USEM/VR rule (toggle of `active`; not supported for rule types without an active flag, e.g. `exception_rule`, `exception_config`, `calculator_config`, `risk_field`, `risk_score_weight`). **[Write — admin-level config change]**

**Parameters**:
- `rule_type` (required), `sys_id` (required), `active` (required)

### get_risk_calculator_details
Explain how a USEM Risk Calculator computes its score: returns the calculator group (`sn_sec_calculator_group`), its calculator rules, each rule's weighted risk fields (`sn_sec_calculator_risk_field` — parented by the rule, not the group), and the score→weight bands for the target table (`sn_sec_calculator_risk_score_weight`) in one call. Use this to answer "why is the risk score N?".

**Parameters**:
- `calculator` (required) — sys_id or exact name of the risk calculator

### list_integrations
List the USEM/VR integration catalog (`sn_sec_int_integration`) — available security data feeds such as NVD, Qualys, Tenable.

**Parameters**:
- `query`, `limit`

### list_integration_implementations
List configured integration implementations (`sn_sec_int_impl`) — the operational units carrying the active/default flags. Use this to see which feeds are actually enabled.

**Parameters**:
- `active`, `query`, `limit`, `display_value`

### list_integration_runs
List Vulnerability Integration Runs (`sn_vul_integration_run`), newest first.

**Parameters**:
- `source` — e.g. `"NVD"`, `"Qualys"`
- `state`, `substate` — e.g. `"complete"` / `"success"` or `"failed"`
- `days` — Only runs started within the last N days (1-365)
- `query`, `limit`, `display_value`

### get_integration_run
Get full detail of a single integration run by run number (`VINTRUNxxxx`) or sys_id, including performance metrics and any `fatal_error_message`.

**Parameters**:
- `number_or_sysid` (required)

### list_integration_logs
List integration log entries (`sn_vul_integration_log`) for troubleshooting, newest first.

**Parameters**:
- `integration_run` — Scope to a single run (sys_id)
- `type` — e.g. `"error"`, `"warning"`, `"info"`
- `category`, `query`, `limit`

### list_integration_parameters
List USEM/VR integration parameters. `scope="definition"` returns the parameter catalog (`sn_sec_int_config`: label, type, mandatory, default); `scope="instance"` returns the configured values per implementation (`sn_sec_int_impl_config`). Secret-like values (passwords, tokens, API keys) are masked and encrypted `password_value` columns are never returned.

**Parameters**:
- `scope` (required) — `definition` or `instance`
- `integration` — Filter definitions by integration sys_id (scope=definition)
- `implementation` — Filter values by implementation sys_id (scope=instance)
- `query`, `limit`

### set_integration_active
Enable/disable an integration implementation (`sn_sec_int_impl`) — turns a security data feed on or off. **[Write — admin-level change]**

**Parameters**:
- `sys_id` (required), `active` (required)

### list_remediation_sla
List the SLA (Time-To-Remediate) status of VIs, RTs, or Vulnerability Groups.

**Parameters**:
- `record_type` (required) — `vi`, `rt`, or `vg`
- `ttr_status` — Single value or comma list: `no_target`, `in_flight`, `approaching`, `past_due`, `target_met`
- `breached_only` — Shortcut for `ttr_status=past_due`
- `due_within_days` — Target date within the next N days (1-365)
- `assignment_group`, `query`, `limit`, `display_value`

### get_remediation_sla
Get the SLA (TTR) detail for a single VI/RT/VG: status, target date, applied rule, breach flag, days remaining/overdue.

**Parameters**:
- `record_type` (required), `number_or_sysid` (required)

### get_group_sla
Get both SLA views for a task-based Vulnerability Group: built-in TTR status AND attached `task_sla` instances.

**Parameters**:
- `number_or_sysid` (required)

### set_remediation_commitment
Set the remediation commitment / target date on a VI (`remediation_commitment_dt_tm`) or RT (`ttr_target_date`). **[Write]**

**Parameters**:
- `record_type` (required), `sys_id` (required), `commitment_date` (required) — `YYYY-MM-DD HH:MM:SS`

### list_vr_notifications
List VR notification definitions (`sysevent_email_action`) scoped to the `sn_vul_*` / `sn_sec_*` table family. Modify them with the generic `create_notification` / `update_notification` tools.

**Parameters**:
- `active`, `table`, `name_contains`, `limit`

### list_vr_approvals
List approval records (`sysapproval_approver`) for VR items — exception, risk-acceptance, and false-positive requests whose approval drives a VR state transition. Defaults to pending.

**Parameters**:
- `state` — Default `"requested"`; use `"any"` for all
- `source_table` — e.g. `"sn_sec_exception_change_approval"`
- `approval_source` — Ultimate VR record class (`sn_vul_vulnerable_item` / `sn_vul_vulnerability`)
- `limit`

### list_vr_exception_requests
List VR exception requests (`sn_sec_exception_change_approval`) — False Positive, Risk Acceptance, Exception/Deferral.

**Parameters**:
- `request_type` — e.g. `"False positive"`, `"Exception"`, `"Risk Acceptance"`
- `approval_state` — 0=In Review, 1=Approved, 2=Rejected, 3=No Longer Required, 4=Expired, 5=Draft
- `table` — Target record class
- `latest_only` — Only the latest revision of each request (default true)
- `query`, `limit`

### act_on_vr_approval
Approve or reject a VR approval (`sysapproval_approver`), advancing the attached workflow. Rejection requires a comment. **[Write]**

**Parameters**:
- `sys_id` (required), `action` (required) — `approve` / `reject`
- `comments` — Required when `action=reject`

---

## Flow Designer & Process Automation (10 tools)

### list_flows
List Flow Designer flows.

Reads `sys_hub_flow` with `type=flow`, excluding subflows. `active: false`
removes the active-only filter; it does not select only inactive definitions.

**Parameters**:
- `active`
- `category`
- `limit`

### get_flow
Get flow details and trigger configuration.

**Parameters**:
- `name_or_sysid` (required) — Flow name or sys_id. A subflow sys_id is rejected.

### trigger_flow
Trigger a flow execution. **[Write]**

**Parameters**:
- `sys_id` (required) — Flow sys_id
- `inputs` — Key/value input object

### get_flow_execution
Get the status and results of a flow execution.

**Parameters**:
- `execution_id` (required)

### list_flow_executions
List flow execution history.

**Parameters**:
- `flow_sys_id` — Filter by flow
- `status` — `running`, `completed`, `failed`
- `limit`

### list_subflows
List subflows.

Reads the shared `sys_hub_flow` table with `type=subflow`; there is no separate
`sys_hub_subflow` table. Returns `{ count, records }` with native definition fields.

**Parameters**:
- `active`
- `query` — Search by subflow name
- `limit`

### get_subflow
Get subflow details.

**Parameters**:
- `name_or_sysid` (required) — Subflow name or sys_id. A normal Flow sys_id is rejected.

### list_action_instances
List action instances in a flow execution.

**Parameters**:
- `execution_id` (required)

### get_process_automation
Get a Process Automation Designer process.

Reads `sys_pd_process_definition` and returns its native metadata, including
the internal `name`, display `label`, `description`, `active`, and `status`.

**Parameters**:
- `name_or_sysid` (required) — Internal name, display label, or sys_id

### list_process_automations
List Process Automation Designer processes.

Reads `sys_pd_process_definition` (not `pa_process`). Returns `{ count, records }`.

**Parameters**:
- `active`
- `query` — Search internal name, display label, or description
- `limit`

Related authoring tools use the same flow table: `create_subflow` sets
`type=subflow` and `active=false`; `create_flow` sets `type=flow`. The existing
`publish_flow` tool verifies `type` (`flow` or `subflow`) before updating
`active=true`. That metadata update is **not** the full Flow Designer compile/
publish lifecycle. Authoring and activation were unit-tested, not written to
the PDI in this read-only E2E run.

---

## Mobile native metadata (10 tool names; 3 explicitly unavailable)

Historical names are retained, but these tools expose **metadata**, not a complete
Mobile App Builder authoring, provisioning, deployment, or usage-analytics API.
Native models are `sys_sg_mobile_application`, `sys_sg_screen`, and
`sys_sg_screen_m2m_ui_element`; there are no separate generic app-config/applet/layout
tables with the former names. Supported inputs use strict schemas and runtime
allowlists. `limit` is an integer from 1 to 1000 (default 25).

| Tool | Supported contract |
| --- | --- |
| `list_mobile_app_configs` | `limit`; returns `{ count, configs }` from application definitions. No `active` filter: this model has no active column. |
| `get_mobile_app_config` | Required `sys_id` in `sys_sg_mobile_application`; native record. |
| `create_mobile_app_config` | **[Write]** Required `name` only. Creates name-only metadata, not an installable app or branding/navigation/screens. |
| `list_mobile_applets` | Optional `scope` (application-scope sys_id, not mobile application ID), `limit`. Returns `{ count, applets, source_table, data_kind }` with `data_kind=screen_metadata`. |
| `create_mobile_applet` | **[Write]** Required `name`, optional `description`. Creates base screen metadata, not a complete screen subtype, data binding, or app association. |
| `list_mobile_layouts` | Optional `screen_sys_id`, `limit`. Returns `{ count, layouts, source_table, data_kind }` with `data_kind=screen_ui_element_mappings`. These are screen/UI-element links, not complete layouts. |
| `create_mobile_layout` | **[Write]** Required `screen_sys_id`, `ui_element_sys_id`. Confirms both referenced records and creates only an M2M link. |
| `configure_offline_sync` | **Unavailable.** After the write gate, throws `UNSUPPORTED_OPERATION`; does not insert configuration into a synchronization-state table. |
| `send_push_notification` | **Unavailable.** After the write gate, throws `UNSUPPORTED_OPERATION`; does not insert an invalid queue payload or claim delivery. |
| `get_mobile_analytics` | **Unavailable.** Throws `UNSUPPORTED_OPERATION`; no validated session telemetry is configured. Does not return invented zero usage or equate definitions with active users. |

Compatibility changes: old `active`, `app_config`, `branding_color`, app-level
`description`, and applet/layout `table`/`type`/`icon` inputs are rejected where not
part of the contracts above. `scope` is not a replacement mobile-app foreign key.
`available_offline` is a real screen field, but toggling it alone is not a complete
offline synchronization workflow. Configuration-state and queue records must not
be treated as supported configuration or delivery APIs.

---

## Legacy Agent Workspace metadata (4 tools)

These four tools target `sys_aw_master_config` and `sys_aw_list`, **not**
Configurable Workspace provisioning. Configurable Workspaces use a separate UX
model; arbitrary `sys_ux_page_registry` records are not automatically workspaces.
The other UI Builder/UX tools have their own contracts and are not covered by
this legacy Workspace fix.

### list_workspaces

List legacy definitions. Returns `{ count, workspaces }` with native `sys_id`,
`name`, `description`, `workspace_url`, `active`, and `sys_updated_on` fields.

**Parameters**:

- `active` — Active-only by default; false removes the active filter.
- `limit` — Default 25.

### get_workspace

Read a legacy definition and up to 50 linked `sys_aw_list` configurations.
Returns native metadata plus `lists`; list filters are in `condition`, not `query`.
An empty list response is valid; API errors are not converted into empty lists.

**Parameters**:

- `sys_id` (required) — A `sys_aw_master_config` sys_id, not a UX application ID.

### create_workspace

Create **inactive legacy metadata only**. Does not provision a complete usable
workspace, Configurable Workspace shell, pages, navigation, or lists. **[Write]**

**Parameters**:

- `name` (required)
- `workspace_url` (required) — Legacy URL segment, e.g. `agent`.
- `description`

Compatibility change: the former `table` and `icon` arguments are rejected because
they are not columns of this model. The default is now inactive. Configure list
tables separately rather than setting a fictitious primary table on the workspace.

### configure_workspace_list

Create (not update) a legacy `sys_aw_list` after confirming the parent definition
exists in `sys_aw_master_config`. Does not configure Configurable Workspace UX lists. **[Write]**

**Parameters**:

- `workspace_sys_id`, `table`, `title` (required)
- `query` — Encoded query stored in the native `condition` column.
- `columns` — Comma-separated field names.

---

## Service Portal & UI Builder (14 tools)

### list_portals
List Service Portal configurations.

**Parameters**:
- `active` — Filter by active (default: true)
- `limit`

### get_portal
Get portal configuration and settings.

**Parameters**:
- `sys_id` (required)

### list_portal_pages
List pages in a Service Portal.

**Parameters**:
- `portal_sys_id` — Filter by portal
- `limit`

### get_portal_page
Get portal page details and layout.

**Parameters**:
- `sys_id` (required)

### list_portal_widgets
List Service Portal widgets.

**Parameters**:
- `query`
- `limit`

### get_portal_widget
Get widget template, CSS, client/server scripts.

**Parameters**:
- `sys_id` (required)

### create_portal_widget
Create a new Service Portal widget. **[Scripting]** Requires `WRITE_ENABLED=true` and `SCRIPTING_ENABLED=true`, including creation without script fields. Angular templates are part of the executable widget definition.

**Parameters**:
- `name` (required)
- `id` (required) — Widget ID (unique slug)
- `template` — HTML template
- `client_script` — Angular client controller script
- `server_script` — Server-side data script
- `css` — Widget CSS

### update_portal_widget
Update an existing widget's code. **[Scripting]** Requires `WRITE_ENABLED=true` and `SCRIPTING_ENABLED=true` for all updates, including metadata/CSS-only changes.

**Parameters**:
- `sys_id` (required)
- `fields` (required)

Allowed fields: `name`, `id`, `template`, `css`, `client_script`, `script`, `server_script`, `option_schema`, `demo_data`.
`server_script` maps to the native `script` field and takes precedence if both are supplied.

### list_widget_instances
List widget instances placed on portal pages.

**Parameters**:
- `widget_sys_id` — Filter by widget
- `page_sys_id` — Filter by page
- `limit`

### list_ux_apps
List Next Experience (UI Builder) app configurations.

**Parameters**:
- `active`
- `limit`

### get_ux_app
Get UX app details and routing.

**Parameters**:
- `sys_id` (required)

### list_ux_pages
List pages in a Next Experience app.

**Parameters**:
- `app_sys_id` — Filter by UX app
- `limit`

### list_portal_themes
List Service Portal themes.

**Parameters**:
- `limit`

### get_portal_theme
Get portal theme CSS variables and settings.

**Parameters**:
- `sys_id` (required)

---

## Integration & Middleware (25 tools)

### list_rest_messages
List REST Message configurations.

**Parameters**:
- `query`
- `limit`

### get_rest_message
Get REST Message details, headers, and authentication.

**Parameters**:
- `sys_id_or_name` (required)

### list_rest_message_functions
List HTTP methods (functions) for a REST Message.

**Parameters**:
- `rest_message_sys_id` (required)

### create_rest_message
Create a new REST Message configuration. **[Write]**

**Parameters**:
- `name` (required)
- `endpoint` (required) — Base URL
- `description`

### list_soap_messages
List outbound SOAP Messages (`sys_soap_message`).

**Parameters**:
- `query` — Search by name or description
- `active`
- `limit`

### get_soap_message
Get a SOAP Message by sys_id or name, with its functions (`sys_soap_message_function`). Returns `{ soap_message, functions }`.

**Parameters**:
- `sys_id_or_name` (required)

### list_soap_message_functions
List SOAP Message functions for a SOAP Message.

**Parameters**:
- `soap_message_sys_id` (required)
- `limit`

### create_soap_message
Create an outbound SOAP Message (`sys_soap_message`). The endpoint belongs to each function, not the message. **[Write]**

**Parameters**:
- `name` (required)
- `wsdl` — WSDL URL
- `authentication_type` — `no_authentication` (default), `basic`, `mutual_authentication`
- `description`

### create_soap_message_function
Add a function to a SOAP Message (`sys_soap_message_function`). **[Write]**

**Parameters**:
- `soap_message_sys_id` (required)
- `function_name` (required)
- `soap_endpoint` (required) — Endpoint URL for this operation
- `soap_action` — SOAPAction header value
- `envelope` — SOAP envelope XML (may contain `${variable}` placeholders)

### list_transform_maps
List Transform Maps.

**Parameters**:
- `query`
- `limit`

### get_transform_map
Get Transform Map details and field mappings.

**Parameters**:
- `sys_id` (required)

### run_transform_map
Request a run of a Transform Map on an import set by creating a `sys_import_set_run` record. **[Write; Scripting when the map runs scripts or targets a protected table]**

Before any write, both sys_ids must be 32-character hex, the Import Set's table must extend `sys_import_set_row`, and the Transform Map must be active with a `source_table` equal to that staging table. A map built for a different source table (for example a user-import map) cannot be run against an unrelated Import Set. Whether creating the run record alone starts the transform has not been verified on an instance, so the result reports `transform_started: "not_verified"` with a `note` and never claims the transform ran; check the Import Set state and transform history in ServiceNow. ServiceNow's documented REST path transforms rows synchronously when they are inserted through the Import Set API (`/api/now/import/{staging_table}`), which these tools do not use.

`SCRIPTING_ENABLED=true` is additionally required when the map's `target_table` is a protected platform table (`sys_*`, `sp_*`, `sysauto*`, `sysevent_script*`, `oauth_*`, `discovery_credential*`, `ecc_*`) or is empty/malformed, when the map has `run_script` enabled, when any `sys_transform_script` exists for the map, or when any field map uses a source script. Business-data targets such as `incident`, `cmdb_ci_*`, `u_*` and `x_*` without scripts stay at the Write tier. The same rule applies to the optional transform in `import_excel_to_import_set`, checked before the Import Set is created.

**Parameters**:
- `transform_map_sys_id` (required) — 32-character sys_id of an active map for the Import Set's staging table
- `import_set_sys_id` (required) — 32-character sys_id of an Import Set on a staging table

### list_transform_field_maps
List field mappings for a Transform Map.

**Parameters**:
- `transform_map_sys_id` (required)

### list_import_sets
List import set records.

**Parameters**:
- `query`
- `limit`

### get_import_set
Get import set details and processing status.

**Parameters**:
- `sys_id` (required)

### create_import_set_row
Create a row in a staging import set table. **[Write]**

**Parameters**:
- `staging_table` (required) — Import set staging table name; must extend `sys_import_set_row` (verified before any read of the Import Set or write)
- `import_set_sys_id` (required) — Owning Import Set; added to every staging row automatically
- `data` (required) — Key/value field data

### import_excel_to_import_set
Upload and parse a single `.xlsx` worksheet, create its Import Set, attach the original workbook for auditability, insert all staging rows, and optionally request a Transform Map run. **[Write]**

The first row is the header. Headers either match staging-table column names or are mapped through `column_mapping`. Files are limited to 10 MiB, 500 data rows, and 50 columns. ZIP archives are also limited to 200 entries, 25 MiB per entry, 50 MiB total uncompressed data, and a 100:1 maximum compression ratio. Formula cells and `sys_*` columns are rejected.

**Parameters**:
- `file_name` (required) — `.xlsx` file name
- `content_base64` (required) — Base64-encoded workbook (subject to the ZIP expansion limits above)
- `staging_table` (required) — Existing staging table; must extend `sys_import_set_row` (verified before the Import Set is created)
- `transform_map_sys_id` — Optional Transform Map to run after row insertion; must be active with `source_table` equal to `staging_table` (checked before the Import Set is created)
- `sheet_name` — Optional worksheet name (first worksheet by default)
- `import_set_label` — Optional Import Set label
- `column_mapping` — Optional Excel-header → staging-column mapping

### list_data_sources
List configured data sources for imports.

**Parameters**:
- `limit`

### list_event_registry
List registered events in the event registry.

**Parameters**:
- `query`
- `limit`

### get_event_registry_entry
Get event registry entry details.

**Parameters**:
- `sys_id` (required)

### register_event
Register a new event in the event registry. **[Scripting]**

**Parameters**:
- `name` (required) — Fully qualified event name (e.g. `myapp.record.created`)
- `table` (required) — Target table
- `description`

### fire_event
Fire a ServiceNow event. **[Write]**

**Parameters**:
- `name` (required) — Event name
- `table` (required)
- `sys_id` (required) — Record sys_id
- `param1` — Optional first parameter
- `param2` — Optional second parameter

### list_event_log
List recent event log entries.

**Parameters**:
- `name` — Filter by event name
- `limit`

### list_oauth_applications
List OAuth provider applications.

**Parameters**:
- `limit`

### list_credential_aliases
List credential alias configurations.

**Parameters**:
- `limit`

---

## Notifications & Attachments (12 tools)

### list_notifications
List email notification configurations.

**Parameters**:
- `table` — Filter by target table
- `active`
- `limit`

### get_notification
Get notification details, subject, and message body.

**Parameters**:
- `sys_id` (required)

### create_notification
Create a new email notification. **[Write]**

**Parameters**:
- `name` (required)
- `table` (required)
- `subject` (required)
- `message_html` — HTML email body
- `active`

### update_notification
Update an existing notification. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required)

### list_email_logs
List email delivery log entries.

**Parameters**:
- `state` — `sent`, `failed`, `skipped`
- `limit`

### get_email_log
Get email log entry details.

**Parameters**:
- `sys_id` (required)

### list_attachments
List attachments for a record.

**Parameters**:
- `table` (required)
- `record_sys_id` (required)

### get_attachment_metadata
Get attachment metadata (name, size, content type).

**Parameters**:
- `sys_id` (required)

### delete_attachment
Delete an attachment by sys_id. **[Write]**

**Parameters**:
- `sys_id` (required)

### upload_attachment
Upload a file attachment to a record. **[Write]**

**Parameters**:
- `table` (required)
- `record_sys_id` (required)
- `file_name` (required)
- `content_type` (required) — MIME type (e.g. `application/pdf`)
- `content_base64` (required) — Standard Base64-encoded file content; maximum decoded size: 10 MiB

### list_email_templates
List email notification templates.

**Parameters**:
- `query`
- `limit`

### list_notification_subscriptions
List notification subscription records.

**Parameters**:
- `user_sys_id` — Filter by user
- `limit`

---

## Performance Analytics & Data Quality (15 tools)

### list_pa_indicators
List Performance Analytics indicators.

**Parameters**:
- `active` — Filter by active (default: true)
- `limit`

### get_pa_indicator
Get PA indicator details and definition.

**Parameters**:
- `sys_id` (required)

### get_pa_scorecard
Get current PA scorecard scores for an indicator.

**Parameters**:
- `indicator_sys_id` (required)
- `limit`

### get_pa_time_series
Get time-series data for a PA indicator.

**Parameters**:
- `indicator_sys_id` (required)
- `periods` — Number of periods (default: 12)

### list_pa_breakdowns
List PA breakdown definitions for an indicator.

**Parameters**:
- `indicator_sys_id` (required)

### list_pa_dashboards
List Performance Analytics dashboards.

**Parameters**:
- `limit`

### get_pa_dashboard
Get PA dashboard details and widget layout.

**Parameters**:
- `sys_id` (required)

### list_homepages
List ServiceNow homepage layouts.

**Parameters**:
- `limit`

### list_pa_jobs
List Performance Analytics collection jobs.

Reads scheduled data collections from `sysauto_pa`. Returns `{ count, records }`
including `run_type`, `run_time`, and `run_period` rather than an unsupported
`schedule` column. `active: false` disables the active-only filter; it does not
select only inactive jobs.

**Parameters**:
- `active`
- `query` — Search by job name
- `limit`

### get_pa_job
Get PA job details and run schedule.

**Parameters**:
- `sys_id` (required)

### check_table_completeness
Check field completeness for a table (samples up to 500 records and computes per-field fill rate).

**Parameters**:
- `table` (required)
- `fields` — Comma-separated fields to check (default: all)
- `query` — Optional filter query

### get_table_record_count
Get the total record count for a table.

**Parameters**:
- `table` (required)
- `query` — Optional filter

### compare_record_counts
Compare record counts across two tables or two filtered views.

**Parameters**:
- `table1` (required)
- `table2` (required)
- `query1` — Optional filter for table1
- `query2` — Optional filter for table2

### get_instance_diagnostics
Get live instance performance diagnostics: JVM memory, semaphore pools (concurrency/queue depth/rejected executions), and cluster node status — the data behind the Performance homepage (`/stats.do`). History for memory/semaphores is not available via API (JRobin data is ACL-restricted); this tool returns current values only.

**Parameters**:
- `include` — xmlstats.do sections to fetch (default `['memory','semaphores']`; also: `transactions`, `connections`, `dbpool`, `servlet`)
- `raw_xml` — Return the raw xmlstats.do XML instead of the parsed summary (default false)
- `all_nodes` — Fetch diagnostics for every cluster node via `sys_cluster_node_stats` instead of only the node serving this request — use on multi-node production instances (default false). Records not updated within 30 minutes are flagged `stale`

### get_performance_history
Get historical transaction performance as a time series (transaction count, avg/max response time, SQL time, business rule time per bucket) aggregated from `syslog_transaction` — chartable data replacing the legacy Performance dashboard graphs. Bucket boundaries are computed in UTC.

**Parameters**:
- `hours` — Look-back window in hours (default 24, max 168)
- `buckets` — Number of time buckets (default 24, max 48)
- `query` — Extra encoded query to filter transactions, e.g. `urlLIKE/api/` for REST only
- `group_by_node` — Break each bucket down per cluster node (`system_id`) — use to spot a slow node on multi-node production instances (default false)

---

## Data Management (13 tools)

### list_data_management_policies / get_data_management_policy
List or inspect Data Management Policies and their table-scoped archive rules.

### create_data_management_policy
Create an inactive Data Management Policy. Duplicate policies for the same table are rejected.

### list_archive_rules / create_archive_rule / set_archive_rule_active
Manage archive rules. New rules always start inactive. `retain_references` is accepted only at creation because ServiceNow makes it immutable afterwards. Activation requires `confirmation: "I_UNDERSTAND"`.

### create_destroy_rule / set_destroy_rule_active
Configure the retention period and eventual permanent deletion of already archived data. New destroy rules are inactive and require a retention period of at least one day. Activation requires explicit confirmation.

### list_cleanup_rules / create_cleanup_rule / set_cleanup_rule_active
Manage Table Cleanup Rules (`sys_auto_flush`), which permanently delete matching records from the live table. New rules are inactive; activation requires explicit confirmation.

### get_archive_restore_status / restore_archived_record
Inspect a restore or schedule one standard ServiceNow restore for a single archive-log entry. Restores require `WRITE_ENABLED=true`, `SCRIPTING_ENABLED=true`, and `confirmation: "I_UNDERSTAND"`.

---

## System Properties (12 tools)

### get_system_property
Get a single system property value by name.

**Parameters**:
- `name` (required) — Property name (e.g. `glide.system.name`)

### set_system_property
Create or update a system property value. **[Write]**

**Parameters**:
- `name` (required)
- `value` (required)
- `description`
- `type` — `string`, `integer`, `boolean`

### list_system_properties
List system properties with optional category or name filter.

**Parameters**:
- `category`
- `name_like` — Partial name match
- `limit`

### delete_system_property
Delete a system property by name. **[Write]**

**Parameters**:
- `name` (required)

### search_system_properties
Search system properties by partial name or value.

**Parameters**:
- `query` (required) — Partial name or value
- `limit`

### bulk_get_properties
Get multiple system property values in one call.

**Parameters**:
- `names` (required) — Array of property names

### bulk_set_properties
Set multiple system property values in one call. **[Write]**

**Parameters**:
- `properties` (required) — Object mapping name → value

### export_properties
Export system properties to a JSON snapshot for backup/comparison.

**Parameters**:
- `category`
- `name_like`
- `limit`

### import_properties
Import system properties from a JSON snapshot. **[Write]**

**Parameters**:
- `properties` (required) — Array of `{name, value}` objects
- `dry_run` — Validate without saving (default false)

### validate_property
Validate a property value against its declared type without saving.

**Parameters**:
- `name` (required)
- `value` (required)

### list_property_categories
List all distinct system property categories.

**Parameters**:
- `limit`

### get_property_history
Get audit history for a system property (changes over time).

**Parameters**:
- `name` (required)
- `limit`

---

## Update Set Management (10 tools, including the read-only review module)

### review_update_set_best_practices

Read-only **PoC** review of a local Update Set's stored `sys_update_xml.payload` snapshot. Available in `full` and `platform_developer`; does not require write/scripting flags. The selected ServiceNow client's ACLs still apply. Australia and Brazil instances only; other releases stop before any asset is read. Rules: default AU-BR-001 / AU-BR-002 / AU-CL-004 (BR / Client Script), explicit BR-only AU-QRY-001 / AU-BR-004 / AU-BR-005 / AU-BR-007, and explicit Client-Script-only AU-CL-006. This is not SCA or a security/compliance certification.

- `update_set_sys_id` (required): exactly 32 lowercase hexadecimal characters; no name/URL/query lookup.
- `requested_rule_ids`: unique subset of those eight IDs, 1–8 values; defaults to the original three (without QRY-001/BR-004/BR-005/BR-007/CL-006).
- `max_records`: integer 1–100, default 20; metadata row budget, not successful analysis count. One additional lookahead row is never analyzed.
- `selection_mode`: optional `bounded_all` (also the omitted behavior) preserves the all-type window and 0.2 result; opt-in `review_targets` uses fixed name/action candidate filters and returns 0.3. Candidate contamination still consumes the same budget; there is no refill or extra paging.
- `instance`: optional existing connection selector, consumed by the server rather than sent to the adapter.

AU-QRY-001 detects bounded locally constructed GlideRecord/GlideRecordSecure receivers with exactly three `addQuery` arguments and a literal `LIKE` operator; encoded-query LIKE is not flagged. Unresolved receivers/operators return a limitation and prevent complete analysis. No Script Include/REST coverage is added. See [BR-only query rule and limitations](BEST_PRACTICE_QUERY_LIKE_BR.md).
AU-BR-004 detects declared script-level variables, not function/block-local bindings. Global-table/ordinary/unknown table contexts are distinguished without approving intentional sharing; missing context/dynamic scope prevents complete analysis. See [declaration scope and intent review](BEST_PRACTICE_TOP_LEVEL_BINDINGS_BR.md).
AU-BR-005 is before-BR-only: bounded possible calls/property writes following a resolved current abort, with if-branch and early-return handling. Necessary post-processing is not a violation or a mandate to insert return; unsupported paths remain unresolved. See [abort processing scope and limitations](BEST_PRACTICE_ABORT_ACTION_BR.md).
AU-BR-007 is restricted to stored `before_display`: bounded current assignments/increments/delete and field setters, with persistence-intent review. Display-only changes are not confirmed violations or a mandate to add update. Unknown write evidence stays incomplete. See [display mutation scope and limitations](BEST_PRACTICE_DISPLAY_WRITE_BR.md).
AU-CL-006 is Client-Script-only: bounded g_form setMandatory/setVisible/setDisplay/setReadOnly calls are UI Policy considerations, not blanket violations. Complex logic, order and UI compatibility require human review. Unknown receiver/method evidence stays incomplete. See [UI Policy scope and limitations](BEST_PRACTICE_UI_POLICY_CLIENT.md).

On Brazil instances AU-BR-004, AU-BR-005 and AU-BR-007 are skipped with `release_mismatch` and the limitation `rule_source_unconfirmed_for_release`, because no Brazil source could be confirmed; findings of the other rules cite the Brazil documentation and the register `br-register-0.1`. See the [Brazil register](BEST_PRACTICE_REGISTER_BRAZIL.md).

Unknown keys are rejected by JSON Schema and runtime validation. Code, payload, release assertions, arbitrary queries, actors and limits cannot be supplied.
Returns compact JSON text: successful calls contain a `bp-mcp-review-0.2` or opt-in `bp-mcp-review-0.3` aggregate; fixed failures set MCP `isError=true` and return `{status:"failed",error:{stage,code}}`, optionally with a validated failed aggregate in `result`. Partial analysis is not a failed MCP call and must not be interpreted as safe/clear. Code and raw server diagnostics are never returned. If the full escaped MCP envelope exceeds 256KiB, returns fixed `response_limit` without a fragment.
In 0.3, excluded counts are unknown (`null`), inventory completeness is always false, and an empty candidate window cannot assert analysis completion. Table API applies limit before ACL evaluation: even `truncated=false` does not prove all visible candidates were retrieved. See [opt-in contract and synthetic verification](BEST_PRACTICE_BP5_TARGET_SELECTION_IMPLEMENTATION.md).
The original 60-second budget includes acquisition, analysis, verification, aggregation and shutdown; internal 50/55-second cutoffs retain completed results and label remaining rows. Cancellation/hard deadline discard partial output. Rules and quality remain unapproved. [PDI E2E](E2E_BEST_PRACTICE_REVIEW_2026-10-18.md) passed two collection/aggregation cases; payload analysis was explicitly skipped because eligible updates were outside the first 100 rows. See [usage, release evidence and verification record](BEST_PRACTICE_BP5_MCP_REGISTRATION.md).
The [follow-up opt-in PDI E2E](E2E_BEST_PRACTICE_TARGET_SELECTION_2026-10-18.md) passed all five checks with no skips: 0.3 reached ten existing BR payloads, while omitted mode retained the 0.2 window and JSON contract. No findings/rejections occurred; Client Script payloads and failure boundaries were not exercised live.

### get_current_update_set
Get all currently active (in-progress) Update Sets.

### list_update_sets
List Update Sets filtered by state.

**Parameters**:
- `state` — `in progress`, `complete`, `ignore`
- `query`
- `limit`

### create_update_set
Create a new Update Set and optionally switch to it. **[Scripting]**

**Parameters**:
- `name` (required)
- `description`
- `release`
- `switch_to` — Switch after creation (default true)

### switch_update_set
Switch the active Update Set context. **[Scripting]**

**Parameters**:
- `sys_id` (required)

### complete_update_set
Mark an Update Set as complete. **[Scripting]**

**Parameters**:
- `sys_id` (required)

### preview_update_set
Preview all changes (sys_update_xml records) contained in an Update Set.

**Parameters**:
- `sys_id` (required)
- `limit`

### export_update_set
Get the XML export payload for an Update Set. **[Scripting]**

**Parameters**:
- `sys_id` (required)

### scan_update_set_sca
Read-only Software Composition Analysis (SCA) scan for an Update Set. Resolves the Update Set, inventories its script-bearing changes (Business Rule, Script Include, Client Script, UI Script, UI Action, Script Action, Scheduled Script Execution, Scripted REST Resource, Service Portal Widget), and detects third-party npm components that carry an exact version (npm lockfiles/manifests embedded in a script, versioned CDN URLs, `require`/`import` specifiers pinned to a version). Detected components are normalized and deduplicated by ecosystem/name/exact version (with a PURL and merged evidence), then looked up against [OSV](https://osv.dev) by default. Source code, payload contents, and the text around a match are never returned — only metadata, byte counts, and SHA-256 hashes.

**Parameters**:
- `update_set` (required) — sys_id (32 hex chars) or exact Update Set name; ambiguous names are rejected
- `max_records` — 1–100, default 50. The result reports `truncated: true` when more records exist than were inspected.
- `lookup_vulnerabilities` — query OSV for each exact-version npm component (default `true`). Set `false` for a local-only scan with no outbound network call.

OSV lookups are capped at 50 components per scan, time out after 5 seconds per component, and are cached in-memory for 1 hour by PURL. A lookup failure or a component skipped past the cap is reported in `lookup.errors`/`lookup.status` and never silently treated as "no vulnerabilities found." CDN aliases such as `latest`, version ranges, and bare module specifiers are returned only as `unresolved_references` and are not sent to OSV. The current detector supports npm components; other ecosystems are not yet covered.

**Result interpretation**:
- `summary.assessment` and `lookup.status` describe coverage. Treat `partial_failure`, `incomplete_coverage`, `truncated: true`, or non-empty `errors` as a follow-up task, not a clean result.
- `findings: []` means no matched advisory was returned for the exact versions successfully queried. It does **not** prove that the Update Set or its dependencies are free of vulnerabilities.
- This tool is SCA, not SAST: it does not assess unsafe ServiceNow API usage, authorization logic, injected queries, or the security behavior of custom scripts.

### ensure_active_update_set
Ensure an active Update Set exists; auto-creates one if none is in progress. **[Scripting]**

**Parameters**:
- `default_name` — Name for auto-created set (default: `AI Session Update Set YYYY-MM-DD`)

---

## Virtual Agent (7 tools)

### create_va_topic
Create a new Virtual Agent conversation topic. **[Write]**

**Parameters**:
- `name` (required)
- `description`
- `category` — Category sys_id
- `active` — Default true
- `fulfillment_type` — `itsm_integration`, `custom`, `web_service`

### update_va_topic
Update Virtual Agent topic properties. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required) — allowed fields only: `name`, `description`, `category`, `active`, `fulfillment_type`

### get_va_topic
Get Virtual Agent topic details including intent and trigger phrases.

**Parameters**:
- `sys_id` (required)

### list_va_topics_full
List all Virtual Agent topics with category and status details.

**Parameters**:
- `active` — Default true
- `category` — Filter by category name
- `query`
- `limit`

### get_va_conversation
Get conversation history for a Virtual Agent session.

**Parameters**:
- `conversation_id` (required)
- `limit`

### list_va_conversations
List recent Virtual Agent conversations.

**Parameters**:
- `topic_sys_id`
- `user_sys_id`
- `limit`

### list_va_categories
List Virtual Agent topic categories.

Reads `sys_cb_topic_category`. Returns `{ count, categories }` with native
`sys_id`, `name`, `description`, and `visible` fields; `title`, `active`, and
`order` are not columns of this category model.

**Parameters**:
- `limit`

---

## IT Asset Management / ITAM (8 tools)

### list_assets
List IT assets with optional type/status filter.

**Parameters**:
- `asset_class` — `hardware`, `software`, `consumable`
- `status` — `in use`, `in stock`, `retired`
- `assigned_to`
- `query`
- `limit`

### get_asset
Get full asset record details.

**Parameters**:
- `sys_id` (required)

### create_asset
Create a new asset record. **[Write]**

**Parameters**:
- `asset_tag` (required)
- `model` — Model sys_id or name
- `serial_number`
- `assigned_to`
- `location`
- `status`

### update_asset
Update asset fields. **[Write]**

**Parameters**:
- `sys_id` (required)
- `fields` (required)

### retire_asset
Mark an asset as retired (sets install_status to retired). **[Write]**

**Parameters**:
- `sys_id` (required)
- `reason`

### list_software_licenses
List software license records.

**Parameters**:
- `vendor`
- `product`
- `limit`

### get_license_compliance
Get license compliance report showing purchased vs. in-use counts.

**Parameters**:
- `license_sys_id` — Specific license; all licenses if omitted
- `limit`

### list_asset_contracts
List asset contracts (maintenance, support).

**Parameters**:
- `active` — Default true
- `limit`

---

## Discovery & MID/ACC Diagnostics (13 tools)

Read-only visibility into Discovery runs and MID Server / Agent Client Collector infrastructure. ACC tools require the ACC plugin (`sn_agent`) and raise `PLUGIN_NOT_INSTALLED` instead of a generic 400 when it is absent.

### list_discovery_runs
List Discovery runs (`discovery_status`) newest-first, with optional `state` filter and `limit`.

### get_discovery_run
Fetch one Discovery run by sys_id or DIS number. **Parameters**: `run_id` (required).

### list_discovered_devices
Per-device results (`discovery_device_history`) for a run; `with_issues_only` narrows to problem devices.

### list_discovery_logs
Discovery log entries, scoped by `device_history_id` and/or `level`.

### list_discovery_ranges
IP range items (`discovery_range_item`). Note: ranges attach to a schedule via the `schedule` field.

### list_discovery_credentials
Credential metadata (name/type/order/scope) — secret fields are never requested.

### list_mid_server_issues
MID Server issues (`ecc_agent_issue`) with source, occurrence count, and last-detected time.

### list_mid_extension_contexts
MID Server extension contexts (`ecc_agent_ext_context`) — e.g. MID Web Server, ACC Websocket Endpoint — with status and error_message. Key for ACC listener troubleshooting: if no "ACC Websocket Endpoint" context exists, agents fail with handshake 404 (run "Setup ACC Listener" on the MID Server record).

**Parameters**:
- `mid_server` — MID Server name or sys_id
- `extension` — Extension name contains-match (e.g. "Websocket")
- `status` — e.g. "Started", "Stopped", "Error"
- `limit` — Max records (default 25)

### list_ecc_queue
Inspect the ECC Queue (`ecc_queue`) — the job/result bus between the instance and MID Servers. Payload excluded by default (can be huge). **Caution**: payloads can contain sensitive data (command output, host details, credential references) — request them only when needed and handle the output accordingly.

**Parameters**:
- `agent` — MID Server name (auto-prefixed to `mid.server.<name>`) or full agent string
- `topic` — Exact topic (e.g. "SSHCommand")
- `name_contains` — Contains-match on name (e.g. "ACC")
- `queue` — `input` or `output`
- `state` — e.g. "ready", "processing", "processed", "error"
- `since_hours` — Only records from the last N hours
- `include_payload` — Fetch the payload field (default false)
- `limit` — Max records (default 25)

### get_mid_server_health
One-call MID health summary: status/version/last refresh, open issues, extension contexts (MID Web Server / ACC listener state), and output-queue backlog sample. Adds an `upgrade_note` when the MID reports Upgrading (transient status; persistent old version = failing upgrade).

### list_acc_agents
ACC agents (`sn_agent_cmdb_ci_agent`) and their up/down status.

### list_acc_policies
ACC monitoring/check policies.

### list_acc_checks
ACC check definitions.

---

## Event Management — Alerts (6 tools)

Operator tools for ITOM Event Management alerts (`em_alert`). Requires the Event Management plugin. Severity values: `1` Critical, `2` Major, `3` Minor, `4` Warning, `5` OK, `0` Clear. States: `Open`, `Reopen`, `Flapping`, `Closed`. The write tools do what the product's list actions do — "Acknowledge" sets `acknowledged=true`; "Close" sets `state=Closed` (and acknowledges as well when `evt_mgmt.alert_ack_on_close` is true). For raw events see `list_active_events`.

### list_alerts
List alerts, not-Closed by default, most severe first, then most recent.

**Parameters**:
- `severity` — Value or comma-separated list (`1,2`)
- `state` — One state, or `all` for no state filter
- `acknowledged` — `true` / `false`
- `cmdb_ci` — CI sys_id
- `source` — Exact event source
- `assignment_group` — Group sys_id
- `unassigned` — Only alerts with no group and no assignee
- `without_incident` — Only alerts not linked to an incident
- `query` — Extra encoded query appended with `^`
- `limit` — Default 25, max 200

### get_alert
One alert by number or sys_id, with recent `em_alert_history`, `em_alert_related_task` links (incident / change / problem) and child alerts of a group alert.

**Parameters**:
- `number_or_sysid` (required)
- `history_limit` — Default 10, max 50

### get_alert_summary
Counts of open alerts by severity, by state, acknowledged vs unacknowledged, and the top sources (aggregate queries).

**Parameters**:
- `include_closed` — Default false
- `top_sources` — Default 5, max 20

### acknowledge_alert
Acknowledge an alert. Already-acknowledged alerts return `already_acknowledged` without a write. **[Write]**

**Parameters**:
- `number_or_sysid` (required)
- `work_notes`

### close_alert
Close an alert. Refuses one that is already Closed (`CONFLICT`). **[Write]**

**Parameters**:
- `number_or_sysid` (required)
- `work_notes`

### update_alert
Assign or annotate an alert. State changes are refused here — use `acknowledge_alert` / `close_alert`. **[Write]**

**Parameters**:
- `number_or_sysid` (required)
- `fields` (required) — allowed: `assigned_to`, `assignment_group`, `work_notes`, `maintenance`, `short_description`, `description`, `kb`

---

## Deployment, Artifacts & Data Quality (10 tools)

### find_artifact
Search platform artifacts by name, type or scope.

**Parameters**:
- `name` (required) — Name or pattern
- `type` — `business_rule`, `script_include`, `client_script`, `ui_policy`, `ui_action`, `widget`, `flow`, `sys_properties`
- `scope` — Application scope name
- `limit`

### validate_artifact
Check an artifact for best-practice, security and performance concerns.

**Parameters**:
- `table` (required) — e.g. `sys_script`, `sys_script_include`
- `sys_id` (required)

### clone_artifact
Clone an artifact to a new name / scope. **[Scripting]**

**Parameters**:
- `table` (required), `sys_id` (required), `new_name` (required)
- `target_scope`

### validate_deployment
Pre-validate an update set or scoped app — conflicts and missing dependencies.

**Parameters**:
- `update_set_sys_id` — or
- `app_sys_id`

### rollback_deployment
Roll back a deployment by reverting a committed update set. **[Write]**

**Parameters**:
- `update_set_sys_id` (required)
- `reason`

### list_deployment_history
Committed update sets and app installs over time.

**Parameters**:
- `days` — Default 30
- `limit`

### create_solution_package
Bundle update sets into a solution package. **[Write]**

**Parameters**:
- `name` (required)
- `update_sets` (required) — Array of update set sys_ids
- `description`

### execute_background_script
Run server-side JavaScript and get its `return` value back. ServiceNow has no REST endpoint that runs script synchronously, so the script is wrapped in a function inside a run-once Scheduled Script Execution; the scheduler runs it (normally within seconds) and the result or exception is read back from `syslog`. Runs in the global scope as the integration user. **[Scripting]**

Returns `executed` with `result` (JSON, ~3.5 KB cap, `truncated: true` beyond), `failed` with the server-side `error` and `stack`, or `script_scheduled` with the job when the scheduler has not run it within `wait_seconds`.

**Parameters**:
- `script` (required) — Max 6000 characters; end with `return <value>;`
- `wait_seconds` — 0–120 (default 30)

### import_cmdb_data
Import CI records into a CMDB class through a field allowlist. **[CMDB Write]**

**Parameters**:
- `table` (required) — `cmdb_ci` or `cmdb_ci_*`
- `data` (required) — Array of records (max 50 per call); allowed fields: `name`, `short_description`, `serial_number`, `asset_tag`, `manufacturer`, `model_id`, `location`, `install_status`, `operational_status`, `environment`, `ip_address`, `mac_address`, `fqdn`

### analyze_data_quality
Completeness, duplicates and stale-record metrics for a table.

**Parameters**:
- `table` (required)
- `required_fields` — Comma-separated fields that should be populated
- `days_stale` — Default 180

---

## DevOps & Pipeline Tracking (7 tools)

### list_devops_pipelines
List DevOps pipeline configurations registered in ServiceNow.

**Parameters**:
- `active` — Default true
- `limit`

### get_devops_pipeline
Get details of a specific DevOps pipeline.

**Parameters**:
- `sys_id` (required)

### list_deployments
List recent application deployments tracked in ServiceNow.

**Parameters**:
- `pipeline_sys_id`
- `environment` — e.g. `prod`, `staging`
- `state` — `success`, `failed`, `in_progress`
- `limit`

### get_deployment
Get details and status of a specific deployment.

**Parameters**:
- `sys_id` (required)

### create_devops_change
Create a change request linked to a DevOps deployment. **[Write]**

**Parameters**:
- `short_description` (required)
- `environment` (required)
- `pipeline`
- `artifact`
- `type` — `normal`, `standard`, `emergency`
- `assigned_to`
- `assignment_group`

### track_deployment
Record a deployment event for audit and velocity tracking. **[Write]**

**Parameters**:
- `environment` (required)
- `artifact_name` (required)
- `status` (required) — `success`, `failed`, `rolled_back`
- `pipeline`
- `artifact_version`
- `notes`

### get_devops_insights
Get deployment frequency, failure rate, and lead time metrics.

**Parameters**:
- `pipeline_sys_id` — All pipelines if omitted
- `days` — Look-back window (default 30)

---

## See Also

- [TOOL_PACKAGES.md](TOOL_PACKAGES.md) — Role-based packages
- [NOW_ASSIST.md](NOW_ASSIST.md) — Now Assist integration guide
- [ATF.md](ATF.md) — ATF testing guide
- [SCRIPTING.md](SCRIPTING.md) — Scripting management guide
- [REPORTING.md](REPORTING.md) — Reporting and analytics guide
