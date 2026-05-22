
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/sacred_shine_creations/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/sacred_shine_creations"
  },
  {
    "renderMode": 2,
    "route": "/sacred_shine_creations/contact"
  },
  {
    "renderMode": 2,
    "redirectTo": "/sacred_shine_creations",
    "route": "/sacred_shine_creations/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 642, hash: '6451ce89fce50634c2d8e3c7d093bc7d58c573687f67f1f6f18837456173433b', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 972, hash: '175a40b334daac5ec5a12c4009cd5cf0fc7b1c1363736ae1a399a665b17604e0', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 23398, hash: '287929cdc5dc2dd1e585c3a155a136db980c02ade2ad0da4c3c19fb715c83fbb', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 17743, hash: '370256c3c829838476f284d352b186e6e62f927ec987699ed35e2a9a067ddccd', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'styles-6AQKB4ZQ.css': {size: 58, hash: 'NZagQXFDHKI', text: () => import('./assets-chunks/styles-6AQKB4ZQ_css.mjs').then(m => m.default)}
  },
};
