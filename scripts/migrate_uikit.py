#!/usr/bin/env python3
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

PROTECTED = re.compile(r'<(pre|code|script|style|textarea)\b[^>]*>.*?</\1\s*>', re.S | re.I)
DIV_TOKEN = re.compile(r'<div\b([^>]*?)(/?)>|</div\s*>', re.I)
CLASS_ATTR = re.compile(r'class="([^"]*)"')

DROP = {
    'bg-transparent',
    'text-decoration-none',
    'collapsed',
    'collapse',
    'rounded',
    'rounded-3',
    'border',
    'shadow-sm',
    'table-dark',
    'table-secondary',
    'table-bordered',
    'align-middle',
    'd-block',
    'container-fluid',
    'px-lg-4',
    'g-2',
    'g-3',
    'bg-primary',
    'border-secondary',
    'border-warning',
    'border-success',
    'border-danger',
    'border-primary',
    'text-primary-emphasis',
    'fs-3',
    'display-5',
    'btn-block',
    'btn-sm',
    'accordion-flush',
    'text-start',
    'mx-1',
    'mx-2',
    'mx-3',
    'pe-1',
    'pe-2',
    'ps-1',
    'ps-2',
}

RENAME = {
    'list-unstyled': ['uk-list'],
    'text-center': ['uk-text-center'],
    'text-end': ['uk-text-right'],
    'text-white': ['text-light'],
    'lead': ['uk-text-large'],
    'fst-italic': ['uk-text-italic'],
    'visually-hidden': ['uk-hidden'],
    'd-flex': ['uk-flex'],
    'flex-wrap': ['uk-flex-wrap'],
    'justify-content-center': ['uk-flex-center'],
    'justify-content-between': ['uk-flex-between'],
    'align-items-center': ['uk-flex-middle'],
    'img-fluid': ['uk-width-1-1'],
    'rounded': ['uk-border-rounded'],
    'mx-auto': ['uk-margin-auto'],
    'table': ['uk-table'],
    'table-sm': ['uk-table-small'],
    'table-striped': ['uk-table-striped'],
    'table-responsive': ['uk-overflow-auto'],
    'badge': ['uk-badge'],
    'card': ['app-sheet'],
    'card-body': ['uk-card-body'],
    'smart-small-card': ['app-sheet', 'app-sheet-pad'],
    'border-bottom': ['app-border-bottom'],
    'bg-dark': ['app-sheet'],
}

SPACING = {
    'mb': ['uk-margin-bottom'],
    'mt': ['uk-margin-top'],
    'my': ['uk-margin'],
    'me': ['uk-margin-small-right'],
    'ms': ['uk-margin-small-left'],
    'm': ['uk-margin-small'],
}

PADDING = {
    'p': ['uk-padding-small'],
    'px': ['uk-padding-small-left', 'uk-padding-small-right'],
    'py': ['uk-padding-small-top', 'uk-padding-small-bottom'],
    'pb': ['uk-padding-small-bottom'],
    'pt': ['uk-padding-small-top'],
}

COLUMNS = {
    'col-12': ['uk-width-1-1'],
    'col-md-12': ['uk-width-1-1'],
    'col-6': ['uk-width-1-1', 'uk-width-1-2@m'],
    'col-sm-6': ['uk-width-1-1', 'uk-width-1-2@m'],
    'col-md-6': ['uk-width-1-1', 'uk-width-1-2@m'],
    'col-lg-6': ['uk-width-1-1', 'uk-width-1-2@m'],
    'col-md-4': ['uk-width-1-1', 'uk-width-1-2@m', 'uk-width-1-3@l'],
    'col-lg-4': ['uk-width-1-1', 'uk-width-1-2@m', 'uk-width-1-3@l'],
    'col-md-3': ['uk-width-1-2', 'uk-width-1-4@m'],
    'col-lg-3': ['uk-width-1-2', 'uk-width-1-4@m'],
    'col-md-8': ['uk-width-1-1', 'uk-width-2-3@m'],
    'col-md-10': ['uk-width-1-1', 'uk-width-5-6@m'],
    'col-lg-10': ['uk-width-1-1', 'uk-width-5-6@l'],
}

BTN_VARIANTS = {
    'btn-primary',
    'btn-secondary',
    'btn-info',
    'btn-success',
    'btn-warning',
    'btn-danger',
    'btn-light',
    'btn-dark',
    'btn-green',
    'btn-red',
    'btn-cyan',
    'btn-blue',
    'btn-pink',
    'btn-group',
    'btn-group-sm',
    'btn-group-vertical',
}

