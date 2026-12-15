#!/usr/bin/env bash
# Runs every automated check. Needs Node + Playwright (Chromium) and Python 3.
set -e
cd "$(dirname "$0")/.."
python3 tests/serve.py 8765 & SERVER=$!
trap "kill $SERVER" EXIT
sleep 1
node tests/content-check.js
node tests/e2e-lessons.js
node tests/e2e-workflows.js
node tests/e2e-layout.js
node tests/e2e-parcours.js
node tests/e2e-android-bridge.js
node tests/e2e-visual-math.js
node tests/e2e-course.js
node tests/e2e-update.js
node tests/e2e-lune.js
node tests/e2e-blocs.js
node tests/e2e-basket.js
node tests/e2e-moncoin.js
node tests/e2e-fair.js
node tests/e2e-pictures.js
node tests/e2e-reading.js
node tests/e2e-math.js
node tests/e2e-tries.js
node tests/e2e-math-units.js
node tests/e2e-skills.js
node tests/e2e-quests.js
node tests/e2e-expression.js
node tests/e2e-parler.js
node tests/e2e-rigolo.js
node tests/e2e-continuity.js
node tests/e2e-polish.js
node tests/e2e-safety.js
node tests/e2e-feedback.js
node tests/e2e-recall.js
node tests/e2e-g3-reading.js
node tests/e2e-quiz-tailored.js
node tests/e2e-phone.js
