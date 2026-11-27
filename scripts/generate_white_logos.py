import re

with open('public/images/logo.svg', 'r', encoding='utf-8') as f:
    svg = f.read()

# Replace circle fill with white
svg_white = svg.replace('fill="#2563eb"', 'fill="#ffffff"', 1)
# Replace temple pillars fill from #fff to CounselCore blue (#0055F6)
svg_white = svg_white.replace('fill="#fff"', 'fill="#0055F6"')
# Replace wordmark Counsel fill from #000 to white
svg_white = svg_white.replace('fill="#000"', 'fill="#ffffff"')
# Replace wordmark Core fill from #2563eb to light blue #93c5fd
svg_white = svg_white.replace('fill="#2563eb"', 'fill="#93c5fd"')

with open('public/images/logo-white.svg', 'w', encoding='utf-8') as f:
    f.write(svg_white)

print('Created public/images/logo-white.svg')

# Also icon-white.svg
with open('public/images/logo-icon.svg', 'r', encoding='utf-8') as f:
    icon_svg = f.read()

icon_white = icon_svg.replace('fill="#2563eb"', 'fill="#ffffff"', 1)
icon_white = icon_white.replace('fill="#fff"', 'fill="#0055F6"')

with open('public/images/logo-icon-white.svg', 'w', encoding='utf-8') as f:
    f.write(icon_white)

print('Created public/images/logo-icon-white.svg')
