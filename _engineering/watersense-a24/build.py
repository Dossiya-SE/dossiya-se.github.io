from pathlib import Path
import hashlib,re
p=Path(__file__).parent
baseline=p.parent/'baseline/index.html'
html=baseline.read_text()
assert hashlib.sha256(baseline.read_bytes()).hexdigest()=='edb9283948943299353facbbb5d4e7cdcb1f5dc6e6c428856944bc8fc43edefa'
html=html.replace('<title>WaterSense India | Regional Design Lab</title>','<title>WaterSense ONE | Engineering Laboratory</title>',1)
html=html.replace('WaterSense India <span style="opacity:.5">/</span> Engineering Laboratory','WaterSense ONE <span style="opacity:.5">/</span> Engineering Laboratory',1)
html=html.replace('Design for local water realities.','Sustainable water engineering',1)
html=html.replace('From regional water intelligence to evidence-calibrated decisions, sustainable engineering and independent human learning.','Building-water diagnosis, service-equivalent intervention assessment and regional engineering.',1)
html=html.replace('Research demonstrator · Published context, synthetic experiments and user-defined site conditions','Research demonstrator · A24.1 · Synthetic verification; no field validation',1)
html=html.replace('One high reading. One justified decision.','Building water-loss investigation',1)
html=html.replace('</head>','<style id="a24-style">'+(p/'a24.css').read_text()+'</style></head>',1)
html=html.replace('</body></html>','<script id="a24-engine">'+(p/'a24.js').read_text()+'</script></body></html>',1)
pat=r'<script(?:\s[^>]*)?>(.*?)</script>'
assert re.findall(pat,html,re.S)[:-1]==re.findall(pat,baseline.read_text(),re.S)
(p/'index.html').write_text(html)
print('A24 built:',len(html.encode()),'bytes')
