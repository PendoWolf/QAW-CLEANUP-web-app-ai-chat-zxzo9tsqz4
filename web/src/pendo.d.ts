// The Pendo agent, when the Pendo snippet is installed on the page.
type PendoAgentEventType = "prompt" | "agent_response" | "user_reaction";

interface PendoAgentEventMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

interface Window {
  pendo?: {
    trackAgent?: (eventType: PendoAgentEventType, metadata: PendoAgentEventMetadata) => void;
  };
}
