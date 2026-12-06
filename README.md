# LVS Mall website

Static website for LVS Mall, New Airport Road, Chikkajala, Bengaluru 562157.
Plain HTML, CSS and a small JavaScript file. No build step, no frameworks.

## Pages
| File | Page |
|---|---|
| `index.html` | Homepage: hero, shop by category, key numbers, amenities, brands, interactive mall map, getting here, FAQ |
| `business.html` | LVS Mall for Business: about the mall, advertise, collaborate, retail leasing, partnership, enquiry form |
| `contact.html` | Contact us: address, hours, contact form, map link |
| `privacy.html` | Privacy Policy |
| `terms.html` | Terms & Conditions |
| `feedback.html` | Visitor feedback form (ratings and comments) |
| `thank-you.html` | Page visitors see after sending any form |
| `404.html` | Shown by the server for any address that doesn't exist |
| `robots.txt`, `sitemap.xml` | Help search engines find the pages |

`js/nav.js` handles clean section addresses on every page. `js/lvs.js` runs the interactive parts of the homepage (brand filters, map search, floors, zoom, store cards, FAQ).
`assets/logos/` holds the brand logos; `assets/images/` holds the LVS logo, photos and icons.

## Publish on Hostinger
1. In hPanel, open File Manager for lvsmall.com and go to `public_html`.
2. Upload **everything inside this folder** (not the folder itself), including the hidden `.htaccess` file.

## Clean addresses (no #)
Homepage sections have their own addresses: `lvsmall.com/visit`, `/map`, `/directory`, `/amenities`, `/faq`, `/categories`.
`.htaccess` tells the server to send the homepage for these, and `js/nav.js` scrolls to the right section.
Old links such as `lvsmall.com/#visit` still work and are tidied to `lvsmall.com/visit`.
In-page links (the skip link, "On this page" lists, the business page's section links) scroll without adding `#` to the address.
To add a new homepage section address, add its id to the list in both `.htaccess` and `js/nav.js`.

## Forms
All forms (contact, feedback, business enquiry, newsletter) send to lvsmall@myyahoo.com through Web3Forms (web3forms.com), using the access key in each form.
After sending, visitors are taken to `thank-you.html`. Its full address is set in each form's `redirect` field
(https://lvsmall.com/thank-you.html).
The contact, feedback and business forms show an hCaptcha robot check.

## Site address
The full site address (https://lvsmall.com/) appears in the canonical and share tags of every page, in `sitemap.xml`, `robots.txt`, `404.html` and the forms' thank-you redirect. Update all of these if the site moves.
