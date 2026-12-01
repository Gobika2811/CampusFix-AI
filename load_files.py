import sys, base64, json, os
with open(sys.argv[1], 'r', encoding='utf-8') as f:
    data = json.load(f)
for filepath, b64content in data.items():
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    content = base64.b64decode(b64content).decode('utf-8')
    with open(filepath, 'w', encoding='utf-8') as out:
        out.write(content)
    print(f'Wrote: {filepath}')
