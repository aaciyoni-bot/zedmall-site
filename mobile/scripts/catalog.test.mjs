import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { nativeHtml } from './native-html.mjs';

const sourceDir = process.env.SOURCE_DIR || fileURLToPath(new URL('../../', import.meta.url));
const source = await readFile(path.join(sourceDir, 'index.html'), 'utf8');
const html = nativeHtml(source, { catalogOnly: true });

for (const [name, call] of [
  ['openCheckout', 'openCheckout()'],
  ['submitPayment', 'submitPayment()'],
  ['tryRealPayment', 'tryRealPayment({total:100})'],
  ['saveOrder', "saveOrder('test', {total:100})"]
]) {
  test(`catalogue release prevents ${name}, including direct calls`, async () => {
    const handler = html.match(new RegExp(`    (?:async )?function ${name}\\([^)]*\\) \\{[\\s\\S]*?\\n    \\}`))?.[0];
    assert.ok(handler, name + ' handler must be present');
    const forbidden = () => { throw new Error('Catalogue must not access checkout or write an order'); };
    const result = await vm.runInNewContext(handler + '\n' + call, {
      fetch: forbidden, localStorage: { setItem: forbidden }, $: forbidden,
      cart: [{ id: 'retained-cart-item', qty: 1 }], db: { collection: forbidden },
      tryRealPayment: forbidden, saveOrder: forbidden, redeemVoucher: forbidden,
      toggleCart: forbidden, setTimeout: forbidden
    }, { timeout: 1000 });
    assert.equal(result, false);
  });
}
test('catalogue UI is bundled after the storefront and payment controls stay hidden', () => {
  assert.ok(html.indexOf('vendor/catalog-only.js') > html.indexOf('storefront-v2.js'));
  assert.match(html, /#checkoutBtn,#checkoutModal,#vpSlot\{display:none!important\}/);
});
