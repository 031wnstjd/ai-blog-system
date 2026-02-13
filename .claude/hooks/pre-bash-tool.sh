#!/bin/bash

INPUT=$(cat)
COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command')

# 빌드 또는 커밋 전 자동 린트
if [[ "$COMMAND" == *"npm run build"* ]] || [[ "$COMMAND" == *"git commit"* ]]; then
    echo "🔍 Running ESLint..."
    npm run lint --silent 2>&1

    if [ $? -ne 0 ]; then
        echo "⚠️  ESLint issues found. Proceeding anyway..."
    else
        echo "✅ ESLint passed!"
    fi
fi

exit 0
