// momaar.com — routes to Cloudflare Pages deployment
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = 'https://momaar-com.pages.dev' + url.pathname + url.search;
    return fetch(target, { method: request.method, headers: request.headers,
      body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined });
  }
};