WIDGET_ROOTS = {'app-scope', 'page'}


def class_tokens(attrs):
    m = CLASS_ATTR.search(attrs or '')
    return m.group(1).split() if m else []


def scan_divs(html):
    divs = []
    stack = []
    for m in DIV_TOKEN.finditer(html):
        if m.group(0).lower().startswith('</'):
            if stack:
                node = stack.pop()
                node['close_start'] = m.start()
                node['close_end'] = m.end()
                divs.append(node)
        elif m.group(2) == '/':
            divs.append({
                'open_start': m.start(),
                'open_end': m.end(),
                'close_start': m.end(),
                'close_end': m.end(),
                'attrs': m.group(1),
            })
        else:
            stack.append({
                'open_start': m.start(),
                'open_end': m.end(),
                'close_start': len(html),
                'close_end': len(html),
                'attrs': m.group(1),
            })
    for node in stack:
        node['close_start'] = len(html)
        node['close_end'] = len(html)
        divs.append(node)
    divs.sort(key=lambda d: d['open_start'])
    for node in divs:
        node['cls'] = class_tokens(node['attrs'])
    return divs


def protected_ranges(html):
    return [(m.start(), m.end()) for m in PROTECTED.finditer(html)]


def inside(pos, ranges):
    return any(a <= pos < b for a, b in ranges)


def convert_scripts(html):
    def bundle(match):
        prefix = match.group(1)
        return ('<script src="%suikit/js/uikit.min.js"></script>\n'
                '<script src="%suikit/js/uikit-icons.min.js"></script>' % (prefix, prefix))

    html = re.sub(r'<script src="((?:\.\./)*)css/bootstrap/js/bootstrap\.bundle\.min\.js"></script>',
                  bundle, html)
    html = re.sub(r'\n?[ \t]*<script src="(?:\.\./)*js/sidebar\.js"></script>', '', html)
    return html


def convert_nav(html):
    html = re.sub(
        r'<button class="sidebar-toggle-btn" id="sidebarToggle"[^>]*>\s*<i class="[^"]*"[^>]*></i>\s*</button>',
        '<a class="uk-navbar-toggle uk-hidden@m app-burger" href="#offcanvas-menu" uk-toggle '
        'aria-label="Toggle navigation menu">\n'
        '                <span uk-navbar-toggle-icon></span>\n'
        '            </a>',
        html)
    html = html.replace('class="d-none d-lg-flex gap-3 mx-auto main-links"',
                        'class="main-links uk-visible@m"')
    html = re.sub(r'\n?[ \t]*<div class="sidebar-overlay" id="sidebarOverlay"></div>', '', html)
    return html


MENU_ITEM = re.compile(
    r'<a href="([^"]*)" class="menu-item([^"]*)">\s*<i class="(bi [^"]*)"></i>\s*<span>(.*?)</span>\s*</a>',
    re.S)


def convert_sidebar(html):
    for node in scan_divs(html):
        if 'boot-sidebar' not in node['cls']:
            continue
        inner = html[node['open_end']:node['close_start']]
        items = MENU_ITEM.findall(inner)
        if not items:
            return html
        lines = [
            '<div id="offcanvas-menu" uk-offcanvas="overlay: true">',
            '    <div class="uk-offcanvas-bar">',
            '        <a class="uk-offcanvas-close uk-position-top-right" href="#" uk-close '
            'aria-label="Close menu"></a>',
            '        <ul class="uk-nav uk-nav-default app-side-nav">',
        ]
        for href, extra, icon, label in items:
            active = ' class="uk-active"' if 'active' in extra.split() else ''
            lines.append('            <li%s><a href="%s"><i class="%s uk-margin-small-right"></i>%s</a></li>'
                         % (active, href, icon, label.strip()))
        lines.append('        </ul>')
        lines.append('    </div>')
        lines.append('</div>')
        return html[:node['open_start']] + '\n'.join(lines) + html[node['close_end']:]
    return html


MODAL_TITLE = re.compile(r'<h[1-6][^>]*class="[^"]*modal-title[^"]*"[^>]*>(.*?)</h[1-6]>', re.S)
MODAL_ID = re.compile(r'id="([^"]*)"')


