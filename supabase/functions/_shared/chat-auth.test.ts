import { isAuthorizedChatRequest } from "./chat-auth.ts";

Deno.test("chat accepts a public API key when Authorization is absent", () => {
  const headers = new Headers({ apikey: "public-key" });
  if (!isAuthorizedChatRequest(headers)) {
    throw new Error("Expected a public chat request with an API key to be accepted.");
  }
});

Deno.test("chat rejects requests that omit the API key", () => {
  const headers = new Headers();
  if (isAuthorizedChatRequest(headers)) {
    throw new Error("Expected a chat request without an API key to be rejected.");
  }
});