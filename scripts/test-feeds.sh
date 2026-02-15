#!/bin/bash

# Test RSS and Atom feeds
# Usage: ./scripts/test-feeds.sh

echo "=== RSS/Atom Feed Verification Script ==="
echo ""

# Check if dev server is running
if ! curl -s http://localhost:3000 > /dev/null 2>&1; then
  echo "❌ Development server is not running on port 3000"
  echo "   Please run: pnpm run dev"
  exit 1
fi

echo "✅ Development server is running"
echo ""

# Test RSS feed
echo "--- Testing RSS Feed (feed.xml) ---"
RSS_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/feed.xml)
RSS_CONTENT_TYPE=$(curl -s -I http://localhost:3000/feed.xml | grep -i "content-type" | tr -d '\r')

if [ "$RSS_STATUS" = "200" ]; then
  echo "✅ RSS feed accessible (HTTP $RSS_STATUS)"
  echo "   Content-Type: $RSS_CONTENT_TYPE"

  # Check for required RSS elements
  RSS_CONTENT=$(curl -s http://localhost:3000/feed.xml)

  if echo "$RSS_CONTENT" | grep -q '<?xml version="1.0"'; then
    echo "✅ Valid XML declaration"
  else
    echo "❌ Missing XML declaration"
  fi

  if echo "$RSS_CONTENT" | grep -q '<rss version="2.0"'; then
    echo "✅ RSS 2.0 version specified"
  else
    echo "❌ Missing RSS version"
  fi

  if echo "$RSS_CONTENT" | grep -q '<channel>'; then
    echo "✅ Channel element present"
  else
    echo "❌ Missing channel element"
  fi

  if echo "$RSS_CONTENT" | grep -q '<item>'; then
    echo "✅ Item elements present"
    ITEM_COUNT=$(echo "$RSS_CONTENT" | grep -c '<item>')
    echo "   Found $ITEM_COUNT posts"
  else
    echo "⚠️  No items found (may be no published posts)"
  fi

  echo ""
  echo "First item preview:"
  echo "$RSS_CONTENT" | grep -A 10 '<item>' | head -11
else
  echo "❌ RSS feed not accessible (HTTP $RSS_STATUS)"
fi

echo ""
echo "--- Testing Atom Feed (atom.xml) ---"
ATOM_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/atom.xml)
ATOM_CONTENT_TYPE=$(curl -s -I http://localhost:3000/atom.xml | grep -i "content-type" | tr -d '\r')

if [ "$ATOM_STATUS" = "200" ]; then
  echo "✅ Atom feed accessible (HTTP $ATOM_STATUS)"
  echo "   Content-Type: $ATOM_CONTENT_TYPE"

  # Check for required Atom elements
  ATOM_CONTENT=$(curl -s http://localhost:3000/atom.xml)

  if echo "$ATOM_CONTENT" | grep -q '<?xml version="1.0"'; then
    echo "✅ Valid XML declaration"
  else
    echo "❌ Missing XML declaration"
  fi

  if echo "$ATOM_CONTENT" | grep -q '<feed xmlns="http://www.w3.org/2005/Atom"'; then
    echo "✅ Atom namespace declared"
  else
    echo "❌ Missing Atom namespace"
  fi

  if echo "$ATOM_CONTENT" | grep -q '<entry>'; then
    echo "✅ Entry elements present"
    ENTRY_COUNT=$(echo "$ATOM_CONTENT" | grep -c '<entry>')
    echo "   Found $ENTRY_COUNT posts"
  else
    echo "⚠️  No entries found (may be no published posts)"
  fi

  echo ""
  echo "First entry preview:"
  echo "$ATOM_CONTENT" | grep -A 10 '<entry>' | head -11
else
  echo "❌ Atom feed not accessible (HTTP $ATOM_STATUS)"
fi

echo ""
echo "--- Testing Auto-Discovery Tags ---"
HTML_CONTENT=$(curl -s http://localhost:3000/)

if echo "$HTML_CONTENT" | grep -q 'rel="alternate".*type="application/rss+xml"'; then
  echo "✅ RSS auto-discovery tag found"
else
  echo "❌ RSS auto-discovery tag missing"
fi

if echo "$HTML_CONTENT" | grep -q 'rel="alternate".*type="application/atom+xml"'; then
  echo "✅ Atom auto-discovery tag found"
else
  echo "❌ Atom auto-discovery tag missing"
fi

echo ""
echo "=== Validation Complete ==="
echo ""
echo "To validate feeds online, visit:"
echo "  https://validator.w3.org/feed/"
echo ""
echo "Feed URLs:"
echo "  RSS:  http://localhost:3000/feed.xml"
echo "  Atom: http://localhost:3000/atom.xml"
