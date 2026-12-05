import os

# ==========================================
# 1. SETTINGS (CHANGE THESE)
# ==========================================
INPUT_IMAGE = "steno.jpg"       # Your original image (JPG or PNG)
OUTPUT_IMAGE = "stenoPuzzle.jpg"    # The final image with hidden text
SECRET_TEXT = "e9ca853fe88ecec44d0be45d71bcefc655267103880e26352a239d8a08c716a5 < this is pass" # The text you want to hide

# ==========================================
# 2. THE ENCODER
# ==========================================
def hide_text_in_notepad(input_path, text, output_path):
    # Check if the original image exists
    if not os.path.exists(input_path):
        print(f"[!] Error: Could not find '{input_path}'.")
        return

    # 1. Read the original image data in binary mode
    with open(input_path, 'rb') as img_file:
        image_data = img_file.read()

    # 2. Add some blank lines, the secret text, and more blank lines
    # The blank lines make it super easy to spot in Notepad
    secret_data = b'\n\n\n' + text.encode('utf-8') + b'\n\n\n'

    # 3. Write the image data AND the secret text into a new file
    with open(output_path, 'wb') as out_file:
        out_file.write(image_data)
        out_file.write(secret_data)

    print(f"[+] Done! Saved to {output_path}")
    print("[*] To test it: Right-click the file -> Open With -> Notepad. Scroll to the very bottom.")

# ==========================================
# 3. RUN THE PROGRAM
# ==========================================
if __name__ == "__main__":
    hide_text_in_notepad(INPUT_IMAGE, SECRET_TEXT, OUTPUT_IMAGE)