def convert_modals(html):
    for node in reversed(scan_divs(html)):
        if 'modal' not in node['cls'] or 'fade' not in node['cls']:
            continue
        inner = html[node['open_end']:node['close_start']]
        id_match = MODAL_ID.search(node['attrs'])
        modal_id = id_match.group(1) if id_match else ''
        body = None
        for sub in scan_divs(inner):
            if 'modal-body' in sub['cls']:
                body = inner[sub['open_end']:sub['close_start']]
                break
        if body is None:
            continue
        title_match = MODAL_TITLE.search(inner)
        title = title_match.group(1).strip() if title_match else ''
        indent = line_indent(html, node['open_start'])
        parts = ['<div id="%s" uk-modal>' % modal_id,
                 '%s    <div class="uk-modal-dialog uk-modal-body app-sheet">' % indent,
                 '%s        <button class="uk-modal-close-default" type="button" uk-close '
                 'aria-label="Close"></button>' % indent]
        if title:
            parts.append('%s        <h4 class="uk-modal-title text-primary">%s</h4>' % (indent, title))
        parts.append(restore_pre(reindent(strip_pre(body), indent + '        ')))
        parts.append('%s    </div>' % indent)
        parts.append('%s</div>' % indent)
        html = html[:node['open_start']] + '\n'.join(parts) + html[node['close_end']:]
    html = re.sub(r'\s*data-bs-toggle="modal"\s*data-bs-target="#([^"]*)"',
                  r' uk-toggle="target: #\1"', html)
    html = re.sub(r'\s*data-bs-target="#([^"]*)"\s*data-bs-toggle="modal"',
                  r' uk-toggle="target: #\1"', html)
    return html


ACC_TITLE = re.compile(r'<button[^>]*class="[^"]*accordion-button[^"]*"[^>]*>(.*?)</button>', re.S)


def line_indent(text, pos):
    start = text.rfind('\n', 0, pos) + 1
    line = text[start:pos]
    return line[:len(line) - len(line.lstrip(' '))]


def reindent(text, indent):
    lines = text.strip('\n').split('\n')
    widths = [len(line) - len(line.lstrip(' ')) for line in lines if line.strip()]
    cut = min(widths) if widths else 0
    return '\n'.join((indent + line[cut:]).rstrip() if line.strip() else '' for line in lines)


def strip_pre(text):
    return PROTECTED.sub(lambda m: m.group(0).replace('\n', '\x00'), text)


def restore_pre(text):
    return text.replace('\x00', '\n')


def convert_accordions(html):
    for _ in range(8):
        divs = scan_divs(html)
        accs = [d for d in divs if 'accordion' in d['cls']]
        tops = []
        for node in accs:
            nested = any(
                other is not node
                and other['open_start'] < node['open_start']
                and node['close_end'] <= other['close_end']
                for other in accs
            )
            if not nested:
                tops.append(node)
        if not tops:
            break
        changed = False
        for container in sorted(tops, key=lambda d: d['open_start'], reverse=True):
            indent = line_indent(html, container['open_start'])
            items = [
                d for d in divs
                if 'accordion-item' in d['cls']
                and container['open_end'] <= d['open_start']
                and d['close_end'] <= container['close_start']
            ]
            pieces = []
            ok = True
            for item in items:
                span = html[item['open_end']:item['close_start']]
                title = ACC_TITLE.search(span)
                body = None
                for sub in scan_divs(span):
                    if 'accordion-body' in sub['cls']:
                        body = span[sub['open_end']:sub['close_start']]
                        break
                if body is None or title is None:
                    ok = False
                    break
                heading = re.sub(r'\s*\n\s*', ' ', title.group(1)).strip()
                pieces.append(
                    '%s    <li>\n'
                    '%s        <a class="uk-accordion-title" href="#">%s</a>\n'
                    '%s        <div class="uk-accordion-content">\n'
                    '%s\n'
                    '%s        </div>\n'
                    '%s    </li>'
                    % (indent, indent, heading, indent, restore_pre(reindent(strip_pre(body), indent + '        ')), indent, indent)
                )
            if not ok or not pieces:
                continue
            new = '<ul class="uk-accordion" uk-accordion>\n%s\n%s</ul>' % ('\n'.join(pieces), indent)
            html = html[:container['open_start']] + new + html[container['close_end']:]
            changed = True
        if not changed:
            break
    return html


def is_widget(node):
    for token in node['cls']:
        if token in WIDGET_ROOTS or token.endswith('-app'):
            return True
    return False


