# CLEAN11 — ordered CSS sources

## CLEAN11 — ordered CSS sources

The active clients share ordered core and RC25 style fragments and an identical R44 suffix; client-specific R44 prefixes remain separate. The build concatenates original bytes into the original CSS paths. CSS cascade, specificity, media queries, relative asset URLs, selector order, HTML links, offline manifests and the historical online client are unchanged. Fragments are not separate browser stylesheets. Never load them directly or sort rules by subject. Some sections contain historical overrides; do not remove them without visual regression testing. See `docs/CLEAN11.md`.

Four original sources become 34 canonical fragments, preserving six runtime targets. The R44 shared suffix saves 13,321 source bytes. `npm test` checks reconstruction, cascade order and fragment structure; the validation workflow still enforces the full FIX19 baseline. No runtime asset or performance reduction is claimed. Manual iPhone/Samsung visual review remains required.
