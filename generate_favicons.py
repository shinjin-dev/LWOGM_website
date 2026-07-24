#!/usr/bin/env python3
"""
Generate favicon files from the LWOGM logo.
Creates: favicon.ico, favicon-16x16.png, favicon-32x32.png, favicon-48x48.png, 
         apple-touch-icon-180x180.png, and android-chrome icons.
"""

from PIL import Image, ImageDraw
import os
import io

# Paths
logo_path = "assets/LWOGM_LOGO.jfif"
favicon_dir = "assets/favicon"

# Ensure favicon directory exists
os.makedirs(favicon_dir, exist_ok=True)

# Load the original logo
try:
    logo = Image.open(logo_path)
    print(f"✓ Loaded logo from {logo_path}")
    print(f"  Original size: {logo.size}")
except Exception as e:
    print(f"✗ Error loading logo: {e}")
    exit(1)

# Convert to RGBA if needed
if logo.mode != 'RGBA':
    logo = logo.convert('RGBA')

# Define favicon sizes
favicon_sizes = [
    (16, "favicon-16x16.png"),
    (32, "favicon-32x32.png"),
    (48, "favicon-48x48.png"),
]

# Create PNG favicons
for size, filename in favicon_sizes:
    resized = logo.resize((size, size), Image.Resampling.LANCZOS)
    filepath = os.path.join(favicon_dir, filename)
    resized.save(filepath, "PNG")
    print(f"✓ Created {filename} ({size}×{size})")

# Create Apple Touch Icon (180×180)
apple_icon = logo.resize((180, 180), Image.Resampling.LANCZOS)
apple_path = os.path.join(favicon_dir, "apple-touch-icon-180x180.png")
apple_icon.save(apple_path, "PNG")
print(f"✓ Created apple-touch-icon-180x180.png (180×180)")

# Create Android Chrome icons
android_sizes = [
    (192, "android-chrome-192x192.png"),
    (512, "android-chrome-512x512.png"),
]

for size, filename in android_sizes:
    android_icon = logo.resize((size, size), Image.Resampling.LANCZOS)
    filepath = os.path.join(favicon_dir, filename)
    android_icon.save(filepath, "PNG")
    print(f"✓ Created {filename} ({size}×{size})")

# Create favicon.ico (multi-resolution: 16, 32, 48)
ico_images = []
for size in [16, 32, 48]:
    resized = logo.resize((size, size), Image.Resampling.LANCZOS)
    ico_images.append(resized)

ico_path = os.path.join(favicon_dir, "favicon.ico")
ico_images[0].save(ico_path, "ICO", sizes=[(16, 16), (32, 32), (48, 48)])
print(f"✓ Created favicon.ico (multi-resolution: 16×16, 32×32, 48×48)")

print("\n✓ All favicon files generated successfully!")
print(f"  Location: {favicon_dir}/")
