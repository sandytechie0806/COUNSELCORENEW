import os
from PIL import Image, ImageFilter, ImageEnhance

src_path = r"public/images/hero-professionals.png"
out_path = r"public/images/hero-hd.png"

if os.path.exists(src_path):
    im = Image.open(src_path).convert("RGBA")
    
    # Target 4x super sampling (3480 x 1360)
    w, h = im.size
    target_w, target_h = w * 4, h * 4
    
    # High-quality Lanczos upscale
    upscaled = im.resize((target_w, target_h), resample=Image.Resampling.LANCZOS)
    
    # Apply subtle unsharp mask for crisp high-definition edges
    sharpened = upscaled.filter(ImageFilter.UnsharpMask(radius=2, percent=140, threshold=3))
    
    # Slight contrast enhancement to make it pop like commercial advertising
    enhancer = ImageEnhance.Contrast(sharpened)
    enhanced = enhancer.enhance(1.06)
    
    # Color vibrancy enhancement
    color_enhancer = ImageEnhance.Color(enhanced)
    vibrant = color_enhancer.enhance(1.08)
    
    vibrant.save(out_path, format="PNG", optimize=True)
    print(f"Successfully generated crystal clear HD hero image: {out_path} ({target_w}x{target_h})")

