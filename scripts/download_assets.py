import json
import os
import urllib.request
import urllib.parse
from pathlib import Path
import time

def fetch_products(base_url, target_count=300):
    """
    Fetches products from a Shopify JSON endpoint with pagination until target_count is reached.
    """
    all_products = []
    page = 1
    limit = 250
    
    print(f"Fetching products from {base_url}...")
    
    while len(all_products) < target_count:
        url = f"{base_url}?limit={limit}&page={page}"
        print(f"Fetching page {page} ({url})...")
        
        try:
            req = urllib.request.Request(
                url, 
                headers={'User-Agent': 'Mozilla/5.0'}
            )
            with urllib.request.urlopen(req) as response:
                data = json.loads(response.read().decode('utf-8'))
                products = data.get('products', [])
                
                if not products:
                    print("No more products found.")
                    break
                
                all_products.extend(products)
                print(f"  Found {len(products)} products. Total so far: {len(all_products)}")
                
                page += 1
                time.sleep(1)
        except Exception as e:
            print(f"Error fetching page {page}: {e}")
            break
            
    return all_products[:target_count]

def save_products_json(products, filepath):
    """
    Saves the list of products to a JSON file.
    """
    data = {"products": products}
    Path(filepath).parent.mkdir(parents=True, exist_ok=True)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=4)
    print(f"Saved {len(products)} products to {filepath}")

def download_file(url, filepath):
    if filepath.exists():
        print(f"Skipping {filepath.name}, already exists.")
        return True
    
    try:
        req = urllib.request.Request(
            url, 
            headers={'User-Agent': 'Mozilla/5.0'}
        )
        with urllib.request.urlopen(req) as response:
             with open(filepath, 'wb') as out_file:
                 out_file.write(response.read())
        print(f"Downloaded {filepath.name}")
        return True
    except Exception as e:
        print(f"Failed to download {url}: {e}")
        return False

def download_assets(products, base_dir):
    """
    Downloads images for the given list of products and organizes them by Vendor/Product Handle.
    """
    if not base_dir.exists():
        base_dir.mkdir(parents=True)
        print(f"Created base directory: {base_dir}")

    total_images_downloaded = 0
    total_products_processed = 0

    for product in products:
        vendor = product.get('vendor', 'Unknown Vendor')
        handle = product.get('handle', 'unknown-handle')
        images = product.get('images', [])

        if not images:
            continue

        # Sanitize vendor and handle for directory names
        safe_vendor = "".join([c for c in vendor if c.isalnum() or c in (' ', '.', '_')]).strip()
        safe_handle = "".join([c for c in handle if c.isalnum() or c in ('-', '_')]).strip()

        product_dir = base_dir / safe_vendor / safe_handle
        
        if not product_dir.exists():
            product_dir.mkdir(parents=True, exist_ok=True)

        for image in images:
            src = image.get('src')
            if not src:
                continue

            parsed_url = urllib.parse.urlparse(src)
            filename = os.path.basename(parsed_url.path)
            
            if not filename or filename == '/':
                filename = f"image_{image.get('id', 'unknown')}.jpg"

            filepath = product_dir / filename

            if download_file(src, filepath):
                total_images_downloaded += 1
        
        total_products_processed += 1
        if total_products_processed % 50 == 0:
            print(f"Processed assets for {total_products_processed} products...")

    print(f"\nProduct asset validation/download complete!")
    print(f"Total products processed: {total_products_processed}")
    print(f"Total images downloaded: {total_images_downloaded}")

def download_textures(public_dir):
    textures = [
        ("https://lh3.googleusercontent.com/aida-public/AB6AXuDTEDvidoJqoUwGfbC77NOWJBhnUYz2WZEgOfS9XcgPeYuCdAwtX7jSQW9C94iPYcXU1O0QXL6Z05M_h37mVOQ4Kk91kiDNt_yLGNAsr-2Pn63pXZNQkbbbAzv4csVbPvOdJrL2w_FhYDRY3OxIk878hDh--jozdZkH49E4w9YwWxCC1jyxgTmHNN6Wj6kTyEqf-X6AeKtST3p1xEPP18nmtYGIDz3bIqrHAP2FQP56mvFIZyigeXrVq77QrBLeY8k0b_FIIL4IcjM8", "images/texture-overlay.png"),
        ("https://lh3.googleusercontent.com/aida-public/AB6AXuAnDH-zqBYhJ9fvK2_T70XtJX3Lm6Ta404gQHEwKwsgcLLK2Lee2QOFvTIv4lOiOC0907xUGwrAvQl1WQtOrN7oBDLAooAGOQOfiG35X6AMere8v2VU72hVgCrmryS_aKGlyvURxHm-mQ8xbve_uhhbnmZZ2F_pXoj1zqLV8plj86r0d-8xWLBbSQQR4vsUMGWGDJbilR_NqfDVn25MMZ0_J7imoNEHai3FtNZjuvGp9RoOh0bxPG5ugVkZU3VBl_85SsUrPUgjeVQu", "images/aged-paper.png"),
        ("https://www.transparenttextures.com/patterns/topography.png", "images/topography.png"),
        ("https://lh3.googleusercontent.com/aida-public/AB6AXuAmHKAiQN6JHw9DYoWyeCvlmWhh-9GSnvUZxOUuAYWOSlxgHtYaDOuPkMTPgBmAlVZkpMbZhdroQH9piXhP118VxA-wb53ZVM0WavA1QG0caazmpKTN8RpRwh_O7idaNw3YbV6lacSuzAFnR1OhoELr4oZJiXXG7N8EFw3sTvPPQl1Pnp-BdCndDBz_1uyBj4rezeCZiq0DZ47_pFBpPkZgRt0CL7piLtaTwgxkGAIm1tJ6EqnmGRoCrTSQlS8kjDURYOi6T7MERIjh", "images/compass-cracked.png")
    ]
    
    print("\nDownloading textures...")
    for url, rel_path in textures:
        filepath = public_dir / rel_path
        filepath.parent.mkdir(parents=True, exist_ok=True)
        download_file(url, filepath)

if __name__ == "__main__":
    products_json_url = "https://bccannabisstores.com/products.json"
    
    # Define paths relative to this script (assumed to be in scripts/ or root)
    # We want to save to public/
    
    script_dir = Path(__file__).parent
    # Assuming script is run from project root, script_dir might be project root or scripts/
    # Let's rely on CWD or relative paths.
    
    # Logic: try to find 'public' directory
    project_root = Path.cwd()
    if (project_root / 'public').exists():
        public_dir = project_root / 'public'
    elif (project_root / '../public').exists():
         public_dir = project_root / '../public'
    else:
        # Fallback
        public_dir = Path('public')
        
    print(f"Target public directory: {public_dir}")
    
    local_json_path = public_dir / 'products.json' # Save directly in public for access? or public/data?
    # Let's save to public/data to be clean
    local_json_path = public_dir / 'data' / 'products.json'
    downloads_dir = public_dir / 'downloads'

    # Download textures
    download_textures(public_dir)
    
    # 1. Fetch products
    products = fetch_products(products_json_url, target_count=150)
    
    if products:
        # 2. Save locally
        save_products_json(products, local_json_path)
        
        # 3. Download assets
        download_assets(products, downloads_dir)
    else:
        print("No products fetched. Exiting.")
