# Single-property website

This starter is filled out for 7794 Hygiene Road. It includes a responsive property page, filterable gallery with full-size viewing, optional tour and floor plans, directions, and agent contact. It uses plain HTML, CSS, and JavaScript.

## Update a listing

1. Edit `public/listing.js` for the address, property details, price, photos, and contact information. The first photo is the cover. Place your media inside `public/photos/` and update the filenames, alt text, and group labels. Only put files intended for public release inside `public/`.
2. Paste the actual Matterport iframe URL into `tour.embed` and the share URL into `tour.link`. Add image floor plans to `floorPlans`; add PDFs to `documents`. Empty sections stay hidden. Use your approved 3D tour and check for visible branding on the tour and media before sharing the unbranded link.
3. The default URL displays branding. Append `?view=unbranded` to hide the agent, contact buttons, and open house details. This is a display option. All deployed files are public, including files in a private repository.
4. When ready for search indexing, remove the `noindex` meta tag in `public/index.html`. The tag can discourage indexing while you work, but access control requires a separately protected preview.

## Deploy with GitHub and Cloudflare Workers

1. Create an empty GitHub repo and commit the contents of this ZIP at the repo root. A private repo works if you grant Cloudflare access. Confirm that `wrangler.jsonc` and the `public` directory are at the root.
2. In Cloudflare, go to **Workers & Pages**, create a Worker by importing the GitHub repository, and authorize Cloudflare's GitHub integration for that repo. Use `my-hygiene-home` as the Worker name to match `wrangler.jsonc`. For another property, change the name in both places. Use `main` as the production branch if that is your repo's default branch, leave the build command blank, and set the deploy command to `npx wrangler deploy`. The config points Cloudflare to `public/`.
3. In the Worker settings under **Domains & Routes**, add `myhygienehome.com` as a **Custom Domain** after the domain is active in the same Cloudflare account. Cloudflare provisions HTTPS. Set up an optional redirect from `www.myhygienehome.com` to the root domain.
4. Check the root URL and the `?view=unbranded` URL on a phone. After setup, pushes to the production branch deploy automatically.

[Deploy from GitHub](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/) · [Custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
