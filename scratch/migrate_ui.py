import os
import shutil
import re
from pathlib import Path

SOURCE_DIR = "/home/ahmadintech/Documents/Laravel Projects/saifstore front"
DEST_DIR = "/home/ahmadintech/Documents/Laravel Projects/saifstore-inertia"

# 1. Copy images
source_images = os.path.join(SOURCE_DIR, "public")
dest_images = os.path.join(DEST_DIR, "public")
if os.path.exists(source_images):
    for item in os.listdir(source_images):
        s = os.path.join(source_images, item)
        d = os.path.join(dest_images, item)
        if os.path.isdir(s):
            shutil.copytree(s, d, dirs_exist_ok=True)
        else:
            shutil.copy2(s, d)

# 2. Copy components and lib
for folder in ["components", "lib"]:
    s = os.path.join(SOURCE_DIR, folder)
    d = os.path.join(DEST_DIR, "resources/js", folder)
    if os.path.exists(s):
        shutil.copytree(s, d, dirs_exist_ok=True)

# 3. Create Frontend Pages dir
pages_dest = os.path.join(DEST_DIR, "resources/js/Pages/Frontend")
os.makedirs(pages_dest, exist_ok=True)

def process_file_content(content):
    # Remove "use client"
    content = re.sub(r'["\']use client["\'];?\s*', '', content)
    # Replace next/link
    content = re.sub(r'import\s+Link\s+from\s+["\']next/link["\'];?', 'import { Link } from "@inertiajs/react";', content)
    # Replace next/image
    content = re.sub(r'import\s+Image\s+from\s+["\']next/image["\'];?\s*', '', content)
    content = re.sub(r'<Image\b', '<img', content)
    content = re.sub(r'</Image>', '</img>', content)
    # Replace next/navigation hooks if any
    content = re.sub(r'import\s+\{[^}]*useRouter[^}]*\}\s+from\s+["\']next/navigation["\'];?', 'import { router } from "@inertiajs/react";', content)
    # Fix a common pattern: router.push -> router.visit
    content = re.sub(r'router\.push', 'router.visit', content)
    return content

# 4. Process all copied components and lib to fix imports
for root, dirs, files in os.walk(os.path.join(DEST_DIR, "resources/js/components")):
    for file in files:
        if file.endswith(".tsx") or file.endswith(".ts") or file.endswith(".jsx"):
            path = os.path.join(root, file)
            with open(path, "r", encoding="utf-8") as f:
                content = f.read()
            content = process_file_content(content)
            with open(path, "w", encoding="utf-8") as f:
                f.write(content)

# 5. Process App directory and map to Pages
app_dir = os.path.join(SOURCE_DIR, "app")
for root, dirs, files in os.walk(app_dir):
    for file in files:
        if file == "page.tsx":
            rel_path = os.path.relpath(root, app_dir)
            if rel_path == ".":
                page_name = "Home"
            else:
                # Convert path like "product/[slug]" to "ProductSlug"
                parts = rel_path.split(os.sep)
                clean_parts = []
                for p in parts:
                    clean = re.sub(r'[^a-zA-Z0-9]', '', p).capitalize()
                    if clean:
                        clean_parts.append(clean)
                page_name = "".join(clean_parts)
            
            # Read source
            source_path = os.path.join(root, file)
            with open(source_path, "r", encoding="utf-8") as f:
                content = f.read()
            
            content = process_file_content(content)
            
            # Save to Pages/Frontend/PageName.tsx
            dest_path = os.path.join(pages_dest, f"{page_name}.tsx")
            with open(dest_path, "w", encoding="utf-8") as f:
                f.write(content)
        
        elif file == "globals.css":
            # Copy globals.css to app.css
            s = os.path.join(root, file)
            d = os.path.join(DEST_DIR, "resources/css/app.css")
            shutil.copy2(s, d)

print("Migration completed!")
