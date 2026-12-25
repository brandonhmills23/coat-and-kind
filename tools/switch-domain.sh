#!/usr/bin/env bash
# Points the site at its own domain. Run once, after the domain is bought:
#   tools/switch-domain.sh coatandtail.com
# It edits files only. Review with "git diff", then commit and publish.
set -euo pipefail
domain="${1:?Give the domain, for example: tools/switch-domain.sh coatandtail.com}"
[[ "$domain" =~ ^[a-z0-9-]+(\.[a-z0-9-]+)+$ ]] || { echo "That doesn't look like a domain: $domain" >&2; exit 1; }
cd "$(dirname "$0")/.."
old='https://brandonhmills23.github.io/coat-and-kind/'
grep -q "$old" index.html || { echo "index.html no longer has the github.io address. Already switched?" >&2; exit 1; }
printf '%s\n' "$domain" > CNAME
sed -i.bak -e "s#${old}#https://${domain}/#g" -e '/<meta name="robots" content="noindex,nofollow">/d' index.html
rm -f index.html.bak
printf 'User-agent: *\nAllow: /\n' > robots.txt
echo "Ready for https://${domain}/. Search engines are now allowed. Commit and publish, then set the DNS records in LAUNCH.md."
