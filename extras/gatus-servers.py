#!/usr/bin/env python3
"""Write every Gatus check's latest result, keyed by the check's name, for Homepage's Gatus card.

Homepage's customapi widget can only pick list items by position, and Gatus sorts its checks by group then
name, so adding a check would shift the card onto the wrong servers. This file is keyed by name instead
({"Proxmox Host": true, ...}). Run it every 30 seconds on the Docker host (a systemd timer, or cron plus a sleep
loop). Set GATUS_URL to your Gatus and OUT to a file in the folder mounted at Homepage's /app/public/images.
Homepage only serves files that existed when it started, so restart it once after the first run."""
import json, os, tempfile, urllib.request

GATUS_URL = os.environ.get("GATUS_URL", "http://127.0.0.1:8070") + "/api/v1/endpoints/statuses?page=1&pageSize=1"
OUT = os.environ.get("OUT", "/opt/app-data/homepage/images/gatus-servers.json")

data = json.load(urllib.request.urlopen(GATUS_URL, timeout=10))
status = {e["name"]: e["results"][-1]["success"] for e in data if e.get("results")}
fd, tmp = tempfile.mkstemp(dir=os.path.dirname(OUT), prefix=".gatus-servers.")
with os.fdopen(fd, "w") as f:
    json.dump(status, f)
os.chmod(tmp, 0o644)
os.replace(tmp, OUT)
