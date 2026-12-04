// Bundled iPhone catalogue release. Payment entry points are also disabled at build time.
(() => {
  const make = (tag, text) => {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    return element;
  };
  const notice = 'Browse the catalogue. Ordering is not yet available.';
  const announcement = document.querySelector('.sf-announcement');
  if (announcement) {
    const content = make('div', notice);
    content.className = 'sf-container';
    announcement.replaceChildren(content);
  } else {
    const content = make('p', notice);
    content.style.cssText = 'padding:14px 20px;margin:0;background:#eef5e7;color:#253c24;text-align:center;font-weight:700';
    document.body.prepend(content);
  }
  const brand = document.querySelector('.sf-brand strong')?.textContent || 'Our catalogue';
  function replaceSection(id, title, paragraphs) {
    const section = document.getElementById(id);
    if (!section) return;
    const content = make('div');
    content.style.cssText = 'max-width:1100px;margin:auto;padding:32px 20px';
    const heading = make('h3', title);
    heading.style.cssText = 'font-size:24px;font-weight:800;margin:0 0 12px';
    content.append(heading);
    for (const text of paragraphs) {
      const paragraph = make('p', text);
      paragraph.style.cssText = 'margin:10px 0;line-height:1.65';
      content.append(paragraph);
    }
    section.replaceChildren(content);
  }
  replaceSection('how-it-works', 'Explore and save your favourites', [
    'Browse categories, search the catalogue and open a product to see its details and available options.',
    'Use the bag to keep a selection on this device. Adding an item does not place an order or reserve stock.'
  ]);
  replaceSection('about', 'About ' + brand, [
    'Discover products for Zambia and compare information in one place.',
    'This version is a catalogue. It does not accept orders or payments.'
  ]);
  replaceSection('faq', 'Before you browse', [
    'Can I buy products here? Ordering and payments are not available in this version.',
    'Are prices guaranteed? Displayed prices and availability may change. Your saved selection is not an order or a delivery quote.',
    'An internet connection is needed to load current product information and images.'
  ]);
  replaceSection('support', 'Questions about the catalogue?', [
    'Contact office@orizisgroup.com for help with the catalogue or product information.'
  ]);
  const support = document.getElementById('support');
  if (support) {
    const link = make('a', 'Email support');
    link.href = 'mailto:office@orizisgroup.com?subject=Catalogue%20support';
    link.style.cssText = 'display:inline-block;margin:0 20px 24px;text-decoration:underline';
    support.firstElementChild.append(link);
  }
  const footer = document.querySelector('body > footer');
  if (footer) {
    const content = make('div');
    content.style.cssText = 'max-width:1100px;margin:auto;padding:28px 20px';
    content.append(make('p', brand + ' — product catalogue for Zambia.'));
    const privacy = make('a', 'Privacy policy');
    privacy.href = 'privacy.html';
    privacy.style.cssText = 'display:inline-block;margin-top:12px;text-decoration:underline';
    content.append(privacy);
    footer.replaceChildren(content);
  }
  const drawer = document.getElementById('cartDrawer');
  if (drawer) {
    drawer.setAttribute('aria-label', 'Your saved selection');
    const title = drawer.querySelector('h3');
    if (title) title.textContent = 'Your saved selection';
    const note = make('p', 'Saved on this device only. No order will be placed.');
    note.style.cssText = 'padding:12px 16px;margin:0;background:#f1f5f9;color:#334155;line-height:1.5';
    drawer.insertBefore(note, document.getElementById('cartItems'));
    const feeRow = document.getElementById('cartFees')?.parentElement;
    if (feeRow) feeRow.style.display = 'none';
    const total = document.getElementById('cartTotal');
    const label = total?.parentElement?.querySelector('span');
    if (label) label.textContent = 'Estimated item total';
    const originalRender = window.renderCart;
    if (typeof originalRender === 'function') {
      window.renderCart = function () {
        originalRender();
        const subtotal = document.getElementById('cartSubtotal');
        if (total && subtotal) total.textContent = subtotal.textContent;
        const checkout = document.getElementById('checkoutBtn');
        if (checkout) checkout.disabled = true;
      };
      window.renderCart();
    }
  }
})();
