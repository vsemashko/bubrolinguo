#!/usr/bin/env python3
"""Local-only reuse of app-owner dependencies. Never installs or writes to the source."""
import os
from pathlib import Path
app = Path(__file__).resolve().parents[1]
source = Path(os.environ['BUBRO_RUNTIME_ROOT']).resolve()
roots = [source / 'node_modules', source / 'apps/learner/node_modules']
assert all(p.is_dir() for p in roots), 'Prepared app runtime is missing'
destination = app / 'node_modules'
if destination.is_symlink():
    assert destination.resolve() in roots, 'Refusing to replace an unrelated node_modules link'
    destination.unlink()
destination.mkdir(exist_ok=True)
for root in roots:
    for entry in root.iterdir():
        if entry.name.startswith('.'):
            continue
        entries = entry.iterdir() if entry.name.startswith('@') else [entry]
        for package in entries:
            target = destination / entry.name / package.name if entry.name.startswith('@') else destination / entry.name
            target.parent.mkdir(exist_ok=True)
            if target.is_symlink():
                target.unlink()
            elif target.exists():
                continue
            target.symlink_to(package, target_is_directory=True)
print('Linked existing dependencies into', destination)
