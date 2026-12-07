/**
 * The public website chat is anonymous by design. Supabase validates the
 * project API key at the gateway, so an Authorization bearer token is not
 * required for this endpoint.
 */
export function isAuthorizedChatRequest(headers: Headers): boolean {
  return Boolean(headers.get("apikey")?.trim());
}