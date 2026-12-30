import { google } from "@ai-sdk/google";
import { Agent, stepCountIs } from "@convex-dev/agent";
import { components } from "../../../_generated/api";
import { SUPPORT_AGENT_PROMPT } from "../constants";

export const supportAgent = new Agent(components.agent, {
    name: "Support Agent",
    languageModel: google("gemini-3-flash-preview"),
    instructions: SUPPORT_AGENT_PROMPT,
    // Allow the agent to continue after tool calls (e.g. search, escalate, resolve)
    // so it generates a final assistant message instead of stopping on the tool call.
    stopWhen: stepCountIs(5),
});