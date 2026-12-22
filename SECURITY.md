# Security notes

Do not commit API keys, Bearer tokens, MCP credentials, browser exports, private chat history, or IndexedDB media.

The application stores some settings locally in the browser for personal use. Public deployments should be treated as client-side software: API keys entered in the browser are visible to the browser and can be exposed by extensions, shared devices, or malicious pages. Use a restricted key with low quota and rotate it if exposed.

MCP endpoints must be trusted and should enforce their own authentication, origin checks, rate limits, and least privilege.