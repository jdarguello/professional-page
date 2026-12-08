# Tool logos used on slide 6 (`deck/slides/06-the-platform.html`), slide 8 (`deck/slides/09b-translation-sequence.html`) and the Reach slide (`deck/slides/08-reach.html`)

Fetched 22 Oct 2026. Each file is the owner's own mark, used only to identify that project
or product on an architecture slide; trademarks belong to their owners.

| File | Source | Notes |
|---|---|---|
| `istio.svg` | cncf/artwork `projects/istio/icon/color` | XML prolog stripped |
| `argo.svg` | cncf/artwork `projects/argo/icon/color` | |
| `keycloak.svg` | cncf/artwork `projects/keycloak/icon/color` | |
| `kagent.svg` · `kmcp.svg` · `agentgateway.svg` | copied from `ArgoCon Japan 2026/assets/aap/` (kagent.dev / agentgateway.dev marks; `kagent.svg` is byte-identical to cncf/artwork `projects/kagent`) | |
| `slack.svg` | Wikimedia Commons *Slack icon 2019.svg* | `viewBox` added so `<img>` scales it |
| `github.svg` | simple-icons `github` (CC0) | `fill="#181717"` added |
| `claude.svg` | simple-icons `claude` (CC0) | `fill="#D97757"` added |
| `aws.svg` | Wikimedia Commons *Amazon Web Services Logo.svg* | XML prolog stripped |
| `microsoft.svg` | Wikimedia Commons *Microsoft logo.svg* (the four-square mark) | fetched 25 Oct 2026 for slide 8 (`09b-translation-sequence.html`); grey background square removed |
| `atlassian.svg` | simple-icons `atlassian` (CC0) | fetched 25 Oct 2026 for slide 8; `fill="#0052CC"` added |
| `crossplane.svg` | cncf/artwork `projects/crossplane/icon/color` | fetched 26 Oct 2026 for the Reach slide (`08-reach.html`) and the `infra-provisioning` row of `06-the-platform.html`, both live in `v2.html`; `viewBox` cropped to the mark (`256 49 388 802`) so `<img height>` sizes the icon rather than the 900 × 900 artboard; `id`/`data-name` dropped, `<title>` added |
| `backstage.svg` | copied 7 Nov 2026 from `InnerSource Summit 2026/assets/logos/backstage-icon-color.svg` (the Backstage icon, cncf/artwork `projects/backstage/icon/color`) | for the Backstage source door on slide 5 (`06-the-platform.html`); Claude Code reuses `claude.svg` |

Brand colours live in these files on purpose: the deck's no-hex rule (design brief §2) applies to
slide fragments and figures, not to image assets referenced with `<img src="assets/…">`.
