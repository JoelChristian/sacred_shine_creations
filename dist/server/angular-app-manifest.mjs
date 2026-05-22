
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 619, hash: '5e63bd04f72aef518234be97c501347d30babcfecc7ae1410b1e7d4e32ffe0f8', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 949, hash: '99f7213199bd3e46d43a45dbd5507e2c6787387b34dea9cfa8a26cbdf92dd264', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 17674, hash: 'f036a4c0bd006d0ba97baedb5af863bc4562e73fdaa2d4ebc4fb22e0e4871992', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'index.html': {size: 23329, hash: '566940c23633a8ea6790e2aa1d8edbef2af5b1604f5a0cd252d272da84a71c18', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-6AQKB4ZQ.css': {size: 58, hash: 'NZagQXFDHKI', text: () => import('./assets-chunks/styles-6AQKB4ZQ_css.mjs').then(m => m.default)}
  },
};
