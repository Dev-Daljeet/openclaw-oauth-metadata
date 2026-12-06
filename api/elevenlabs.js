module.exports = function handler(_request, response) {
  const metadata = {
    client_id: 'https://openclaw-oauth-metadata.vercel.app/elevenlabs',
    client_name: 'OpenClaw MCP',
    client_uri: 'https://docs.openclaw.ai',
    redirect_uris: [
      'http://localhost:8989/oauth/callback',
      'http://127.0.0.1:8989/oauth/callback',
    ],
    grant_types: ['authorization_code', 'refresh_token'],
    response_types: ['code'],
    token_endpoint_auth_methods_supported: ['none'],
    token_endpoint_auth_method: 'none',
  };

  response.statusCode = 200;
  response.setHeader('Content-Type', 'application/json');
  response.setHeader('Cache-Control', 'public, max-age=300');
  response.end(JSON.stringify(metadata));
};
