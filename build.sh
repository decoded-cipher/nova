#!/bin/sh
# Builds both previews into site/, as the workflow does:
#   demo/    master's Nova with the placeholder content in content.mjs
#   inovus/  develop's Nova with the live blog's public posts
# Usage: ./build.sh https://decoded-cipher.github.io/nova
# Needs Docker, Node 22, and checkouts of master and develop in master/ and develop/ (or MASTER_DIR and DEVELOP_DIR).
set -eu
cd "$(dirname "$0")"

base="${1:?Give the address the site is served at, e.g. https://decoded-cipher.github.io/nova}"
base="${base%/}"
master="$(cd "${MASTER_DIR:-master}" && pwd)"
develop="$(cd "${DEVELOP_DIR:-develop}" && pwd)"
# The theme's seed keeps its sign-in in dev/.env, which this script writes. Never overwrite someone's own.
if [ -e "$develop/dev/.env" ]; then
    echo "$develop/dev/.env exists. Use a separate checkout of develop." >&2
    exit 1
fi

start_ghost() {
    THEME_DIR="$1"
    PUBLIC_URL="$2"
    GHOST_URL="http://localhost:2369$(node -p 'new URL(process.argv[1]).pathname' "$PUBLIC_URL")"
    export THEME_DIR PUBLIC_URL GHOST_URL
    docker compose down -v --remove-orphans >/dev/null 2>&1 || true
    docker compose up -d
}

rm -rf site

start_ghost "$master" "$base/demo/"
LOCAL_URL="${GHOST_URL%/}" node seed.mjs
OUT=site/demo node snapshot.mjs

start_ghost "$develop" "$base/inovus/"
trap 'rm -f "$develop/dev/.env"' EXIT
printf 'LOCAL_URL=%s\n' "${GHOST_URL%/}" > "$develop/dev/.env"
node --import ./origin.mjs "$develop/dev/seed.mjs"
node --import ./origin.mjs notifications.mjs
LIVE_URL=https://blog.inovuslabs.org/ OUT=site/inovus node snapshot.mjs

docker compose down -v

# The root sends visitors to the demo, and Pages shows the root's 404 page for every missing address.
cp site/demo/404.html site/404.html
cat > site/index.html <<EOF
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Nova</title>
<meta http-equiv="refresh" content="0; url=demo/">
<link rel="canonical" href="$base/demo/">
</head>
<body><a href="demo/">Go to Nova's demo</a></body>
</html>
EOF
echo "Built $base/demo/ and $base/inovus/ in site/"
