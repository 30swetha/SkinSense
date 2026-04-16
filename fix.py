import glob
import os

files = glob.glob(r'c:\Users\SWETHA.S\Skinsense\skinsense\src\**\*.jsx', recursive=True)
count = 0
for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    if r'\`' in content or r'\$' in content:
        content = content.replace(r'\`', '`').replace(r'\$', '$')
        with open(f, 'w', encoding='utf-8') as file:
            file.write(content)
        count += 1
print(f'Fixed {count} files')
