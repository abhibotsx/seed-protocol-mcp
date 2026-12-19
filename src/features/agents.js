/**
 * Specialist agents (2.12.0, 2026-12-19): the soul grows one specialist per kind of work and shows them on the
 * dashboard's Agents tab. Same names and shapes as the remote MCP (seed.abhibots.com/mcp). Cloud soul only.
 */

import { z } from "zod";
import { cloudOf } from "../api.js";
import { scrub } from "../scrub.js";
import { READ, WRITE, ok, safe } from "../tool-result.js";

export function registerAgentTools(server, api) {
  server.registerTool("agent_for_task", {
    title: "Get a specialist for this task",
    description: "Before a focused piece of work (security review, video edit, SQL tuning, marketing copy…), ask the soul for a "
      + "specialist. A fitting agent is reused and returns what it already knows. If none fits, call again with a short "
      + "name and role (and skills) and a new specialist is created. Then work as that agent and log with agent_log.",
    inputSchema: {
      task: z.string().min(3).max(1000).describe("What needs doing, in one or two sentences"),
      name: z.string().max(60).optional().describe("Only to create one, e.g. 'Security Guard'"),
      role: z.string().max(300).optional().describe("Only to create one: what it handles"),
      skills: z.array(z.string().max(60)).max(15).optional(),
    },
    annotations: WRITE,
  }, safe(async (args) => {
    const body = { task: scrub(args.task) };
    if (args.name) body.name = scrub(args.name);
    if (args.role) body.role = scrub(args.role);
    if (args.skills?.length) body.skills = args.skills.map(scrub);
    return ok(await cloudOf(api, "agent_for_task").post("/agents/for-task", body));
  }));

  server.registerTool("agent_log", {
    title: "Log an agent's work",
    description: "Records what a specialist did (kind=task) or learned that will matter next time (kind=learned). What it learns "
      + "also becomes a core memory, so the whole soul knows it. One short sentence per call.",
    inputSchema: {
      agent_id: z.string().min(1).max(64),
      kind: z.enum(["task", "learned"]),
      text: z.string().min(3).max(2000),
    },
    annotations: WRITE,
  }, safe(async ({ agent_id, kind, text }) => {
    const id = String(agent_id).replace(/[^a-f0-9]/g, "").slice(0, 32);
    if (!id) throw new Error("agent_id is the id agent_for_task returned");
    return ok(await cloudOf(api, "agent_log").post(`/agents/${id}/events`, { kind, text: scrub(text) }));
  }));

  server.registerTool("agents", {
    title: "List specialists",
    description: "The soul's specialist agents: name, role, skills, status, how many tasks and lessons, and their latest events.",
    inputSchema: {},
    annotations: READ,
  }, safe(async () => ok(await cloudOf(api, "agents").get("/agents"))));
}
