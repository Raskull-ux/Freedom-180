# Adding shop products

The Shop screen reads everything from `js/shop.js`. No build step: edit the file and reload.

## Steps

1. Check `AFFILIATE_TAG` at the top of `js/shop.js`. It is set to `baristaboricu-20`, your Amazon Associates tracking ID. Change it only if you make a new tracking ID for Freedom 180.
2. Make sure this app (or the site it is hosted on) is listed in your Amazon Associates account before links go live.
3. For each product, find it on Amazon and copy its ASIN: the 10 characters after `/dp/` in the product link. Paste it into that item's `asin` field.
4. Each item has a `look` line, a short tip on what to look for. It shows in the app as "Look for". Keep it about features, never health effects.
5. Items with no ASIN show as "Link coming soon". Items with a valid ASIN show a "View on Amazon" button.
6. Run `npm test`. A test fails if any product name or note makes a medical claim, or if a supplement leaves out the doctor line.

## Rules the shop follows

- **No health claims.** Do not write that a product treats, cures, prevents or eases withdrawal, cravings, addiction or any other condition. Supplements and general products cannot make those claims without proof.
- **Disclosure on the screen.** The Shop shows "As an Amazon Associate I earn from qualifying purchases." at the top and bottom. Keep it.
- **Doctor first for supplements.** Supplements can interact with prescribed medication, including treatment medications. The shop says so, and every supplement note says to check with a doctor.
- **No prices in the app.** Amazon prices change, and Associates rules limit showing prices that are not current. The button sends people to Amazon for the price.