SPINNER = re.compile(r'<div class="spinner-border[^"]*"[^>]*>\s*<span[^>]*>.*?</span>\s*</div>', re.S)


def convert_spinners(html):
    return SPINNER.sub('<span uk-spinner="ratio: 3"></span>', html)


def convert_grids(html):
    edits = []
    for node in scan_divs(html):
        if 'row' not in node['cls']:
            continue
        tag = html[node['open_start']:node['open_end']]
        new_cls = []
        for token in node['cls']:
            if token == 'row':
                if 'uk-grid-small' not in new_cls:
                    new_cls.append('uk-grid-small')
                continue
            new_cls.append(token)
        new_tag = CLASS_ATTR.sub('class="%s"' % ' '.join(new_cls), tag, count=1)
        new_tag = new_tag.replace('>', ' uk-grid>', 1) if not new_tag.rstrip().endswith('/>') else new_tag
        edits.append((node['open_start'], node['open_end'], new_tag))
    for start, end, new_tag in sorted(edits, reverse=True):
        html = html[:start] + new_tag + html[end:]
    return html


def map_token(token):
    if token in COLUMNS:
        return list(COLUMNS[token])
    if token in DROP:
        return []
    if token in RENAME:
        return list(RENAME[token])
    match = re.match(r'^(mb|mt|my|me|ms|m)-(\d)$', token)
    if match:
        kind, level = match.group(1), match.group(2)
        if level == '0':
            base = {'mb': 'uk-margin-remove-bottom', 'mt': 'uk-margin-remove-top'}.get(kind)
            return [base] if base else []
        return list(SPACING[kind])
    match = re.match(r'^(p|px|py|pb|pt)-(\d)$', token)
    if match:
        kind, level = match.group(1), match.group(2)
        if level == '5' and kind == 'p':
            return ['uk-padding-large']
        return list(PADDING[kind])
    match = re.match(r'^gap-(\d)$', token)
    if match:
        return ['app-gap-%s' % match.group(1)]
    if token.startswith('col-'):
        return []
    return [token]


def convert_classes(html):
    ranges = protected_ranges(html)
    widgets = []
    for node in scan_divs(html):
        if is_widget(node):
            widgets.append((node['open_start'], node['close_end']))
    out = []
    last = 0
    for match in CLASS_ATTR.finditer(html):
        pos = match.start()
        if pos < last or inside(pos, ranges):
            continue
        tokens = match.group(1).split()
        if not tokens:
            continue
        no_buttons = inside(pos, widgets)
        new_tokens = []
        for token in tokens:
            if token == 'btn' and not no_buttons:
                for name in ('uk-button', 'uk-button-default', 'app-pill'):
                    if name not in new_tokens:
                        new_tokens.append(name)
                continue
            if token in BTN_VARIANTS and not no_buttons:
                continue
            if token.startswith('btn-outline-') and not no_buttons:
                continue
            for name in map_token(token):
                if name not in new_tokens:
                    new_tokens.append(name)
        out.append(html[last:pos])
        out.append('class="%s"' % ' '.join(new_tokens))
        last = match.end()
    out.append(html[last:])
    return ''.join(out)


def migrate(html):
    html = html.replace('css/bootstrap/css/bootstrap.min.css', 'uikit/css/uikit.min.css')
    html = convert_scripts(html)
    html = convert_nav(html)
    html = convert_sidebar(html)
    html = convert_modals(html)
    html = convert_spinners(html)
    html = convert_accordions(html)
    html = convert_grids(html)
    html = convert_classes(html)
    html = html.replace('<span uk-navbar-toggle-icon></span>', '<span uk-navbar-toggle-icon></span>')
    return html


def main(argv):
    targets = argv[1:] or [
        str(path.relative_to(ROOT))
        for path in sorted(ROOT.glob('**/*.html'))
        if 'bootstrap/css/bootstrap.min.css' in path.read_text(encoding='utf-8')
    ]
    for name in targets:
        path = (ROOT / name).resolve()
        source = path.read_text(encoding='utf-8')
        if 'css/bootstrap/css/bootstrap.min.css' not in source:
            print('skip %s' % path.relative_to(ROOT))
            continue
        result = migrate(source)
        path.write_text(result, encoding='utf-8')
        print('done %s' % path.relative_to(ROOT))


if __name__ == '__main__':
    main(sys.argv)
