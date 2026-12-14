#!/usr/bin/env bash
# After a deploy, ask the live site what it is serving. Run by the "Verify the
# live site is serving this build" step in .github/workflows/deploy.yml, which
# explains why. Needs GITHUB_SHA, SITE and EXPECTED_KEY.
#
# Exit 0 with a ::warning:: when the site can't be read or answers with a page
# that isn't ours (the host's bot challenge). Exit 1 only when a real answer
# from our own site disagrees with this build.
#
# FETCH and PAUSE can be overridden to test the logic without the network.
set -uo pipefail

FETCH=${FETCH:-"curl -fsS --max-time 30"}
PAUSE=${PAUSE:-15}

fetch() { $FETCH "$1" 2>/dev/null || true; }

# A real stamp is a full commit hash. Anything else (empty, or an HTML
# challenge page) means we were not shown the file.
is_sha() { [[ "$1" =~ ^[0-9a-f]{40}$ ]]; }

# Our homepage always has the enquiry form's product list. A challenge page
# or an error page doesn't.
is_our_homepage() { grep -q 'id="cf-service"' <<<"$1"; }

unverified() {
  echo "::warning::$1 This build is unverified."
  echo "The upload itself succeeded. The host's bot protection sometimes answers"
  echo "GitHub runners with a challenge page; open $SITE/deploy-stamp.txt in a"
  echo "browser: it should read $GITHUB_SHA."
  exit 0
}

# 1. The stamp. Retry: the upload can take a moment to show, and the
#    challenge sometimes lets a later request through.
stamp=""
for attempt in 1 2 3 4 5; do
  stamp=$(fetch "$SITE/deploy-stamp.txt" | tr -d '[:space:]')
  [ "$stamp" = "$GITHUB_SHA" ] && break
  if is_sha "$stamp"; then
    echo "Attempt $attempt: the live site is still serving $stamp, waiting for $GITHUB_SHA"
  elif [ -z "$stamp" ]; then
    echo "Attempt $attempt: could not read the stamp"
  else
    echo "Attempt $attempt: got a page that isn't the stamp (likely the host's bot challenge)"
  fi
  [ "$attempt" -lt 5 ] && sleep "$PAUSE"
done

if ! is_sha "$stamp"; then
  unverified "Could not read $SITE/deploy-stamp.txt from CI."
fi

if [ "$stamp" != "$GITHUB_SHA" ]; then
  echo "::error::The live site is not serving this build."
  echo "Expected $GITHUB_SHA but the site reports $stamp."
  echo "The upload reported success, so suspect FTP_SERVER_DIR pointing somewhere"
  echo "other than the docroot, or a cache in front of the origin."
  exit 1
fi

# 2. The contact form key on the live homepage.
home=""
for attempt in 1 2 3; do
  home=$(fetch "$SITE/")
  is_our_homepage "$home" && break
  echo "Attempt $attempt: the homepage answer isn't our page (likely the host's bot challenge)"
  [ "$attempt" -lt 3 ] && sleep "$PAUSE"
done

if ! is_our_homepage "$home"; then
  unverified "Could not read the live homepage from CI to check the contact form key."
fi

live_key=$(grep -o 'name="access_key" value="[^"]*"' <<<"$home" \
  | sed 's/.*value="\([^"]*\)".*/\1/' | head -1)

if [ -z "$live_key" ]; then
  echo "::error::The live homepage renders no contact form access_key."
  exit 1
fi

if [ "$live_key" != "$EXPECTED_KEY" ]; then
  echo "::error::The live contact form is not carrying the configured Web3Forms key."
  echo "Enquiries are going to whichever inbox owns the key that is actually live."
  exit 1
fi

echo "Live site is serving $GITHUB_SHA with the configured contact form key."
