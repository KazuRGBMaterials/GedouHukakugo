# 灼道 Pages publication policy

- Current public releases: v2.0 (frozen) and v2.1 (active). Keep all Git sources and archived branches. Rejected historical executable pages are excluded from Pages, not deleted from Git.
- Run `python3 scripts/build-pages.py --source docs --report /tmp/pages-allow.json --emit-config /tmp/pages-config.yml` on the exact candidate checkout before publishing. Verify manifest blob/size, gallery and current runtime dependency closure, size under 999 MB; then apply generated `_config.yml` only after verification.
- On a new version, update the version list and entry paths in this script before regenerating the Jekyll config. Never copy entire inactive historical releases into the public allowlist to resolve a single dependency.
- 2027-01-01 baseline: 2,378 public files, 717,100,363 bytes; 1,850 manifest paths verified, 210 gallery items. Full source bytes 3,092,971,304. Archived data recoverable from baseline branches and user's Drive backup.
