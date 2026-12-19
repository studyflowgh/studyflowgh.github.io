// Back button on the privacy and terms pages: go back if there is a page to go back to, otherwise open the app.
document.querySelectorAll('a.back').forEach(a => a.addEventListener('click', e => { if (history.length > 1) { e.preventDefault(); history.back(); } }));
