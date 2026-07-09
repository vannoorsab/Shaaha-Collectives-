import fitz
import os

pdf_path = "src/assets/earingsdwetails.pdf"
output_dir = "public/earrings"
os.makedirs(output_dir, exist_ok=True)

doc = fitz.open(pdf_path)

img_count = 1
for page_index in range(len(doc)):
    page = doc[page_index]
    image_list = page.get_images(full=True)
    
    if image_list:
        # Assuming the largest image on the page is the main earring image
        # since some pages have multiple images (collage).
        # We will extract all images just in case.
        for img_index, img in enumerate(image_list):
            xref = img[0]
            base_image = doc.extract_image(xref)
            image_bytes = base_image["image"]
            image_ext = base_image["ext"]
            
            # Avoid extracting tiny icons/logos by checking size
            if len(image_bytes) > 50000: # larger than 50kb
                image_filename = f"{output_dir}/earring_p{page_index+1}_{img_index+1}.{image_ext}"
                with open(image_filename, "wb") as image_file:
                    image_file.write(image_bytes)
                print(f"Extracted {image_filename}")
                img_count += 1

print(f"Total images extracted: {img_count - 1}")
