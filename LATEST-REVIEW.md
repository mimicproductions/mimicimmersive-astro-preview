# Live website review, 21 December 2026

Production: https://www.mimicimmersive.com/
GitHub source: https://github.com/mimicproductions/mimicimmersive-astro-preview/tree/wix-production

## Published changes

- The supplied cream Mimic icon is the favicon and touch icon on every page. The live PNG is byte-for-byte the supplied image. Legacy Wix icon links are removed from the page response.
- Navigation, footer, blog heading, accessible labels and article return links say Blog instead of Journal. URLs and SEO metadata are retained.
- Footer uses responsive typography, a project enquiry link, subtle light gradients, readable contact details and larger mobile link targets. It adds no image or video download.
- Form errors clear as corrected. Moving focus to Send no longer moves the button during a click. The form announces Sending enquiry while the request is pending.
- Long policy addresses wrap on narrow screens.

## Verification

All 44 existing routes returned 200 and passed mobile layout checks at 320, 390 and 768 pixels, 132 viewport checks. No final horizontal overflow, broken content images or application errors were found. The policy overflow found at 320px was fixed and both legal pages were retested live at all three widths. The shared footer was also inspected visually at mobile and desktop sizes.

All 44 routes retain their reviewed titles, production canonicals and indexable robots tags. All use the supplied favicon and Blog navigation. The mobile navigation opens and closes correctly.

The Home and About forms are both enabled on the original Wix site with their original field mappings. One owner-approved test enquiry was sent through the live website and independently read back from Wix as CONFIRMED: `de652e5b-dac3-4096-a740-16d54a979759`. It is clearly marked TEST ONLY. Both forms passed further button/confirmation tests using intercepted responses; no additional real enquiries were sent. Confirmation in Wix was verified, not delivery to an email inbox.

Every automated live browser context blocked analytics before navigation, disabled service workers, and verified blocking using network probes. Production tracking remains enabled for real visitors. The expected Wix tracking callback error caused by blocking its analytics dependency was separated from application errors. Hosting logs can still record requests.

Functional source revision: `653de23`. Native Wix deployment: `d7c378df-ddfb-4c68-b24c-edbefad29368`. Wix source revision: `bd4f9fa27f42e9061b0b5dcf6b17ef12a649c6b5`.

Detailed workspace evidence is in `outputs/review/mobile-final`, including the viewport results, blocked request log, footer screenshots and form test results. Credentials and environment files are excluded from GitHub; restore the environment from Wix before rebuilding.
