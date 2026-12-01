import json, os, sys
with open(sys.argv[1], 'r', encoding='utf-8') as f:
    files = json.load(f)
for path, content in files.items():
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
print(f'Wrote {len(files)} files successfully')
