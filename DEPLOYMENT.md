# Free client-preview hosting

The invitation is a static site. Build it locally and upload **only `dist/`**. No running Node server, API key or Higgsfield account is needed on the host.

```sh
npm test
npm run check
npm run build
```

The current build is approximately 98 MB across 69 files; its largest video is 23.29 MiB. The build checks the current Cloudflare Pages 25 MiB per-file upload limit automatically.

## Cloudflare Pages — recommended for this video-based preview

1. Create or sign into a free [Cloudflare account](https://dash.cloudflare.com/).
2. Open **Workers & Pages** and create a **Pages** project with **Direct Upload / Drag and drop**.
3. Enter a project name and upload the `dist/` folder or a ZIP containing its contents.
4. Select **Deploy site**, then share the resulting `https://your-project.pages.dev` address with your client.

The Free plan supports 20,000 site files; dashboard drag-and-drop supports 1,000 files per upload. Each file must be at most 25 MiB. This build fits those limits. Direct Upload projects cannot later switch to Git integration; create a Git-connected project instead if automatic deployments are preferred.

For Git integration: framework **None**, build command **`npm run build`**, output directory **`dist`**, Node.js **22**. Commit the cleanup changes before connecting the repository. Previous binary assets remain in Git history; the direct-upload option avoids sending that history to the host.

Official references: [Pages limits](https://developers.cloudflare.com/pages/platform/limits/), [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/).

## Netlify Drop — easiest manual alternative

1. Sign into [Netlify](https://app.netlify.com/) and open [Netlify Drop](https://app.netlify.com/drop).
2. Drag the built `dist/` folder into the upload area.
3. Share the resulting HTTPS `*.netlify.app` link. Deploy future updates by uploading the rebuilt folder to the same project's deploy area.

For Git integration, `netlify.toml` already sets the build command and output folder. The current Free plan includes 300 monthly credits with a hard usage limit; this is separate from Higgsfield credits. Video traffic consumes hosting usage, so review the dashboard before sharing widely beyond the client presentation.

Official references: [Drag-and-drop deployment](https://docs.netlify.com/deploy/create-deploys/#drag-and-drop), [Free plan limits](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/).

## What the client will see

The complete current animation, original music toggle, photographs, on-device studio and visit-only blessing demo. Camera features require the HTTPS preview URL. This cleanup has not published the site or created any external hosting project.
