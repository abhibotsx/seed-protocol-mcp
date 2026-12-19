/**
 * Your own AI writes the journal (2.12.0, 2026-12-19): journal_pending hands over the next finished day (instructions,
 * answer format, that day's chats); the AI writes the page itself and saves it with journal_write. Same names and
 * shapes as the remote MCP. Cloud soul only.
 */

import { z } from "zod";
import { cloudOf } from "../api.js";
import { READ, WRITE, ok, safe } from "../tool-result.js";

const MEMORY = z.object({ content: z.string().min(1).max(1000), category: z.string().max(40).optional(), importance: z.number().min(0).max(1).optional() });
const PROJECT = z.object({ slug: z.string().min(1).max(80), name: z.string().max(120).optional().describe("only for a new project: its name"), now: z.string().min(1).max(300) });

export function registerJournalAITools(server, api) {
  server.registerTool("journal_pending", {
    title: "Next journal day to write",
    description: "Gets the next finished day the user's journal still needs: instructions, the answer format and that day's "
      + "chats. Call it when load_soul says days are waiting, or when the user asks you to write their journal or "
      + "notes. Then write the answer yourself and call journal_write.",
    inputSchema: {},
    annotations: READ,
  }, safe(async () => ok(await cloudOf(api, "journal_pending").get("/journal/pending"))));

  server.registerTool("journal_write", {
    title: "Write a journal day",
    description: "Saves your answer for one day from journal_pending: the day's page, a short summary, up to 8 new lasting "
      + "memories and project status lines (a new project gets a name). Follow journal_pending's instructions; write only what its material shows.",
    inputSchema: {
      day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe("YYYY-MM-DD, exactly as journal_pending gave it"),
      worth_noting: z.boolean(),
      title: z.string().max(200).optional(),
      note_md: z.string().max(20000).optional(),
      summary: z.string().max(1000).optional(),
      memories: z.array(MEMORY).max(8).optional(),
      project_updates: z.array(PROJECT).max(20).optional(),
    },
    annotations: WRITE,
  }, safe(async ({ day, ...body }) => ok(await cloudOf(api, "journal_write").post(`/journal/${day}`, body))));
}
