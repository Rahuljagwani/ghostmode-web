---
slug: mcp-interview-questions
date: "2026-12-18"
title: "MCP interview questions and answers (updated for the 2026-07-28 spec)"
seoTitle: "MCP Interview Questions and Answers (2027)"
description: "18 Model Context Protocol interview questions with short answers, updated for the 2026-07-28 specification: hosts, clients and servers, tools vs resources, transports, the stateless change, authorization and security."
excerpt: "Many MCP answers online are out of date, because the 2026-07-28 spec removed sessions and the initialize handshake. Here are 18 questions with current answers."
tag: "AI engineer"
tool: "/tools/interview-question-predictor"
keywords:
  - "mcp interview questions"
  - "mcp interview questions and answers"
  - "model context protocol interview questions"
  - "mcp server interview questions"
  - "mcp vs api"
  - "mcp stateless"
tldr:
  - "MCP is an open standard that lets AI apps use external tools and data through one protocol, instead of a custom integration for each."
  - "The 2026-07-28 spec made MCP stateless: no initialize handshake and no session ID. Many older tutorials still describe both."
  - "Interviewers care most about security: least privilege, untrusted tool output, user consent and token handling."
faqs:
  - q: "What is MCP in simple terms?"
    a: "The Model Context Protocol is an open standard for connecting AI applications to tools and data. A server exposes capabilities such as \"search tickets\", and any compatible AI app can use them without a custom integration."
  - q: "What changed in the 2026-07-28 MCP specification?"
    a: "It made the protocol stateless. The initialize handshake and the Mcp-Session-Id header were removed, every request now carries its protocol version and client capabilities, servers must implement server/discover, and experimental tasks moved to an official extension."
  - q: "What is the difference between MCP and an API?"
    a: "An API is the interface to one service. MCP is a common way for AI apps to find and call many services. An MCP server usually wraps an existing API and describes it so a model can use it."
  - q: "What is the difference between MCP and function calling?"
    a: "Function calling is how a model asks for a function to run. MCP is how an app finds and calls tools that live in separate servers. They work together: the app offers MCP tools to the model through function calling."
---

**The thing to know for 2027:** the [2026-07-28 specification](https://modelcontextprotocol.io/specification/2026-07-28/changelog) removed protocol sessions and the `initialize` handshake. If you describe MCP as a stateful session, you're describing the older version. Say which version you mean and you'll stand out.

![Host app contains a client for each MCP server; servers expose tools, resources and prompts](/blog-images/mcp-interview-questions/architecture.png "One client per server, inside the host app")

<!-- cta -->

## Basics

### 1. What problem does MCP solve?
Without a standard, connecting M apps to N tools needs up to M × N integrations. With MCP, each app implements a client and each tool a server, so it's closer to M + N.

### 2. What are the host, client and server?
The **host** is the AI application. It runs one **client** per connection. Each client talks to one **server**, which exposes capabilities.

### 3. Tools, resources and prompts: what's the difference?
**Tools** are actions the model can call. **Resources** are data the app can read into context. **Prompts** are reusable templates, usually chosen by the user.

### 4. How is MCP different from function calling?
Function calling is the model's way to request an action. MCP is the standard for discovering and running tools that live elsewhere. Apps commonly use both.

### 5. When would you not use MCP?
When one app calls one internal API that you control. A direct function is simpler and faster. MCP pays off when several AI apps share a tool, or users bring their own.

## Protocol

### 6. Which transports does MCP use?
**stdio** for local servers started as a process, and **Streamable HTTP** for remote ones. Messages are JSON-RPC 2.0.

### 7. What does "stateless" mean in the new spec?
Each request carries its protocol version and client capabilities, so any server instance can handle it. There's no session to create or restore.

### 8. Why does that matter for scaling?
You can put servers behind a normal load balancer without sticky sessions, and instances can restart freely.

### 9. How do you keep state across calls now?
The server returns an explicit handle, such as `cart_id`, and the model passes it back as a normal argument.

### 10. What is `server/discover`?
A required method that tells clients the server's supported versions, capabilities and identity.

### 11. How does a server ask the user for more information?
It returns a result marked `input_required` listing what it needs. The client collects that and retries the request with the answers.

### 12. What happens if a response stream breaks?
The request is lost and the client sends it again with a new ID. So tools that change data need to be **idempotent**. See [idempotency keys](/blog/idempotency-keys-explained).

## Security

### 13. What are the main risks?
Prompt injection through tool output, servers with too much access, malicious servers, and leaked tokens.

### 14. How do you defend against prompt injection?
Treat tool output as data, not instructions. Limit what tools can do, ask for approval before risky actions, and log every call. More in [prompt injection in AI agents](/blog/prompt-injection-ai-agents).

### 15. How does authorization work for remote servers?
It builds on OAuth. Issue tokens for the specific server, check the audience and scopes, and never pass a user's token straight through to another service.

## Design

### 16. How do you design a good tool?
One clear job, a plain description, few typed parameters, short results and useful error messages.

### 17. What goes wrong with 100 tools?
Their definitions fill the context and the model picks badly. Group them, load only what's needed, and keep the order stable so prompt caching works.

### 18. How would you test an MCP server?
Unit test each tool, check the schemas, then run an eval: real tasks, whether the model chose the right tool, and whether the task succeeded.

## A practice task

*"Design an MCP server for a support team's ticket system."* A strong answer starts with read-only tools (`search_tickets`, `get_ticket`), adds `add_comment` with user approval, uses each user's own permissions, limits result size, and logs every call.

Next: [AI agent interview questions](/blog/ai-agent-interview-questions) and [context engineering vs prompt engineering](/blog/context-engineering-vs-prompt-engineering).
