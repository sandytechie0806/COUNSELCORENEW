import os
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance
from scipy.ndimage import gaussian_filter

src = r"public/images/Professionals Discussing in a Modern Office Corridor.png"
out_clean_png = r"public/images/hero-corridor-full.png"
out_4k_jpg = r"public/images/hero-corridor-4k.jpg"
out_8k_jpg = r"public/images/hero-corridor-8k.jpg"

im = Image.open(src).convert("RGB")
w, h = im.size
print(f"Loaded source: {w}x{h}")

# Save direct exact copy with URL-safe name as well
im.save(out_clean_png, format="PNG", optimize=True)

# Generate 4K Super-Sampled Version (3840 x 2160)
target_w, target_h = 3840, 2160
im_4k = im.resize((target_w, target_h), resample=Image.Resampling.LANCZOS)

# Subtle unsharp mask for tack-sharp detail
im_4k = im_4k.filter(ImageFilter.UnsharpMask(radius=1.8, percent=140, threshold=1))

# Texture boost
arr = np.array(im_4k, dtype=np.float32)
low_pass = np.zeros_like(arr)
for c in range(3):
    low_pass[:, :, c] = gaussian_filter(arr[:, :, c], sigma=1.0)
high_pass = arr - low_pass
enhanced_arr = np.clip(arr + high_pass * 0.35, 0, 255).astype(np.uint8)
final_4k = Image.fromarray(enhanced_arr)

# Enhance contrast and sharpness
final_4k = ImageEnhance.Contrast(final_4k).enhance(1.04)
final_4k = ImageEnhance.Sharpness(final_4k).enhance(1.15)

final_4k.save(out_4k_jpg, format="JPEG", quality=98, subsampling=0)
print(f"Saved 4K: {out_4k_jpg} ({os.path.getsize(out_4k_jpg)/1024/1024:.2f} MB)")

# Generate 8K Ultra Version (7680 x 4320)
im_8k = final_4k.resize((7680, 4320), resample=Image.Resampling.LANCZOS)
im_8k = im_8k.filter(ImageFilter.UnsharpMask(radius=2.0, percent=130, threshold=1))
im_8k.save(out_8k_jpg, format="JPEG", quality=96, subsampling=0)
print(f"Saved 8K: {out_8k_jpg} ({os.path.getsize(out_8k_jpg)/1024/1024:.2f} MB)")

print("Processing complete!")
