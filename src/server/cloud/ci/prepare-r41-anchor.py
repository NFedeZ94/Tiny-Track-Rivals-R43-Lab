#!/usr/bin/env python3
# R38 changed a display label which R41 expected to be in its earlier wording.
# Normalize only that exact historical anchor before applying the immutable R41 patch.
from pathlib import Path
import sys
p=Path(sys.argv[1])/'js/42-r31-ui.js';s=p.read_text();new=' · verifica disponibilità dalla lobby';old=' · evento non attivo nel motore di gara'
if s.count(new)==1 and old not in s:p.write_text(s.replace(new,old,1))
elif s.count(old)!=1:raise RuntimeError('Unexpected R38/R41 event label')
