"""Build the static simulator bundle from reviewed files. No network required."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
root = Path(__file__).resolve().parents[1] / 'watersense-regional/one'
with ZipFile(root/'offline.zip','w') as bundle:
    for name in ('studio.html','studio.js','studio.css','index.html','evidence.html','one.css','demo.html','evidence.zip'):
        content = (root/name).read_bytes()
        if name.endswith('.html'):
            s=content.decode().replace('<a href="offline.zip" download>Offline ZIP ↓</a>', '<small>Offline copy</small>')
            for path in ('../','../../watersense/','proposal.pdf','pitch.pdf'):
                url={'../':'','../../watersense/':'https://dossiya-se.github.io/watersense/'}.get(path,'one/'+path)
                if not url.startswith('https:'):
                    url='https://dossiya-se.github.io/watersense-regional/'+url
                s=s.replace('href="'+path+'"','href="'+url+'"')
            content=s.encode()
        bundle.writestr(ZipInfo(name),content,compress_type=ZIP_DEFLATED)
    bundle.writestr(ZipInfo('START.txt'),'Extract all files together. Open studio.html in a browser. The calculations run locally. Reports, GitHub and the regional atlas need a connection. This is a synthetic training tool. Do not enter sensitive data.')
