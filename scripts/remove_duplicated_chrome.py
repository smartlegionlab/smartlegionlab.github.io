import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

SCROLL_PROGRESS = re.compile(
    r'\n[ \t]*<div class="scroll-progress">\s*'
    r'<div class="scroll-progress-bar"></div>\s*'
    r'</div>[ \t]*\n'
)
SCROLL_TOP = re.compile(
    r'\n[ \t]*<button class="scroll-to-top" id="scrollToTop" aria-label="Scroll to top">\s*'
    r'<i class="bi bi-chevron-up" aria-hidden="true"></i>\s*'
    r'</button>[ \t]*\n'
)
CONSOLE_START = '<button id="consoleToggle"'
TRIGGER_MARK = '<div id="background-trigger"'
BLANK_RUN = re.compile(r'\n{3,}')


def strip_console(text):
    if CONSOLE_START not in text:
        return text, False
    start = text.find(CONSOLE_START)
    end = text.find(TRIGGER_MARK, start)
    if end < 0:
        raise SystemExit('console block without background-trigger: ' + CONSOLE_START)
    head = text[:start].rstrip('\n')
    tail = text[end:]
    return head + '\n\n' + tail, True


def main():
    dry = '--dry-run' in sys.argv
    files = sorted(p for p in ROOT.rglob('*.html') if '.git' not in p.parts)
    stats = {'console': 0, 'progress': 0, 'top': 0, 'files': 0, 'changed': []}
    for path in files:
        original = path.read_text(encoding='utf-8')
        text = original
        text, had_console = strip_console(text)
        text, n_progress = SCROLL_PROGRESS.subn('\n', text)
        text, n_top = SCROLL_TOP.subn('\n', text)
        text = BLANK_RUN.sub('\n\n', text)
        if had_console:
            stats['console'] += 1
        stats['progress'] += n_progress
        stats['top'] += n_top
        if text != original:
            stats['files'] += 1
            stats['changed'].append(str(path.relative_to(ROOT)))
            if not dry:
                path.write_text(text, encoding='utf-8')
    print('files scanned:', len(files))
    print('files changed:', stats['files'])
    print('console blocks removed:', stats['console'])
    print('scroll-progress removed:', stats['progress'])
    print('scroll-to-top removed:', stats['top'])
    print('dry run:', dry)


if __name__ == '__main__':
    main()
