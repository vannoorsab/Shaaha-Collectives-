from PIL import Image
import sys

def convert_to_transparent(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    pixels = img.load()
    width, height = img.size
    
    bg = pixels[0, 0]
    
    # Find the darkest pixel to use as the logo color
    min_lightness = 255
    logo_color = (0, 0, 0)
    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            lightness = (r + g + b) / 3
            if lightness < min_lightness:
                min_lightness = lightness
                logo_color = (r, g, b)
                
    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            
            # Distance from background color
            dist_from_bg = ((r - bg[0])**2 + (g - bg[1])**2 + (b - bg[2])**2)**0.5
            max_dist = ((logo_color[0] - bg[0])**2 + (logo_color[1] - bg[1])**2 + (logo_color[2] - bg[2])**2)**0.5
            
            if max_dist == 0:
                continue
                
            # Alpha is proportional to distance from background
            alpha = int((dist_from_bg / max_dist) * 255)
            # Boost alpha slightly to make the logo pop more and avoid being too faint
            alpha = int(min(255, alpha * 1.5))
            
            if alpha < 5:
                pixels[x, y] = (255, 255, 255, 0)
            else:
                pixels[x, y] = (logo_color[0], logo_color[1], logo_color[2], alpha)

    img.save(output_path)

if __name__ == "__main__":
    convert_to_transparent('src/assets/logo-mark.png', 'src/assets/logo-mark-transparent.png')
    convert_to_transparent('src/assets/logo-horizontal.png', 'src/assets/logo-horizontal-transparent.png')
    convert_to_transparent('src/assets/logo-stacked.png', 'src/assets/logo-stacked-transparent.png')
    print("Done!")
