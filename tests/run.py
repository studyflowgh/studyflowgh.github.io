"""StudyFlow web tests. Serves the site on localhost:8765, runs each Playwright check and compares its output.
Run from the repo root:  python tests/run.py   (needs: pip install playwright pillow; python -m playwright install chromium)"""
import os, re, subprocess, sys, time, urllib.request
os.makedirs('tests/shots', exist_ok=True)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8765'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(50):
    try: urllib.request.urlopen('http://localhost:8765/index.html', timeout=1); break
    except Exception: time.sleep(0.2)
# test file -> what its output must contain (each item: a regular expression)
CHECKS = {
    'obt.py': [r'^\[\]$'],                                   # onboarding flow, no page errors
    'pf.py': [r'^\[\]$'],                                    # profile photo save and remove
    'hrs.py': [r"\['Mornings5–8 AM'\] \[\]"],                # study hours picker
    'intro.py': [r'^7 \[\]$'],                               # intro screens
    'audit_xss.py': [r'payloads executed: \[\]', r'page errors: \[\]'],   # stored XSS sweep
    'audit_svg2.py': [r'handlers that ran: \[\]'],           # Donxy drawings can't run code
    'audit_storage.py': [r'"task": true', r'"chats": 40'],   # 15 MB of chats: nothing lost
    'audit_tabs.py': [r'"chats": 1', r'"task": true, "chem": true'],      # chat migration, two tabs
    'csp_block.py': [r'injected code ran: None'],            # Content-Security-Policy blocks injected code
    'csp_check.py': [r'pdf: True', r'errors: \[\]', r'csp: \[\]'],        # every tab: no errors or CSP blocks
}
failed = []
try:
    for f, pats in CHECKS.items():
        r = subprocess.run([sys.executable, 'tests/' + f], capture_output=True, text=True, timeout=300)
        out = r.stdout.strip()
        ok = r.returncode == 0 and all(any(re.search(p, line) for line in out.splitlines()) for p in pats)
        print(('PASS ' if ok else 'FAIL ') + f)
        if not ok: failed.append(f); print(out[-1500:], r.stderr[-1500:])
finally:
    srv.terminate()
print(f'{len(CHECKS) - len(failed)} of {len(CHECKS)} passed')
sys.exit(1 if failed else 0)
