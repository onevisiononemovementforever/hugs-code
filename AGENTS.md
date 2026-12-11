<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- GitHub Pages deploy: after `vite build`, `scripts/prerender.mjs` renders routes from dist/server into dist/client/*.html — the build emits no index.html on its own. Add new routes to its list.
- Campaign submissions use native Brevo POSTs with a hidden iframe and client schema validation, matching the homepage; Brevo is the chosen destination and owns server-side validation and delivery.
- APD REFUND launch sign-ups also use native Brevo POSTs with a hidden iframe and client validation; keep launch sign-ups separate from future refund-request processing.
