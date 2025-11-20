#!/usr/bin/env bash

# Check if an argument was provided
if [ -z "$1" ]; then
    echo "❌ Missing argument <CAPITALIZED_SNAKECASE_VAR_NAME>"
    exit 1
fi

# The capitalized snakecase argument provided by the user
VAR_NAME="$1"
VAR_NAME_ENCODED="${VAR_NAME}_ENCODED"

# 1. Generate random password (exclude /, \, @, :, %, #)
# allowed chars: https://www.mongodb.com/docs/manual/reference/connection-string-formats/
# NOTE: The original script excludes some characters that MongoDB allows.
# The original list of excluded chars (/, \, @, :, %, #) has been kept for consistency.
PASSWORD=$(LC_ALL=C tr -dc 'A-Za-z0-9$:?#[]@/' </dev/urandom | head -c 24)

# 2. Pure Bash URL encode function (encode everything except alphanumeric, underscore, and dash)
urlencode() {
    local string="$1"
    local length="${#string}"
    local i c
    for (( i = 0; i < length; i++ )); do
        c="${string:i:1}"
        case "$c" in
            [a-zA-Z0-9_-]) printf "%s" "$c" ;;
            *) printf '%%%02X' "'$c" ;;
        esac
    done
}

ENCODED=$(urlencode "$PASSWORD")

# 3. Write to .env
{
    printf "\n"
    printf '%s="%s"\n' "$VAR_NAME" "$PASSWORD"
    printf '%s=%s\n' "$VAR_NAME_ENCODED" "$ENCODED"
} >> .env

echo "✅ Created your password: $VAR_NAME into .env"