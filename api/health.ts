export async function GET(): Promise<Response> {
  return Response.json({
    name: "datamuse-mcp",
    version: "1.0.0",
    status: "ok",
    transport: "streamable-http",
    mcpEndpoint: "/mcp",
  });
}
