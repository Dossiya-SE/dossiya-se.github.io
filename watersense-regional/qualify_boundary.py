#!/usr/bin/env python3
"""A12 local intake gate. No downloads or publication; structural checks only."""
import argparse, hashlib, json, math
from pathlib import Path
from urllib.parse import urlparse

LIMIT_BYTES = 10_000_000
LIMIT_FEATURES = 2_000
LIMIT_VERTICES = 500_000

def qualify(raw, meta):
    if len(raw) > LIMIT_BYTES:
        raise ValueError('File exceeds 10 MB; prepare a documented simplified derivative first.')
    required = ('agency', 'source_url', 'revision', 'resolution', 'license_or_permission', 'expected_sha256', 'crs')
    if any(not isinstance(meta.get(k), str) or not meta[k].strip() for k in required):
        raise ValueError('Missing source, revision, resolution, permission, expected hash or CRS.')
    if urlparse(meta['source_url']).scheme != 'https' or not urlparse(meta['source_url']).netloc:
        raise ValueError('Source URL must be HTTPS.')
    if meta['crs'] != 'EPSG:4326':
        raise ValueError('Convert to WGS84 longitude/latitude using a documented GIS workflow first.')
    digest = hashlib.sha256(raw).hexdigest()
    if digest != meta['expected_sha256'].lower():
        raise ValueError('SHA-256 mismatch.')
    g = json.loads(raw)
    features = g.get('features') if isinstance(g, dict) and g.get('type') == 'FeatureCollection' else None
    if not isinstance(features, list) or not 0 < len(features) <= LIMIT_FEATURES:
        raise ValueError('Expected a nonempty FeatureCollection with at most 2,000 features.')
    count = 0
    def ring(r):
        nonlocal count
        if not isinstance(r, list) or len(r) < 4:
            raise ValueError('Invalid ring.')
        for p in r:
            count += 1
            if count > LIMIT_VERTICES or not isinstance(p, list) or len(p) < 2 or any(type(x) not in (float, int) or not math.isfinite(x) for x in p[:2]) or not (-180 <= p[0] <= 180 and -90 <= p[1] <= 90):
                raise ValueError('Invalid coordinates or vertex limit exceeded.')
        if r[0][:2] != r[-1][:2]:
            raise ValueError('Unclosed ring.')
    def polygon(p):
        if not isinstance(p, list) or not p:
            raise ValueError('Empty polygon.')
        for r in p:
            ring(r)
    for f in features:
        geom = f.get('geometry') if isinstance(f, dict) and f.get('type') == 'Feature' else None
        if not isinstance(geom, dict):
            raise ValueError('Missing geometry.')
        c = geom.get('coordinates')
        if geom.get('type') == 'Polygon':
            polygon(c)
        elif geom.get('type') == 'MultiPolygon' and isinstance(c, list) and c:
            for p in c:
                polygon(p)
        else:
            raise ValueError('Only Polygon and MultiPolygon supported.')
    return {'status':'STRUCTURE_AND_HASH_PASS_REVIEW_REQUIRED','sha256':digest,'bytes':len(raw),'features':len(features),'vertices':count,'provenance':meta,'publication_authorized':False,'limitations':['Metadata and expected hash supplied by operator; origin and license not independently authenticated.','Topology, completeness, administrative identifiers and official boundary conformity require independent GIS review.','No geographic geometry can establish building-level water-service conditions.']}

if __name__ == '__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('geojson',type=Path);p.add_argument('metadata',type=Path);p.add_argument('--output',type=Path,required=True)
    args=p.parse_args()
    result=qualify(args.geojson.read_bytes(),json.loads(args.metadata.read_text(encoding='utf-8')))
    with args.output.open('x',encoding='utf-8') as f:
        json.dump(result,f,indent=2); f.write('\n')
    print(result['status'])
