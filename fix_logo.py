import os
import re

html_files = [f for f in os.listdir('.') if f.endswith('.html')]

new_logo = """<a href="index.html" class="logo" style="text-decoration:none; display:flex; align-items:center; z-index: 100;">
                <img src="logo.png" alt="HRS Web Solutions" style="height: 90px; margin: -20px 0; mix-blend-mode: multiply; transform: scale(1.1); transform-origin: left center;">
            </a>"""

pattern = r'<a[^>]*class="logo"[^>]*>.*?</a>'

for file in html_files:
    try:
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()
            
        if re.search(pattern, content, flags=re.DOTALL):
            new_content = re.sub(pattern, new_logo, content, flags=re.DOTALL)
            with open(file, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated logo perfectly in {file}")
        else:
            print(f"No match in {file}")
    except Exception as e:
        print(f"Failed on {file}: {e}")
