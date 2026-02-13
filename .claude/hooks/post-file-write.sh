#!/bin/bash

# Hook input 읽기
INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.path')

# content/ 디렉토리 변경사항 자동 커밋
if [[ "$FILE_PATH" == content/* ]]; then
    git add "$FILE_PATH"

    if [[ "$FILE_PATH" == content/posts/* ]]; then
        COMMIT_MSG="📝 Published: $(basename $FILE_PATH)"
    elif [[ "$FILE_PATH" == content/drafts/* ]]; then
        COMMIT_MSG="✏️  Draft updated: $(basename $FILE_PATH)"
    else
        COMMIT_MSG="📄 Content updated: $FILE_PATH"
    fi

    git commit -m "$COMMIT_MSG" 2>/dev/null

    if [ $? -eq 0 ]; then
        echo "✅ Auto-committed: $FILE_PATH"
    fi
fi

exit 0
