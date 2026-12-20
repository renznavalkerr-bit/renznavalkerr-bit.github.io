#!/bin/bash
# Makes the small, fast copies of everything in images/ and the list the site reads (thumbs.js).
# Run it after adding or replacing pictures:  ./make-thumbs.sh
# New uploads still show without it, they just load the heavy original until you do.
# Needs: brew install webp ffmpeg
set -euo pipefail
cd "$(dirname "$0")"
out=$(mktemp)
echo "/* Made by make-thumbs.sh: every picture in images/ and its size. Don't edit by hand. */" > "$out"
echo "const THUMBS = {" >> "$out"
while IFS= read -r -d '' f; do
  rel="${f#images/}"
  size=$(wc -c < "$f" | tr -d ' ')
  case "$(echo "$f" | tr 'A-Z' 'a-z')" in
    *.png|*.jpg|*.jpeg|*.webp)
      s="thumbs/s/$rel.webp"; l="thumbs/l/$rel.webp"
      mkdir -p "$(dirname "$s")" "$(dirname "$l")"
      w=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$f" | tr -d ',')
      if [ ! -f "$s" ] || [ "$f" -nt "$s" ]; then
        if [ "$w" -gt 800 ]; then cwebp -quiet -q 72 -resize 800 0 "$f" -o "$s"; else cwebp -quiet -q 80 "$f" -o "$s"; fi
        cwebp -quiet -q 84 "$f" -o "$l"
      fi ;;
    *.mp4|*.mov|*.m4v|*.webm)
      s="thumbs/s/$rel.mp4"; mkdir -p "$(dirname "$s")"
      if [ ! -f "$s" ] || [ "$f" -nt "$s" ]; then
        ffmpeg -nostdin -v error -y -i "$f" -an -vf "scale=540:-2,fps=30" -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart "$s"
      fi ;;
    *.gif) # the grid plays a small video copy; the viewer still shows the GIF itself
      s="thumbs/s/$rel.mp4"; mkdir -p "$(dirname "$s")"
      if [ ! -f "$s" ] || [ "$f" -nt "$s" ]; then
        ffmpeg -nostdin -v error -y -i "$f" -an -vf "scale='trunc(min(540,iw)/2)*2':-2,fps=30" -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart "$s"
      fi ;;
    *.svg) ;;
    *) continue ;;
  esac
  echo "  \"$f\": $size," >> "$out"
done < <(find images -type f -print0 | sort -z)
echo "};" >> "$out"
# When each email was first uploaded (from git), so the work page can show the newest first
echo "const UPLOADED = {" >> "$out"
while IFS= read -r -d '' f; do
  t=$(git log --diff-filter=A --format=%ct -- "$f" | tail -1)
  [ -n "$t" ] && echo "  \"$f\": $t," >> "$out"
done < <(find images/emails -type f -print0 | sort -z)
echo "};" >> "$out"
mv "$out" thumbs.js; chmod 644 thumbs.js
