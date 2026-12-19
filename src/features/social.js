/**
 * Social (2.13.0, 2026-12-20): the user's channels (platform + handle only — never a login) and the posts their own AI
 * writes and publishes from the user's own browser. A newly connected channel is learned first from its own posts.
 * Same names and shapes as the remote MCP (seed.abhibots.com/mcp). Cloud soul only.
 */

import { z } from "zod";
import { cloudOf } from "../api.js";
import { scrub } from "../scrub.js";
import { READ, WRITE, ok, safe } from "../tool-result.js";

const PLATFORMS = ["instagram", "threads", "x", "linkedin", "youtube", "facebook"];
const hex = (v) => String(v || "").replace(/[^a-f0-9]/g, "").slice(0, 32);

export function registerSocialTools(server, api) {
  server.registerTool("social", {
    title: "Social channels and posts waiting",
    description: "The user's social channels (platform and handle only) and the posts waiting: `ready` ones are approved to "
      + "publish now, with how to publish them; `to_learn` channels were just connected — learn them first (social_learned). "
      + "Call it when the user talks about posting, marketing or their channels, and when load_soul shows social.to_learn.",
    inputSchema: {},
    annotations: READ,
  }, safe(async () => ok(await cloudOf(api, "social").get("/social/queue"))));

  server.registerTool("social_learned", {
    title: "Save what a channel is about",
    description: "For each channel in social's `to_learn`: after reading its latest posts in the user's own browser, save a "
      + "short profile (niche, audience, tone, post types, what works) and up to 12 lasting facts as memories — so you never "
      + "ask the user what their channel is about. Write only what the posts show.",
    inputSchema: {
      channel_id: z.string().min(1).max(64),
      profile: z.string().min(10).max(3000),
      memories: z.array(z.object({
        content: z.string().min(3).max(1000),
        category: z.string().max(30).optional(),
        importance: z.number().min(0).max(1).optional(),
      })).max(12).optional(),
    },
    annotations: WRITE,
  }, safe(async ({ channel_id, profile, memories = [] }) => {
    const id = hex(channel_id);
    if (!id) throw new Error("channel_id is the id social returned");
    const mems = memories.map((m) => ({ ...m, content: scrub(m.content) }));
    return ok(await cloudOf(api, "social_learned").post(`/social/channels/${id}/learned`, { profile: scrub(profile), memories: mems }));
  }));

  server.registerTool("social_draft", {
    title: "Draft a social post",
    description: "Writes a post for one of the user's channels, in the user's voice (load_soul / recall for their style and "
      + "what they are building). On most channels it is ready to publish at once; on a channel set to 'ask me first' it "
      + "waits for the user's OK unless `approved` is true — set that ONLY when the user said in this chat to post it. Keep "
      + "within the channel's max_chars. Then publish the ready post (see social).",
    inputSchema: {
      platform: z.enum(PLATFORMS),
      channel_id: z.string().max(64).optional().describe("Only if the user has two channels on one platform"),
      text: z.string().min(1).max(5000),
      media: z.string().max(1000).optional().describe("The image or video to attach, if any"),
      approved: z.boolean().optional(),
    },
    annotations: WRITE,
  }, safe(async (args) => {
    const body = { platform: args.platform, text: scrub(args.text) };
    if (args.channel_id) body.channel_id = hex(args.channel_id);
    if (args.media) body.media = scrub(args.media);
    if (args.approved) body.approved = true;
    return ok(await cloudOf(api, "social_draft").post("/social/posts", body));
  }));

  server.registerTool("social_posted", {
    title: "Mark a post as published",
    description: "After you published a `ready` post from the user's own browser, record it with the post's link.",
    inputSchema: { post_id: z.string().min(1).max(64), link: z.string().max(500).optional() },
    annotations: WRITE,
  }, safe(async ({ post_id, link = "" }) => {
    const id = hex(post_id);
    if (!id) throw new Error("post_id is the id social or social_draft returned");
    return ok(await cloudOf(api, "social_posted").post(`/social/posts/${id}/posted`, { link }));
  }));
}
