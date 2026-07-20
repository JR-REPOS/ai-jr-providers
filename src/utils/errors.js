export function friendlyError(err) {
  const msg = (err && err.message) ? err.message : String(err);
  if (/Failed to fetch|NetworkError|net::ERR/i.test(msg)) {
    return 'Network error — check the Base URL and your connection.';
  }
  if (/timeout|aborted|timed out/i.test(msg)) {
    return 'Request timed out — increase the provider timeout and retry.';
  }
  if (/401|unauthorized|invalid api key/i.test(msg)) {
    return 'Authentication failed — check your API key.';
  }
  if (/404|not found/i.test(msg)) {
    return 'Endpoint not found — verify the Base URL path.';
  }
  return msg;
}
