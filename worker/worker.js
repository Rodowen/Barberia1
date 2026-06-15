export default {
  async fetch(request, env) {
    // CORS headers
    const headers = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    // Handle preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers });
    }

    const url = new URL(request.url);

    // POST /api/admin/login
    if (url.pathname === '/api/admin/login' && request.method === 'POST') {
      const { password } = await request.json();
      
      // Simple password comparison (use bcrypt hash in production)
      if (password === env.ADMIN_PASSWORD) {
        return new Response(JSON.stringify({ success: true, token: env.ADMIN_TOKEN }), {
          headers: { ...headers, 'Content-Type': 'application/json' },
        });
      }
      
      return new Response(JSON.stringify({ success: false, error: 'Invalid password' }), {
        status: 401,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    // GET /api/content — Public endpoint, no auth required
    if (url.pathname === '/api/content' && request.method === 'GET') {
      try {
        const response = await fetch(
          `https://api.github.com/repos/${env.GITHUB_REPO}/contents/src/data/content.json`,
          {
            headers: {
              'Authorization': `token ${env.GITHUB_TOKEN}`,
              'Accept': 'application/vnd.github.v3+json',
            },
          }
        );

        if (!response.ok) throw new Error('Failed to fetch from GitHub');

        const data = await response.json();
        const content = JSON.parse(Buffer.from(data.content, 'base64').toString());

        return new Response(JSON.stringify({ content }), {
          headers: {
            ...headers,
            'Content-Type': 'application/json',
            'Cache-Control': 'public, max-age=300',
          },
        });
      } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
          status: 500,
          headers: { ...headers, 'Content-Type': 'application/json' },
        });
      }
    }

    // GET /api/admin/content — Auth-protected endpoint for admin panel
    if (url.pathname === '/api/admin/content' && request.method === 'GET') {
      const authHeader = request.headers.get('Authorization');
      if (authHeader !== `Bearer ${env.ADMIN_TOKEN}`) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), {
          status: 401,
          headers: { ...headers, 'Content-Type': 'application/json' },
        });
      }

      try {
        const response = await fetch(
          `https://api.github.com/repos/${env.GITHUB_REPO}/contents/src/data/content.json`,
          {
            headers: {
              'Authorization': `token ${env.GITHUB_TOKEN}`,
              'Accept': 'application/vnd.github.v3+json',
            },
          }
        );

        if (!response.ok) throw new Error('Failed to fetch from GitHub');
        
        const data = await response.json();
        const content = JSON.parse(Buffer.from(data.content, 'base64').toString());
        
        return new Response(JSON.stringify({ content, sha: data.sha }), {
          headers: { ...headers, 'Content-Type': 'application/json' },
        });
      } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
          status: 500,
          headers: { ...headers, 'Content-Type': 'application/json' },
        });
      }
    }

    // PUT /api/admin/content
    if (url.pathname === '/api/admin/content' && request.method === 'PUT') {
      const authHeader = request.headers.get('Authorization');
      if (authHeader !== `Bearer ${env.ADMIN_TOKEN}`) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), {
          status: 401,
          headers: { ...headers, 'Content-Type': 'application/json' },
        });
      }

      try {
        const { content, sha } = await request.json();
        
        // Update via GitHub API
        const response = await fetch(
          `https://api.github.com/repos/${env.GITHUB_REPO}/contents/src/data/content.json`,
          {
            method: 'PUT',
            headers: {
              'Authorization': `token ${env.GITHUB_TOKEN}`,
              'Accept': 'application/vnd.github.v3+json',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              message: 'Update content via admin panel',
              content: btoa(JSON.stringify(content, null, 2)),
              sha: sha,
            }),
          }
        );

        if (!response.ok) throw new Error('Failed to update GitHub');
        
        const data = await response.json();
        
        return new Response(JSON.stringify({ success: true, sha: data.content.sha }), {
          headers: { ...headers, 'Content-Type': 'application/json' },
        });
      } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
          status: 500,
          headers: { ...headers, 'Content-Type': 'application/json' },
        });
      }
    }

    return new Response('Not Found', { status: 404, headers });
  },
};
