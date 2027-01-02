// Generated: shared optional update controls; edit the original client templates.
(function(){
/* DSH workbench UI v1. MIT. Canonical source: dsh-suite/ui/workbench-ui.js.
 * Vendored into each plugin: no Suite or extra runtime dependency is required.
 * Styles are scoped to .dshw and never replace the host chrome or theme.
 */
function createWorkbenchUI(React) {
  const h = React.createElement;
  const { useEffect, useId, useRef } = React;
  const cx = (...values) => values.filter(Boolean).join(' ');
  const paths = {
    book: ['M4 4h6a3 3 0 0 1 2 2v15a4 4 0 0 0-4-2H4z', 'M20 4h-6a3 3 0 0 0-2 2v15a4 4 0 0 1 4-2h4z'],
    calendar: ['M5 5h14a2 2 0 0 1 2 2v13H3V7a2 2 0 0 1 2-2Z', 'M7 3v4M17 3v4M3 10h18'],
    mail: ['M3 5h18v14H3z', 'm3 6 9 7 9-7'],
    rss: ['M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16', 'M4 19h.01'],
    slides: ['M3 4h18v13H3z', 'M12 17v4M8 21h8'],
    shield: ['m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6z', 'm8 12 3 3 5-6'],
    layers: ['M5 3h16v16H5z', 'M2 7v15h15'],
    play: ['m9 6 9 6-9 6Z'],
    video: ['M3 5h12v14H3z', 'm15 10 6-4v12l-6-4'],
    search: ['M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z', 'm16 16 5 5'],
    plus: ['M12 5v14M5 12h14'],
    refresh: ['M20 7a9 9 0 1 0 1 8', 'M20 2v5h-5'],
    settings: ['m9 3-.7 2.4-2 .9L4 5.8 2.5 8.4l1.7 1.8v2.3L2.5 14 4 17l2.5-.4 1.9 1L9 20h3l.8-2.4 2-1 2.5.4 1.5-2.7-1.7-1.9v-2.2l1.7-1.8-1.5-2.6-2.5.4-2-1L12 3Z', 'M14 11.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z'],
    close: ['m6 6 12 12M18 6 6 18'],
    left: ['m14 5-7 7 7 7'],
    right: ['m10 5 7 7-7 7'],
    down: ['m5 9 7 7 7-7'],
    filter: ['M4 5h16M7 12h10M10 19h4'],
    download: ['M12 3v12m-5-5 5 5 5-5', 'M4 16v5h16v-5'],
    upload: ['M12 16V4m-5 5 5-5 5 5', 'M4 16v5h16v-5'],
    copy: ['M8 8h13v13H8z', 'M16 8V3H3v13h5'],
    external: ['M14 3h7v7m0-7L10 14', 'M10 3H3v18h18v-7'],
    file: ['M4 3h10l6 6v12H4z', 'M14 3v6h6M8 13h8M8 17h6'],
    folder: ['M3 5h7l2 3h9v12H3z'],
    edit: ['m15 4 5 5-10 10-6 1 1-6Z', 'm13 6 5 5'],
    trash: ['M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7'],
    more: ['M5 12h.01M12 12h.01M19 12h.01'],
    info: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 11v6M12 7h.01'],
    check: ['m5 12 4 4L19 6'],
    quote: ['M4 12h6v7H3v-7c0-4 2-6 5-7M15 12h6v7h-7v-7c0-4 2-6 5-7'],
    star: ['m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z'],
    reply: ['m9 5-7 7 7 7v-5h6c3 0 5 2 6 5 0-8-4-11-12-11Z'],
    link: ['m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0', 'm14 8 2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0'],
  };
  function Icon({ name = 'file', size = 20, ...props }) {
    return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false, ...props },
      (paths[name] || paths.file).map((d, index) => h('path', { key: index, d })));
  }
  function Button({ children, icon, variant, className, ...props }) {
    return h('button', { type: 'button', ...props, className: cx('w-button', variant && 'w-' + variant, className) }, icon ? h(Icon, { name: icon, size: 18 }) : null, children);
  }
  function IconButton({ label, icon, ...props }) {
    return h(Button, { ...props, icon, className: cx('w-icon-button', props.className), 'aria-label': label, title: label });
  }
  function Page({ title, subtitle, actions, children, workbench = false, className, rootRef, ...props }) {
    return h('section', { ...props, ref: rootRef, className: cx('dshw', 'w-page', className), 'data-main': workbench ? 'true' : 'false' },
      h(Styles, { key: 'styles' }),
      h('header', { className: 'w-page-header' }, h('div', { className: 'w-heading' }, h('h1', null, title), subtitle ? h('p', { className: 'w-subtitle' }, subtitle) : null), actions ? h('div', { className: 'w-header-actions' }, actions) : null),
      h('div', { className: 'w-body' }, children));
  }
  function Tabs({ items, value, onChange, label, children }) {
    const id = useId();
    const active = items.some(item => item.id === value) ? value : items[0]?.id;
    function keys(event, index) {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
      const node = event.currentTarget.parentElement?.querySelectorAll('[role=tab]')[next];
      if (node) { onChange(items[next].id); node.focus(); }
    }
    return h('div', { className: 'w-tabs-layout' },
      h('div', { className: 'w-tabs', role: 'tablist', 'aria-label': label }, items.map((item, index) => h('button', {
        type: 'button', role: 'tab', key: item.id, id: id + '-' + item.id, 'aria-controls': id + '-panel', 'aria-selected': active === item.id, tabIndex: active === item.id ? 0 : -1,
        onClick: () => onChange(item.id), onKeyDown: event => keys(event, index),
      }, item.label, item.count !== undefined ? h('span', { className: 'w-count' }, item.count) : null))),
      h('div', { className: 'w-tab-panel', id: id + '-panel', role: 'tabpanel', 'aria-labelledby': id + '-' + active }, children));
  }
  function Status({ children, tone = 'info', className }) {
    if (!children) return null;
    return h('div', { className: cx('dshw', 'w-status', 'w-status-' + tone, className), role: tone === 'error' ? 'alert' : 'status', 'aria-live': tone === 'error' ? 'assertive' : 'polite' }, h(Icon, { name: tone === 'success' ? 'check' : 'info', size: 18 }), h('div', null, children));
  }
  function Empty({ title, children, action, icon = 'file' }) {
    return h('div', { className: 'dshw w-empty' }, h(Styles, { key: 'styles' }), h(Icon, { name: icon, size: 32 }), h('h2', null, title), children ? h('div', { className: 'w-muted' }, children) : null, action ? h('div', { className: 'w-toolbar' }, action) : null);
  }
  function Split({ list, detail, selected, onBack, backLabel, className, listWidth = 360 }) {
    const ref = useRef(null);
    useEffect(() => {
      if (!selected || !ref.current || ref.current.clientWidth > 760) return;
      const heading = ref.current.querySelector('.w-detail h2');
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    }, [selected]);
    return h('div', { ref, className: cx('w-split', className), 'data-selected': selected ? 'true' : 'false', style: { '--w-list-width': listWidth + 'px' } },
      h('div', { className: 'w-master' }, list),
      h('div', { className: 'w-detail' }, selected ? h(Button, { className: 'w-back', icon: 'left', variant: 'ghost', onClick: onBack }, backLabel) : null, detail));
  }
  function Row({ title, meta, description, active, onClick, children, status, className, disabled }) {
    return h('div', { className: cx('w-row', active && 'w-selected', className) },
      children ? h('div', { className: 'w-row-select' }, children) : null,
      h('button', { type: 'button', className: 'w-row-button', onClick, disabled, 'aria-pressed': !!active },
        h('span', { className: 'w-row-head' }, h('strong', null, title), status ? h('span', { className: 'w-tag' }, status) : null),
        meta ? h('span', { className: 'w-row-meta' }, meta) : null,
        description ? h('span', { className: 'w-row-description' }, description) : null));
  }
  function Search({ label, value, onChange, ...props }) {
    const id = useId();
    return h('div', { className: 'w-search' }, h(Icon, { name: 'search', size: 18 }), h('input', { type: 'search', id, 'aria-label': label, placeholder: label, value, onChange, ...props }));
  }
  function Switch({ label, checked, onChange, disabled }) {
    return h('label', { className: 'w-switch-label' }, h('span', null, label), h('input', { type: 'checkbox', role: 'switch', checked, disabled, onChange, 'aria-label': label }), h('span', { className: 'w-switch-track', 'aria-hidden': true }));
  }
  function Dialog({ title, children, onClose, closeLabel, className, busy = false }) {
    const id = useId(), panel = useRef(null);
    useEffect(() => {
      const previous = document.activeElement;
      panel.current?.querySelector('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]')?.focus();
      return () => { if (previous?.isConnected) previous.focus({ preventScroll: true }); };
    }, []);
    function keydown(event) {
      if (event.key === 'Escape' && !event.isComposing) { event.preventDefault(); event.stopPropagation(); if (!busy) onClose(); return; }
      if (event.key !== 'Tab') return;
      const controls = [...panel.current.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex="0"]')].filter(node => node.getClientRects().length);
      const first = controls[0], last = controls.at(-1);
      if (!controls.length) { event.preventDefault(); panel.current.focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    return h('div', { className: 'dshw w-overlay', onClick: event => { if (!busy && event.target === event.currentTarget) onClose(); } },
      h(Styles, { key: 'styles' }),
      h('section', { ref: panel, className: cx('w-dialog', className), role: 'dialog', 'aria-modal': true, 'aria-labelledby': id, tabIndex: -1, onKeyDown: keydown },
        h('header', { className: 'w-dialog-header' }, h('h2', { id }, title), h(IconButton, { icon: 'close', label: closeLabel, disabled: busy, onClick: onClose })), h('div', { className: 'w-dialog-body' }, children)));
  }
  function register(ctx, { id, label, icon, component, inject, order = 50 }) {
    // The two slots are optional. Existing settings and manual tools still load
    // in hosts without a workbench, while RC.3 owns navigation/pinning itself.
    ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: id, inject: () => ({ ...(inject?.() || {}), workbench: true }) }, component));
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id, order, label }, function WorkbenchIcon({ size }) { return h(Icon, { name: icon, size }); }));
  }
  const styles = `
.dshw{--w-bg:var(--dsw-alias-bg-layer-1,#fff);--w-soft:var(--dsw-alias-bg-layer-2,#f7f8fa);--w-text:var(--dsw-alias-label-primary,#18202c);--w-muted:var(--dsw-alias-label-secondary,#667085);--w-border:var(--dsw-alias-border-l3,#e7e9ef);--w-accent:var(--dsh-plugin-workbench-accent,#4f6bdb);--w-selected:color-mix(in srgb,var(--w-accent) 10%,var(--w-bg));--w-primary:var(--w-text);--w-on-primary:var(--w-bg);container-type:inline-size;container-name:dsh-workbench;color:var(--w-text);font:14px/1.65 var(--dsh-font-family-content,system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif);min-width:0;max-width:100%;box-sizing:border-box;text-align:start;color-scheme:inherit}
.dshw *,.dshw *:before,.dshw *:after{box-sizing:border-box}.dshw h1,.dshw h2,.dshw h3,.dshw h4,.dshw p{margin:0}.dshw h1{font-size:30px;line-height:1.25;letter-spacing:-.025em;font-weight:650}.dshw h2{font-size:24px;line-height:1.35;font-weight:650;letter-spacing:-.015em;overflow-wrap:anywhere}.dshw h3,.dshw h4{font-size:16px;line-height:1.4;font-weight:600}.dshw a{color:var(--w-accent);text-underline-offset:3px;overflow-wrap:anywhere}.dshw button,.dshw input,.dshw select,.dshw textarea{font:inherit;color:inherit;max-width:100%}.dshw input:not([type=checkbox]):not([type=radio]):not([type=file]),.dshw select,.dshw textarea{background:var(--dsw-specific-input-major,var(--w-bg));border:1px solid var(--w-border);border-radius:8px;padding:8px 11px;min-width:0;line-height:1.5}.dshw input:not([type=checkbox]):not([type=radio]):not([type=file]),.dshw select{min-height:38px}.dshw textarea{resize:vertical}.dshw input[type=checkbox],.dshw input[type=radio]{width:16px;height:16px;flex-shrink:0;accent-color:var(--w-accent)}.dshw :focus-visible{outline:2px solid var(--w-accent);outline-offset:3px}.dshw button:disabled,.dshw input:disabled,.dshw select:disabled,.dshw textarea:disabled{opacity:.5;cursor:not-allowed}.dshw label{font-size:13px}.dshw fieldset{min-width:0;border:1px solid var(--w-border);border-radius:8px}.dshw summary{cursor:pointer;font-weight:550;list-style:none;display:flex;align-items:center;gap:8px}.dshw summary::-webkit-details-marker{display:none}.dshw summary:after{content:'';display:block;margin-inline-start:auto;width:7px;height:7px;border-inline-end:1.75px solid currentColor;border-bottom:1.75px solid currentColor;transform:rotate(45deg);flex-shrink:0}.dshw details[open]>summary:after{transform:rotate(225deg)}.dshw details>summary+*{margin-top:12px}.dshw pre{white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.7 ui-monospace,SFMono-Regular,Consolas,monospace;max-width:100%;background:var(--w-soft);border-radius:6px;padding:14px}.dshw img,.dshw video,.dshw iframe{max-width:100%}
.w-page{display:flex;flex-direction:column;position:relative;padding:0;min-height:540px;gap:0}.w-page[data-main=true]{height:100%;min-height:0;padding:calc(24px + var(--dsh-frame-top-clearance,0px)) 28px 0 max(28px,var(--dsh-frame-leading-clearance,0px));overflow:auto}.dshw[data-main=true]{background:var(--w-bg)}.dshw.w-page,.dshw .w-body,.dshw .w-tab-panel{overflow-x:clip}.w-page-header{display:flex;justify-content:space-between;gap:24px;align-items:flex-start;padding-bottom:22px;flex-shrink:0}.w-heading{min-width:0}.w-subtitle{margin-top:8px!important;font-size:14px;color:var(--w-muted);line-height:1.6}.w-header-actions,.w-toolbar,.w-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-width:0}.w-header-actions{justify-content:flex-end}.w-body,.w-tabs-layout{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0}.w-body{overflow:auto}.w-tab-panel{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:auto}.w-tabs{display:flex;align-items:stretch;gap:20px;border-bottom:1px solid var(--w-border);flex-shrink:0;overflow-x:auto;scrollbar-width:thin}.dshw .w-tabs>button{border:0;border-bottom:2px solid transparent;background:transparent;padding:11px 8px 13px;white-space:nowrap;font-size:14px;font-weight:550;cursor:pointer;color:var(--w-muted);display:flex;align-items:center;gap:7px}.dshw .w-tabs>button[aria-selected=true]{border-bottom-color:var(--w-accent);color:var(--w-accent)}.w-count,.w-tag{font-size:12px;line-height:1.5;display:inline-flex;align-items:center;flex-shrink:0;background:var(--w-soft);border-radius:5px;padding:1px 6px;color:var(--w-muted)}.w-tabs [aria-selected=true] .w-count,.w-selected .w-tag{color:var(--w-accent);background:var(--w-selected)}
.dshw .w-button{display:inline-flex;justify-content:center;align-items:center;gap:7px;background:var(--w-bg);border:1px solid var(--w-border);border-radius:8px;padding:8px 12px;min-height:36px;line-height:1.4;font-size:14px;font-weight:500;cursor:pointer;text-decoration:none;white-space:normal}.dshw .w-button:not(:disabled):hover{background:var(--w-soft)}.dshw .w-primary{background:var(--w-primary);border-color:var(--w-primary);color:var(--w-on-primary)}.dshw .w-primary:not(:disabled):hover{background:var(--w-primary);opacity:.9}.dshw .w-ghost{background:transparent;border-color:transparent}.dshw .w-danger{color:var(--dsw-alias-state-error-primary,#b43c3c)}.dshw .w-icon-button{width:36px;min-width:36px;padding:8px}.dshw .w-button svg{flex-shrink:0}.w-muted{color:var(--w-muted);font-size:12px;line-height:1.6}.w-section{padding:24px 0;border-bottom:1px solid var(--w-border);min-width:0}.w-section>h3{margin-bottom:12px}.w-section>p+p{margin-top:8px}.w-fields{display:grid;gap:16px;min-width:0}.w-field{display:grid;gap:6px;min-width:0}.w-field>input,.w-field>select,.w-field>textarea{width:100%}.w-status{display:flex;align-items:flex-start;gap:8px;padding:11px 13px;margin:12px 0;border:1px solid var(--w-border);border-radius:8px;background:var(--w-soft);font-size:13px;overflow-wrap:anywhere;flex-shrink:0}.w-status>svg{flex-shrink:0;margin-top:2px}.w-status-error{color:var(--dsw-alias-state-error-primary,#ad3636)}.w-status-success{color:var(--dsw-alias-state-success-primary,#24794a)}.w-status-warn{color:var(--dsw-alias-state-warning-primary,#8a5a00)}.w-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:14px;width:100%;max-width:580px;padding:48px 24px;margin:auto;min-height:280px;overflow-wrap:anywhere}.w-empty>svg{color:var(--w-muted)}.w-empty h2{font-size:20px}.w-empty .w-muted{font-size:14px}.w-empty .w-toolbar{justify-content:center}
.w-split{display:grid;grid-template-columns:minmax(240px,var(--w-list-width)) minmax(0,1fr);min-height:460px;flex:1;min-width:0}.w-master{min-width:0;border-inline-end:1px solid var(--w-border);overflow:auto;padding-bottom:24px}.w-detail{min-width:0;padding:26px 28px;overflow:auto;overflow-wrap:anywhere;display:flex;flex-direction:column}.w-master-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:20px 16px}.w-search{display:flex;align-items:center;gap:8px;border:1px solid var(--w-border);border-radius:8px;padding:0 10px;min-width:0;flex:1;background:var(--w-bg)}.w-search>svg{color:var(--w-muted);flex-shrink:0}.dshw .w-search>input{border:0!important;background:transparent!important;padding:8px 0!important;width:100%;outline-offset:0}.w-row{display:flex;gap:0;min-width:0;position:relative;border-bottom:1px solid var(--w-border);border-inline-start:3px solid transparent}.w-row-select{display:flex;align-items:flex-start;padding:21px 0 0 14px}.dshw .w-row-button{display:flex;flex-direction:column;align-items:stretch;gap:7px;text-align:start;width:100%;padding:18px 18px 18px 16px;border:0;background:transparent;color:inherit;min-width:0;cursor:pointer;line-height:1.5}.dshw .w-row-button:hover{background:var(--w-soft)}.w-row-head{display:flex;align-items:flex-start;gap:10px;justify-content:space-between;min-width:0}.w-row-head>strong{font-size:14px;line-height:1.5;font-weight:600;overflow-wrap:anywhere}.w-row-meta,.w-row-description{color:var(--w-muted);font-size:12px;line-height:1.6;overflow-wrap:anywhere}.w-row-description{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.w-selected{background:var(--w-selected);border-inline-start-color:var(--w-accent)}.w-back{display:none!important}.w-detail-title{margin-bottom:12px!important}.w-detail-meta{color:var(--w-muted);font-size:13px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}.w-detail-footer{padding:24px 0;display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:auto;border-top:1px solid var(--w-border)}.w-detail-footer .w-muted{flex:1;min-width:160px}.w-definition{display:grid;grid-template-columns:minmax(80px,120px) minmax(0,1fr);gap:8px 16px;font-size:14px;margin:20px 0}.w-definition dt{color:var(--w-muted)}.w-definition dd{margin:0;min-width:0;overflow-wrap:anywhere}
.w-switch-label{display:inline-flex;align-items:center;gap:8px;font-size:13px;position:relative;cursor:pointer}.w-switch-label>input{position:absolute;opacity:0;inset-inline-end:0;width:36px!important;height:22px!important;margin:0;cursor:pointer}.w-switch-track{width:36px;height:22px;border-radius:12px;display:block;background:var(--w-border);border:1px solid var(--w-border);pointer-events:none;padding:2px;transition:background .15s}.w-switch-track:before{content:'';display:block;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 2px #0002;transition:transform .15s}.w-switch-label>input:checked+.w-switch-track{background:var(--w-accent);border-color:var(--w-accent)}.w-switch-label>input:checked+.w-switch-track:before{transform:translateX(14px)}.w-switch-label>input:focus-visible+.w-switch-track{outline:2px solid var(--w-accent);outline-offset:3px}.w-switch-label:has(>input:disabled){opacity:.5;cursor:not-allowed}
.w-overlay{position:fixed;inset:0;background:#0005;display:flex;justify-content:flex-end;z-index:1000;padding:12px;overflow:auto}.w-dialog{width:min(620px,100%);max-height:100%;display:flex;flex-direction:column;min-height:0;background:var(--w-bg);color:var(--w-text);border:1px solid var(--w-border);border-radius:12px;box-shadow:0 18px 70px #0003}.w-dialog-header{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 24px;border-bottom:1px solid var(--w-border);flex-shrink:0}.w-dialog-header>h2{font-size:20px}.w-dialog-body{overflow:auto;padding:20px 24px;min-height:0}.w-editor-grid{display:grid;grid-template-columns:210px minmax(0,1fr) 300px;min-height:500px;flex:1}.w-editor-list{padding:20px 12px;border-inline-end:1px solid var(--w-border);min-width:0}.w-editor-canvas{background:var(--w-soft);padding:20px;min-width:0;display:flex;flex-direction:column;gap:14px}.w-editor-inspector{padding:24px;border-inline-start:1px solid var(--w-border);min-width:0;overflow:auto}.w-editor-inspector h3{margin-bottom:18px}.w-preview-empty{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:12px;aspect-ratio:16/9;min-height:180px;background:var(--w-soft);border:1px solid var(--w-border);border-radius:8px;padding:24px;color:var(--w-muted)}.w-content-pad{padding:24px 0}.w-stack{display:flex;flex-direction:column;gap:16px;min-width:0}.w-scroll-x{overflow:auto;max-width:100%}
@container dsh-workbench (max-width:1000px){.w-editor-grid{grid-template-columns:160px minmax(0,1fr)}.w-editor-inspector{grid-column:1/-1;border-inline-start:0;border-top:1px solid var(--w-border)}.w-header-actions{max-width:60%}.w-split{grid-template-columns:minmax(240px,32%) minmax(0,1fr)}}
@container dsh-workbench (max-width:760px){.w-page-header{gap:14px;flex-wrap:wrap;padding-bottom:18px}.w-heading{flex:1;min-width:170px}.dshw h1{font-size:24px}.w-header-actions{max-width:100%;justify-content:flex-start}.w-subtitle{font-size:13px}.w-tabs{gap:12px}.dshw .w-tabs>button{padding:10px 4px 12px}.w-split{display:block;min-height:360px}.w-split[data-selected=false]>.w-detail{display:none}.w-split[data-selected=true]>.w-master{display:none}.w-master{border-inline-end:0}.w-detail{padding:20px 0}.w-back{display:inline-flex!important;align-self:flex-start;margin:0 0 16px!important}.w-detail h2{font-size:22px}.w-master-toolbar{padding:16px 0}.dshw .w-row-button{padding:16px 10px}.w-detail-footer{position:static}.w-detail-footer .w-muted{flex-basis:100%}.w-editor-grid{display:flex;flex-direction:column}.w-editor-list{border-inline-end:0;border-bottom:1px solid var(--w-border);padding:16px 0}.w-editor-canvas{padding:16px 0;background:var(--w-bg)}.w-editor-inspector{padding:20px 0}.w-dialog-header,.w-dialog-body{padding:16px}.w-button{min-height:40px}.w-definition{grid-template-columns:80px minmax(0,1fr)}}
@media(max-width:700px){.w-page[data-main=true]{padding:calc(16px + var(--dsh-frame-top-clearance,0px)) 16px 0 max(16px,var(--dsh-frame-leading-clearance,0px))}.w-overlay{padding:8px}.w-dialog{width:100%}}
@media(prefers-reduced-motion:reduce){.dshw *,.dshw *:before{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
`;
  function Styles() { return h('style', null, styles); }
  return { Icon, Button, IconButton, Page, Tabs, Status, Empty, Split, Row, Search, Switch, Dialog, Styles, register, styles };
}

/* One update control per plugin. Only transport, idle guards and installation
 * coordination are shared; no global update page or update-all action exists. */
function __stardustUpdatesGuards() {
  const key = Symbol.for('stardustlc.plugin-updates.guards.v1');
  return globalThis[key] ||= { values: new Map(), listeners: new Set(), viewListeners: new Set(), clients: new Set() };
}
function __stardustUpdatesGuard(React, name, { dirty = false, busy = false, retainOnClose = false } = {}) {
  const token = React.useRef(null);
  if (!token.current) token.current = {};
  React.useLayoutEffect(() => {
    const pool = __stardustUpdatesGuards();
    if (!dirty && !busy) for (const [key, value] of pool.values) if (value.name === name && value.orphan) pool.values.delete(key);
    pool.values.set(token.current, { name, dirty: !!dirty, busy: !!busy, retainOnClose, orphan: false });
    for (const listener of pool.listeners) listener();
  }, [name, !!dirty, !!busy, retainOnClose]);
  React.useEffect(() => () => {
    const pool = __stardustUpdatesGuards(), value = pool.values.get(token.current);
    if (value?.retainOnClose && (value.dirty || value.busy)) value.orphan = true;
    else pool.values.delete(token.current);
    for (const listener of pool.listeners) listener();
  }, []);
}
function __StardustPluginUpdatesFooter({ React, name }) {
  const [, render] = React.useState(0), pool = __stardustUpdatesGuards();
  React.useEffect(() => { const fn = () => render(value => value + 1); pool.viewListeners.add(fn); return () => pool.viewListeners.delete(fn); }, []);
  const client = [...pool.clients].find(client => typeof client.Footer === 'function' && client.has(name));
  if (!client) return null;
  return React.createElement(client.Footer, { name });
}
function __stardustUpdatesFooter(React, name) {
  return React.createElement(__StardustPluginUpdatesFooter, { key: 'plugin-updates', React, name });
}
function __stardustUpdatesInlinePage(React, element, name) {
  return React.cloneElement(element, null, element.props.children, __stardustUpdatesFooter(React, name));
}
function __stardustUpdatesDetailName(subject, rows) {
  if (!subject || !['bundle', 'row'].includes(subject.kind)) return null;
  if (subject.kind === 'row' && subject.pkg?.name === '@stardustlc/dsh-suite') {
    const component = rows.find(row => row.bundledBy === subject.pkg.name && (subject.row?.moduleName === row.name || subject.row?.moduleName?.startsWith(row.name + '/')));
    if (component) return component.name;
  }
  return rows.some(row => row.name === subject.pkg?.name) ? subject.pkg.name : null;
}
function __stardustUpdatesNativeFormState(document) {
  let dirty = false, busy = false;
  for (const scope of document.querySelectorAll('[data-plugin-detail],[data-plugin-row-detail]')) for (const button of scope.querySelectorAll('button')) {
    if (!button.getClientRects().length || button.closest('.plugin-updates-footer')) continue;
    const label = (button.getAttribute('aria-label') || button.textContent || '').trim();
    if (/^(?:正在保存|保存中|Saving)(?:[.…\s]|$)/i.test(label) || button.getAttribute('aria-busy') === 'true') busy = true;
    if (!button.disabled && button.getAttribute('aria-disabled') !== 'true' && /^(?:保存(?:更改|设置|配置)?|Save(?: changes| settings| configuration)?)(?:\s+(?:Ctrl|⌘|Enter|↵).*)?$/i.test(label)) dirty = true;
  }
  return { dirty, busy };
}
function __stardustUpdatesDisplayRows(next, known) {
  for (const row of next.rows) known.set(row.name, row);
  if (!['verifying', 'installing', 'cancelling', 'unknown', 'restore-failed'].includes(next.job?.state)) return next;
  const rows = [...next.rows];
  for (const row of known.values()) if ((row.name === next.job.name || row.bundledBy === next.job.name) && !rows.some(item => item.name === row.name)) rows.push({ ...row, updating: true });
  return { ...next, rows };
}
function __stardustUpdatesSuiteRows(next, participants) {
  // The official manager lists top-level dependencies, not Suite's transitive
  // components. Project active, build-identified clients for display only.
  // Installation and preferences still use the real Suite row from the host.
  const suiteUpdating = next.job?.name === '@stardustlc/dsh-suite' && ['verifying', 'installing', 'cancelling', 'unknown', 'restore-failed'].includes(next.job?.state);
  const suite = next.rows.find(row => row.name === '@stardustlc/dsh-suite' && (row.enabled || suiteUpdating));
  if (!suite) return next;
  const rows = [...next.rows], names = new Set(rows.map(row => row.name));
  for (const item of participants) if (item.suiteComponent && item.packageVersion && item.label && !names.has(item.name)) {
    names.add(item.name);
    rows.push({ name: item.name, version: item.packageVersion, enabled: true, sourceKind: 'suite', loadError: false, label: item.label, labelEn: item.labelEn, bundledBy: suite.name });
  }
  return { ...next, rows };
}
function __stardustUpdatesWrap(definition, participant) {
  return { ...definition, factory(require) {
    const original = definition.factory(require);
    if (!original || typeof original !== 'object') return original;
    const React = require('react');
    return { ...original, apply(ctx, ...args) {
      const result = original.apply?.call(this, ctx, ...args);
      // The optional alpha.3 slot stays dormant in older hosts; its scoped
      // injection unregisters naturally when the plugin is unloaded.
      if (participant.iconData && participant.sectionIds?.length && typeof ctx.inject === 'function') ctx.inject(['slots'], host => {
        for (const id of new Set(participant.sectionIds)) host.slots.inject('settings.section.icon', () => host.slots.register({ name: 'settings.section.icon', id }, function PluginSettingsIcon({ size = 20 }) {
          return React.createElement('img', { src: participant.iconData, alt: '', 'aria-hidden': true, width: size, height: size, style: { objectFit: 'contain', display: 'block', flexShrink: 0 } });
        }));
      });
      if (typeof ctx.inject === 'function') ctx.inject(['slots', 'locale', 'remote', 'remote.pluginManager'], host => __stardustUpdatesJoin(host, React, require, participant));
      return result;
    } };
  } };
}
function __stardustUpdatesJoin(host, React, require, participant) {
  const uiRevision = 12;
  const key = Symbol.for('stardustlc.plugin-updates.client.v1'), pools = globalThis[key] ||= new WeakMap();
  // Resolve the same application root as the host on Cordis 4.2 and 4.1.
  const root = host[Symbol.for('cordis.root')] ?? ('root' in host ? host.root : null) ?? host;
  if (typeof root.plugin !== 'function') return;
  let record = pools.get(root);
  if (!record) {
    record = { refs: new Map(), timer: null, version: participant.version, alive: true, hold: false, uiRevision, migration: Promise.resolve() };
    pools.set(root, record);
    __stardustUpdatesActivate(record, pools, root, React, require);
  } else if ((record.uiRevision || 0) < uiRevision && (record.requestedUiRevision || 0) < uiRevision) {
    // An earlier loaded participant may still own an older client revision. Keep
    // its references and draft guards, wait for any admitted install, then
    // replace that one client fiber instead of running two window heartbeats.
    const shared = record;
    const previousMigration = record.migration;
    shared.requestedUiRevision = uiRevision;
    record.upgrading = record.migration = Promise.resolve(previousMigration).then(async () => {
      while (shared.alive && shared.hold) await new Promise(resolve => setTimeout(resolve, 500));
      if (!shared.alive || !shared.refs.size) return;
      await shared.fiber?.dispose?.();
      if (!shared.refs.size) return;
      shared.alive = true; shared.uiRevision = uiRevision; pools.set(root, shared);
      __stardustUpdatesActivate(shared, pools, root, React, require);
    }).catch(() => { /* The original page remains usable if host disposal fails. */ }).finally(() => {
      if (shared.requestedUiRevision === uiRevision) { shared.requestedUiRevision = 0; shared.upgrading = null; }
    });
  }
  clearTimeout(record.timer);
  const ref = {}; record.refs.set(ref, participant);
  host.effect(() => () => {
    record.refs.delete(ref);
    const stop = () => {
      if (record.refs.size || !record.alive) return;
      if (record.hold) { record.timer = setTimeout(stop, 1000); return; }
      record.alive = false; Promise.resolve(record.fiber?.dispose?.()).catch(() => {});
    };
    if (!record.refs.size) record.timer = setTimeout(stop, 1000);
  });
}
function __stardustUpdatesActivate(shared, pools, root, React, require) {
  shared.fiber = root.plugin({ name: 'stardustlc-plugin-updates-client', inject: ['slots', 'locale', 'remote', 'remote.pluginManager'], apply(ctx) {
    const client = __stardustUpdatesClient(ctx, React, require, shared);
    ctx.effect(() => () => { shared.alive = false; client.dispose(); if (pools.get(root) === shared) pools.delete(root); });
  } });
  Promise.resolve(shared.fiber).catch(() => { shared.alive = false; if (pools.get(root) === shared) pools.delete(root); });
}
function __stardustUpdatesClient(ctx, React, require, shared) {
  const h = React.createElement, W = createWorkbenchUI(React), route = new URL('api/stardustlc/plugin-updates', document.baseURI);
  const { useState, useEffect, useRef } = React, id = crypto.randomUUID(), listeners = new Set(), pool = __stardustUpdatesGuards(), requests = new Set(), knownRows = new Map();
  let alive = true, registered = false, state = null, lastInteraction = Date.now(), inPoll = false, manualOperation = false;
  const language = () => String(ctx.locale?.getSnapshot?.().active || '').startsWith('en') ? 'en' : 'zh';
  const t = (zh, en) => language() === 'en' ? en : zh;
  const REPOS = { 'dsh-blender-studio': 'dsh-blender-studio', 'dsh-calendar': 'dsh-calendar', 'dsh-cite': 'dsh-cite', 'dsh-code-security': 'dsh-code-security', 'dsh-codex-port': 'dsh-codex-port', 'deepseek-computer-use': 'deepseek-computer-use', 'dsh-dingtalk': 'dsh-dingtalk', '@stardustlc/dsh-docker': 'dsh-docker', '@stardustlc/dsh-dream': 'dsh-dream', 'dsh-email': 'dsh-email', 'dsh-ffmpeg': 'dsh-ffmpeg', 'dsh-flakefinder': 'dsh-flakefinder', 'dsh-hyperframes': 'dsh-hyperframes', 'dsh-minimal-ptc': 'dsh-minimal-ptc', 'dsh-ppt': 'dsh-ppt', 'dsh-remotion': 'dsh-remotion', '@stardustlc/dsh-review': 'dsh-review', 'dsh-rss': 'dsh-rss', 'dsh-slack': 'dsh-slack', 'dsh-sql': 'dsh-sql', '@stardustlc/dsh-suite': 'dsh-suite', 'dsh-voice': 'dsh-voice' };
  const repoUrl = pkg => Object.hasOwn(REPOS, pkg) ? 'https://github.com/STARDUSTLC666/' + REPOS[pkg] : null;
  const preferences = name => state?.preferences.packages[name] || { checkEnabled: true, autoInstall: false, autoScope: 'compatible', deferredUntil: 0, ignoredVersion: null };
  const originalRow = name => state?.rows.find(row => row.name === name);
  const rowFor = name => { const row = originalRow(name); return row?.bundledBy ? originalRow(row.bundledBy) : row; };
  const activeJob = () => ['verifying', 'installing', 'cancelling'].includes(state?.job?.state);
  function notify() { shared.hold = manualOperation || activeJob(); for (const listener of listeners) listener(); for (const listener of pool.viewListeners) listener(); }
  async function api(body = { action: 'state' }) {
    const controller = new AbortController(); requests.add(controller);
    const timeout = setTimeout(() => controller.abort(), body.action === 'check' ? 95000 : 45000);
    try {
      const response = await fetch(route, { method: 'POST', credentials: 'same-origin', cache: 'no-store', signal: controller.signal, headers: { 'content-type': 'application/json', 'x-stardustlc-updates': '1' }, body: JSON.stringify(body) });
      let data; try { data = await response.json(); } catch { throw new Error('service-unavailable'); }
      if (!response.ok || !data.ok) throw new Error(response.status === 403 ? 'owner-required' : data.code || 'service-unavailable');
      return data.value;
    } catch (error) { if (error?.name === 'AbortError') throw new Error('service-unavailable'); throw error; }
    finally { clearTimeout(timeout); requests.delete(controller); }
  }
  function pageState(manual = manualOperation) {
    const values = [...pool.values.values()], nativeForm = __stardustUpdatesNativeFormState(document);
    const dialog = [...document.querySelectorAll('[role="dialog"],dialog[open]')].some(node => node.getClientRects().length && !(manual && (node.closest('.plugin-updates-footer') || node.querySelector('.plugin-updates-footer'))));
    return { action: 'heartbeat', id, dirty: nativeForm.dirty || values.some(value => value.dirty), busy: nativeForm.busy || values.some(value => value.busy) || dialog, idleForMs: Math.min(86400000, Math.max(0, Date.now() - lastInteraction)) };
  }
  const heartbeat = () => api(pageState());
  function interaction() { lastInteraction = Date.now(); if (registered && alive) void heartbeat().catch(() => {}); }
  const guardChanged = () => { if (registered && alive) void heartbeat().catch(() => {}); };
  for (const event of ['pointerdown', 'keydown', 'input']) document.addEventListener(event, interaction, { capture: true, passive: true });
  pool.listeners.add(guardChanged);
  const close = () => { void fetch(route, { method: 'POST', credentials: 'same-origin', keepalive: true, headers: { 'content-type': 'application/json', 'x-stardustlc-updates': '1' }, body: JSON.stringify({ action: 'client-close', id }) }).catch(() => {}); };
  window.addEventListener('pagehide', close);
  let issuedSnapshot = 0, appliedSnapshot = 0;
  async function refresh() {
    const request = ++issuedSnapshot;
    const next = await api();
    if (alive && request > appliedSnapshot) {
      appliedSnapshot = request;
      state = __stardustUpdatesDisplayRows(__stardustUpdatesSuiteRows(next, shared.refs.values()), knownRows);
      notify();
    }
    return next;
  }
  const STALE_CHECK_MS = 30 * 60 * 1000, STALE_RETRY_MS = 5 * 60 * 1000, staleChecks = new Map(), staleInFlight = new Set();
  function refreshIfStale(row) {
    if (!alive || !row || row.sourceKind !== 'registry' || row.bundledBy || !row.available || row.updating) return;
    const now = Date.now();
    if (row.checkedAt && now - row.checkedAt <= STALE_CHECK_MS) return;
    if (staleInFlight.has(row.name) || now - (staleChecks.get(row.name) ?? -Infinity) < STALE_RETRY_MS) return;
    staleChecks.set(row.name, now);
    staleInFlight.add(row.name);
    void (async () => {
      try { await api({ action: 'check', name: row.name }); await refresh(); }
      catch { /* Offline or transient errors stay silent and throttled by staleChecks. */ }
      finally { staleInFlight.delete(row.name); }
    })();
  }
  function useSnapshot() {
    const [, render] = useState(0);
    useEffect(() => { const fn = () => render(value => value + 1); listeners.add(fn); const stop = ctx.locale?.subscribe?.(fn); return () => { listeners.delete(fn); stop?.(); }; }, []);
    return state;
  }
  function message(code) {
    return ({
      'page-dirty': t('有未保存的修改。请先保存或放弃修改，再更新。', 'Save or discard unsaved changes before updating.'),
      'page-busy': t('有页面操作或对话框尚未结束，请完成后再试。', 'Finish the active page operation or close its dialog, then retry.'),
      'page-not-ready': t('还有窗口状态未确认，或旧版插件尚未提供状态保护。请刷新相关窗口，必要时先手动更新旧版插件。', 'A window state is unknown or an older plugin lacks state protection. Refresh the affected windows and manually update legacy plugins if needed.'),
      busy: t('DSH 正在执行任务或安装，请等操作结束。', 'DSH is running a task or installation. Wait for it to finish.'),
      'activity-unknown': t('无法确认任务是否空闲，已暂停安装。', 'Installation paused because task activity is unknown.'),
      'restart-required': t('更新服务需要重启后继续。请在方便时手动重启 DSH。', 'The updater needs a restart. Restart DSH manually when convenient.'),
      'operation-unconfirmed': t('上次安装未确认或恢复失败。请在官方插件管理中检查并修复，之后手动重启 DSH。', 'The last installation is unconfirmed or recovery failed. Check and repair it in native plugin management, then restart DSH manually.'),
      'check-first': t('检查结果已过期，请重新检查。', 'This check expired. Check again.'),
      'release-changed': t('发现更新的发布版本（或发布信息已更新），已刷新至最新状态，请再次确认安装。', 'A newer release or updated metadata was found and refreshed; confirm again to install.'),
      'preferences-conflict': t('另一个窗口修改了偏好，已刷新，请重试。', 'Preferences changed in another window. They have been refreshed; retry.'),
      'preferences-unreadable': t('更新偏好文件无法读取，自动安装已关闭。请检查当前 profile 的 stardustlc-plugin-updates.json。', 'Preferences could not be read. Automatic installation is off. Check stardustlc-plugin-updates.json in this profile.'),
      'no-update': t('版本已变化或暂不兼容，请重新检查。', 'The version changed or is incompatible. Check again.'),
      'source-not-registry': t('本地源码、Git 等安装，请通过原安装方式更新。', 'Update local, Git and other external sources through their original installation method.'),
      'managed-by-suite': t('这个插件随 Suite 安装，通过 Suite 更新。', 'This plugin was installed through Suite and is updated through Suite.'),
      'owner-required': t('只有 profile 拥有者能管理更新。', 'Only the profile owner can manage updates.'),
      'version-mismatch': t('宿主装入的版本与目标不同。请重新检查版本和软件源策略。', 'The installed version differs from the target. Check the release and registry policy.'),
      'unexpected-package': t('宿主装入的包或版本与目标不同。请检查版本和软件源策略。', 'The installed package or version differed from the target. Check the release and registry policy.'),
      'version-unconfirmed': t('尚未确认新版已加载，请在插件详情中检查当前版本。', 'The new version could not be confirmed. Check the installed version in plugin details.'),
      'build-blocked': t('构建脚本等待批准。请查看原生插件管理中的安装提示。', 'Build scripts await approval. Review the install details in native plugin management.'),
      'bundle-in-use': t('宿主暂时无法热卸载旧版（通常因本轮刚更新过其他共用底层依赖的插件，内存路径待刷新；或同时启用了包含此组件的组合包）：直接手动重启一次 DSH 即可继续更新，无需逐个停用插件。', 'The host cannot hot-unload the previous version right now (usually because another plugin sharing dependencies was updated earlier in this session, or a bundle containing this component is also active): restart DSH once and retry without disabling plugins one by one.'),
      'already-installed': t('该包已在当前配置中，请刷新或重启 DSH 后查看当前版本。', 'This package is already present in the profile; refresh or restart DSH to inspect its version.'),
      'incompatible-version': t('目标版本与当前运行的 DSH 版本不兼容。', 'The target version is incompatible with the running DSH version.'),
      'stop-profile': t('当前配置未启用热重载，需关闭 DSH 后再通过命令行更新。', 'This profile runs without hot reload; stop DSH and update via CLI.'),
      'not-removable': t('此内置或受保护插件不支持在此处移除替换。', 'This built-in or protected bundle cannot be replaced here.'),
      'pkg-network': t('连接 npm 源时网络中断，请稍后重试。', 'Network error reaching the package registry. Retry shortly.'),
      'pkg-timeout': t('包管理器请求超时，请检查网络后重试。', 'Package manager request timed out. Check your connection and retry.'),
      'pkg-not-found': t('未找到目标版本或已被源撤回，请重新检查更新。', 'Target release was not found on the registry. Check again.'),
      'pkg-no-matching-version': t('没有匹配当前兼容性要求的已发布版本。', 'No published version matches the compatibility constraints.'),
      'pkg-integrity': t('下载包的完整性校验未通过，已放弃安装，请重试。', 'Package integrity verification failed. Installation aborted; retry.'),
      'pkg-disk-full': t('磁盘空间不足，请清理后重试。', 'Disk space is full. Free disk space and retry.'),
      'pkg-permission': t('无权写入当前 profile 目录，请检查文件权限。', 'Permission denied writing to this profile directory.'),
      'pkg-pnpm-missing': t('未检测到可用的 pnpm，请在环境或宿主插件设置中检查。', 'pnpm is unavailable to the host package manager.'),
      'operation-error': t('宿主包管理器未能完成操作，可在原生「插件」详情页点击更新查看完整日志。', 'Host package manager did not complete the operation. Retry from native plugin details to inspect logs.'),
    })[code] || t('操作未完成，请刷新后重试。DSH 不会因此自动重启。', 'The operation could not be completed. Refresh and retry. DSH will not restart automatically.');
  }
  function reasonOf(job) {
    if (!job) return null;
    if (job.reason) return job.reason;
    const res = job.outcome?.result;
    if (res?.pendingBuilds || res?.failureKind === 'build-blocked') return 'build-blocked';
    if (res?.failureKind && ['network', 'timeout', 'not-found', 'no-matching-version', 'integrity', 'pnpm-missing', 'disk-full', 'permission'].includes(res.failureKind)) return 'pkg-' + res.failureKind;
    return res?.error?.code || null;
  }
  // releaseOf() keeps the failing engine/peer range check as a stable code; say which
  // environment has to change instead of only reporting that the release is incompatible.
  function requirement(release) {
    return ({
      'dsh-version': t('需要换成与该版本匹配的 DSH 本体', 'it needs a different DSH version'),
      'node-version': t('需要换成与该版本匹配的 Node.js', 'it needs a different Node.js version'),
      deprecated: t('作者已把这个版本标记为弃用', 'the author marked this release as deprecated'),
      'not-bundle': t('这个版本不是可加载的 DSH 插件包', 'this release is not a loadable DSH plugin bundle'),
    })[release?.reason] || t('发布元数据的兼容范围与当前环境不符', 'its published compatibility range does not match this environment');
  }
  function jobLabel(job) {
    if (job.state === 'installing') {
      const phase = ({
        checking: t('宿主正在检查版本', 'Host checking release'),
        removing: t('正在卸载旧版', 'Unloading the previous version'),
        applying: t('正在加载新版', 'Loading the new version'),
        restoring: t('正在恢复旧版', 'Restoring the previous version'),
      })[job.phase];
      if (phase) return phase;
    }
    return ({ verifying: t('正在核对版本', 'Verifying release'), installing: t('正在安装', 'Installing'), cancelling: t('正在请求取消', 'Requesting cancellation'), complete: t('已更新', 'Updated'), 'restart-required': t('已安装，等待你手动重启', 'Installed; manual restart needed'), restored: t('更新未成功，已恢复原版本', 'Update failed; previous version restored'), 'restore-failed': t('恢复未成功，请检查官方插件管理', 'Recovery failed; check native plugin management'), unknown: t('结果未确认，请检查官方插件管理', 'Result unconfirmed; check native plugin management'), cancelled: t('已取消', 'Cancelled'), failed: t('更新未成功', 'Update failed') })[job.state] || job.state;
  }
  const FOOTER_CSS = '.plugin-updates-footer{box-sizing:border-box;flex-shrink:0;margin-top:16px;padding-top:14px;border-top:var(--dsh-control-border-width,0.5px) solid var(--dsw-alias-border-l2,var(--dsw-alias-border-l3,#e5e7eb));min-width:0;max-width:100%;color:var(--dsw-alias-label-primary,#202124)}'
    + '.dshw.plugin-updates-footer.is-inline{display:block!important;width:100%!important;max-width:100%!important;margin-block:auto 0!important;margin-inline:0!important;padding:6px 14px!important;border-top:var(--dsh-control-border-width,0.5px) solid var(--dsw-alias-border-l2,var(--dsw-alias-border-l3,#e5e7eb));background:var(--dsw-alias-bg-layer-1,var(--w-soft,#f7f8fa));font-size:12px;line-height:1.45}'
    + '.plugin-updates-footer .updates-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 12px;min-block-size:28px;min-width:0}'
    + '.plugin-updates-footer .updates-bar-info,.plugin-updates-footer .updates-bar-actions,.plugin-updates-footer .updates-head-actions,.plugin-updates-footer .updates-title-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;min-width:0}'
    + '.plugin-updates-footer .updates-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px 12px}'
    + '.plugin-updates-footer .updates-compact-bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px 12px}'
    + '.plugin-updates-footer .updates-compact-bar>.updates-options{margin-top:0;min-width:0}'
    + '.plugin-updates-footer .updates-compact-bar>.updates-options[open]{flex:1 1 100%}'
    + '.plugin-updates-footer h2{font-size:13.5px;line-height:1.4;margin:0;font-weight:600}'
    + '.plugin-updates-footer .updates-pill{display:inline-flex;align-items:center;padding:1px 7px;border-radius:999px;font-size:11px;font-weight:600;line-height:1.5;background:var(--dsw-alias-bg-layer-2,var(--w-soft,#eef1f6));color:var(--dsw-alias-label-secondary,#657080)}'
    + '.plugin-updates-footer .updates-pill.is-accent{background:color-mix(in srgb,var(--w-accent,#4f6bdb) 14%,transparent);color:var(--w-accent,#4f6bdb)}'
    + '.plugin-updates-footer .updates-pill.is-error{background:color-mix(in srgb,var(--dsw-alias-state-error-primary,#ad3636) 14%,transparent);color:var(--dsw-alias-state-error-primary,#ad3636)}'
    + '.plugin-updates-footer .updates-mono,.plugin-updates-footer .updates-subtitle,.plugin-updates-footer .updates-version{font:12px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;overflow-wrap:anywhere;margin:0}'
    + '.plugin-updates-footer .updates-badge{padding:1px 6px;border-radius:5px;background:var(--dsw-alias-bg-layer-2,var(--w-soft,#eef1f6));color:var(--dsw-alias-label-secondary,#657080)}'
    + '.plugin-updates-footer .updates-meta-line,.plugin-updates-footer .updates-note{margin:3px 0 0;font-size:12px;line-height:1.55}'
    + '.plugin-updates-footer .updates-inline-msg.is-error{color:var(--dsw-alias-state-error-primary,#ad3636);font-size:12px}'
    + '.plugin-updates-footer .w-button.is-sm{min-block-size:26px;min-inline-size:26px;min-height:26px;padding:3px 9px;font-size:12px;gap:5px;border-radius:6px}'
    + '.plugin-updates-footer .updates-options{margin-top:8px}'
    + '.plugin-updates-footer .updates-options>summary{cursor:pointer;display:inline-flex;align-items:center;gap:0.55ch;min-block-size:24px;font-size:12px;line-height:1.5;font-weight:500;color:var(--dsw-alias-label-secondary,#657080);list-style:none}'
    + '.plugin-updates-footer .updates-options>summary:after{display:none}'
    + '.plugin-updates-footer .updates-options>summary::before{content:"";inline-size:6px;block-size:6px;flex-shrink:0;border-inline-end:1.5px solid currentColor;border-block-end:1.5px solid currentColor;rotate:-45deg}'
    + '.plugin-updates-footer .updates-options>summary:dir(rtl)::before{rotate:135deg}'
    + '.plugin-updates-footer .updates-options[open]>summary::before{rotate:45deg}'
    + '.plugin-updates-footer .updates-options>summary:focus-visible{outline:2px solid var(--dsw-focus-ring-color,#6b79df);outline-offset:3px;border-radius:4px}'
    + '.plugin-updates-footer details::details-content{interpolate-size:allow-keywords;overflow:clip;contain:layout}'
    + '.plugin-updates-footer details:not([open])::details-content{block-size:0}'
    + '.plugin-updates-footer .updates-settings{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:14px;padding:10px 0 2px}'
    + '.plugin-updates-footer>.w-section{margin:8px 0 0;padding:0;border:0}'
    + '.plugin-updates-footer .w-toolbar{margin-top:8px!important}'
    + '.plugin-updates-footer .w-switch-label{max-width:100%;gap:12px;align-items:flex-start}'
    + '.plugin-updates-footer .w-switch-track{flex-shrink:0}'
    + '.plugin-updates-footer .updates-notes{margin-top:8px;padding:10px 12px;border:1px solid var(--dsw-alias-border-l3,#e5e7eb);border-radius:8px;background:var(--dsw-alias-bg-base,var(--w-bg,#fff))}'
    + '.plugin-updates-footer .updates-notes pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:220px;overflow:auto;margin:6px 0;padding:10px;font:12px/1.65 ui-monospace,monospace}'
    + '.plugin-updates-footer .updates-notes pre code{font:inherit;background:transparent;padding:0}'
    + '.plugin-updates-footer .updates-links{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;margin-top:10px;padding-top:8px;border-top:1px dashed var(--dsw-alias-border-l3,#e5e7eb);font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary,#657080)}'
    + '.plugin-updates-footer .updates-links a{color:inherit;text-decoration:none;display:inline-flex;align-items:center;min-block-size:24px;gap:4px}'
    + '.plugin-updates-footer .updates-links a:hover{color:var(--dsw-alias-label-primary,#202124);text-decoration:underline}'
    + '.plugin-updates-footer .updates-links a:focus-visible{outline:2px solid var(--dsw-focus-ring-color,#6b79df);outline-offset:3px;border-radius:4px}'
    + '.plugin-updates-footer .w-overlay{z-index:1002}'
    + '.plugin-updates-footer .updates-auto-nudge{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-top:6px;font-size:12px;color:var(--dsw-alias-label-secondary,#657080)}'
    + '@media(pointer:coarse){.plugin-updates-footer .w-button.is-sm{min-block-size:32px;min-height:32px;padding:5px 11px}}'
    + '@media(prefers-reduced-motion:no-preference){.plugin-updates-footer .updates-options>summary::before{transition:rotate .18s ease}.plugin-updates-footer details::details-content{transition:block-size .22s ease,content-visibility .22s ease allow-discrete}}'
    + '@media(max-width:600px){.plugin-updates-footer .updates-head{gap:8px}.plugin-updates-footer .w-toolbar{gap:6px;flex-wrap:wrap}.plugin-updates-footer .w-button{max-width:100%}}';
  function FooterFrame({ name, label, inline = false, supplement = false, head, children }) {
    return h('section', { className: 'dshw plugin-updates-footer' + (inline ? ' is-inline' : ''), 'data-plugin-update-footer': name, 'aria-label': label + (supplement ? t(' · 自动更新与反馈', ' · Auto-update and feedback') : t(' · 版本与更新', ' · Version and updates')) },
      h('style', null, W.styles),
      h('style', null, FOOTER_CSS),
      head, children);
  }
  function Panel({ name, inline = false }) {
    const snapshot = useSnapshot(), [error, setError] = useState(''), [working, setWorking] = useState(false), [checking, setChecking] = useState(false), [dialog, setDialog] = useState(null), [selectedVersion, setSelectedVersion] = useState(null), [notes, setNotes] = useState(null), [notesOpen, setNotesOpen] = useState(false), [loadingNotes, setLoadingNotes] = useState(false), [dismissedJobId, setDismissedJobId] = useState(null);
    const seenActiveJob = useRef ? useRef(null) : { current: null };
    const row = rowFor(name), original = originalRow(name), target = row?.name || name, prefs = preferences(target), job = snapshot?.job?.name === target ? snapshot.job : null;
    if (job && ['verifying', 'installing', 'cancelling'].includes(job.state)) seenActiveJob.current = job.id;
    const panelStaleTarget = !!snapshot && !!row && !!original && (!inline || (row.sourceKind === 'registry' && row.available && prefs.deferredUntil <= Date.now() && prefs.ignoredVersion !== row.release?.version));
    useEffect(() => { if (panelStaleTarget && !activeJob()) refreshIfStale(row); }, [panelStaleTarget, row?.name, row?.available, row?.checkedAt]);
    async function perform(callback) { setError(''); setWorking(true); try { await callback(); await refresh(); } catch (error) { setError(error.message); await refresh().catch(() => {}); } finally { setWorking(false); } }
    async function save(changes, consent) { await api({ action: 'preferences', name: target, revision: state.preferences.revision, changes, consent }); }
    async function check() { setError(''); setChecking(true); try { staleChecks.set(target, Date.now()); await api({ action: 'check', name: target }); await refresh(); } catch (error) { setError(error.message); } finally { setChecking(false); } }
    async function runOperation(request) {
      setDialog(null); manualOperation = true; notify();
      setError(''); setWorking(true);
      try {
        try {
          await heartbeat();
          const started = await api(request);
          seenActiveJob.current = started.id;
          while (alive) {
            await new Promise(resolve => setTimeout(resolve, 800)); await heartbeat(); await refresh();
            if (state.job?.id !== started.id) throw new Error('operation-unconfirmed');
            if (!activeJob()) break;
          }
          await refresh();
        } finally { manualOperation = false; notify(); }
      } catch (err) {
        setError(err.message);
        if (request.action === 'install' && ['check-first', 'release-changed'].includes(err?.message)) {
          staleChecks.set(target, Date.now());
          await api({ action: 'check', name: target }).catch(() => {});
        }
        await refresh().catch(() => {});
      } finally { setWorking(false); }
    }
    async function showNotes() {
      if (notesOpen) { setNotesOpen(false); return; }
      setNotesOpen(true); setNotes(null); setLoadingNotes(true); setError('');
      try { setNotes(await api({ action: 'notes', name: target, version: row.release.version })); } catch (error) { setError(error.message); } finally { setLoadingNotes(false); }
    }
    if (inline && (!snapshot || !row || !original)) return null;
    if (!snapshot) return h('p', { className: 'dshw w-muted' }, t('正在读取更新状态…', 'Loading update status…'));
    if (!row || !original) return h(W.Status, null, t('此插件尚未安装或已从当前 profile 移除。', 'This plugin is not installed in the current profile.'));
    const title = language() === 'en' ? original.labelEn : original.label;
    const ownPage = pageState(true), unconfirmed = ['unknown', 'restore-failed'].includes(snapshot.job?.state);
    const staleWindows = (snapshot.pages.clients || []).some(client => !client.fresh);
    const pageBusy = ownPage.busy || (snapshot.pages.clients || []).some(client => client.id !== id && client.busy);
    const installLocked = working || activeJob() || unconfirmed || snapshot.updaterRestart || snapshot.preferenceError || !snapshot.activity.known
      || snapshot.activity.busy || snapshot.pages.dirty || ownPage.dirty || pageBusy || !snapshot.pages.known;
    const checkingThis = checking || snapshot.checkingNames?.includes(target);
    const managed = row.sourceKind === 'registry';
    const showUpdate = managed && row.available;
    const deferred = prefs.deferredUntil > Date.now();
    const ignored = !!row.release?.version && prefs.ignoredVersion === row.release.version;
    const actionableUpdate = showUpdate && !deferred && !ignored;
    const canConfirm = showUpdate && row.release?.version === selectedVersion && !installLocked && !row.loadError;
    const isSuite = target === '@stardustlc/dsh-suite';
    const jobResult = job?.outcome?.result;
    const jobReason = reasonOf(job);
    const jobActiveThis = !!job && ['verifying', 'installing', 'cancelling'].includes(job.state);
    const canCancel = jobActiveThis && !['applying', 'restoring'].includes(job.phase);
    const jobAttentionThis = !!job && ['restart-required', 'restored', 'restore-failed', 'unknown', 'failed'].includes(job.state) && (unconfirmed || dismissedJobId !== job.id);
    const jobJustCompleted = !!job && job.state === 'complete' && seenActiveJob.current === job.id && dismissedJobId !== job.id;
    const canSuggestAuto = !!job && job.state === 'complete' && !jobReason && job.mode !== 'automatic' && (!prefs.autoInstall || prefs.autoScope !== 'compatible') && managed && !snapshot.preferenceError && dismissedJobId !== job.id;
    const inlineJobVisible = jobActiveThis || jobAttentionThis || jobJustCompleted;
    if (inline && !actionableUpdate && !inlineJobVisible && !working && !checking && !error && !dialog && !notesOpen) return null;
    const notesSection = notesOpen && h('section', { className: 'updates-notes', 'aria-label': t('更新记录', 'Release notes') },
      h('strong', null, target + ' · ' + (notes?.version || row.release?.version || '')),
      loadingNotes ? h('p', { className: 'w-muted updates-note' }, t('正在读取…', 'Loading…'))
        : notes?.text ? h('pre', { tabIndex: 0, role: 'region', 'aria-label': t('更新记录内容', 'Release notes content') }, h('code', null, notes.text))
        : h('p', { className: 'w-muted updates-note' }, t('未找到此版本的独立更新记录。', 'No separate notes were found for this version.')),
      notes?.url && h('a', { href: notes.url, target: '_blank', rel: 'noreferrer noopener' }, t('查看仓库更新记录', 'View repository changelog')));
    const windowsDialog = dialog === 'windows' && h(W.Dialog, { title: t('断开的窗口都已关闭？', 'Are the disconnected windows closed?'), closeLabel: t('关闭', 'Close'), onClose: () => setDialog(null) },
      h('div', { className: 'w-stack' }, h('p', null, t('只清除超过 45 秒未回应的其他窗口记录。请先确认它们已经关闭；仍在使用的窗口请保存修改并刷新。当前或仍在回应的窗口保护会保留。', 'Only other windows silent for over 45 seconds are cleared. Confirm that they are closed; save and refresh windows still in use. Current and responsive windows remain protected.')), h('div', { className: 'w-toolbar' }, h(W.Button, { onClick: () => setDialog(null) }, t('取消', 'Cancel')), h(W.Button, { onClick: () => { setDialog(null); void perform(() => api({ ...pageState(true), action: 'reconfirm-windows', confirmation: 'other-stale-windows-are-closed' })); } }, t('已关闭，重新确认状态', 'They are closed; reconfirm')))));
    const confirmDialog = ['automatic', 'install'].includes(dialog) && h(W.Dialog, { title: dialog === 'automatic' ? (isSuite ? t('允许 Suite 空闲时自动热更新？', 'Allow idle automatic updates for Suite?') : t('允许这个插件空闲时自动热更新？', 'Allow idle automatic updates for this plugin?')) : (isSuite ? t('确认更新 Suite 整包', 'Confirm Suite bundle update') : t('确认更新此插件', 'Confirm this plugin update')), closeLabel: t('关闭', 'Close'), onClose: () => setDialog(null) },
      dialog === 'automatic' ? h('div', { className: 'w-stack' }, h('p', null, (language() === 'en' ? row.labelEn : row.label) + ' · ' + target), isSuite && h('p', null, t('此处设置作用于 Suite 整包（包含 18 个组件）。独立安装的其他插件不受影响。', 'This setting applies to the whole Suite (including its 18 components). Other independently installed plugins are unaffected.')), h('p', null, t('你正在主动启用自动安装。只处理通过当前 DSH 与 Node 兼容性校验的稳定版本（含功能小版本与补丁，跨主版本仍需手动确认）；有任务、未保存修改、未知窗口或等待重启时暂停。', 'You are explicitly enabling automatic installation for compatible stable releases (minor and patch updates matching this DSH and Node runtime; major upgrades still require manual confirmation). Running tasks, unsaved changes, unknown windows or a pending restart pause it.')), h('p', null, t('支持热更新时原地重载，不会自动重启 DSH；其他插件不会跟着开启，可随时关闭。', 'Hot-reloads in place when supported and never restarts DSH automatically. Other plugins remain unchanged; turn it off anytime.')), h('div', { className: 'w-toolbar' }, h(W.Button, { onClick: () => setDialog(null) }, t('保持关闭', 'Keep off')), h(W.Button, { variant: 'primary', onClick: () => { setDialog(null); void perform(() => save({ checkEnabled: true, autoInstall: true, autoScope: 'compatible' }, 'enable-idle-compatible-updates')); } }, t('允许空闲自动热更新', 'Allow idle automatic updates')))) :
      h('div', { className: 'w-stack' },
        isSuite && h('p', null, t('此处操作的是 Suite 整包，包含 18 个组件。独立安装的其他插件不受影响。', 'This action applies to the whole Suite, including its 18 components. Other independently installed plugins are unaffected.')),
        h('p', { className: 'updates-version' }, target + ' · ' + row.version + ' → ' + selectedVersion),
        h('p', null, selectedVersion === row.release?.version ? t('Harness 会热更新并重新加载；需要手动重启时，更新区会显示宿主结果，停用状态会保留。', 'Harness hot-updates and reloads in place. If a manual restart is needed, it appears in the update result; disabled status is preserved.') : (showUpdate && row.release?.version ? message('release-changed') : message('check-first'))),
        h('div', { className: 'w-toolbar' }, h(W.Button, { onClick: () => setDialog(null) }, t('取消', 'Cancel')),
          showUpdate && row.release?.version && row.release.version !== selectedVersion
            ? h(W.Button, { variant: 'primary', disabled: installLocked || row.loadError, onClick: () => { setError(''); setSelectedVersion(row.release.version); } }, t('更新为 v', 'Use v') + row.release.version)
            : h(W.Button, { variant: 'primary', disabled: !canConfirm, onClick: () => runOperation({ action: 'install', name: target, version: selectedVersion, confirmation: 'update-installed-plugin' }) }, t('安装此版本', 'Install this version')))));
    const checkButton = variant => h(W.Button, { variant, className: 'is-sm', icon: 'refresh', disabled: checkingThis || !managed, onClick: check }, checkingThis ? t('正在检查…', 'Checking…') : isSuite ? t('检查整包更新', 'Check Suite updates') : t('检查更新', 'Check for updates'));
    const recheckButton = variant => h(W.Button, { variant, className: 'is-sm', icon: 'refresh', disabled: checkingThis || !managed, onClick: check }, checkingThis ? t('正在检查…', 'Checking…') : t('重新检查', 'Check again'));
    const primary = showUpdate
      ? h(W.Button, { variant: 'primary', className: 'is-sm', icon: 'download', disabled: installLocked || row.loadError, onClick: () => { setError(''); if (job && !jobActiveThis && !unconfirmed) setDismissedJobId(job.id); setSelectedVersion(row.release.version); setDialog('install'); } }, (isSuite ? t('更新 Suite 至 v', 'Update Suite to v') : t('更新至 v', 'Update to v')) + row.release.version)
      : managed ? checkButton() : null;
    if (inline) {
      const lockHint = unconfirmed ? message('operation-unconfirmed')
        : snapshot.updaterRestart ? message('restart-required')
        : snapshot.preferenceError ? message('preferences-unreadable')
        : (snapshot.pages.dirty || ownPage.dirty) ? t('请先保存修改后再更新', 'Save changes before updating')
        : (snapshot.activity.busy || pageBusy) ? t('当前任务或对话框结束后可更新', 'Finish active task or dialog to update')
        : (!snapshot.activity.known || !snapshot.pages.known) ? t('等待窗口状态确认', 'Waiting for window confirmation')
        : '';
      return h(FooterFrame, { name, label: title, inline: true, head: h('div', { className: 'updates-bar' },
        h('div', { className: 'updates-bar-info' },
          inlineJobVisible
            ? h(React.Fragment, null,
              h('span', { className: 'updates-pill' + (jobActiveThis ? ' is-accent' : ['failed', 'restore-failed', 'unknown', 'restored'].includes(job.state) ? ' is-error' : '') }, jobLabel(job)),
              job.to && h('span', { className: 'updates-mono' }, (isSuite ? 'dsh-suite ' : '') + job.from + ' → ' + job.to),
              jobReason && h('span', { className: 'updates-inline-msg is-error' }, message(jobReason)))
            : actionableUpdate ? h(React.Fragment, null,
              h('span', { className: 'updates-pill is-accent' }, isSuite ? t('Suite 新版本', 'Suite update') : t('有新版本', 'Update available')),
              h('span', { className: 'updates-mono' }, (isSuite ? 'dsh-suite ' : '') + 'v' + row.version + ' → v' + row.release.version),
              lockHint && h('span', { className: 'w-muted' }, '· ' + lockHint)) : null,
          error && h('span', { className: 'updates-inline-msg is-error', role: 'alert' }, message(error))),
        h('div', { className: 'updates-bar-actions' },
          staleWindows && actionableUpdate && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: () => setDialog('windows') }, t('确认已关闭窗口', 'Confirm closed windows')),
          canCancel && h(W.Button, { className: 'is-sm', disabled: job?.state === 'cancelling', onClick: () => perform(() => api({ action: 'cancel', id: job.id })) }, t('取消更新', 'Cancel update')),
          !jobActiveThis && error === 'check-first' && managed && recheckButton(actionableUpdate ? 'ghost' : 'primary'),
          !jobActiveThis && actionableUpdate && row.release && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: showNotes, 'aria-expanded': notesOpen }, t('更新记录', 'Release notes')),
          !jobActiveThis && actionableUpdate && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'later', name: target, revision: state.preferences.revision })) }, t('明天再提醒', 'Remind me tomorrow')),
          !jobActiveThis && actionableUpdate && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'ignore', name: target, revision: state.preferences.revision, version: row.release.version })) }, t('忽略此版', 'Ignore')),
          !jobActiveThis && actionableUpdate && primary,
          !jobActiveThis && !actionableUpdate && canSuggestAuto && h(W.Button, { variant: 'primary', className: 'is-sm', disabled: working, onClick: () => { setError(''); setDialog('automatic'); } }, t('开启空闲自动热更新', 'Enable idle auto-updates')),
          !jobActiveThis && !actionableUpdate && !unconfirmed && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: () => { setError(''); setNotesOpen(false); if (job) setDismissedJobId(job.id); } }, t('关闭', 'Dismiss')))) },
        notesSection, windowsDialog, confirmDialog);
    }
    function progress() {
      if (!job || (!jobActiveThis && !unconfirmed && dismissedJobId === job.id)) return null;
      if (job.state === 'complete' && !jobReason) {
        return job.to ? h('div', null,
          h('p', { className: 'w-muted updates-note' }, '✓ ' + jobLabel(job) + ' · ' + job.from + ' → ' + job.to + (job.mode === 'automatic' ? t(' · 自动更新', ' · Automatic update') : '')),
          canSuggestAuto && h('div', { className: 'updates-auto-nudge' },
            h('span', null, t('以后有兼容新版本时，需要空闲自动热更新吗？', 'Auto-install future compatible updates while idle?')),
            h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => { setError(''); setDialog('automatic'); } }, t('开启空闲自动热更新', 'Enable idle auto-updates')),
            h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: () => setDismissedJobId(job.id) }, t('关闭', 'Dismiss')))) : null;
      }
      return h('section', { className: 'w-section', role: 'status', 'aria-label': t('更新进度', 'Update progress') },
        h('h3', null, jobLabel(job)),
        job.to && h('p', { className: 'w-muted' }, job.from + ' → ' + job.to + (job.mode === 'automatic' ? t(' · 自动更新', ' · Automatic update') : '')),
        job.state === 'restart-required' && jobResult?.restartReason === 'package-moved' && h('p', { className: 'w-muted updates-note' }, t('新版已就绪；因多个独立插件共用底层依赖，请先手动重启一次 DSH 生效后再继续更新其他插件。', 'Installed; because standalone plugins share dependencies, restart DSH once before updating additional plugins.')),
        jobReason && h(W.Status, { tone: 'error' }, message(jobReason)),
        h('div', { className: 'updates-bar-actions', style: { marginTop: '6px' } },
          canCancel && h(W.Button, { className: 'is-sm', disabled: job.state === 'cancelling', onClick: () => perform(() => api({ action: 'cancel', id: job.id })) }, t('取消更新', 'Cancel update')),
          !jobActiveThis && !unconfirmed && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: () => setDismissedJobId(job.id) }, t('关闭提示', 'Dismiss'))));
    }
    function windowControls() {
      if (!staleWindows) return null;
      return h(W.Status, null, h('p', null, t('有窗口已断开，无法确认是否还有未保存修改。仍在使用的窗口请先保存并刷新；已关闭的窗口可以手动重新确认。', 'A disconnected window may contain unsaved changes. Save and refresh windows still in use. If they are closed, you can confirm that manually.')), h(W.Button, { className: 'is-sm', onClick: () => setDialog('windows') }, t('重新确认已关闭的窗口', 'Confirm closed windows')));
    }
    const incompatibleText = row.release && !row.release.compatible ? t('新版本暂不兼容当前环境：', 'Latest release is incompatible with this environment: ') + requirement(row.release) + (row.release.required ? ' (' + row.release.required + ')' : '') : '';
    const optionsSection = h('details', { className: 'updates-options' },
      h('summary', null, !original.bundledBy ? t('自动更新与提醒', 'Auto-update & reminders') : t('更新选项', 'Update options'), ' · ', prefs.checkEnabled ? t('自动检查：开', 'Checks: on') : t('自动检查：关', 'Checks: off'), ' · ', prefs.autoInstall ? (prefs.autoScope === 'compatible' ? t('空闲自动热更新：兼容版', 'Idle auto-update: compatible') : t('空闲自动热更新：仅补丁', 'Idle auto-update: patches')) : t('空闲自动热更新：关', 'Idle auto-update: off')),
      h('section', { className: 'updates-settings', 'aria-label': t('这个插件的更新偏好', 'Update preferences for this plugin') },
        h('div', null, h(W.Switch, { label: isSuite ? t('自动检查 Suite 整包更新', 'Automatically check Suite updates') : t('自动检查这个插件的更新', 'Automatically check this plugin'), checked: prefs.checkEnabled, disabled: working || !!snapshot.preferenceError || !managed, onChange: event => perform(() => save({ checkEnabled: event.target.checked })) }), h('p', { className: 'w-muted updates-note' }, t('默认开启，每 6 小时最多一次。只影响这个安装包，关闭后仍可手动检查。', 'On by default, at most every 6 hours. This affects only this bundle; manual checks remain available.'))),
        h('div', null, h(W.Switch, { label: isSuite ? t('空闲时自动热更新 Suite 兼容版本', 'Auto-install compatible Suite updates while idle') : t('空闲时自动热更新兼容版本', 'Auto-install compatible updates while idle'), checked: prefs.autoInstall, disabled: working || !!snapshot.preferenceError || !managed, onChange: event => event.target.checked ? (setError(''), setDialog('automatic')) : perform(() => save({ autoInstall: false })) }), h('p', { className: 'w-muted updates-note' }, t('默认关闭。明确开启后，仅在空闲且无未保存修改时热更新兼容稳定版（含功能小版本与补丁，不含跨主版本）。其他插件的开关不变。', 'Off by default. Explicitly enable compatible stable updates (minor and patch, excluding major) while idle with no unsaved changes. Other plugins’ settings stay unchanged.')), prefs.autoInstall && prefs.autoScope !== 'compatible' && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => { setError(''); setDialog('automatic'); } }, t('升级为包含兼容功能小版本', 'Include compatible minor updates')))));
    const errorStatus = error && h(W.Status, { tone: 'error' }, error === 'check-first' && managed ? h('div', { className: 'updates-bar-actions' }, h('span', null, message(error)), recheckButton('ghost')) : message(error));
    const linksNav = (() => {
      const ownRepo = repoUrl(original.name), suiteRepo = repoUrl('@stardustlc/dsh-suite'), starRepo = isSuite ? suiteRepo : ownRepo;
      if (!ownRepo && !starRepo) return null;
      return h('nav', { className: 'updates-links', 'aria-label': t('开源仓库与反馈', 'Repository and feedback') },
        starRepo && h('a', { href: starRepo, target: '_blank', rel: 'noreferrer noopener' }, isSuite ? t('★ 觉得好用？在 GitHub 给 dsh-suite 点个 Star', '★ Useful? Star dsh-suite on GitHub') : t('★ 觉得好用？在 GitHub 点个 Star', '★ Useful? Star on GitHub')),
        ownRepo && h('a', { href: ownRepo + '/issues', target: '_blank', rel: 'noreferrer noopener' }, t('提交建议 / 问题反馈', 'Feedback & issues')),
        isSuite && original.name !== '@stardustlc/dsh-suite' && ownRepo && h('a', { href: ownRepo, target: '_blank', rel: 'noreferrer noopener' }, t('组件仓库', 'Component repo')),
        !isSuite && suiteRepo && h('a', { href: suiteRepo, target: '_blank', rel: 'noreferrer noopener' }, t('了解 dsh-suite（18 合 1 组合包）', 'Explore dsh-suite (18-in-1 bundle)')));
    })();
    if (!original.bundledBy) {
      // Native bundle detail pages in DSH already render their own Version & Source sections
      // ("重新检查", version list & "更新" button). Keep only non-duplicative auto-update preferences,
      // inline changelog notes, compatibility/error diagnostics, and GitHub feedback links here.
      return h(FooterFrame, { name, label: title, supplement: true, head: h('div', { className: 'updates-compact-bar' },
        optionsSection,
        (row.release || (showUpdate && (!deferred || !ignored))) && h('div', { className: 'updates-head-actions' },
          row.release && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: showNotes, 'aria-expanded': notesOpen }, t('更新记录', 'Release notes')),
          showUpdate && !deferred && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'later', name: target, revision: state.preferences.revision })) }, t('推迟提醒 24h', 'Snooze 24h')),
          showUpdate && !ignored && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'ignore', name: target, revision: state.preferences.revision, version: row.release.version })) }, t('忽略此版提醒', 'Mute reminder')))) },
        notesSection,
        incompatibleText && h(W.Status, null, incompatibleText),
        errorStatus, snapshot.preferenceError && h(W.Status, { tone: 'error' }, message('preferences-unreadable')),
        snapshot.pendingRestart && h(W.Status, null, snapshot.updaterRestart ? message('restart-required') : t('已有插件更新等待手动重启后生效；空闲自动热更新已暂停，建议先重启一次 DSH 再继续更新其他共用依赖的插件。', 'An update awaits a manual restart; idle auto-updates are paused. Restart DSH once before updating other plugins that share dependencies.')),
        prefs.autoInstall && snapshot.autoReady === false && h(W.Status, null, message('page-not-ready')),
        (prefs.autoInstall || jobActiveThis) && windowControls(),
        jobActiveThis && (snapshot.pages.dirty || ownPage.dirty) && h(W.Status, null, message('page-dirty')),
        jobActiveThis && (snapshot.activity.busy || pageBusy) && h(W.Status, null, message(snapshot.activity.busy ? 'busy' : 'page-busy')),
        deferred && h('p', { className: 'w-muted updates-note' }, t('已推迟此插件的工作台更新提示 24 小时。', 'Workbench update notices for this plugin are snoozed for 24 hours.')),
        unconfirmed && h(W.Status, { tone: 'error' }, message('operation-unconfirmed')),
        progress(),
        linksNav,
        windowsDialog, confirmDialog
      );
    }
    const status = !managed ? t('本地 / 外部来源，保留原安装方式', 'Local / external source; keep original install method') : row.loadError ? t('加载异常，请先检查原生插件管理', 'Loading error; check native plugin management') : row.error ? t('检查失败，可以重试', 'Check failed; retry available') : incompatibleText || (row.available ? (ignored ? t('已忽略提醒，仍可手动更新', 'Reminder ignored; manual update available') : t('有兼容的新版本', 'Compatible update available')) : row.checkedAt ? t('当前已是最新稳定版', 'Latest stable version') : t('尚未检查', 'Not checked yet'));
    return h(FooterFrame, { name, label: title, head: h('div', { className: 'updates-head' },
      h('div', null,
        h('div', { className: 'updates-title-row' }, h('h2', null, t('随 Suite 整包管理', 'Managed via Suite bundle')), h('span', { className: 'updates-mono updates-badge' }, original.name + ' · v' + original.version)),
        h('p', { className: 'w-muted updates-meta-line' }, status, row.checkedAt ? ' · ' + t('上次检查：', 'Last checked: ') + new Date(row.checkedAt).toLocaleString(language() === 'en' ? 'en-US' : 'zh-CN') : ''),
        h('p', { className: 'updates-version updates-note' }, target + ' · v' + row.version, row.release?.version && row.release.version !== row.version ? ' → v' + row.release.version : '')),
      h('div', { className: 'updates-head-actions' },
        showUpdate && checkButton('ghost'),
        row.release && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: showNotes, 'aria-expanded': notesOpen }, t('更新记录', 'Release notes')),
        showUpdate && !deferred && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'later', name: target, revision: state.preferences.revision })) }, t('明天再提醒', 'Remind me tomorrow')),
        showUpdate && !ignored && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'ignore', name: target, revision: state.preferences.revision, version: row.release.version })) }, t('忽略此版本提醒', 'Ignore this reminder')),
        primary)) },
      notesSection,
      optionsSection,
      errorStatus, snapshot.preferenceError && h(W.Status, { tone: 'error' }, message('preferences-unreadable')),
      snapshot.pendingRestart && h(W.Status, null, snapshot.updaterRestart ? message('restart-required') : t('已有插件更新等待手动重启后生效；空闲自动热更新已暂停。', 'An update awaits a manual restart; idle auto-updates are paused.')),
      prefs.autoInstall && snapshot.autoReady === false && h(W.Status, null, message('page-not-ready')),
      windowControls(),
      (showUpdate || jobActiveThis) && (snapshot.pages.dirty || ownPage.dirty) && h(W.Status, null, message('page-dirty')),
      (showUpdate || jobActiveThis) && (snapshot.activity.busy || pageBusy) && h(W.Status, null, message(snapshot.activity.busy ? 'busy' : 'page-busy')),
      deferred && h(W.Status, null, t('已推迟 Suite 提醒和自动安装 24 小时，仍可手动更新。', 'Suite reminders and automatic installation are deferred for 24 hours. Manual updates remain available.')),
      unconfirmed && h(W.Status, { tone: 'error' }, message('operation-unconfirmed')),
      progress(),
      linksNav,
      windowsDialog, confirmDialog
    );
  }
  function InlineFooter({ name }) { return h(Panel, { name, inline: true }); }
  function NativeFooter({ subject }) {
    const snapshot = useSnapshot(), name = __stardustUpdatesDetailName(subject, snapshot?.rows || []);
    return name ? h(Panel, { name, inline: false }) : null;
  }
  function register() {
    if (!alive) return;
    if (!registered) {
      registered = true; pool.clients.add(client);
      ctx.slots.inject('plugins.detail.section', () => ctx.slots.register({ name: 'plugins.detail.section', id: 'stardustlc.plugin-update-footer', order: 1000 }, NativeFooter));
      notify();
    }
  }
  async function poll() {
    if (inPoll || !alive || !shared.refs.size) return;
    inPoll = true;
    try { await refresh(); register(); await heartbeat(); }
    catch { /* Owner-only controls stay absent for guests and unsupported hosts. */ }
    finally { inPoll = false; }
  }
  const timer = setInterval(() => { void poll(); }, 15000), first = setTimeout(() => { void poll(); }, 100);
  const client = { t, Footer: InlineFooter, NativeFooter, Button: W.Button, open(name) { const footer = [...document.querySelectorAll('[data-plugin-update-footer]')].find(node => node.getAttribute('data-plugin-update-footer') === name); if (!footer) return false; footer.scrollIntoView({ block: 'end', behavior: 'smooth' }); return true; }, has: name => registered && !!originalRow(name), row: rowFor, dispose() {
    close(); alive = false; clearTimeout(first); clearInterval(timer); pool.clients.delete(client);
    pool.listeners.delete(guardChanged); listeners.clear();
    for (const event of ['pointerdown', 'keydown', 'input']) document.removeEventListener(event, interaction, true);
    window.removeEventListener('pagehide', close);
    for (const controller of requests) controller.abort();
    for (const listener of pool.viewListeners) listener();
  } };
  return client;
}

/* STARDUSTLC_UPDATE_CLIENT_BODY_START */
// Generated from templates/client.js, templates/panels/ and templates/workbench-ui.js. Edit the sources.
(function () {
/* DSH Workbench UI v3 — Unified DeepSeek Harness (>=0.2.2-rc.3) Studio UI & Motion Kit.
 * Integrates @deepseek-ai/dsh-client-ui-primitives lazily at render time with semantic HTML
 * fallbacks for standalone jsdom/VM tests, 13 switchable [data-dsh-style] themes + 8 [data-dsh-font]
 * pairings (default: arcade) synced via localStorage['dsh-stardust:ui-style'] / ['dsh-stardust:ui-font'],
 * soft-slate dark adaptation, unified 48px single-row header, sliding tab indicator,
 * resizable split panes (DshSplitResizer), shimmer skeletons (DshSkeleton), row hover quick-actions,
 * calm compact update strip, tactile press physics, small-button icon micro-animations,
 * and window-drag exclusions.
 */
function createWorkbenchUI(React, requireFn) {
  const h = React.createElement;
  const useIdHook = typeof React.useId === 'function' ? React.useId : () => 'dshw-id';
  const useEffectHook = typeof React.useEffect === 'function' ? React.useEffect : () => {};
  const useLayoutHook = typeof React.useLayoutEffect === 'function' ? React.useLayoutEffect : useEffectHook;
  const useRefHook = typeof React.useRef === 'function' ? React.useRef : (initial => ({ current: initial }));
  const useStateHook = typeof React.useState === 'function' ? React.useState : (initial => [typeof initial === 'function' ? initial() : initial, () => {}]);
  const forwardRefWrap = typeof React.forwardRef === 'function' ? React.forwardRef : (fn => props => fn(props, null));
  const cx = (...values) => values.filter(Boolean).join(' ');

  const DSH_STYLE_STORAGE_KEY = 'dsh-stardust:ui-style';
  const DSH_STYLE_EVENT = 'dsh-stardust-style';
  const DSH_DEFAULT_STYLE = 'harness';

  const DSH_FONT_STORAGE_KEY = 'dsh-stardust:ui-font';
  const DSH_FONT_EVENT = 'dsh-stardust-font';
  const DSH_DEFAULT_FONT = 'auto';

  const DSH_FONTS = Object.freeze([
    Object.freeze({ id: 'arcade', zh: '幼圆等宽', zhShort: '幼圆', en: 'YouYuan Mono', enShort: 'YouYuan' }),
    Object.freeze({ id: 'auto', zh: '跟随风格专属字（默认）', zhShort: '专属字', en: 'Match Style Font (Default)', enShort: 'Style Font' }),
    Object.freeze({ id: 'songkai', zh: '中宋+楷书', zhShort: '中宋楷', en: 'Song + Kai', enShort: 'Song+Kai' }),
    Object.freeze({ id: 'fangsong', zh: '工程仿宋', zhShort: '仿宋', en: 'Blueprint FangSong', enShort: 'FangSong' }),
    Object.freeze({ id: 'poster', zh: '重磅画报黑', zhShort: '画报黑', en: 'Poster Sans', enShort: 'Poster' }),
    Object.freeze({ id: 'retro98', zh: '千禧新宋', zhShort: '新宋98', en: 'Retro 98 SimSun', enShort: 'Retro 98' }),
    Object.freeze({ id: 'serif', zh: '思源书宋', zhShort: '书宋', en: 'Book Serif', enShort: 'Serif' }),
    Object.freeze({ id: 'modern', zh: '现代思源黑', zhShort: '思源黑', en: 'Modern Sans', enShort: 'Modern' }),
  ]);

  const DSH_STYLES = Object.freeze([
    Object.freeze({ id: 'harness', zh: '原生清透', zhShort: '原生', en: 'Native Airy', enShort: 'Native', swatch: '#4176e6', surface: '#f8fafc' }),
    Object.freeze({ id: 'cream', zh: '米白纸感', zhShort: '米白色', en: 'Warm Cream', enShort: 'Cream', swatch: '#9e5829', surface: '#faf7f0' }),
    Object.freeze({ id: 'claude', zh: 'Claude 暖书卷', zhShort: 'Claude风', en: 'Claude Warmth', enShort: 'Claude', swatch: '#c96442', surface: '#f5f4ed' }),
    Object.freeze({ id: 'pixel8bit', zh: '8-Bit 掌机', zhShort: '8-Bit', en: 'Bright 8-Bit', enShort: '8-Bit', swatch: '#2e7d5b', surface: '#f4f6e8' }),
    Object.freeze({ id: 'mint', zh: '晴空薄荷', zhShort: '薄荷', en: 'Airy Mint', enShort: 'Mint', swatch: '#0f8f6a', surface: '#f6fbf9' }),
    Object.freeze({ id: 'glass', zh: '晴昼琉璃', zhShort: '琉璃', en: 'Daylight Glass', enShort: 'Glass', swatch: '#5b5bd6', surface: '#eef1fb' }),
    Object.freeze({ id: 'eink', zh: '护眼墨水屏', zhShort: '墨水屏', en: 'E-Ink Paper', enShort: 'E-Ink', swatch: '#171716', surface: '#f2f1ec' }),
    Object.freeze({ id: 'blueprint', zh: '工程晒图', zhShort: '晒图', en: 'Blueprint', enShort: 'Blueprint', swatch: '#0d3b66', surface: '#eaf3fb' }),
    Object.freeze({ id: 'risograph', zh: '波普孔版', zhShort: '孔版', en: 'Riso Zine', enShort: 'Riso', swatch: '#ff3e7f', surface: '#faf6ee' }),
    Object.freeze({ id: 'win98', zh: '云母流光', zhShort: '云母', en: 'Mica Fluent', enShort: 'Mica', swatch: '#005fb8', surface: '#eff1f5' }),
    Object.freeze({ id: 'songhui', zh: '宋韵朱砂', zhShort: '宋韵', en: 'Song Xuan', enShort: 'Song', swatch: '#b83b2a', surface: '#f7f3e8' }),
    Object.freeze({ id: 'frutiger', zh: '晴空水晶', zhShort: '水晶', en: 'Aqua Crystal', enShort: 'Aqua', swatch: '#0ea5e9', surface: '#e4f4ff' }),
    Object.freeze({ id: 'gazette', zh: '铅字晨报', zhShort: '晨报', en: 'Gazette', enShort: 'Gazette', swatch: '#9b1c1c', surface: '#f6f3ec' }),
  ]);

  const VALID_STYLE_IDS = new Set(DSH_STYLES.map(preset => preset.id));
  const VALID_FONT_IDS = new Set(DSH_FONTS.map(preset => preset.id));

  function resolveWindow(win) {
    if (win && typeof win === 'object') return win;
    return typeof window !== 'undefined' ? window : null;
  }

  function clampNumber(value, min, max) {
    const lo = Number.isFinite(min) ? min : 0;
    const hi = Number.isFinite(max) ? Math.max(lo, max) : lo;
    const num = Number(value);
    if (!Number.isFinite(num)) return lo;
    return Math.min(hi, Math.max(lo, num));
  }

  function normalizeDshStyle(value) {
    const key = typeof value === 'string' ? value.trim() : '';
    return VALID_STYLE_IDS.has(key) ? key : DSH_DEFAULT_STYLE;
  }

  function getDshStylePreset(value) {
    const id = normalizeDshStyle(value);
    return DSH_STYLES.find(preset => preset.id === id) || DSH_STYLES[0];
  }

  function readDshStyle(win) {
    const target = resolveWindow(win);
    if (!target) return DSH_DEFAULT_STYLE;
    try {
      const raw = target.localStorage?.getItem(DSH_STYLE_STORAGE_KEY);
      return normalizeDshStyle(raw);
    } catch {
      return DSH_DEFAULT_STYLE;
    }
  }

  function normalizeDshFont(value) {
    const key = typeof value === 'string' ? value.trim() : '';
    return VALID_FONT_IDS.has(key) ? key : DSH_DEFAULT_FONT;
  }

  function getDshFontPreset(value) {
    const id = normalizeDshFont(value);
    return DSH_FONTS.find(preset => preset.id === id) || DSH_FONTS[0];
  }

  function readDshFont(win) {
    const target = resolveWindow(win);
    if (!target) return DSH_DEFAULT_FONT;
    try {
      const raw = target.localStorage?.getItem(DSH_FONT_STORAGE_KEY);
      return normalizeDshFont(raw);
    } catch {
      return DSH_DEFAULT_FONT;
    }
  }

  function syncPortaledOverlays(style, doc, font) {
    const normalized = normalizeDshStyle(style);
    const normalizedFont = normalizeDshFont(font ?? readDshFont());
    const targetDoc = doc || (typeof document !== 'undefined' ? document : null);
    if (!targetDoc) return;
    if (targetDoc.documentElement && typeof targetDoc.documentElement.setAttribute === 'function') {
      targetDoc.documentElement.setAttribute('data-dsh-font', normalizedFont);
    }
    if (typeof targetDoc.querySelectorAll !== 'function') return;
    for (const el of targetDoc.querySelectorAll('[data-dsh-portal-synced]')) {
      el.setAttribute('data-dsh-style', normalized);
      el.setAttribute('data-dsh-font', normalizedFont);
      if (!el.hasAttribute('data-window-drag-exclude')) {
        el.setAttribute('data-window-drag-exclude', '');
      }
    }
  }

  function syncPortaledFont(font, doc) {
    const normalizedFont = normalizeDshFont(font);
    const targetDoc = doc || (typeof document !== 'undefined' ? document : null);
    if (!targetDoc) return;
    if (targetDoc.documentElement && typeof targetDoc.documentElement.setAttribute === 'function') {
      targetDoc.documentElement.setAttribute('data-dsh-font', normalizedFont);
    }
    if (typeof targetDoc.querySelectorAll !== 'function') return;
    for (const el of targetDoc.querySelectorAll('[data-dsh-portal-synced], [data-dsh-style]')) {
      el.setAttribute('data-dsh-font', normalizedFont);
    }
  }

  function writeDshStyle(nextStyle, win) {
    const normalized = normalizeDshStyle(nextStyle);
    const target = resolveWindow(win);
    if (target) {
      try {
        target.localStorage?.setItem(DSH_STYLE_STORAGE_KEY, normalized);
      } catch {
        // Restricted storage: keep in-memory + custom event sync working.
      }
      syncPortaledOverlays(normalized, target.document, readDshFont(target));
      if (typeof target.dispatchEvent === 'function') {
        try {
          const CustomEventCtor = target.CustomEvent || (typeof CustomEvent === 'function' ? CustomEvent : null);
          if (CustomEventCtor) {
            target.dispatchEvent(new CustomEventCtor(DSH_STYLE_EVENT, { detail: { style: normalized } }));
          } else if (typeof Event === 'function') {
            const ev = new Event(DSH_STYLE_EVENT);
            ev.detail = { style: normalized };
            target.dispatchEvent(ev);
          }
        } catch {
          // Ignore synthetic event errors in minimal VM environments.
        }
      }
    }
    return normalized;
  }

  function writeDshFont(nextFont, win) {
    const normalized = normalizeDshFont(nextFont);
    const target = resolveWindow(win);
    if (target) {
      try {
        target.localStorage?.setItem(DSH_FONT_STORAGE_KEY, normalized);
      } catch {
        // Restricted storage: keep in-memory + custom event sync working.
      }
      syncPortaledFont(normalized, target.document);
      if (typeof target.dispatchEvent === 'function') {
        try {
          const CustomEventCtor = target.CustomEvent || (typeof CustomEvent === 'function' ? CustomEvent : null);
          if (CustomEventCtor) {
            target.dispatchEvent(new CustomEventCtor(DSH_FONT_EVENT, { detail: { font: normalized } }));
          } else if (typeof Event === 'function') {
            const ev = new Event(DSH_FONT_EVENT);
            ev.detail = { font: normalized };
            target.dispatchEvent(ev);
          }
        } catch {
          // Ignore synthetic event errors in minimal VM environments.
        }
      }
    }
    return normalized;
  }

  function subscribeDshStyle(onChange, win) {
    const target = resolveWindow(win);
    if (!target || typeof target.addEventListener !== 'function' || typeof onChange !== 'function') {
      return () => {};
    }
    const onCustom = event => {
      const next = normalizeDshStyle(event?.detail?.style ?? readDshStyle(target));
      syncPortaledOverlays(next, target.document, readDshFont(target));
      onChange(next);
    };
    const onStorage = event => {
      if (event && event.key !== null && event.key !== undefined && event.key !== DSH_STYLE_STORAGE_KEY) {
        return;
      }
      const next = normalizeDshStyle(event?.newValue ?? readDshStyle(target));
      syncPortaledOverlays(next, target.document, readDshFont(target));
      onChange(next);
    };
    target.addEventListener(DSH_STYLE_EVENT, onCustom);
    target.addEventListener('storage', onStorage);
    return () => {
      target.removeEventListener(DSH_STYLE_EVENT, onCustom);
      target.removeEventListener('storage', onStorage);
    };
  }

  function subscribeDshFont(onChange, win) {
    const target = resolveWindow(win);
    if (!target || typeof target.addEventListener !== 'function' || typeof onChange !== 'function') {
      return () => {};
    }
    const onCustom = event => {
      const next = normalizeDshFont(event?.detail?.font ?? readDshFont(target));
      syncPortaledFont(next, target.document);
      onChange(next);
    };
    const onStorage = event => {
      if (event && event.key !== null && event.key !== undefined && event.key !== DSH_FONT_STORAGE_KEY) {
        return;
      }
      const next = normalizeDshFont(event?.newValue ?? readDshFont(target));
      syncPortaledFont(next, target.document);
      onChange(next);
    };
    target.addEventListener(DSH_FONT_EVENT, onCustom);
    target.addEventListener('storage', onStorage);
    return () => {
      target.removeEventListener(DSH_FONT_EVENT, onCustom);
      target.removeEventListener('storage', onStorage);
    };
  }

  function useDshStyle(win) {
    if (typeof React.useState !== 'function') {
      return [readDshStyle(win), next => writeDshStyle(next, win)];
    }
    const [style, setStyleState] = React.useState(() => readDshStyle(win));
    if (typeof React.useEffect === 'function') {
      React.useEffect(() => {
        const current = readDshStyle(win);
        setStyleState(prev => (prev === current ? prev : current));
        syncPortaledOverlays(current, resolveWindow(win)?.document, readDshFont(win));
        return subscribeDshStyle(next => {
          setStyleState(prev => (prev === next ? prev : next));
        }, win);
      }, [win]);
    }
    const setStyle = next => {
      const resolved = typeof next === 'function' ? next(style) : next;
      const applied = writeDshStyle(resolved, win);
      setStyleState(applied);
      return applied;
    };
    return [style, setStyle];
  }

  function useDshFont(win) {
    if (typeof React.useState !== 'function') {
      return [readDshFont(win), next => writeDshFont(next, win)];
    }
    const [font, setFontState] = React.useState(() => readDshFont(win));
    if (typeof React.useEffect === 'function') {
      React.useEffect(() => {
        const current = readDshFont(win);
        setFontState(prev => (prev === current ? prev : current));
        syncPortaledFont(current, resolveWindow(win)?.document);
        return subscribeDshFont(next => {
          setFontState(prev => (prev === next ? prev : next));
        }, win);
      }, [win]);
    }
    const setFont = next => {
      const resolved = typeof next === 'function' ? next(font) : next;
      const applied = writeDshFont(resolved, win);
      setFontState(applied);
      return applied;
    };
    return [font, setFont];
  }

  function createOverlaySyncRef(style, font) {
    const normalized = normalizeDshStyle(style);
    const normalizedFont = normalizeDshFont(font ?? readDshFont());
    return node => {
      if (!node || typeof node.setAttribute !== 'function') return;
      node.setAttribute('data-dsh-style', normalized);
      node.setAttribute('data-dsh-font', normalizedFont);
      node.setAttribute('data-window-drag-exclude', '');
      node.setAttribute('data-dsh-portal-synced', 'true');
      if (typeof node.closest === 'function') {
        const overlay = node.closest('[role="dialog"], [role="alertdialog"], [role="menu"], dialog');
        if (overlay) {
          overlay.setAttribute('data-dsh-style', normalized);
          overlay.setAttribute('data-dsh-font', normalizedFont);
          overlay.setAttribute('data-window-drag-exclude', '');
          overlay.setAttribute('data-dsh-portal-synced', 'true');
        }
      }
    };
  }

  const paths = {
    book: ['M4 4h6a3 3 0 0 1 2 2v15a4 4 0 0 0-4-2H4z', 'M20 4h-6a3 3 0 0 0-2 2v15a4 4 0 0 1 4-2h4z'],
    calendar: ['M5 5h14a2 2 0 0 1 2 2v13H3V7a2 2 0 0 1 2-2Z', 'M7 3v4M17 3v4M3 10h18'],
    mail: ['M3 5h18v14H3z', 'm3 6 9 7 9-7'],
    inbox: ['M4 13 6 5h12l2 8v6H4z', 'M4 13h5l1 3h4l1-3h5'],
    send: ['m22 2-7 20-4-9-9-4Z', 'M22 2 11 13'],
    rss: ['M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16', 'M4 19h.01'],
    slides: ['M3 4h18v13H3z', 'M12 17v4M8 21h8'],
    shield: ['m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6z', 'm8 12 3 3 5-6'],
    layers: ['M5 3h16v16H5z', 'M2 7v15h15'],
    play: ['m8 5 11 7-11 7Z'],
    video: ['M3 5h12v14H3z', 'm15 10 6-4v12l-6-4'],
    search: ['M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z', 'm16 16 5 5'],
    plus: ['M12 5v14M5 12h14'],
    refresh: ['M20 7a9 9 0 1 0 1 8', 'M20 2v5h-5'],
    settings: ['m9 3-.7 2.4-2 .9L4 5.8 2.5 8.4l1.7 1.8v2.3L2.5 14 4 17l2.5-.4 1.9 1L9 20h3l.8-2.4 2-1 2.5.4 1.5-2.7-1.7-1.9v-2.2l1.7-1.8-1.5-2.6-2.5.4-2-1L12 3Z', 'M14 11.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z'],
    close: ['m6 6 12 12M18 6 6 18'],
    left: ['m14 5-7 7 7 7'],
    right: ['m10 5 7 7-7 7'],
    up: ['m5 15 7-7 7 7'],
    down: ['m5 9 7 7 7-7'],
    filter: ['M4 5h16M7 12h10M10 19h4'],
    download: ['M12 3v12m-5-5 5 5 5-5', 'M4 16v5h16v-5'],
    upload: ['M12 16V4m-5 5 5-5 5 5', 'M4 16v5h16v-5'],
    copy: ['M8 8h13v13H8z', 'M16 8V3H3v13h5'],
    external: ['M14 3h7v7m0-7L10 14', 'M10 3H3v18h18v-7'],
    file: ['M4 3h10l6 6v12H4z', 'M14 3v6h6M8 13h8M8 17h6'],
    folder: ['M3 5h7l2 3h9v12H3z'],
    edit: ['m15 4 5 5-10 10-6 1 1-6Z', 'm13 6 5 5'],
    trash: ['M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7'],
    more: ['M5 12h.01M12 12h.01M19 12h.01'],
    info: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 11v6M12 7h.01'],
    check: ['m5 12 4 4L19 6'],
    quote: ['M4 12h6v7H3v-7c0-4 2-6 5-7M15 12h6v7h-7v-7c0-4 2-6 5-7'],
    star: ['m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z'],
    reply: ['m9 5-7 7 7 7v-5h6c3 0 5 2 6 5 0-8-4-11-12-11Z'],
    link: ['m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0', 'm14 8 2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0'],
    lock: ['M5 10h14v11H5z', 'M8 10V7a4 4 0 0 1 8 0v3M12 14v3'],
    clip: ['m8 13 6-6a2.5 2.5 0 0 1 3.5 3.5l-7 7a4 4 0 0 1-5.7-5.7l8-8a5 5 0 0 1 7.1 7.1l-8 8'],
    clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 6v6l4 2'],
    image: ['M3 4h18v16H3z', 'm3 17 6-6 5 5 2-2 5 5M16 8h.01'],
    palette: ['M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h4a5 5 0 0 0 5-5c0-2.2-4-4-9-4Z', 'M7.5 10.5h.01M10.5 7.5h.01M14.5 7.5h.01'],
    sparkles: ['m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8Z', 'M19 15v4M17 17h4'],
    grip: ['M9 6h.01M9 12h.01M9 18h.01M15 6h.01M15 12h.01M15 18h.01'],
    bookmark: ['M6 4h12v17l-6-4-6 4Z'],
  };

  function Icon({ name = 'file', size = 16, ...props }) {
    return h('svg', {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.7,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
      focusable: 'false',
      'data-dsh-icon': name,
      ...props,
    }, (paths[name] || paths.file).map((d, index) => h('path', { key: index, d })));
  }

  function useSlidingTabIndicator(arg1, arg2, arg3) {
    const isExplicitReact = Boolean(arg1 && typeof arg1 === 'object' && typeof arg1.createElement === 'function');
    const activeValue = isExplicitReact ? arg2 : arg1;
    const options = (isExplicitReact ? arg3 : arg2) || {};
    const tablistRef = useRefHook(null);
    const [metrics, setMetrics] = useStateHook({ x: 0, width: 0, ready: false });

    const syncIndicator = () => {
      const list = tablistRef.current;
      if (!list || typeof list.querySelector !== 'function') return;
      const activeTab = list.querySelector('[role="tab"][aria-selected="true"]');
      if (!activeTab) {
        list.setAttribute?.('data-indicator-ready', 'false');
        setMetrics(prev => (prev.ready ? { x: 0, width: 0, ready: false } : prev));
        return;
      }
      let x = typeof activeTab.offsetLeft === 'number' ? activeTab.offsetLeft : 0;
      let width = typeof activeTab.offsetWidth === 'number' ? activeTab.offsetWidth : 0;
      if (!width && typeof activeTab.getBoundingClientRect === 'function' && typeof list.getBoundingClientRect === 'function') {
        const tabRect = activeTab.getBoundingClientRect();
        const listRect = list.getBoundingClientRect();
        if (tabRect && listRect && tabRect.width > 0) {
          width = tabRect.width;
          x = tabRect.left - listRect.left + (list.scrollLeft || 0);
        }
      }
      const ready = width > 0;
      if (list.style && typeof list.style.setProperty === 'function') {
        list.style.setProperty('--dsh-tab-x', Math.round(x) + 'px');
        list.style.setProperty('--dsh-tab-w', Math.round(width) + 'px');
      }
      list.setAttribute?.('data-indicator-ready', ready ? 'true' : 'false');
      setMetrics(prev => (
        prev.x === Math.round(x) && prev.width === Math.round(width) && prev.ready === ready
          ? prev
          : { x: Math.round(x), width: Math.round(width), ready }
      ));
    };

    const deps = Array.isArray(options?.deps) ? [activeValue, ...options.deps] : [activeValue];
    useLayoutHook(() => {
      syncIndicator();
      const list = tablistRef.current;
      const win = resolveWindow(options?.win);
      let ro = null;
      if (list && typeof win?.ResizeObserver === 'function') {
        try {
          ro = new win.ResizeObserver(() => syncIndicator());
          ro.observe(list);
        } catch {
          ro = null;
        }
      }
      if (win && typeof win.addEventListener === 'function') {
        win.addEventListener('resize', syncIndicator);
      }
      return () => {
        ro?.disconnect?.();
        if (win && typeof win.removeEventListener === 'function') {
          win.removeEventListener('resize', syncIndicator);
        }
      };
    }, deps);

    const indicatorStyle = {
      '--dsh-tab-x': metrics.x + 'px',
      '--dsh-tab-w': metrics.width + 'px',
    };

    return {
      tablistRef,
      ready: metrics.ready,
      indicatorStyle,
      tablistProps: {
        ref: tablistRef,
        'data-dsh-tablist': '',
        'data-indicator-ready': metrics.ready ? 'true' : 'false',
      },
      indicatorProps: {
        className: 'dsh-tab-indicator',
        'aria-hidden': 'true',
        style: indicatorStyle,
      },
      syncIndicator,
    };
  }

  function useResizableSplit(arg1, arg2) {
    const isExplicitReact = Boolean(arg1 && typeof arg1 === 'object' && typeof arg1.createElement === 'function');
    const opts = (isExplicitReact ? arg2 : arg1) || {};
    const { key, initial = 320, min = 220, max = 560, orientation = 'vertical', reverse = false, win } = opts;
    const clampedInitial = clampNumber(initial, min, max);

    const readStored = () => {
      const target = resolveWindow(win);
      if (!key || !target) return clampedInitial;
      try {
        const raw = target.localStorage?.getItem(key);
        if (raw == null || raw === '') return clampedInitial;
        const parsed = Number(raw);
        return Number.isFinite(parsed) ? clampNumber(parsed, min, max) : clampedInitial;
      } catch {
        return clampedInitial;
      }
    };

    const writeStored = nextSize => {
      const clamped = Math.round(clampNumber(nextSize, min, max));
      const target = resolveWindow(win);
      if (key && target) {
        try {
          target.localStorage?.setItem(key, String(clamped));
        } catch {
          // Ignore restricted storage errors.
        }
      }
      return clamped;
    };

    const [size, setSizeState] = useStateHook(() => readStored());
    const [isDragging, setIsDragging] = useStateHook(false);

    const setSize = next => {
      const resolved = typeof next === 'function' ? next(size) : next;
      const applied = writeStored(resolved);
      setSizeState(applied);
      return applied;
    };

    const reset = () => {
      const applied = writeStored(clampedInitial);
      setSizeState(applied);
      return applied;
    };

    return {
      size,
      width: size,
      setSize,
      reset,
      isDragging,
      setIsDragging,
      paneStyle: { '--dsh-split-size': size + 'px' },
      resizerProps: {
        value: size,
        initial: clampedInitial,
        min,
        max,
        orientation,
        reverse,
        onChange: setSize,
        onReset: reset,
        onDraggingChange: setIsDragging,
      },
    };
  }

  function SplitResizer({
    value = 320,
    initial,
    min = 220,
    max = 560,
    orientation = 'vertical',
    reverse = false,
    step = 16,
    label = 'Resize pane',
    onChange,
    onReset,
    onDraggingChange,
    className,
    style,
    ...rest
  } = {}) {
    const dragRef = useRefHook(null);
    const [dragging, setDragging] = useStateHook(false);
    const isHorizontal = orientation === 'horizontal';
    const clampedValue = Math.round(clampNumber(value, min, max));

    const setDragActive = active => {
      setDragging(active);
      onDraggingChange?.(active);
    };

    const cleanupWindowListeners = () => {
      const drag = dragRef.current;
      if (drag?.cleanup) drag.cleanup();
      dragRef.current = null;
    };

    useEffectHook(() => cleanupWindowListeners, []);

    const updateFromClientPos = (clientX, clientY) => {
      const drag = dragRef.current;
      if (!drag) return;
      const rawDelta = isHorizontal ? (clientY - drag.startY) : (clientX - drag.startX);
      const delta = reverse ? -rawDelta : rawDelta;
      const next = Math.round(clampNumber(drag.startValue + delta, min, max));
      onChange?.(next);
    };

    const handlePointerDown = event => {
      if (event?.button !== undefined && event.button !== 0) return;
      event?.preventDefault?.();
      const targetEl = event?.currentTarget;
      const pointerId = event?.pointerId;
      const startX = Number(event?.clientX ?? 0);
      const startY = Number(event?.clientY ?? 0);

      cleanupWindowListeners();

      let captured = false;
      if (targetEl && typeof targetEl.setPointerCapture === 'function' && pointerId !== undefined) {
        try {
          targetEl.setPointerCapture(pointerId);
          captured = true;
        } catch {
          captured = false;
        }
      }

      const win = resolveWindow();
      let cleanup = null;
      if (!captured && win && typeof win.addEventListener === 'function') {
        const onWinMove = moveEvent => updateFromClientPos(Number(moveEvent.clientX ?? 0), Number(moveEvent.clientY ?? 0));
        const onWinUp = () => {
          cleanupWindowListeners();
          setDragActive(false);
        };
        win.addEventListener('pointermove', onWinMove);
        win.addEventListener('mousemove', onWinMove);
        win.addEventListener('pointerup', onWinUp);
        win.addEventListener('mouseup', onWinUp);
        win.addEventListener('pointercancel', onWinUp);
        cleanup = () => {
          win.removeEventListener('pointermove', onWinMove);
          win.removeEventListener('mousemove', onWinMove);
          win.removeEventListener('pointerup', onWinUp);
          win.removeEventListener('mouseup', onWinUp);
          win.removeEventListener('pointercancel', onWinUp);
        };
      }

      dragRef.current = { startX, startY, startValue: clampedValue, pointerId, captured, cleanup };
      setDragActive(true);
    };

    const handlePointerMove = event => {
      if (!dragRef.current) return;
      updateFromClientPos(Number(event?.clientX ?? 0), Number(event?.clientY ?? 0));
    };

    const handlePointerEnd = event => {
      const drag = dragRef.current;
      if (!drag) return;
      if (drag.captured && event?.currentTarget && typeof event.currentTarget.releasePointerCapture === 'function' && drag.pointerId !== undefined) {
        try {
          event.currentTarget.releasePointerCapture(drag.pointerId);
        } catch {
          // Ignore release errors when pointer already detached.
        }
      }
      cleanupWindowListeners();
      setDragActive(false);
    };

    const handleKeyDown = event => {
      const key = event?.key;
      const deltaStep = event?.shiftKey ? step * 2 : step;
      const dir = reverse ? -1 : 1;
      let next = null;
      if ((!isHorizontal && key === 'ArrowLeft') || (isHorizontal && key === 'ArrowUp')) {
        next = clampNumber(clampedValue - deltaStep * dir, min, max);
      } else if ((!isHorizontal && key === 'ArrowRight') || (isHorizontal && key === 'ArrowDown')) {
        next = clampNumber(clampedValue + deltaStep * dir, min, max);
      } else if (key === 'Home') {
        next = min;
      } else if (key === 'End') {
        next = max;
      }
      if (next !== null) {
        event?.preventDefault?.();
        onChange?.(Math.round(next));
      }
    };

    const handleDoubleClick = () => {
      if (typeof onReset === 'function') {
        onReset();
      } else if (initial !== undefined) {
        onChange?.(Math.round(clampNumber(initial, min, max)));
      }
    };

    return h('div', {
      ...rest,
      role: 'separator',
      tabIndex: 0,
      'aria-orientation': orientation,
      'aria-label': label,
      'aria-valuemin': min,
      'aria-valuemax': max,
      'aria-valuenow': clampedValue,
      'data-dsh-resizer': '',
      'data-dragging': dragging ? 'true' : 'false',
      'data-window-drag-exclude': '',
      className: cx('dsh-split-resizer', className),
      style,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
      onLostPointerCapture: handlePointerEnd,
      onKeyDown: handleKeyDown,
      onDoubleClick: handleDoubleClick,
    });
  }

  function Skeleton({
    variant = 'text',
    lines = 3,
    width,
    height,
    radius,
    animated = true,
    label,
    className,
    style,
    ...rest
  } = {}) {
    const a11yProps = label
      ? { role: 'status', 'aria-busy': 'true', 'aria-label': label }
      : { 'aria-hidden': 'true' };

    const baseBar = (barWidth, barHeight, key) =>
      h('span', {
        key,
        className: 'dsh-skeleton',
        'data-dsh-skeleton': variant,
        'data-animated': animated ? 'true' : 'false',
        style: {
          width: barWidth ?? width,
          height: barHeight ?? height,
          borderRadius: radius,
        },
      });

    if (variant === 'circle') {
      return h('span', {
        ...a11yProps,
        ...rest,
        className: cx('dsh-skeleton', 'dsh-skeleton-circle', className),
        'data-dsh-skeleton': 'circle',
        'data-animated': animated ? 'true' : 'false',
        style: { width, height, ...style },
      });
    }

    if (variant === 'rect') {
      return h('span', {
        ...a11yProps,
        ...rest,
        className: cx('dsh-skeleton', className),
        'data-dsh-skeleton': 'rect',
        'data-animated': animated ? 'true' : 'false',
        style: { width, height: height ?? '80px', borderRadius: radius, ...style },
      });
    }

    if (variant === 'row') {
      return h('div', {
        ...a11yProps,
        ...rest,
        className: cx('dsh-skeleton-row', className),
        style,
      },
      h('span', {
        className: 'dsh-skeleton dsh-skeleton-circle',
        'data-dsh-skeleton': 'circle',
        'data-animated': animated ? 'true' : 'false',
      }),
      h('div', { className: 'dsh-skeleton-group' },
        baseBar('58%', '12px', 'r1'),
        baseBar('84%', '10px', 'r2')));
    }

    if (variant === 'card') {
      return h('div', {
        ...a11yProps,
        ...rest,
        className: cx('dsh-skeleton-card', className),
        style,
      },
      baseBar('46%', '14px', 'c1'),
      baseBar('100%', '11px', 'c2'),
      baseBar('74%', '11px', 'c3'));
    }

    const count = Math.max(1, Math.round(Number(lines) || 1));
    if (count === 1) {
      return h('span', {
        ...a11yProps,
        ...rest,
        className: cx('dsh-skeleton', className),
        'data-dsh-skeleton': 'text',
        'data-animated': animated ? 'true' : 'false',
        style: { width, height, borderRadius: radius, ...style },
      });
    }

    const bars = [];
    for (let i = 0; i < count; i += 1) {
      const isLast = i === count - 1;
      bars.push(baseBar(isLast ? '68%' : '100%', height, 'l-' + i));
    }
    return h('div', {
      ...a11yProps,
      ...rest,
      className: cx('dsh-skeleton-group', className),
      style,
    }, bars);
  }

  const primitivesByHost = new Map();

  function resolveHostPrimitives(customRequire = requireFn) {
    let host = null;
    if (typeof customRequire === 'function') {
      try {
        host = customRequire('@deepseek-ai/dsh-client-ui-primitives') || null;
      } catch {
        host = null;
      }
    }

    // Keep component types stable while still discovering host changes on render.
    const cached = primitivesByHost.get(host);
    if (cached) return cached;

    const FallbackButton = forwardRefWrap(function FallbackButton({ variant = 'ghost', size = 'md', icon, className, children, type = 'button', ...rest }, ref) {
      return h('button', {
        ...(ref ? { ref } : {}),
        type,
        className: cx('dsh-btn', 'dsh-btn-' + variant, 'dsh-btn-' + size, className),
        ...rest,
      }, icon != null ? h('span', { className: 'dsh-fallback-btn-icon' }, icon) : null, children);
    });

    const FallbackInput = forwardRefWrap(function FallbackInput({ icon, className, ...rest }, ref) {
      return h('span', { className: cx('dsh-fallback-input-wrap', className) },
        icon != null ? h('span', { className: 'dsh-fallback-input-icon' }, icon) : null,
        h('input', ref ? { ...rest, ref } : rest));
    });

    function FallbackCheckbox({ checked = false, onChange, label, disabled = false, title, className, ...rest }) {
      return h('label', { className, title },
        h('input', {
          type: 'checkbox',
          checked: Boolean(checked),
          disabled,
          onChange: event => onChange?.(Boolean(event?.target?.checked)),
          ...rest,
        }),
        h('span', null, label));
    }

    function FallbackSwitch({ checked = false, onChange, label, disabled = false, title, className }) {
      return h('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': Boolean(checked),
        'aria-label': label,
        title,
        disabled,
        className,
        onClick: () => onChange?.(!checked),
      }, h('span', null));
    }

    function FallbackSegmentedControl({ id, value, options = [], onChange, label, disabled = false, className }) {
      return h('div', { role: 'tablist', 'aria-label': label, className },
        options.map(opt => {
          const selected = opt.value === value;
          return h('button', {
            key: opt.value,
            id: id ? id + '-' + opt.value : undefined,
            type: 'button',
            role: 'tab',
            'aria-selected': selected,
            tabIndex: selected ? 0 : -1,
            disabled: disabled || Boolean(opt.disabled),
            onClick: () => {
              if (!disabled && !opt.disabled && opt.value !== value) onChange?.(opt.value);
            },
          }, opt.label);
        }));
    }

    function renderPortalSyncNode(styleValue, fontValue) {
      const syncStyle = normalizeDshStyle(styleValue ?? readDshStyle());
      const syncFont = normalizeDshFont(fontValue ?? readDshFont());
      return h('span', {
        key: '__dsh_portal_sync__',
        ref: createOverlaySyncRef(syncStyle, syncFont),
        hidden: true,
        'aria-hidden': 'true',
        'data-dsh-style': syncStyle,
        'data-dsh-font': syncFont,
      });
    }

    function FallbackMenu({ open = false, anchor, items = [], children, selectedId, onSelect, onClose, footer, className, listClassName, dshStyle, dshFont }) {
      const style = normalizeDshStyle(dshStyle ?? readDshStyle());
      const font = normalizeDshFont(dshFont ?? readDshFont());
      return h('div', { className: cx('dsh-style-fallback-wrap', className) },
        anchor,
        open
          ? h('div', {
              role: 'menu',
              'data-dsh-style': style,
              'data-dsh-font': font,
              'data-window-drag-exclude': '',
              'data-dsh-portal-synced': 'true',
              className: cx('dsh-style-fallback-menu', listClassName),
              onKeyDown: event => {
                if (event?.key === 'Escape') {
                  event.stopPropagation?.();
                  onClose?.();
                }
              },
            },
            items.map(item => {
              const stylePreset = VALID_STYLE_IDS.has(item.id) ? getDshStylePreset(item.id) : null;
              return h('button', {
                key: item.id,
                type: 'button',
                role: 'menuitemradio',
                'aria-checked': item.id === selectedId,
                disabled: Boolean(item.disabled),
                className: 'dsh-style-fallback-item',
                onClick: () => {
                  if (!item.disabled) {
                    onSelect?.(item.id);
                    onClose?.();
                  }
                },
              },
              h('span', { className: 'dsh-style-fallback-item-leading' },
                stylePreset ? h('span', { className: 'dsh-style-swatch', 'aria-hidden': 'true', style: { '--dsh-swatch-color': stylePreset.swatch } }) : null,
                h('span', null, item.label)),
              item.id === selectedId ? h('span', { 'aria-hidden': 'true' }, '✓') : null);
            }),
            children,
            footer)
          : null);
    }

    function FallbackModal({ open = true, onClose, title, closeLabel = 'Close', children, footer, className, contentClassName, onKeyDownCapture, headless = false, dshStyle, dshFont }) {
      if (!open) return null;
      const style = normalizeDshStyle(dshStyle ?? readDshStyle());
      const font = normalizeDshFont(dshFont ?? readDshFont());
      return h('div', {
        className: 'dsh-fallback-modal-root',
        role: 'presentation',
        'data-dsh-style': style,
        'data-dsh-font': font,
        'data-window-drag-exclude': '',
        'data-dsh-portal-synced': 'true',
        onKeyDownCapture,
        // Let nested menus/editors consume Escape before the enclosing dialog.
        onKeyDown: event => {
          if (!event?.defaultPrevented && event?.key === 'Escape') {
            event.stopPropagation?.();
            onClose?.();
          }
        },
      },
      h('div', { className: 'dsh-fallback-modal-mask', 'aria-hidden': 'true', onClick: onClose }),
      h('div', {
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': title,
        tabIndex: -1,
        'data-dsh-style': style,
        'data-dsh-font': font,
        'data-window-drag-exclude': '',
        'data-dsh-portal-synced': 'true',
        className: cx('dsh-fallback-modal-dialog', className),
      }, headless
        ? children
        : h(React.Fragment || 'div', null,
            h('header', null, h('h2', null, title), h('button', { type: 'button', 'aria-label': closeLabel, onClick: onClose }, '×')),
            h('div', { className: contentClassName }, children),
            footer ? h('footer', null, footer) : null)));
    }

    const WrappedMenu = host?.Menu
      ? function HostMenuWithStyle({ dshStyle, dshFont, children, ...menuProps }) {
          if (!menuProps.open) {
            return children !== undefined ? h(host.Menu, menuProps, children) : h(host.Menu, menuProps);
          }
          const syncNode = renderPortalSyncNode(dshStyle, dshFont);
          return children !== undefined && children !== null
            ? h(host.Menu, menuProps, children, syncNode)
            : h(host.Menu, menuProps, syncNode);
        }
      : FallbackMenu;

    const WrappedModal = host?.Modal
      ? function HostModalWithStyle({ dshStyle, dshFont, children, ...modalProps }) {
          if (!modalProps.open) {
            return children !== undefined ? h(host.Modal, modalProps, children) : h(host.Modal, modalProps);
          }
          const syncNode = renderPortalSyncNode(dshStyle, dshFont);
          return children !== undefined && children !== null
            ? h(host.Modal, modalProps, children, syncNode)
            : h(host.Modal, modalProps, syncNode);
        }
      : FallbackModal;

    const resolved = {
      ...(host || {}),
      isFallback: !host,
      Button: host?.Button || FallbackButton,
      Input: host?.Input || FallbackInput,
      Checkbox: host?.Checkbox || FallbackCheckbox,
      Switch: host?.Switch || FallbackSwitch,
      SegmentedControl: host?.SegmentedControl || FallbackSegmentedControl,
      Menu: WrappedMenu,
      Modal: WrappedModal,
    };
    primitivesByHost.set(host, resolved);
    return resolved;
  }

  const Button = forwardRefWrap(function Button({ children, icon, iconSize = 15, variant = 'outline', size = 'sm', className, ...props }, ref) {
    const P = resolveHostPrimitives();
    const hostVariant = variant === 'danger' ? 'ghost' : (variant || 'outline');
    const iconEl = typeof icon === 'string' ? h(Icon, { name: icon, size: iconSize }) : icon;
    return h(P.Button, {
      ...(ref ? { ref } : {}),
      variant: hostVariant,
      size,
      ...props,
      'data-variant': variant || 'outline',
      className: cx('w-button', variant && 'w-' + variant, className),
      icon: iconEl,
    }, children);
  });

  function IconButton({ label, icon, variant = 'ghost', className, ...props }) {
    return h(Button, { ...props, icon, variant, className: cx('w-icon-button', className), 'aria-label': label, title: label });
  }

  const Input = forwardRefWrap(function Input({ icon, className, inputRef, ...props }, ref) {
    const P = resolveHostPrimitives();
    const iconEl = typeof icon === 'string' ? h(Icon, { name: icon, size: 16 }) : icon;
    const targetRef = inputRef || ref;
    return h(P.Input, {
      ...props,
      ...(targetRef ? { ref: targetRef } : {}),
      icon: iconEl,
      className: cx('w-input', className),
    });
  });

  function Checkbox({ checked = false, onChange, label, hiddenLabel = false, disabled = false, title, className, ...props }) {
    const P = resolveHostPrimitives();
    return h(P.Checkbox, {
      ...props,
      checked: Boolean(checked),
      disabled,
      title,
      label,
      className: cx('w-checkbox', hiddenLabel && 'w-checkbox-icon', className),
      onChange: value => {
        const next = typeof value === 'boolean' ? value : Boolean(value?.target?.checked);
        onChange?.(next);
      },
    });
  }

  function ChoiceMenu({ label, id, value, items = [], onChange, disabled, children, className, align = 'start' }) {
    const [open, setOpen] = useStateHook(false);
    const [style] = useDshStyle();
    const [font] = useDshFont();
    const P = resolveHostPrimitives();
    const selected = items.find(item => item.id === value);
    return h(P.Menu, {
      open: Boolean(open && !disabled),
      selectedId: value,
      dshStyle: style,
      dshFont: font,
      items,
      align,
      portal: !P.isFallback,
      autoFocus: true,
      minWidthFromAnchor: true,
      className: cx('w-menu', className),
      onClose: () => setOpen(false),
      onSelect: next => {
        setOpen(false);
        if (next !== value) onChange?.(next);
      },
      anchor: h(Button, {
        id,
        variant: 'outline',
        className: 'w-menu-button',
        disabled: Boolean(disabled || items.length === 0),
        'aria-label': label,
        'aria-haspopup': 'menu',
        'aria-expanded': Boolean(open && !disabled),
        onClick: () => setOpen(prev => !prev),
        onKeyDown: event => {
          if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            event.preventDefault?.();
            setOpen(true);
          }
        },
      }, h('span', { className: 'w-menu-value' }, children ?? selected?.label ?? label), h(Icon, { name: 'down', size: 14 })),
    });
  }

  function FontSwitcher({ font: controlledFont, style: controlledStyle, onChange, lang = 'zh', id = 'dsh-font-switcher', compact = true, disabled = false, align = 'end', className, open: controlledOpen, onOpenChange } = {}) {
    const [syncedFont, setSyncedFont] = useDshFont();
    const [syncedStyle] = useDshStyle();
    const activeFont = normalizeDshFont(controlledFont ?? syncedFont);
    const activeStyle = normalizeDshStyle(controlledStyle ?? syncedStyle);
    const [internalOpen, setInternalOpen] = useStateHook(false);
    const open = controlledOpen !== undefined ? Boolean(controlledOpen) : internalOpen;
    const setOpen = next => {
      const resolved = typeof next === 'function' ? next(open) : Boolean(next);
      if (controlledOpen === undefined) setInternalOpen(resolved);
      onOpenChange?.(resolved);
    };
    const isZh = String(lang || '').toLowerCase().startsWith('zh');
    const preset = getDshFontPreset(activeFont);
    const P = resolveHostPrimitives();
    const triggerLabel = isZh ? '字体搭配：' + preset.zh : 'Font pairing: ' + preset.en;
    const visibleText = compact ? (isZh ? preset.zhShort : preset.enShort) : (isZh ? preset.zh : preset.en);
    const items = DSH_FONTS.map(option => ({
      id: option.id,
      label: isZh ? option.zh + ' (' + option.enShort + ')' : option.en,
    }));
    const selectFont = nextId => {
      const applied = writeDshFont(nextId);
      setSyncedFont(applied);
      onChange?.(applied);
      setOpen(false);
    };
    return h(P.Menu, {
      open: Boolean(open && !disabled),
      selectedId: activeFont,
      dshStyle: activeStyle,
      dshFont: activeFont,
      items,
      align,
      portal: !P.isFallback,
      autoFocus: true,
      minWidthFromAnchor: true,
      className,
      onClose: () => setOpen(false),
      onSelect: selectFont,
      anchor: h(P.Button, {
        id,
        variant: 'outline',
        size: 'sm',
        disabled,
        className: 'dsh-font-trigger',
        'aria-label': triggerLabel,
        'aria-haspopup': 'menu',
        'aria-expanded': Boolean(open && !disabled),
        title: triggerLabel,
        onClick: () => setOpen(prev => !prev),
        onKeyDown: event => {
          if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            event.preventDefault?.();
            setOpen(true);
          }
        },
      },
      h('span', { className: 'dsh-font-glyph', 'aria-hidden': 'true' }, isZh ? '字' : 'Aa'),
      h('span', { className: 'dsh-font-label' }, visibleText),
      h(Icon, { name: 'down', size: 13 })),
    });
  }

  function StyleSwitcher({ style: controlledStyle, font: controlledFont, onChange, onFontChange, showFontSwitcher = true, lang = 'zh', id = 'dsh-style-switcher', compact = true, disabled = false, align = 'end', className } = {}) {
    const [syncedStyle, setSyncedStyle] = useDshStyle();
    const [syncedFont] = useDshFont();
    const activeStyle = normalizeDshStyle(controlledStyle ?? syncedStyle);
    const activeFont = normalizeDshFont(controlledFont ?? syncedFont);
    const [open, setOpen] = useStateHook(false);
    const [fontOpen, setFontOpen] = useStateHook(false);
    const isZh = String(lang || '').toLowerCase().startsWith('zh');
    const preset = getDshStylePreset(activeStyle);
    const P = resolveHostPrimitives();
    const triggerLabel = isZh ? '界面风格：' + preset.zh : 'UI style: ' + preset.en;
    const visibleText = compact ? (isZh ? preset.zhShort : preset.enShort) : (isZh ? preset.zh : preset.en);
    const items = DSH_STYLES.map(option => ({
      id: option.id,
      label: isZh ? option.zh + ' (' + option.enShort + ')' : option.en,
    }));
    const selectStyle = nextId => {
      const applied = writeDshStyle(nextId);
      setSyncedStyle(applied);
      onChange?.(applied);
      setOpen(false);
    };
    return h('div', {
      className: cx('dsh-style-switcher', className),
      'data-window-drag-exclude': '',
    }, h(P.Menu, {
      open: Boolean(open && !disabled),
      selectedId: activeStyle,
      dshStyle: activeStyle,
      dshFont: activeFont,
      items,
      align,
      portal: !P.isFallback,
      autoFocus: true,
      minWidthFromAnchor: true,
      onClose: () => setOpen(false),
      onSelect: selectStyle,
      anchor: h(P.Button, {
        id,
        variant: 'outline',
        size: 'sm',
        disabled,
        className: 'dsh-style-trigger',
        'aria-label': triggerLabel,
        'aria-haspopup': 'menu',
        'aria-expanded': Boolean(open && !disabled),
        title: triggerLabel,
        onClick: () => {
          setFontOpen(false);
          setOpen(prev => !prev);
        },
        onKeyDown: event => {
          if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            event.preventDefault?.();
            setFontOpen(false);
            setOpen(true);
          }
        },
      },
      h('span', { className: 'dsh-style-swatch', 'aria-hidden': 'true', style: { '--dsh-swatch-color': preset.swatch } }),
      h('span', { className: 'dsh-style-label' }, visibleText),
      h(Icon, { name: 'down', size: 14 })),
    }),
    showFontSwitcher
      ? h(FontSwitcher, {
          id: id + '-font',
          font: controlledFont,
          style: activeStyle,
          onChange: onFontChange,
          lang,
          compact: true,
          disabled,
          align,
          open: Boolean(fontOpen && !disabled),
          onOpenChange: next => {
            if (next) setOpen(false);
            setFontOpen(next);
          },
        })
      : null);
  }

  const tourSessionDone = new Set();

  function readTourDone(storageKey, win) {
    const key = String(storageKey || 'dsh-workbench.tour.v1');
    if (tourSessionDone.has(key)) return true;
    const target = resolveWindow(win);
    if (!target) return false;
    try {
      return target.localStorage?.getItem(key) === 'done';
    } catch {
      return false;
    }
  }

  function writeTourDone(storageKey, win) {
    const key = String(storageKey || 'dsh-workbench.tour.v1');
    tourSessionDone.add(key);
    const target = resolveWindow(win);
    if (!target) return;
    try {
      target.localStorage?.setItem(key, 'done');
    } catch {
      // Restricted storage: in-memory tourSessionDone keeps tour dismissed for the session.
    }
  }

  function hasOpenModalDialog(pageNode) {
    const doc = pageNode?.ownerDocument || resolveWindow()?.document || (typeof document !== 'undefined' ? document : null);
    if (!doc || typeof doc.querySelectorAll !== 'function') return false;
    const dialogs = doc.querySelectorAll('[role="dialog"]:not([data-tour-card])');
    for (const el of dialogs) {
      if (pageNode && el !== pageNode && typeof el.contains === 'function' && el.contains(pageNode)) continue;
      return true;
    }
    return false;
  }

  function computeTourLayout(target, preferredSide, cardEl) {
    const win = resolveWindow();
    const vw = (win && win.innerWidth) || 1280;
    const vh = (win && win.innerHeight) || 800;
    const cw = cardEl?.offsetWidth || 320;
    const ch = cardEl?.offsetHeight || 196;
    const pad = 5;
    const gap = 12;
    const raw = target?.getBoundingClientRect?.();
    if (!target) {
      return {
        spotlight: null,
        side: 'center',
        left: Math.max(12, Math.round((vw - cw) / 2)),
        top: Math.max(12, Math.round((vh - ch) / 2)),
        arrowX: 28,
        arrowY: 24,
      };
    }
    const hasBox = Boolean(raw && (raw.width > 0 || raw.height > 0));
    const rect = hasBox ? raw : { left: 120, top: 72, width: 140, height: 32 };
    const spotlight = {
      left: Math.round(rect.left - pad),
      top: Math.round(rect.top - pad),
      width: Math.round(rect.width + pad * 2),
      height: Math.round(rect.height + pad * 2),
    };
    const spaceBottom = vh - spotlight.top - spotlight.height;
    const spaceTop = spotlight.top;
    const spaceRight = vw - spotlight.left - spotlight.width;
    const spaceLeft = spotlight.left;
    let side = preferredSide || 'bottom';
    if (side === 'right' && spaceRight < cw + gap + 12) {
      side = spaceBottom >= ch + gap + 12 ? 'bottom' : spaceLeft >= cw + gap + 12 ? 'left' : 'top';
    } else if (side === 'left' && spaceLeft < cw + gap + 12) {
      side = spaceRight >= cw + gap + 12 ? 'right' : 'bottom';
    } else if (side === 'bottom' && spaceBottom < ch + gap + 12 && spaceTop > spaceBottom) {
      side = 'top';
    } else if (side === 'top' && spaceTop < ch + gap + 12 && spaceBottom > spaceTop) {
      side = 'bottom';
    }
    let left = spotlight.left;
    let top = spotlight.top + spotlight.height + gap;
    if (side === 'top') top = spotlight.top - ch - gap;
    else if (side === 'right') { left = spotlight.left + spotlight.width + gap; top = spotlight.top; }
    else if (side === 'left') { left = spotlight.left - cw - gap; top = spotlight.top; }
    left = Math.round(Math.max(12, Math.min(vw - cw - 12, left)));
    top = Math.round(Math.max(12, Math.min(vh - ch - 12, top)));
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return {
      spotlight,
      side,
      left,
      top,
      arrowX: Math.round(Math.max(18, Math.min(cw - 18, centerX - left))),
      arrowY: Math.round(Math.max(18, Math.min(ch - 18, centerY - top))),
    };
  }

  function CoachmarkTour({ rootRef, steps = [], step = 0, manual = false, style = 'harness', font, lang = 'zh', layout: rawLayout, setLayout, onStep, onClose, onCopyPrompt }) {
    const layerRef = useRefHook(null);
    const cardRef = useRefHook(null);
    const nextBtnRef = useRefHook(null);
    const [copied, setCopied] = useStateHook(false);
    const titleId = useIdHook() + '-tour-title';
    const isEn = String(lang || '').toLowerCase().startsWith('en');
    const l = (zh, en) => (isEn ? en : zh);
    const safeIndex = Math.max(0, Math.min(steps.length - 1, step));
    const current = steps[safeIndex] || {};
    const activeStyle = normalizeDshStyle(style);
    const activeFont = normalizeDshFont(font ?? readDshFont());
    const layout = rawLayout && typeof rawLayout === 'object' && rawLayout.side
      ? rawLayout
      : { spotlight: null, side: current.side || 'bottom', left: 24, top: 76, arrowX: 28, arrowY: 24 };

    useEffectHook(() => {
      const node = layerRef.current;
      if (!node) return undefined;
      try {
        node.setAttribute?.('popover', 'manual');
        node.showPopover?.();
      } catch { /* ignore */ }
      return () => { try { node.hidePopover?.(); } catch { /* ignore */ } };
    }, []);

    useEffectHook(() => {
      setCopied(false);
    }, [safeIndex]);

    useEffectHook(() => {
      function safeQuery(root, selector) {
        if (!root || typeof root.querySelector !== 'function' || !selector) return null;
        try {
          return root.querySelector(selector);
        } catch {
          if (typeof selector === 'string' && selector.startsWith('#') && !/[\s>+~,\[:.\]]/.test(selector.slice(1))) {
            try {
              const id = selector.slice(1).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
              return root.querySelector('[id="' + id + '"]');
            } catch {
              return null;
            }
          }
          return null;
        }
      }
      function measure() {
        const doc = resolveWindow()?.document || (typeof document !== 'undefined' ? document : null);
        const scope = rootRef?.current || doc;
        if (!scope || typeof scope.querySelector !== 'function') return;
        const target = safeQuery(scope, current.selector)
          || safeQuery(scope, current.fallback)
          || (scope !== doc ? (safeQuery(doc, current.selector) || safeQuery(doc, current.fallback)) : null)
          || null;
        setLayout?.(computeTourLayout(target, current.side, cardRef.current));
      }
      measure();
      const raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(measure) : null;
      const win = resolveWindow();
      if (!win || typeof win.addEventListener !== 'function') {
        return () => { if (raf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(raf); };
      }
      win.addEventListener('resize', measure, { passive: true });
      win.addEventListener('scroll', measure, true);
      return () => {
        if (raf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(raf);
        win.removeEventListener('resize', measure);
        win.removeEventListener('scroll', measure, true);
      };
    }, [safeIndex, current.selector, current.fallback, current.side]);

    useEffectHook(() => {
      if (manual) {
        const btn = nextBtnRef.current || cardRef.current?.querySelector?.('[data-tour-next]');
        btn?.focus?.();
      }
    }, [manual, safeIndex]);

    async function defaultCopyPrompt(text) {
      const win = resolveWindow();
      const nav = win?.navigator || (typeof navigator !== 'undefined' ? navigator : null);
      if (nav?.clipboard?.writeText) {
        try {
          await nav.clipboard.writeText(String(text));
          return true;
        } catch { /* ignore */ }
      }
      return false;
    }

    async function handleCopy() {
      if (!current.prompt) return;
      const copyFn = typeof onCopyPrompt === 'function' ? onCopyPrompt : defaultCopyPrompt;
      const ok = await copyFn(current.prompt);
      if (ok !== false) {
        setCopied(true);
        const timer = setTimeout(() => setCopied(false), 1800);
        if (timer && typeof timer.unref === 'function') timer.unref();
      }
    }

    const isLast = safeIndex >= steps.length - 1;
    function finish() { onClose?.(manual); }
    function onKeyDown(event) {
      if (event.isComposing || event.nativeEvent?.isComposing) return;
      if (event.key === 'Escape') {
        event.preventDefault?.();
        event.stopPropagation?.();
        finish();
      } else if (event.key === 'ArrowRight' && !isLast) {
        event.preventDefault?.();
        onStep?.(safeIndex + 1, true);
      } else if (event.key === 'ArrowLeft' && safeIndex > 0) {
        event.preventDefault?.();
        onStep?.(safeIndex - 1, true);
      }
    }

    return h('div', {
      ref: layerRef,
      className: 'dshw w-tour-layer',
      'data-dsh-style': activeStyle,
      'data-dsh-font': activeFont,
      'data-wb-tour': current.id || String(safeIndex),
      'data-window-drag-exclude': '',
    },
      layout.spotlight
        ? h('div', {
            className: 'w-tour-spotlight',
            'data-tour-spotlight': current.id || String(safeIndex),
            'aria-hidden': 'true',
            style: {
              left: layout.spotlight.left + 'px',
              top: layout.spotlight.top + 'px',
              width: layout.spotlight.width + 'px',
              height: layout.spotlight.height + 'px',
            },
          })
        : h('div', { className: 'w-tour-backdrop-fallback', 'aria-hidden': 'true' }),
      h('div', {
        ref: cardRef,
        role: 'dialog',
        'aria-modal': 'false',
        'aria-labelledby': titleId,
        tabIndex: -1,
        onKeyDown,
        className: 'w-tour-card',
        'data-side': layout.side,
        'data-tour-card': current.id || String(safeIndex),
        style: {
          left: layout.left + 'px',
          top: layout.top + 'px',
          '--arrow-x': layout.arrowX + 'px',
          '--arrow-y': layout.arrowY + 'px',
        },
      },
        h('span', { className: 'w-tour-arrow', 'data-tour-arrow': layout.side, 'aria-hidden': 'true' }),
        h('div', { className: 'w-tour-head' },
          h('div', { className: 'w-tour-step-meta' },
            h('span', { className: 'w-tour-step-badge' }, (safeIndex + 1) + ' / ' + steps.length),
            h('span', { className: 'w-tour-dots', 'aria-hidden': 'true' },
              steps.map((item, idx) => h('span', { key: item.id || idx, className: 'w-tour-dot', 'data-active': idx === safeIndex ? 'true' : undefined })))),
          h('button', { type: 'button', className: 'w-tour-skip', 'data-tour-skip': '', onClick: finish }, l('跳过', 'Skip'))),
        h('h2', { id: titleId, className: 'w-tour-title' }, current.title),
        h('p', { className: 'w-tour-desc' }, current.desc),
        current.prompt ? h('div', { className: 'w-tour-inline-action' },
          h(Button, {
            variant: 'outline',
            size: 'sm',
            icon: copied ? 'check' : 'copy',
            'data-copy-prompt': current.prompt,
            'data-copied': copied ? 'true' : undefined,
            onClick: () => { void handleCopy(); },
          }, copied ? l('已复制', 'Copied') : (current.promptLabel || l('复制对话指令', 'Copy prompt')))) : null,
        h('div', { className: 'w-tour-footer' },
          safeIndex > 0
            ? h(Button, { variant: 'ghost', size: 'sm', onClick: () => onStep?.(safeIndex - 1, true), 'data-tour-prev': '' }, l('上一步', 'Back'))
            : h('span', null),
          h('div', { className: 'w-tour-nav' },
            h(Button, {
              ref: nextBtnRef,
              variant: 'primary',
              size: 'sm',
              'data-tour-next': '',
              onClick: () => (isLast ? finish() : onStep?.(safeIndex + 1, true)),
            }, isLast ? l('完成引导', 'Done') : l('下一步', 'Next'))))));
  }

  function TabBar({ items = [], value, onChange, label, id: explicitId, className, pill = true }) {
    const fallbackId = useIdHook();
    const id = explicitId || fallbackId;
    const active = items.some(item => item.id === value) ? value : items[0]?.id;
    const indicator = useSlidingTabIndicator(active, { deps: [items.length] });
    function keys(event, index) {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
      const node = event.currentTarget.parentElement?.querySelectorAll('[role=tab]')[next];
      if (node) { onChange(items[next].id); node.focus(); }
    }
    return h('div', {
      ...indicator.tablistProps,
      className: cx('w-tabs', 'dsh-tablist', pill && 'dsh-tablist-pill', className),
      role: 'tablist',
      'aria-label': label,
      'data-window-drag-exclude': '',
    },
    items.map((item, index) => h('button', {
      type: 'button',
      role: 'tab',
      key: item.id,
      className: 'w-tab',
      id: id + '-' + item.id,
      'data-tab-id': item.id,
      ...(item['data-tour'] ? { 'data-tour': item['data-tour'] } : {}),
      'aria-selected': active === item.id,
      tabIndex: active === item.id ? 0 : -1,
      onClick: () => onChange(item.id),
      onKeyDown: event => keys(event, index),
    }, item.icon ? h(Icon, { name: item.icon, size: 14 }) : null, h('span', null, item.label), item.count !== undefined ? h('span', { className: 'w-count' }, item.count) : null)),
    h('span', indicator.indicatorProps));
  }

  function Page({ title, subtitle, headerMeta, icon, tabs, navigation, actions, children, workbench = false, lang = 'zh', showStyleSwitcher = true, showFontSwitcher = true, className, rootRef, tourSteps = null, tourStorageKey = 'dsh-workbench.tour.v1', onTourCopyPrompt, ...props }) {
    const [style, setStyle] = useDshStyle();
    const [font, setFont] = useDshFont();
    const fallbackRootRef = useRefHook(null);
    const pageRef = rootRef && typeof rootRef === 'object' ? rootRef : fallbackRootRef;
    const triggerRef = useRefHook(null);
    const [tour, setTour] = useStateHook({ open: false, step: 0, manual: false });
    const [tourLayout, setTourLayout] = useStateHook(null);
    const hasTour = Array.isArray(tourSteps) && tourSteps.length > 0;
    const isEn = String(lang || '').toLowerCase().startsWith('en');
    const titleTooltip = typeof subtitle === 'string' && subtitle ? subtitle : undefined;
    const inlineTabs = tabs && Array.isArray(tabs.items) && tabs.items.length > 0
      ? h(TabBar, {
          id: tabs.id,
          items: tabs.items,
          value: tabs.value,
          onChange: tabs.onChange,
          label: tabs.label,
          pill: tabs.pill !== false,
        })
      : null;

    useEffectHook(() => {
      if (!workbench || !hasTour || readTourDone(tourStorageKey)) return undefined;
      const timer = setTimeout(() => {
        if (!readTourDone(tourStorageKey) && !hasOpenModalDialog(pageRef.current)) {
          setTour({ open: true, step: 0, manual: false });
        }
      }, 280);
      if (timer && typeof timer.unref === 'function') timer.unref();
      return () => clearTimeout(timer);
    }, [workbench, hasTour, tourStorageKey]);

    useEffectHook(() => {
      if (!tour.open || tour.manual) return undefined;
      if (hasOpenModalDialog(pageRef.current)) {
        writeTourDone(tourStorageKey);
        setTour(prev => (prev.open ? { ...prev, open: false } : prev));
        return undefined;
      }
      const doc = pageRef.current?.ownerDocument || resolveWindow()?.document || (typeof document !== 'undefined' ? document : null);
      if (typeof MutationObserver !== 'function' || !doc?.body || typeof doc.body.nodeType !== 'number') return undefined;
      const observer = new MutationObserver(() => {
        if (hasOpenModalDialog(pageRef.current)) {
          writeTourDone(tourStorageKey);
          setTour(prev => (prev.open && !prev.manual ? { ...prev, open: false } : prev));
        }
      });
      observer.observe(doc.body, { childList: true, subtree: true });
      return () => observer.disconnect();
    }, [tour.open, tour.manual, tourStorageKey, children]);

    function closeTour(restoreFocus = false) {
      writeTourDone(tourStorageKey);
      setTour(prev => ({ ...prev, open: false }));
      if (restoreFocus) {
        const timer = setTimeout(() => {
          const btn = triggerRef.current || pageRef.current?.querySelector?.('[data-wb-tour-trigger]');
          btn?.focus?.();
        }, 0);
        if (timer && typeof timer.unref === 'function') timer.unref();
      }
    }

    return h('section', {
      ...props,
      ref: pageRef,
      'data-dsh-style': style,
      'data-dsh-font': font,
      'data-main': workbench ? 'true' : 'false',
      className: cx('dshw', 'w-page', !workbench && 'w-embedded', className),
    },
      h(Styles, { key: 'styles' }),
      h('header', { className: cx('w-page-header', 'dsh-header'), 'data-dsh-header': '' },
        h('div', { className: 'dsh-header-leading' },
          h('div', { className: 'dsh-header-brand' },
            icon ? h('span', { className: cx('w-brand', 'dsh-header-badge'), 'aria-hidden': 'true' }, h(Icon, { name: icon, size: 14 })) : null,
            h('h1', { className: cx('w-title', 'dsh-header-title'), title: titleTooltip }, title),
            headerMeta || null),
          (inlineTabs || navigation) ? h('div', { className: 'dsh-header-tabs' }, inlineTabs, navigation || null) : null),
        (actions || showStyleSwitcher || hasTour)
          ? h('div', { className: 'w-header-actions', 'data-dsh-header-actions': '', 'data-window-drag-exclude': '' },
              hasTour ? h(Button, {
                ref: triggerRef,
                variant: 'ghost',
                size: 'sm',
                className: 'w-tour-trigger',
                'data-wb-tour-trigger': '',
                'aria-label': isEn ? 'Interactive guide' : '使用引导',
                'aria-expanded': Boolean(tour.open),
                title: isEn ? 'Interactive guide' : '使用引导',
                onClick: () => {
                  if (tour.open) closeTour(true);
                  else setTour({ open: true, step: 0, manual: true });
                },
              }, isEn ? '? Tour' : '? 引导') : null,
              showStyleSwitcher ? h(StyleSwitcher, { style, font, onChange: setStyle, onFontChange: setFont, showFontSwitcher, lang, compact: true }) : null,
              actions)
          : null),
      h('div', { className: 'w-body' }, children),
      hasTour && tour.open ? h(CoachmarkTour, {
        rootRef: pageRef,
        steps: tourSteps,
        step: tour.step,
        manual: tour.manual,
        style,
        font,
        lang,
        layout: tourLayout,
        setLayout: setTourLayout,
        onStep: (next, isManual) => setTour({ open: true, step: next, manual: Boolean(isManual) }),
        onClose: closeTour,
        onCopyPrompt: onTourCopyPrompt,
      }) : null);
  }

  function Tabs({ items, value, onChange, label, children, pill = false }) {
    const id = useIdHook();
    const active = items.some(item => item.id === value) ? value : items[0]?.id;
    return h('div', { className: 'w-tabs-layout' },
      h(TabBar, { id, items, value: active, onChange, label, pill }),
      children !== undefined
        ? h('div', {
            key: active,
            className: 'w-tab-panel dsh-tab-panel',
            'data-dsh-tab-panel': '',
            id: id + '-panel',
            role: 'tabpanel',
            'aria-labelledby': id + '-' + active,
          }, children)
        : null);
  }

  function Status({ children, tone = 'info', className }) {
    if (!children) return null;
    return h('div', {
      className: cx('dshw', 'w-status', 'w-status-' + tone, className),
      'data-tone': tone,
      role: tone === 'error' ? 'alert' : 'status',
      'aria-live': tone === 'error' ? 'assertive' : 'polite',
    }, h(Icon, { name: tone === 'success' ? 'check' : 'info', size: 16 }), h('div', { className: 'w-status-text' }, children));
  }

  function Empty({ title, children, action, icon = 'file' }) {
    const [style] = useDshStyle();
    const [font] = useDshFont();
    return h('div', { className: 'dshw w-empty', 'data-dsh-style': style, 'data-dsh-font': font },
      h(Styles, { key: 'styles' }),
      h('span', { className: 'w-empty-icon' }, h(Icon, { name: icon, size: 24 })),
      h('h2', { 'data-dsh-serif': '' }, title),
      children ? h('div', { className: 'w-muted' }, children) : null,
      action ? h('div', { className: 'w-toolbar' }, action) : null);
  }

  function Split({ list, detail, selected, onBack, backLabel, className, listWidth = 360, storageKey, minWidth = 220, maxWidth = 540, resizerLabel = 'Resize pane' }) {
    const ref = useRefHook(null);
    const splitState = storageKey
      ? useResizableSplit({ key: storageKey, initial: listWidth, min: minWidth, max: maxWidth })
      : null;
    useEffectHook(() => {
      if (!selected || !ref.current || ref.current.clientWidth > 760) return;
      const heading = ref.current.querySelector('.w-detail h2');
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    }, [selected]);
    const effectiveWidth = splitState ? splitState.size : listWidth;
    return h('div', {
      ref,
      className: cx('w-split', storageKey && 'dsh-split-pane', className),
      'data-selected': selected ? 'true' : 'false',
      style: { '--w-list-width': effectiveWidth + 'px', '--dsh-split-size': effectiveWidth + 'px' },
    },
      h('div', { className: cx('w-master', storageKey && 'dsh-split-leading') }, list),
      storageKey ? h(SplitResizer, { ...splitState.resizerProps, label: resizerLabel }) : null,
      h('div', { className: cx('w-detail', storageKey && 'dsh-split-trailing') }, selected ? h(Button, { className: 'w-back', icon: 'left', variant: 'ghost', onClick: onBack }, backLabel) : null, detail));
  }

  function Row({ title, meta, description, active, onClick, children, actions, status, className, disabled }) {
    return h('div', {
      className: cx('w-row', 'dsh-row', active && 'w-selected', className),
      'data-dsh-row': '',
      'data-active': active ? 'true' : 'false',
      'data-selected': active ? 'true' : 'false',
    },
      children ? h('div', { className: 'w-row-select' }, children) : null,
      h('button', { type: 'button', className: 'w-row-button', onClick, disabled, 'aria-pressed': !!active },
        h('span', { className: 'w-row-head' },
          h('span', { className: 'w-row-title-wrap' },
            h('span', { className: 'dsh-pixel-cursor', 'aria-hidden': 'true' }, '▶'),
            h('strong', { 'data-dsh-serif': '' }, title)),
          status ? h('span', { className: 'w-tag' }, status) : null),
        meta ? h('span', { className: 'w-row-meta' }, meta) : null,
        description ? h('span', { className: 'w-row-description' }, description) : null),
      actions ? h('div', { className: 'dsh-row-actions', 'data-window-drag-exclude': '' }, actions) : null);
  }

  function Search({ label, value, onChange, ...props }) {
    const id = useIdHook();
    return h(Input, { type: 'search', id, icon: 'search', 'aria-label': label, placeholder: label, value, onChange, className: 'w-search', ...props });
  }

  function Switch({ label, checked, onChange, disabled, className }) {
    const P = resolveHostPrimitives();
    return h('div', { className: cx('w-switch-row', className) },
      label ? h('span', { className: 'w-switch-text' }, label) : null,
      h(P.Switch, {
        checked: Boolean(checked),
        disabled,
        label,
        className: 'w-switch',
        onChange: next => onChange?.(typeof next === 'boolean' ? next : Boolean(next?.target?.checked)),
      }));
  }

  function Dialog({ title, children, onClose, closeLabel, className, busy = false, footer, tone }) {
    const [style] = useDshStyle();
    const [font] = useDshFont();
    const id = useIdHook();
    const P = resolveHostPrimitives();
    const close = () => { if (!busy) onClose?.(); };
    return h(P.Modal, {
      open: true,
      headless: true,
      dshStyle: style,
      dshFont: font,
      title,
      onClose: close,
      backdropBlur: false,
      className: cx('dshw', 'w-dialog-modal', className),
    },
      h('div', {
        ref: createOverlaySyncRef(style, font),
        className: cx('dshw', 'w-dialog', className),
        'data-dsh-style': style,
        'data-dsh-font': font,
        'data-window-drag-exclude': '',
        'aria-labelledby': id,
      },
        h(Styles, { key: 'styles' }),
        h('header', { className: 'w-dialog-header' },
          h('h2', { id, 'data-tone': tone, 'data-dsh-serif': '' }, title),
          h(IconButton, { icon: 'close', label: closeLabel, disabled: busy, onClick: close })),
        h('div', { className: 'w-dialog-body', 'aria-busy': busy || undefined }, children),
        footer ? h('footer', { className: 'w-dialog-footer' }, footer) : null));
  }

  function register(ctx, { id, label, icon, component, inject, order = 50 }) {
    ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: id, inject: () => ({ ...(inject?.() || {}), workbench: true }) }, component));
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id, order, label }, function WorkbenchIcon({ size }) { return h(Icon, { name: icon, size }); }));
  }

  const styles = `
:where([data-dsh-style]),
:where([data-dsh-portal-synced]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]) {
--dsh-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
--dsh-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--dsh-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
--dsh-motion-fast: 140ms;
--dsh-motion-base: 200ms;
--dsh-motion-dialog: 220ms;
--dsh-control-border-width: 0.5px;
--dsh-button-shadow: none;
--dsh-button-hover-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);
--dsh-card-shadow: none;
--dsh-card-hover-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
--dsh-font-display: "Segoe UI Variable Display", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-body: "Segoe UI Variable Text", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, "Microsoft YaHei UI", monospace;
--dsh-display-weight: 650;
--dsh-display-tracking: -0.01em;
--dsh-body-tracking: normal;
--dsh-serif-font: "Palatino Linotype", Georgia, "Noto Serif SC", "STZhongsong", "华文中宋", "STSong", "华文宋体", serif;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
@supports (transition-timing-function: linear(0, 1)) {
:where([data-dsh-style]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]) {
--dsh-ease-spring: linear(
0, 0.402 7.4%, 0.711 15.3%, 0.929 23.7%, 1.008 28.2%,
1.067 33%, 1.099 36.9%, 1.12 41%, 1.13 45.4%, 1.13 50.1%,
1.111 58.5%, 1.019 83.2%, 1.004 91.3%, 1
);
}
}
[data-window-drag-exclude] {
-webkit-app-region: no-drag;
}
[data-dsh-style="harness"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="harness"], :has([data-dsh-style="harness"])) {
--dsh-font-display: "Segoe UI Variable Display", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-body: "Segoe UI Variable Text", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, "Microsoft YaHei UI", monospace;
--dsh-display-weight: 650;
--dsh-display-tracking: -0.01em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
:where(body:not([data-ds-dark-theme])) [data-dsh-style="harness"],
:where(body:not([data-ds-dark-theme])) :where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style="harness"]) {
color-scheme: light;
accent-color: var(--dsw-alias-state-business-primary, #4176e6);
}
:root:not([data-dsh-host-tokens]) [data-dsh-style="harness"] {
--dsw-radius-xs: 6px;
--dsw-radius-sm: 8px;
--dsw-radius-md: 12px;
--dsw-radius-lg: 16px;
--dsw-radius-xl: 20px;
}
body:not([data-ds-dark-theme]) [data-dsh-style="harness"] {
--dsh-surface-spotlight: rgba(65, 118, 230, 0.06);
}
body[data-ds-dark-theme] [data-dsh-style="harness"],
body[data-ds-dark-theme] :where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="harness"], :has([data-dsh-style="harness"])) {
color-scheme: dark;
accent-color: #7aaaff;
--dsw-alias-bg-base: #1f232b;
--dsw-alias-bg-layer-1: #272c36;
--dsw-alias-bg-layer-2: #2f3542;
--dsw-alias-bg-layer-3: #373e4d;
--dsw-alias-bg-overlay: #2a303c;
--dsw-alias-bg-module-platform: #2c323e;
--dsw-alias-settings-card-fill: #262b35;
--dsw-alias-settings-card-stroke: rgba(226, 232, 240, 0.12);
--dsw-specific-menu: rgba(39, 44, 54, 0.96);
--dsw-alias-border-l1: rgba(226, 232, 240, 0.09);
--dsw-alias-border-l2: rgba(226, 232, 240, 0.15);
--dsw-alias-border-l3: rgba(226, 232, 240, 0.22);
--dsw-alias-border-l4: rgba(226, 232, 240, 0.28);
--dsw-alias-label-primary: #eef2f7;
--dsw-alias-label-secondary: #b6c0cf;
--dsw-alias-label-tertiary: #8d98ab;
--dsw-alias-label-dimmed: #737e91;
--dsw-alias-brand-primary: #7aaaff;
--dsw-alias-brand-text: #eef2f7;
--dsw-alias-state-business-primary: #7aaaff;
--dsw-alias-state-business-tertiary: rgba(122, 170, 255, 0.16);
--dsw-alias-link: #8bb6ff;
--dsw-alias-button-primary-fill: #5b8def;
--dsw-alias-button-primary-hover: #6f9cf4;
--dsw-alias-button-primary-ink: #ffffff;
--dsw-alias-interactive-bg-hover: rgba(226, 232, 240, 0.07);
--dsw-alias-interactive-bg-active: rgba(226, 232, 240, 0.13);
--dsw-alias-interactive-bg-hover-accent: rgba(122, 170, 255, 0.15);
--dsw-alias-interactive-bg-hover-danger: rgba(248, 113, 113, 0.16);
--dsw-alias-state-error-primary: #f87171;
--dsw-alias-state-warn-primary: #fbbf24;
--dsw-alias-state-warn-label: #fcd34d;
--dsw-alias-state-warn-tertiary: rgba(251, 191, 36, 0.15);
--dsw-alias-state-success-primary: #4ade80;
--dsw-elevation-panel: 0 4px 16px rgba(10, 14, 22, 0.28), 0 0 0 1px rgba(226, 232, 240, 0.12);
--dsw-elevation-prominent: 0 14px 38px rgba(10, 14, 22, 0.42), 0 0 0 1px rgba(226, 232, 240, 0.16);
--dsh-button-hover-shadow: 0 2px 8px rgba(10, 14, 22, 0.25);
--dsh-card-hover-shadow: 0 8px 22px rgba(10, 14, 22, 0.32);
--dsh-surface-spotlight: rgba(122, 170, 255, 0.10);
}
[data-dsh-style="cream"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="cream"], :has([data-dsh-style="cream"])) {
color-scheme: light;
accent-color: #9e5829;
--dsw-alias-bg-base: #faf7f0;
--dsw-alias-bg-layer-1: #f3efe4;
--dsw-alias-bg-layer-2: #eae3d3;
--dsw-alias-bg-layer-3: #e0d7c3;
--dsw-alias-bg-overlay: #fcfaf4;
--dsw-alias-bg-module-platform: #efe9da;
--dsw-alias-settings-card-fill: #fdfbf6;
--dsw-alias-settings-card-stroke: #d4c8ae;
--dsw-specific-menu: rgba(252, 250, 244, 0.97);
--dsw-alias-border-l1: #e6dec8;
--dsw-alias-border-l2: #d4c8ae;
--dsw-alias-border-l3: #c0b193;
--dsw-alias-border-l4: #ad9c7c;
--dsw-alias-label-primary: #2b2620;
--dsw-alias-label-secondary: #655b4e;
--dsw-alias-label-tertiary: #857968;
--dsw-alias-label-dimmed: #9c907f;
--dsw-alias-brand-primary: #9e5829;
--dsw-alias-brand-text: #2b2620;
--dsw-alias-state-business-primary: #a65e2e;
--dsw-alias-state-business-tertiary: rgba(166, 94, 46, 0.13);
--dsw-alias-link: #934e20;
--dsw-alias-button-primary-fill: #9e5829;
--dsw-alias-button-primary-hover: #86481e;
--dsw-alias-button-primary-ink: #fffdf9;
--dsw-alias-interactive-bg-hover: rgba(108, 84, 50, 0.075);
--dsw-alias-interactive-bg-active: rgba(166, 94, 46, 0.14);
--dsw-alias-interactive-bg-hover-accent: rgba(166, 94, 46, 0.12);
--dsw-alias-interactive-bg-hover-danger: rgba(185, 56, 44, 0.11);
--dsw-alias-state-error-primary: #b9382c;
--dsw-alias-state-warn-primary: #b45309;
--dsw-alias-state-warn-label: #8c3d08;
--dsw-alias-state-warn-tertiary: #fdefd6;
--dsw-alias-state-success-primary: #2a6f4e;
--dsw-radius-xs: 6px;
--dsw-radius-sm: 9px;
--dsw-radius-md: 13px;
--dsw-radius-lg: 16px;
--dsw-radius-xl: 20px;
--dsw-elevation-panel: 0 1px 2px rgba(68, 52, 32, 0.06), 3px 3px 0 #ebe3d1, 0 0 0 1px rgba(180, 164, 138, 0.42);
--dsw-elevation-prominent: 0 14px 34px rgba(68, 52, 32, 0.14), 3px 3px 0 #ebe3d1, 0 0 0 1px rgba(180, 164, 138, 0.48);
--dsh-control-border-width: 1px;
--dsh-button-hover-shadow: 0 2px 6px rgba(84, 62, 34, 0.09);
--dsh-card-shadow: 0 1px 2px rgba(68, 52, 32, 0.06), 3px 3px 0 #ebe3d1;
--dsh-card-hover-shadow: 0 4px 10px rgba(68, 52, 32, 0.10), 4px 4px 0 #e2d7be;
--dsh-surface-spotlight: rgba(166, 94, 46, 0.08);
--dsh-font-display: "Trebuchet MS", "STKaiti", "华文楷体", "Noto Serif SC SemiBold", serif;
--dsh-font-body: "Source Sans 3", "Noto Sans SC", "Microsoft YaHei UI", sans-serif;
--dsh-font-mono: "Cascadia Mono", Consolas, monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: normal;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="cream"] :where([data-dsh-card], .dsh-card) {
border-color: var(--dsw-alias-border-l2);
box-shadow: var(--dsh-card-shadow);
}
[data-dsh-style="cream"] :where([data-dsh-row], .dsh-row) {
border-block-end: 1px dashed var(--dsw-alias-border-l2);
}
[data-dsh-style="cream"] [role="tab"][aria-selected="true"] {
background: rgba(158, 88, 41, 0.10);
color: #7d4119;
box-shadow: inset 0 2px 0 rgba(158, 88, 41, 0.22);
}
[data-dsh-style="cream"] [role="tab"][aria-selected="true"]::after {
border-block-end-color: #9e5829;
border-block-end-width: 2.5px;
}
[data-dsh-style="claude"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="claude"], :has([data-dsh-style="claude"])) {
color-scheme: light;
accent-color: #c96442;
--dsw-alias-bg-base: #f5f4ed;
--dsw-alias-bg-layer-1: #ece9df;
--dsw-alias-bg-layer-2: #e3dfd2;
--dsw-alias-bg-layer-3: #d8d3c3;
--dsw-alias-bg-overlay: #faf9f4;
--dsw-alias-bg-module-platform: #e7e3d6;
--dsw-alias-settings-card-fill: #faf9f4;
--dsw-alias-settings-card-stroke: transparent;
--dsw-specific-menu: rgba(250, 249, 244, 0.97);
--dsw-alias-border-l1: #e4e0d3;
--dsw-alias-border-l2: #d5d0c3;
--dsw-alias-border-l3: #c1bbb0;
--dsw-alias-border-l4: #aba495;
--dsw-alias-label-primary: #1f1e1b;
--dsw-alias-label-secondary: #5d5a51;
--dsw-alias-label-tertiary: #7b776c;
--dsw-alias-label-dimmed: #948f83;
--dsw-alias-brand-primary: #c96442;
--dsw-alias-brand-text: #1f1e1b;
--dsw-alias-state-business-primary: #c96442;
--dsw-alias-state-business-tertiary: rgba(201, 100, 66, 0.14);
--dsw-alias-link: #b35030;
--dsw-alias-button-primary-fill: #c96442;
--dsw-alias-button-primary-hover: #b25232;
--dsw-alias-button-primary-ink: #faf9f5;
--dsw-alias-interactive-bg-hover: rgba(31, 30, 27, 0.055);
--dsw-alias-interactive-bg-active: rgba(201, 100, 66, 0.14);
--dsw-alias-interactive-bg-hover-accent: rgba(201, 100, 66, 0.11);
--dsw-alias-interactive-bg-hover-danger: rgba(180, 48, 42, 0.11);
--dsw-alias-state-error-primary: #b4302a;
--dsw-alias-state-warn-primary: #b85d19;
--dsw-alias-state-warn-label: #8c430c;
--dsw-alias-state-warn-tertiary: #f7e8d6;
--dsw-alias-state-success-primary: #2d6a4f;
--dsw-radius-xs: 7px;
--dsw-radius-sm: 10px;
--dsw-radius-md: 14px;
--dsw-radius-lg: 18px;
--dsw-radius-xl: 22px;
--dsw-elevation-panel: 0 2px 12px rgba(31, 30, 27, 0.05), 0 0 0 1px rgba(145, 139, 126, 0.18);
--dsw-elevation-prominent: 0 16px 38px rgba(31, 30, 27, 0.13), 0 2px 8px rgba(31, 30, 27, 0.05), 0 0 0 1px rgba(145, 139, 126, 0.24);
--dsh-control-border-width: 1px;
--dsh-button-hover-shadow: 0 2px 7px rgba(31, 30, 27, 0.08);
--dsh-card-shadow: 0 1px 3px rgba(31, 30, 27, 0.05), 0 0 0 1px rgba(145, 139, 126, 0.13);
--dsh-card-hover-shadow: 0 8px 22px rgba(31, 30, 27, 0.08), 0 0 0 1px rgba(145, 139, 126, 0.20);
--dsh-surface-spotlight: rgba(201, 100, 66, 0.08);
--dsh-font-display: "Palatino Linotype", Georgia, "Noto Serif SC SemiBold", "Noto Serif SC", "STZhongsong", "华文中宋", serif;
--dsh-font-body: Georgia, "Noto Serif SC", "STSong", "华文宋体", serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: -0.01em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="claude"] {
background-color: var(--dsw-alias-bg-base);
background-image:
radial-gradient(rgba(31, 30, 27, 0.024) 0.75px, transparent 0),
linear-gradient(180deg, rgba(255, 253, 247, 0.45), rgba(236, 233, 223, 0.25));
background-size: 16px 16px, 100% 100%;
}
[data-dsh-style="claude"] :where([data-dsh-card], .dsh-card) {
background: var(--dsw-alias-settings-card-fill);
border-color: transparent;
box-shadow: var(--dsh-card-shadow);
}
[data-dsh-style="claude"] :where(
header h1,
[data-dsh-editorial-heading],
[data-dsh-serif],
[data-dsh-card] :is(h2, h3, .dsh-card-title),
.dsh-card :is(h2, h3, .dsh-card-title),
[data-dsh-reader] :is(h1, h2),
.dsh-reader :is(h1, h2)
),
:where([role="dialog"], dialog):where([data-dsh-style="claude"], :has([data-dsh-style="claude"])) header h2 {
font-family: var(--dsh-font-display);
font-weight: var(--dsh-display-weight, 700);
letter-spacing: var(--dsh-display-tracking, -0.01em);
}
[data-dsh-style="pixel8bit"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="pixel8bit"], :has([data-dsh-style="pixel8bit"])) {
color-scheme: light;
accent-color: #2e7d5b;
--dsw-alias-bg-base: #f4f6e8;
--dsw-alias-bg-layer-1: #e7eed2;
--dsw-alias-bg-layer-2: #dbe5c0;
--dsw-alias-bg-layer-3: #cedaad;
--dsw-alias-bg-overlay: #f9fbf0;
--dsw-alias-bg-module-platform: #e2ebc9;
--dsw-alias-settings-card-fill: #edf2dc;
--dsw-alias-settings-card-stroke: #1e2826;
--dsw-specific-menu: #f9fbf0;
--dsw-alias-border-l1: #7e9478;
--dsw-alias-border-l2: #1e2826;
--dsw-alias-border-l3: #1e2826;
--dsw-alias-border-l4: #1e2826;
--dsw-alias-label-primary: #1e2826;
--dsw-alias-label-secondary: #3d514c;
--dsw-alias-label-tertiary: #58706a;
--dsw-alias-label-dimmed: #6e857f;
--dsw-alias-brand-primary: #2e7d5b;
--dsw-alias-brand-text: #1e2826;
--dsw-alias-state-business-primary: #2e7d5b;
--dsw-alias-state-business-tertiary: rgba(46, 125, 91, 0.18);
--dsw-alias-link: #226448;
--dsw-alias-button-primary-fill: #2e7d5b;
--dsw-alias-button-primary-hover: #24674a;
--dsw-alias-button-primary-ink: #f4f6e8;
--dsw-alias-interactive-bg-hover: #dfe9c4;
--dsw-alias-interactive-bg-active: #cfe0ad;
--dsw-alias-interactive-bg-hover-accent: rgba(46, 125, 91, 0.16);
--dsw-alias-interactive-bg-hover-danger: rgba(217, 91, 67, 0.18);
--dsw-alias-state-error-primary: #d95b43;
--dsw-alias-state-warn-primary: #c47614;
--dsw-alias-state-warn-label: #7a4808;
--dsw-alias-state-warn-tertiary: #f6e7b4;
--dsw-alias-state-success-primary: #2e7d5b;
--dsh-pixel-accent-secondary: #d95b43;
--dsw-radius-xs: 0px;
--dsw-radius-sm: 0px;
--dsw-radius-md: 0px;
--dsw-radius-lg: 0px;
--dsw-radius-xl: 0px;
--dsw-corner-shape: square;
--dsw-elevation-panel: 2px 2px 0px #1e2826;
--dsw-elevation-prominent: 4px 4px 0px #1e2826;
--dsh-control-border-width: 2px;
--dsh-button-shadow: 2px 2px 0px #1e2826;
--dsh-button-hover-shadow: 3px 3px 0px #1e2826;
--dsh-card-shadow: 2px 2px 0px #1e2826;
--dsh-card-hover-shadow: 4px 4px 0px #1e2826;
--dsh-surface-spotlight: rgba(46, 125, 91, 0.12);
--dsh-font-display: "Cascadia Code SemiBold", "Cascadia Code", "YouYuan", "幼圆", "Noto Sans SC", monospace;
--dsh-font-body: "Cascadia Code", "Cascadia Mono", "YouYuan", "幼圆", "Noto Sans SC", monospace;
--dsh-font-mono: "Cascadia Mono", "Cascadia Code", "YouYuan", "幼圆", Consolas, monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: 0.03em;
--dsh-body-tracking: 0.03em;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="pixel8bit"] :where(.dsh-header, [data-dsh-header], .dsh-wb-header) {
background-color: var(--dsw-alias-bg-layer-1);
background-image: radial-gradient(rgba(30, 40, 38, 0.14) 1px, transparent 0);
background-size: 6px 6px;
border-block-end: 2px solid #1e2826;
}
[data-dsh-style="pixel8bit"] :where(button, input, select, textarea, [role="button"], [role="tab"], [role="menuitem"], [role="menuitemradio"], [data-dsh-card], .dsh-card, [data-dsh-panel], .dsh-panel),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="pixel8bit"], :has([data-dsh-style="pixel8bit"])),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="pixel8bit"], :has([data-dsh-style="pixel8bit"])) :where(button, input, select, textarea, [role="menuitem"], [role="menuitemradio"]) {
border-radius: 0px !important;
corner-shape: square;
}
[data-dsh-style="pixel8bit"] :where(button:not([role="tab"]), .dsh-btn),
:where([role="dialog"], [role="alertdialog"], dialog):where([data-dsh-style="pixel8bit"], :has([data-dsh-style="pixel8bit"])) :where(button:not([role="tab"]), .dsh-btn) {
border: 2px solid #1e2826;
box-shadow: 2px 2px 0px #1e2826;
}
[data-dsh-style="pixel8bit"] :where([data-dsh-card], .dsh-card, [data-dsh-panel], .dsh-panel) {
border: 2px solid #1e2826;
box-shadow: 2px 2px 0px #1e2826;
}
[data-dsh-style="pixel8bit"] :where(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), select, textarea),
:where([role="dialog"], [role="alertdialog"], dialog):where([data-dsh-style="pixel8bit"], :has([data-dsh-style="pixel8bit"])) :where(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), select, textarea) {
border-width: 2px;
border-color: #1e2826;
}
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="pixel8bit"], :has([data-dsh-style="pixel8bit"])) {
border: 2px solid #1e2826 !important;
box-shadow: 4px 4px 0px #1e2826 !important;
backdrop-filter: none;
}
[data-dsh-style="pixel8bit"] [role="tab"][aria-selected="true"]::after,
[data-dsh-style="pixel8bit"] .dsh-tab-indicator {
border-block-end-color: #d95b43;
border-block-end-width: 3px;
}
.dsh-pixel-cursor {
display: none;
flex: none;
font-size: 10px;
line-height: 1;
color: var(--dsh-pixel-accent-secondary, #d95b43);
}
@keyframes dsh-pixel-cursor-nudge {
0%, 100% { translate: 0px 0px; }
50% { translate: 2px 0px; }
}
[data-dsh-style="pixel8bit"] :where([data-dsh-row], .dsh-row):where([data-active="true"], [data-selected="true"], [aria-selected="true"]) {
background-color: var(--dsw-alias-interactive-bg-active);
box-shadow: inset 3px 0 0 #d95b43;
}
[data-dsh-style="pixel8bit"] :where([data-dsh-row], .dsh-row):where([data-active="true"], [data-selected="true"], [aria-selected="true"]):not(:has(.dsh-pixel-cursor))::before {
content: "▶";
display: inline-block;
flex: none;
margin-inline-end: 6px;
font-size: 10px;
line-height: 1;
color: #d95b43;
}
[data-dsh-style="pixel8bit"] :where([data-active="true"], [data-selected="true"], [aria-selected="true"]) .dsh-pixel-cursor {
display: inline-flex;
align-items: center;
}
@media (prefers-reduced-motion: no-preference) {
[data-dsh-style="pixel8bit"] :where([data-dsh-row], .dsh-row):where([data-active="true"], [data-selected="true"], [aria-selected="true"]):not(:has(.dsh-pixel-cursor))::before,
[data-dsh-style="pixel8bit"] :where([data-active="true"], [data-selected="true"], [aria-selected="true"]) .dsh-pixel-cursor {
animation: dsh-pixel-cursor-nudge 760ms steps(2, end) infinite;
}
}
[data-dsh-style="mint"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="mint"], :has([data-dsh-style="mint"])) {
color-scheme: light;
accent-color: #0f8f6a;
--dsw-alias-bg-base: #f6fbf9;
--dsw-alias-bg-layer-1: #eef7f3;
--dsw-alias-bg-layer-2: #e1f0e9;
--dsw-alias-bg-layer-3: #d0e7dd;
--dsw-alias-bg-overlay: #ffffff;
--dsw-alias-bg-module-platform: #e9f5f0;
--dsw-alias-settings-card-fill: #ffffff;
--dsw-alias-settings-card-stroke: #d5eae1;
--dsw-specific-menu: rgba(255, 255, 255, 0.96);
--dsw-alias-border-l1: #ddeee7;
--dsw-alias-border-l2: #c9e2d7;
--dsw-alias-border-l3: #a9cfbf;
--dsw-alias-border-l4: #86b9a5;
--dsw-alias-label-primary: #0e2a23;
--dsw-alias-label-secondary: #44625a;
--dsw-alias-label-tertiary: #62807a;
--dsw-alias-label-dimmed: #85a097;
--dsw-alias-brand-primary: #0f8f6a;
--dsw-alias-brand-text: #0e2a23;
--dsw-alias-state-business-primary: #0f8f6a;
--dsw-alias-state-business-tertiary: rgba(16, 185, 129, 0.14);
--dsw-alias-link: #0a7ea4;
--dsw-alias-button-primary-fill: #0f8f6a;
--dsw-alias-button-primary-hover: #0b7a5a;
--dsw-alias-button-primary-ink: #ffffff;
--dsw-alias-interactive-bg-hover: rgba(15, 143, 106, 0.06);
--dsw-alias-interactive-bg-active: rgba(16, 185, 129, 0.14);
--dsw-alias-interactive-bg-hover-accent: rgba(16, 185, 129, 0.12);
--dsw-alias-interactive-bg-hover-danger: rgba(225, 29, 72, 0.10);
--dsw-alias-state-error-primary: #e11d48;
--dsw-alias-state-warn-primary: #c2700c;
--dsw-alias-state-warn-label: #8a4f06;
--dsw-alias-state-warn-tertiary: #fdf3dc;
--dsw-alias-state-success-primary: #0f8f6a;
--dsh-mint-sky-accent: #0a7ea4;
--dsw-radius-xs: 7px;
--dsw-radius-sm: 10px;
--dsw-radius-md: 14px;
--dsw-radius-lg: 18px;
--dsw-radius-xl: 22px;
--dsw-elevation-panel: 0 1px 2px rgba(14, 60, 46, 0.05), 0 6px 20px rgba(14, 60, 46, 0.07), 0 0 0 1px rgba(15, 143, 106, 0.10);
--dsw-elevation-prominent: 0 2px 6px rgba(14, 60, 46, 0.06), 0 18px 44px rgba(14, 60, 46, 0.14), 0 0 0 1px rgba(15, 143, 106, 0.12);
--dsh-control-border-width: 1px;
--dsh-button-shadow: 0 1px 1.5px rgba(14, 60, 46, 0.06);
--dsh-button-hover-shadow: 0 2px 8px rgba(15, 143, 106, 0.14);
--dsh-card-shadow: 0 1px 2px rgba(14, 60, 46, 0.04), 0 4px 14px rgba(14, 60, 46, 0.05);
--dsh-card-hover-shadow: 0 2px 4px rgba(14, 60, 46, 0.05), 0 12px 28px rgba(15, 143, 106, 0.12);
--dsh-surface-spotlight: rgba(16, 185, 129, 0.07);
--dsh-font-display: "Segoe UI Variable Display", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-body: "Segoe UI Variable Text", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, "Microsoft YaHei UI", monospace;
--dsh-display-weight: 650;
--dsh-display-tracking: -0.01em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="mint"] {
background-color: #f6fbf9;
background-image:
radial-gradient(70% 55% at 100% 0%, rgba(167, 243, 208, 0.38) 0%, transparent 62%),
radial-gradient(55% 50% at 0% 100%, rgba(186, 230, 253, 0.32) 0%, transparent 66%);
}
[data-dsh-style="mint"] :where(.dsh-header, [data-dsh-header], .dsh-wb-header) {
background: rgba(255, 255, 255, 0.72);
-webkit-backdrop-filter: blur(12px) saturate(140%);
backdrop-filter: blur(12px) saturate(140%);
border-block-end-color: #d5eae1;
}
[data-dsh-style="mint"] :where([data-dsh-card], .dsh-card) {
background: #ffffff;
border-color: #ddeee7;
box-shadow: var(--dsh-card-shadow);
}
[data-dsh-style="mint"] :where(.dsh-wb-btn-primary, .dsh-btn-primary, .dsh-header-badge) {
background: linear-gradient(135deg, #14b083 0%, #0f8f6a 55%, #0b7a63 100%);
color: #ffffff;
border-color: transparent;
box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 2px 8px rgba(15, 143, 106, 0.28);
}
[data-dsh-style="mint"] :where([data-dsh-row], .dsh-row):where([data-active="true"], [data-selected="true"], [aria-selected="true"]) {
background-color: #ffffff;
box-shadow: 0 1px 2px rgba(14, 60, 46, 0.06), 0 0 0 1px rgba(15, 143, 106, 0.16), inset 3px 0 0 #10b981;
}
[data-dsh-style="mint"] .dsh-progress-bar {
background: linear-gradient(90deg, #34d399 0%, #0f8f6a 100%);
}
[data-dsh-style="glass"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="glass"], :has([data-dsh-style="glass"])) {
color-scheme: light;
accent-color: #5b5bd6;
--dsw-alias-bg-base: #eef1fb;
--dsw-alias-bg-layer-1: rgba(255, 255, 255, 0.50);
--dsw-alias-bg-layer-2: rgba(255, 255, 255, 0.62);
--dsw-alias-bg-layer-3: rgba(255, 255, 255, 0.74);
--dsw-alias-bg-overlay: #ffffff;
--dsw-alias-bg-module-platform: rgba(255, 255, 255, 0.46);
--dsw-alias-settings-card-fill: rgba(255, 255, 255, 0.58);
--dsw-alias-settings-card-stroke: rgba(255, 255, 255, 0.85);
--dsw-specific-menu: rgba(255, 255, 255, 0.88);
--dsw-alias-border-l1: rgba(99, 102, 241, 0.10);
--dsw-alias-border-l2: rgba(99, 102, 241, 0.17);
--dsw-alias-border-l3: rgba(79, 70, 229, 0.27);
--dsw-alias-border-l4: rgba(67, 56, 202, 0.40);
--dsw-alias-label-primary: #151a33;
--dsw-alias-label-secondary: #464d6e;
--dsw-alias-label-tertiary: #646b8b;
--dsw-alias-label-dimmed: #878dab;
--dsw-alias-brand-primary: #5b5bd6;
--dsw-alias-brand-text: #151a33;
--dsw-alias-state-business-primary: #5b5bd6;
--dsw-alias-state-business-tertiary: rgba(99, 102, 241, 0.14);
--dsw-alias-link: #4f46e5;
--dsw-alias-button-primary-fill: #5b5bd6;
--dsw-alias-button-primary-hover: #4c4ac7;
--dsw-alias-button-primary-ink: #ffffff;
--dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.55);
--dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.82);
--dsw-alias-interactive-bg-hover-accent: rgba(99, 102, 241, 0.10);
--dsw-alias-interactive-bg-hover-danger: rgba(225, 29, 72, 0.10);
--dsw-alias-state-error-primary: #e11d48;
--dsw-alias-state-warn-primary: #c2610c;
--dsw-alias-state-warn-label: #8a4306;
--dsw-alias-state-warn-tertiary: rgba(251, 191, 36, 0.22);
--dsw-alias-state-success-primary: #059669;
--dsw-radius-xs: 10px;
--dsw-radius-sm: 12px;
--dsw-radius-md: 16px;
--dsw-radius-lg: 20px;
--dsw-radius-xl: 24px;
--dsw-elevation-panel: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 8px 32px rgba(49, 46, 129, 0.10), 0 0 0 1px rgba(255, 255, 255, 0.6);
--dsw-elevation-prominent: inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 24px 60px rgba(49, 46, 129, 0.18), 0 0 0 1px rgba(255, 255, 255, 0.7);
--dsh-control-border-width: 1px;
--dsh-button-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 1px 3px rgba(49, 46, 129, 0.08);
--dsh-button-hover-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 4px 14px rgba(79, 70, 229, 0.16);
--dsh-card-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 8px 30px rgba(49, 46, 129, 0.08);
--dsh-card-hover-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 16px 40px rgba(49, 46, 129, 0.14);
--dsh-surface-spotlight: rgba(255, 255, 255, 0.5);
--dsh-font-display: "Segoe UI Variable Display", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-body: "Segoe UI Variable Text", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, "Microsoft YaHei UI", monospace;
--dsh-display-weight: 650;
--dsh-display-tracking: -0.012em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="glass"] {
background-color: #eef1fb;
background-image:
radial-gradient(42% 55% at 6% 10%, rgba(129, 140, 248, 0.45) 0%, transparent 70%),
radial-gradient(38% 48% at 94% 4%, rgba(244, 114, 182, 0.32) 0%, transparent 70%),
radial-gradient(48% 52% at 80% 96%, rgba(45, 212, 191, 0.32) 0%, transparent 70%),
radial-gradient(40% 44% at 24% 100%, rgba(251, 191, 36, 0.20) 0%, transparent 70%);
}
[data-dsh-style="glass"] :where([data-dsh-card], .dsh-card, [data-dsh-panel], .dsh-panel),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="glass"], :has([data-dsh-style="glass"])) {
background: rgba(255, 255, 255, 0.55);
-webkit-backdrop-filter: blur(24px) saturate(180%);
backdrop-filter: blur(24px) saturate(180%);
border-color: rgba(255, 255, 255, 0.78);
box-shadow: var(--dsh-card-shadow);
}
[data-dsh-style="glass"] :where(.dsh-header, [data-dsh-header], .dsh-wb-header) {
background: rgba(255, 255, 255, 0.42);
-webkit-backdrop-filter: blur(24px) saturate(180%);
backdrop-filter: blur(24px) saturate(180%);
border-block-end-color: rgba(255, 255, 255, 0.72);
box-shadow: 0 1px 0 rgba(99, 102, 241, 0.06);
}
[data-dsh-style="glass"] :where(.dsh-wb-btn-primary, .dsh-btn-primary, .dsh-header-badge) {
background: linear-gradient(135deg, #6d6ff0 0%, #5b5bd6 50%, #7c4ddb 100%);
color: #ffffff;
border-color: rgba(255, 255, 255, 0.25);
box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 6px 18px rgba(91, 91, 214, 0.32);
}
[data-dsh-style="glass"] :where([data-dsh-row], .dsh-row):where([data-active="true"], [data-selected="true"], [aria-selected="true"]) {
background-color: rgba(255, 255, 255, 0.80);
box-shadow: inset 0 1px 0 #ffffff, 0 4px 16px rgba(49, 46, 129, 0.09);
}
[data-dsh-style="glass"] [role="tab"][aria-selected="true"] {
background: rgba(255, 255, 255, 0.70);
color: var(--dsw-alias-label-primary);
box-shadow: inset 0 1px 0 #ffffff, 0 2px 8px rgba(49, 46, 129, 0.08);
}
[data-dsh-style="glass"] .dsh-progress-bar {
background: linear-gradient(90deg, #818cf8 0%, #5b5bd6 55%, #c084fc 100%);
}
@supports not (backdrop-filter: blur(1px)) {
[data-dsh-style="glass"] :where([data-dsh-card], .dsh-card, [data-dsh-panel], .dsh-panel, .dsh-header, [data-dsh-header]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="glass"], :has([data-dsh-style="glass"])) {
background: rgba(255, 255, 255, 0.92);
}
}
[data-dsh-style="eink"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="eink"], :has([data-dsh-style="eink"])) {
color-scheme: light;
accent-color: #171716;
--dsw-alias-bg-base: #f2f1ec;
--dsw-alias-bg-layer-1: #eae8e1;
--dsw-alias-bg-layer-2: #e1dfd6;
--dsw-alias-bg-layer-3: #d6d3c9;
--dsw-alias-bg-overlay: #f7f6f2;
--dsw-alias-bg-module-platform: #eae8e1;
--dsw-alias-settings-card-fill: #f7f6f2;
--dsw-alias-settings-card-stroke: #9e9c93;
--dsw-specific-menu: #f7f6f2;
--dsw-alias-border-l1: #c5c2b8;
--dsw-alias-border-l2: #9e9c93;
--dsw-alias-border-l3: #78766e;
--dsw-alias-border-l4: #54534d;
--dsw-alias-label-primary: #171716;
--dsw-alias-label-secondary: #484742;
--dsw-alias-label-tertiary: #66645d;
--dsw-alias-label-dimmed: #807e76;
--dsw-alias-brand-primary: #171716;
--dsw-alias-brand-text: #171716;
--dsw-alias-state-business-primary: #171716;
--dsw-alias-state-business-tertiary: rgba(23, 23, 22, 0.10);
--dsw-alias-link: #171716;
--dsw-alias-button-primary-fill: #171716;
--dsw-alias-button-primary-hover: #2f2f2c;
--dsw-alias-button-primary-ink: #f7f6f2;
--dsw-alias-interactive-bg-hover: rgba(23, 23, 22, 0.06);
--dsw-alias-interactive-bg-active: rgba(23, 23, 22, 0.12);
--dsw-alias-interactive-bg-hover-accent: rgba(23, 23, 22, 0.08);
--dsw-alias-interactive-bg-hover-danger: rgba(23, 23, 22, 0.10);
--dsw-alias-state-error-primary: #2d2c28;
--dsw-alias-state-warn-primary: #45443e;
--dsw-alias-state-warn-label: #171716;
--dsw-alias-state-warn-tertiary: #e6e4db;
--dsw-alias-state-success-primary: #242422;
--dsw-radius-xs: 2px;
--dsw-radius-sm: 3px;
--dsw-radius-md: 4px;
--dsw-radius-lg: 4px;
--dsw-radius-xl: 4px;
--dsw-elevation-panel: 0 0 0 1px #9e9c93;
--dsw-elevation-prominent: 0 2px 0 #9e9c93, 0 0 0 1px #78766e;
--dsh-control-border-width: 1px;
--dsh-motion-fast: 60ms;
--dsh-motion-base: 60ms;
--dsh-motion-dialog: 60ms;
--dsh-button-shadow: none;
--dsh-button-hover-shadow: none;
--dsh-card-shadow: none;
--dsh-card-hover-shadow: none;
--dsh-surface-spotlight: rgba(23, 23, 22, 0.06);
--dsh-font-display: "Palatino Linotype", Georgia, "Noto Serif SC SemiBold", "Noto Serif SC", "STZhongsong", "华文中宋", serif;
--dsh-font-body: Georgia, "Noto Serif SC", "STSong", "华文宋体", serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: normal;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="eink"] :where([data-dsh-card], .dsh-card, [data-dsh-panel], .dsh-panel) {
border: 1px solid #9e9c93;
box-shadow: none;
}
[data-dsh-style="eink"] :where([data-dsh-row], .dsh-row) {
border-block-end: 1px solid #c5c2b8;
}
[data-dsh-style="eink"] :where(button, [role="button"], [data-dsh-card], .dsh-card, [data-dsh-row], .dsh-row) {
translate: none !important;
scale: none !important;
transition-duration: 60ms;
}
[data-dsh-style="blueprint"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="blueprint"], :has([data-dsh-style="blueprint"])) {
color-scheme: light;
accent-color: #e05a2b;
--dsw-alias-bg-base: #eaf3fb;
--dsw-alias-bg-layer-1: #f4f9fe;
--dsw-alias-bg-layer-2: #dfeef9;
--dsw-alias-bg-layer-3: #cfe3f4;
--dsw-alias-bg-overlay: #f7fbff;
--dsw-alias-bg-module-platform: #e3f0fa;
--dsw-alias-settings-card-fill: rgba(244, 249, 254, 0.92);
--dsw-alias-settings-card-stroke: #1b5e8a;
--dsw-specific-menu: rgba(247, 251, 255, 0.98);
--dsw-alias-border-l1: rgba(27, 94, 138, 0.28);
--dsw-alias-border-l2: #1b5e8a;
--dsw-alias-border-l3: #0d3b66;
--dsw-alias-border-l4: #092b4c;
--dsw-alias-label-primary: #0d3b66;
--dsw-alias-label-secondary: #1d4e78;
--dsw-alias-label-tertiary: #3b6f99;
--dsw-alias-label-dimmed: #5b89ad;
--dsw-alias-brand-primary: #e05a2b;
--dsw-alias-brand-text: #0d3b66;
--dsw-alias-state-business-primary: #e05a2b;
--dsw-alias-state-business-tertiary: rgba(224, 90, 43, 0.14);
--dsw-alias-link: #0d3b66;
--dsw-alias-button-primary-fill: #e05a2b;
--dsw-alias-button-primary-hover: #c94b20;
--dsw-alias-button-primary-ink: #ffffff;
--dsw-alias-interactive-bg-hover: rgba(27, 94, 138, 0.08);
--dsw-alias-interactive-bg-active: rgba(224, 90, 43, 0.13);
--dsw-alias-interactive-bg-hover-accent: rgba(224, 90, 43, 0.12);
--dsw-alias-interactive-bg-hover-danger: rgba(185, 45, 38, 0.12);
--dsw-alias-state-error-primary: #b92d26;
--dsw-alias-state-warn-primary: #c05614;
--dsw-alias-state-warn-label: #7c3408;
--dsw-alias-state-warn-tertiary: #fce9d8;
--dsw-alias-state-success-primary: #156d5b;
--dsw-radius-xs: 2px;
--dsw-radius-sm: 2px;
--dsw-radius-md: 3px;
--dsw-radius-lg: 4px;
--dsw-radius-xl: 4px;
--dsw-elevation-panel: 0 0 0 1px #1b5e8a;
--dsw-elevation-prominent: 0 8px 24px rgba(13, 59, 102, 0.14), 0 0 0 1px #1b5e8a;
--dsh-control-border-width: 1px;
--dsh-button-shadow: none;
--dsh-button-hover-shadow: 0 2px 0 #1b5e8a;
--dsh-card-shadow: 0 0 0 1px #1b5e8a;
--dsh-card-hover-shadow: 0 3px 0 #1b5e8a;
--dsh-surface-spotlight: rgba(27, 94, 138, 0.09);
--dsh-font-display: "Cascadia Mono SemiBold", "Cascadia Mono", "STZhongsong", "华文中宋", "FangSong", "仿宋", monospace;
--dsh-font-body: "Cascadia Mono", "STFangsong", "华文仿宋", "FangSong", "仿宋", monospace;
--dsh-font-mono: "Cascadia Mono", "STFangsong", "华文仿宋", "FangSong", "仿宋", monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: 0.02em;
--dsh-body-tracking: 0.02em;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="blueprint"] {
background-color: #eaf3fb;
background-image:
linear-gradient(to right, rgba(18, 78, 120, 0.09) 1px, transparent 1px),
linear-gradient(to bottom, rgba(18, 78, 120, 0.09) 1px, transparent 1px),
linear-gradient(to right, rgba(18, 78, 120, 0.045) 1px, transparent 1px),
linear-gradient(to bottom, rgba(18, 78, 120, 0.045) 1px, transparent 1px);
background-size: 24px 24px, 24px 24px, 6px 6px, 6px 6px;
}
[data-dsh-style="blueprint"] :where(.dsh-header, [data-dsh-header], .dsh-wb-header) {
background: rgba(244, 249, 254, 0.90);
border-block-end: 1px solid #1b5e8a;
}
[data-dsh-style="blueprint"] :where([data-dsh-card], .dsh-card) {
position: relative;
border: 1px solid #1b5e8a;
background: rgba(244, 249, 254, 0.92);
}
[data-dsh-style="blueprint"] :where([data-dsh-card], .dsh-card):not([role="tab"])::after {
content: "+";
position: absolute;
inset-block-start: 4px;
inset-inline-end: 6px;
font-family: ui-monospace, "Cascadia Mono", Menlo, Consolas, monospace;
font-size: 11px;
line-height: 1;
color: #e05a2b;
opacity: 0.78;
pointer-events: none;
}
[data-dsh-style="blueprint"] :where(button:not([role="tab"]), .dsh-btn) {
border: 1px solid #1b5e8a;
}
[data-dsh-style="risograph"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="risograph"], :has([data-dsh-style="risograph"])) {
color-scheme: light;
accent-color: #ff3e7f;
--dsw-alias-bg-base: #faf6ee;
--dsw-alias-bg-layer-1: #f5efe2;
--dsw-alias-bg-layer-2: #ede4d1;
--dsw-alias-bg-layer-3: #e3d7be;
--dsw-alias-bg-overlay: #fffdf7;
--dsw-alias-bg-module-platform: #f5efe2;
--dsw-alias-settings-card-fill: #fffdf7;
--dsw-alias-settings-card-stroke: #18181b;
--dsw-specific-menu: #fffdf7;
--dsw-alias-border-l1: #d4cbb8;
--dsw-alias-border-l2: #18181b;
--dsw-alias-border-l3: #18181b;
--dsw-alias-border-l4: #18181b;
--dsw-alias-label-primary: #18181b;
--dsw-alias-label-secondary: #3f3f46;
--dsw-alias-label-tertiary: #52525b;
--dsw-alias-label-dimmed: #71717a;
--dsw-alias-brand-primary: #ff3e7f;
--dsw-alias-brand-text: #18181b;
--dsw-alias-state-business-primary: #ff3e7f;
--dsw-alias-state-business-tertiary: rgba(255, 62, 127, 0.14);
--dsw-alias-link: #2563eb;
--dsw-alias-button-primary-fill: #ff3e7f;
--dsw-alias-button-primary-hover: #e62e6d;
--dsw-alias-button-primary-ink: #ffffff;
--dsw-alias-interactive-bg-hover: rgba(253, 224, 71, 0.38);
--dsw-alias-interactive-bg-active: #fde047;
--dsw-alias-interactive-bg-hover-accent: rgba(37, 99, 235, 0.14);
--dsw-alias-interactive-bg-hover-danger: rgba(255, 62, 127, 0.18);
--dsw-alias-state-error-primary: #dc2626;
--dsw-alias-state-warn-primary: #ca8a04;
--dsw-alias-state-warn-label: #713f12;
--dsw-alias-state-warn-tertiary: #fef08a;
--dsw-alias-state-success-primary: #15803d;
--dsw-radius-xs: 3px;
--dsw-radius-sm: 4px;
--dsw-radius-md: 6px;
--dsw-radius-lg: 8px;
--dsw-radius-xl: 10px;
--dsw-elevation-panel: 4px 4px 0px #2563eb;
--dsw-elevation-prominent: 4px 4px 0px #ff3e7f;
--dsh-control-border-width: 2px;
--dsh-button-shadow: 3px 3px 0px #18181b;
--dsh-button-hover-shadow: 4px 4px 0px #2563eb;
--dsh-card-shadow: 4px 4px 0px #2563eb;
--dsh-card-hover-shadow: 5px 5px 0px #ff3e7f;
--dsh-surface-spotlight: rgba(253, 224, 71, 0.35);
--dsh-font-display: Impact, "Arial Black", "Noto Sans SC Black", "SimHei", "黑体", sans-serif;
--dsh-font-body: "Source Sans 3", "Noto Sans SC Medium", "Noto Sans SC", sans-serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, monospace;
--dsh-display-weight: 900;
--dsh-display-tracking: -0.02em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="risograph"] :where(.dsh-header, [data-dsh-header], .dsh-wb-header) {
background-color: #fffdf7;
background-image: radial-gradient(rgba(255, 62, 127, 0.15) 1px, transparent 0);
background-size: 7px 7px;
border-block-end: 2px solid #18181b;
}
[data-dsh-style="risograph"] :where(button:not([role="tab"]), .dsh-btn),
:where([role="dialog"], [role="alertdialog"], dialog):where([data-dsh-style="risograph"], :has([data-dsh-style="risograph"])) :where(button:not([role="tab"]), .dsh-btn) {
border: 2px solid #18181b;
box-shadow: 3px 3px 0px #18181b;
}
[data-dsh-style="risograph"] :where([data-dsh-card], .dsh-card, [data-dsh-panel], .dsh-panel) {
border: 2px solid #18181b;
box-shadow: 4px 4px 0px #2563eb;
}
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="risograph"], :has([data-dsh-style="risograph"])) {
border: 2px solid #18181b !important;
box-shadow: 4px 4px 0px #ff3e7f !important;
}
[data-dsh-style="risograph"] [role="tab"][aria-selected="true"] {
background: #fde047;
color: #18181b;
font-weight: 700;
}
[data-dsh-style="risograph"] [role="tab"][aria-selected="true"]::after,
[data-dsh-style="risograph"] .dsh-tab-indicator {
border-block-end-color: #ff3e7f;
border-block-end-width: 3px;
}
[data-dsh-style="win98"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="win98"], :has([data-dsh-style="win98"])) {
color-scheme: light;
accent-color: #005fb8;
--dsw-alias-bg-base: #eff1f5;
--dsw-alias-bg-layer-1: rgba(255, 255, 255, 0.50);
--dsw-alias-bg-layer-2: #e8eaee;
--dsw-alias-bg-layer-3: #dde0e6;
--dsw-alias-bg-overlay: #ffffff;
--dsw-alias-bg-module-platform: rgba(255, 255, 255, 0.40);
--dsw-alias-settings-card-fill: rgba(255, 255, 255, 0.72);
--dsw-alias-settings-card-stroke: rgba(0, 0, 0, 0.06);
--dsw-specific-menu: rgba(252, 252, 252, 0.88);
--dsw-alias-border-l1: rgba(0, 0, 0, 0.06);
--dsw-alias-border-l2: rgba(0, 0, 0, 0.10);
--dsw-alias-border-l3: rgba(0, 0, 0, 0.16);
--dsw-alias-border-l4: rgba(0, 0, 0, 0.45);
--dsw-alias-label-primary: #1a1a1a;
--dsw-alias-label-secondary: #5c5c5c;
--dsw-alias-label-tertiary: #6f6f6f;
--dsw-alias-label-dimmed: #8a8a8a;
--dsw-alias-brand-primary: #005fb8;
--dsw-alias-brand-text: #1a1a1a;
--dsw-alias-state-business-primary: #005fb8;
--dsw-alias-state-business-tertiary: rgba(0, 95, 184, 0.10);
--dsw-alias-link: #005fb8;
--dsw-alias-button-primary-fill: #005fb8;
--dsw-alias-button-primary-hover: #196ebf;
--dsw-alias-button-primary-ink: #ffffff;
--dsw-alias-interactive-bg-hover: rgba(0, 0, 0, 0.037);
--dsw-alias-interactive-bg-active: rgba(0, 0, 0, 0.06);
--dsw-alias-interactive-bg-hover-accent: rgba(0, 95, 184, 0.08);
--dsw-alias-interactive-bg-hover-danger: rgba(196, 43, 28, 0.08);
--dsw-alias-state-error-primary: #c42b1c;
--dsw-alias-state-warn-primary: #9d5d00;
--dsw-alias-state-warn-label: #6b3f00;
--dsw-alias-state-warn-tertiary: #fff4ce;
--dsw-alias-state-success-primary: #0f7b0f;
--dsw-radius-xs: 4px;
--dsw-radius-sm: 4px;
--dsw-radius-md: 8px;
--dsw-radius-lg: 8px;
--dsw-radius-xl: 8px;
--dsw-elevation-panel: 0 2px 4px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.06);
--dsw-elevation-prominent: 0 8px 16px rgba(0, 0, 0, 0.14), 0 0 0 1px rgba(0, 0, 0, 0.06);
--dsh-control-border-width: 1px;
--dsh-button-shadow: inset 0 -1px 0 rgba(0, 0, 0, 0.10);
--dsh-button-hover-shadow: inset 0 -1px 0 rgba(0, 0, 0, 0.10);
--dsh-card-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
--dsh-card-hover-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
--dsh-surface-spotlight: rgba(0, 0, 0, 0.03);
--dsh-font-display: "Segoe UI Variable Display", "Segoe UI", "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-body: "Segoe UI Variable Text", "Segoe UI", "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-mono: "Cascadia Mono", "Cascadia Code", Consolas, "Microsoft YaHei UI", monospace;
--dsh-display-weight: 600;
--dsh-display-tracking: normal;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="win98"] {
background-color: #eff1f5;
background-image: linear-gradient(135deg, #e6ecf6 0%, #f3f1f0 55%, #eeedf4 100%);
}
[data-dsh-style="win98"] :where(.dsh-header, [data-dsh-header], .dsh-wb-header) {
background: rgba(255, 255, 255, 0.45);
border-block-end: 1px solid rgba(0, 0, 0, 0.06);
}
[data-dsh-style="win98"] :where([data-dsh-card], .dsh-card, [data-dsh-panel], .dsh-panel) {
background: rgba(255, 255, 255, 0.72);
border: 1px solid rgba(0, 0, 0, 0.06);
box-shadow: var(--dsh-card-shadow);
}
[data-dsh-style="win98"] :where(.dsh-wb-btn-primary, .dsh-btn-primary) {
background: #005fb8;
color: #ffffff;
border-color: rgba(255, 255, 255, 0.08);
box-shadow: inset 0 -1px 0 rgba(0, 0, 0, 0.28);
}
[data-dsh-style="win98"] .dsh-header-badge {
background: linear-gradient(135deg, #0a7fd9 0%, #005fb8 100%);
color: #ffffff;
border-radius: 6px;
}
[data-dsh-style="win98"] :where([data-dsh-row], .dsh-row):where([data-active="true"], [data-selected="true"], [aria-selected="true"]) {
background:
linear-gradient(#005fb8, #005fb8) 1px 50% / 3px 16px no-repeat,
rgba(0, 0, 0, 0.05);
}
[data-dsh-style="win98"] [role="tab"][aria-selected="true"]::after {
inset-inline: calc(50% - 8px);
border-block-end-width: 3px;
border-block-end-color: #005fb8;
border-radius: 3px;
}
[data-dsh-style="win98"] :where(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), select, textarea) {
background-color: rgba(255, 255, 255, 0.78);
border-block-end-color: rgba(0, 0, 0, 0.42);
}
[data-dsh-style="win98"] :where(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), select, textarea):focus {
background-color: #ffffff;
border-block-end-color: #005fb8;
box-shadow: inset 0 -1px 0 #005fb8;
}
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="win98"], :has([data-dsh-style="win98"])) {
background: rgba(252, 252, 252, 0.86);
-webkit-backdrop-filter: blur(30px) saturate(125%);
backdrop-filter: blur(30px) saturate(125%);
}
[data-dsh-style="win98"] .dsh-progress-bar {
background: #005fb8;
}
[data-dsh-style="songhui"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="songhui"], :has([data-dsh-style="songhui"])) {
color-scheme: light;
accent-color: #b83b2a;
--dsw-alias-bg-base: #f7f3e8;
--dsw-alias-bg-layer-1: #f0ead9;
--dsw-alias-bg-layer-2: #e7dec8;
--dsw-alias-bg-layer-3: #dcd0b4;
--dsw-alias-bg-overlay: #fbf9f2;
--dsw-alias-bg-module-platform: #ede6d4;
--dsw-alias-settings-card-fill: #fbf9f2;
--dsw-alias-settings-card-stroke: #d4c4a2;
--dsw-specific-menu: #fbf9f2;
--dsw-alias-border-l1: #e4dac2;
--dsw-alias-border-l2: #cfbda0;
--dsw-alias-border-l3: #b8a382;
--dsw-alias-border-l4: #9d8765;
--dsw-alias-label-primary: #252019;
--dsw-alias-label-secondary: #5c5142;
--dsw-alias-label-tertiary: #7d705e;
--dsw-alias-label-dimmed: #998c79;
--dsw-alias-brand-primary: #b83b2a;
--dsw-alias-brand-text: #252019;
--dsw-alias-state-business-primary: #b83b2a;
--dsw-alias-state-business-tertiary: rgba(184, 59, 42, 0.12);
--dsw-alias-link: #9e2f20;
--dsw-alias-button-primary-fill: #b83b2a;
--dsw-alias-button-primary-hover: #9f3021;
--dsw-alias-button-primary-ink: #fbf9f2;
--dsw-alias-interactive-bg-hover: rgba(184, 59, 42, 0.065);
--dsw-alias-interactive-bg-active: rgba(184, 59, 42, 0.13);
--dsw-alias-interactive-bg-hover-accent: rgba(184, 59, 42, 0.11);
--dsw-alias-interactive-bg-hover-danger: rgba(184, 59, 42, 0.15);
--dsw-alias-state-error-primary: #a62b1c;
--dsw-alias-state-warn-primary: #9c6216;
--dsw-alias-state-warn-label: #704309;
--dsw-alias-state-warn-tertiary: #f7ecd1;
--dsw-alias-state-success-primary: #2e664b;
--dsw-radius-xs: 2px;
--dsw-radius-sm: 2px;
--dsw-radius-md: 3px;
--dsw-radius-lg: 4px;
--dsw-radius-xl: 4px;
--dsw-elevation-panel: 0 2px 10px rgba(66, 52, 32, 0.06), 0 0 0 1px #cfbda0;
--dsw-elevation-prominent: 0 12px 30px rgba(66, 52, 32, 0.14), 0 0 0 1px #b8a382;
--dsh-control-border-width: 1px;
--dsh-button-hover-shadow: 0 2px 6px rgba(184, 59, 42, 0.12);
--dsh-card-shadow: 0 1px 2px rgba(66, 52, 32, 0.05);
--dsh-card-hover-shadow: 0 6px 16px rgba(66, 52, 32, 0.09);
--dsh-surface-spotlight: rgba(184, 59, 42, 0.07);
--dsh-font-display: "STZhongsong", "华文中宋", "Noto Serif SC Black", "SimSun", "宋体", serif;
--dsh-font-body: "Palatino Linotype", "STKaiti", "华文楷体", "KaiTi", "楷体", "Noto Serif SC", serif;
--dsh-font-mono: "Cascadia Mono", Consolas, "STFangsong", "华文仿宋", monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: 0.04em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="songhui"] {
background-color: #f7f3e8;
background-image:
radial-gradient(rgba(196, 152, 64, 0.18) 1px, transparent 0),
radial-gradient(rgba(196, 152, 64, 0.11) 0.75px, transparent 0);
background-size: 18px 18px, 29px 29px;
background-position: 0 0, 9px 7px;
}
[data-dsh-style="songhui"] :where(.pageHeader, .dsh-header, [data-dsh-header], .dsh-wb-header) {
background: rgba(251, 249, 242, 0.90);
border-block-end: 3px double #b83b2a;
}
[data-dsh-style="songhui"] :where(.dsh-wb-btn-primary, .dsh-btn-primary, .dsh-header-badge) {
background: #b83b2a;
color: #fbf9f2;
border-color: #9e2f20;
border-radius: 2px;
box-shadow: inset 0 0 0 1px rgba(251, 249, 242, 0.28);
}
[data-dsh-style="frutiger"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="frutiger"], :has([data-dsh-style="frutiger"])) {
color-scheme: light;
accent-color: #0284c7;
--dsw-alias-bg-base: #e4f4ff;
--dsw-alias-bg-layer-1: rgba(255, 255, 255, 0.40);
--dsw-alias-bg-layer-2: rgba(255, 255, 255, 0.55);
--dsw-alias-bg-layer-3: rgba(255, 255, 255, 0.70);
--dsw-alias-bg-overlay: #fbfdff;
--dsw-alias-bg-module-platform: rgba(255, 255, 255, 0.36);
--dsw-alias-settings-card-fill: rgba(255, 255, 255, 0.42);
--dsw-alias-settings-card-stroke: rgba(255, 255, 255, 0.90);
--dsw-specific-menu: rgba(244, 251, 255, 0.90);
--dsw-alias-border-l1: rgba(14, 165, 233, 0.14);
--dsw-alias-border-l2: rgba(14, 165, 233, 0.24);
--dsw-alias-border-l3: rgba(2, 132, 199, 0.36);
--dsw-alias-border-l4: rgba(3, 105, 161, 0.50);
--dsw-alias-label-primary: #072a44;
--dsw-alias-label-secondary: #2b5675;
--dsw-alias-label-tertiary: #4b7593;
--dsw-alias-label-dimmed: #6f94ae;
--dsw-alias-brand-primary: #0284c7;
--dsw-alias-brand-text: #072a44;
--dsw-alias-state-business-primary: #0284c7;
--dsw-alias-state-business-tertiary: rgba(14, 165, 233, 0.16);
--dsw-alias-link: #0369a1;
--dsw-alias-button-primary-fill: #0284c7;
--dsw-alias-button-primary-hover: #0369a1;
--dsw-alias-button-primary-ink: #ffffff;
--dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.50);
--dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.78);
--dsw-alias-interactive-bg-hover-accent: rgba(56, 189, 248, 0.16);
--dsw-alias-interactive-bg-hover-danger: rgba(225, 29, 72, 0.10);
--dsw-alias-state-error-primary: #e11d48;
--dsw-alias-state-warn-primary: #c2610c;
--dsw-alias-state-warn-label: #8a4306;
--dsw-alias-state-warn-tertiary: rgba(253, 224, 71, 0.30);
--dsw-alias-state-success-primary: #0d9488;
--dsw-radius-xs: 12px;
--dsw-radius-sm: 999px;
--dsw-radius-md: 20px;
--dsw-radius-lg: 24px;
--dsw-radius-xl: 28px;
--dsw-elevation-panel: inset 1px 1px 0 rgba(255, 255, 255, 0.95), inset -1px -1px 0 rgba(255, 255, 255, 0.45), 0 10px 30px rgba(2, 132, 199, 0.12);
--dsw-elevation-prominent: inset 1px 1px 0 rgba(255, 255, 255, 0.98), inset -1px -1px 0 rgba(255, 255, 255, 0.5), 0 24px 56px rgba(2, 132, 199, 0.20);
--dsh-control-border-width: 1px;
--dsh-button-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(255, 255, 255, 0.35), 0 2px 8px rgba(2, 132, 199, 0.10);
--dsh-button-hover-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95), inset 0 -1px 0 rgba(255, 255, 255, 0.4), 0 6px 16px rgba(2, 132, 199, 0.18);
--dsh-card-shadow: inset 1px 1px 0 rgba(255, 255, 255, 0.95), inset -1px -1px 0 rgba(255, 255, 255, 0.4), 0 10px 30px rgba(2, 132, 199, 0.10);
--dsh-card-hover-shadow: inset 1px 1px 0 rgba(255, 255, 255, 0.98), inset -1px -1px 0 rgba(255, 255, 255, 0.45), 0 18px 40px rgba(2, 132, 199, 0.16);
--dsh-surface-spotlight: rgba(255, 255, 255, 0.45);
--dsh-font-display: "Segoe UI Variable Display", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-body: "Segoe UI Variable Text", "Segoe UI", "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, "Microsoft YaHei UI", monospace;
--dsh-display-weight: 650;
--dsh-display-tracking: -0.01em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="frutiger"] {
background-color: #e4f4ff;
background-image:
radial-gradient(50% 42% at 16% 0%, rgba(255, 255, 255, 0.95) 0%, transparent 70%),
radial-gradient(45% 55% at 100% 30%, rgba(56, 189, 248, 0.30) 0%, transparent 70%),
radial-gradient(55% 50% at 0% 100%, rgba(34, 211, 238, 0.26) 0%, transparent 70%),
linear-gradient(180deg, #dff2ff 0%, #eef9ff 50%, #e2f5ff 100%);
}
[data-dsh-style="frutiger"] :where([data-dsh-card], .dsh-card, [data-dsh-panel], .dsh-panel, .dsh-header, [data-dsh-header]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="frutiger"], :has([data-dsh-style="frutiger"])) {
background: linear-gradient(160deg, rgba(255, 255, 255, 0.64) 0%, rgba(255, 255, 255, 0.32) 100%);
-webkit-backdrop-filter: blur(16px) saturate(210%) brightness(1.04);
backdrop-filter: blur(16px) saturate(210%) brightness(1.04);
border-color: rgba(255, 255, 255, 0.85);
box-shadow: var(--dsh-card-shadow);
}
[data-dsh-style="frutiger"] :where(.dsh-header, [data-dsh-header]) {
box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 1px 0 rgba(14, 165, 233, 0.10);
}
[data-dsh-style="frutiger"] :where(button:not([role="tab"]), .dsh-btn),
:where([role="dialog"], [role="alertdialog"], dialog):where([data-dsh-style="frutiger"], :has([data-dsh-style="frutiger"])) :where(button:not([role="tab"]), .dsh-btn) {
border-radius: 999px;
border: 1px solid rgba(255, 255, 255, 0.9);
background: linear-gradient(180deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.46) 100%);
box-shadow: var(--dsh-button-shadow);
}
[data-dsh-style="frutiger"] :where(.dsh-wb-btn-primary, .dsh-btn-primary, .dsh-header-badge) {
border-radius: 999px;
border: 1px solid rgba(255, 255, 255, 0.45);
color: #ffffff;
background: linear-gradient(180deg, #4cc3fa 0%, #0ea5e9 45%, #0284c7 100%);
box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), inset 0 -2px 6px rgba(3, 105, 161, 0.35), 0 6px 18px rgba(14, 165, 233, 0.35);
}
[data-dsh-style="frutiger"] :where([data-dsh-row], .dsh-row):where([data-active="true"], [data-selected="true"], [aria-selected="true"]) {
background-color: rgba(255, 255, 255, 0.72);
box-shadow: inset 1px 1px 0 #ffffff, 0 4px 14px rgba(2, 132, 199, 0.10);
}
[data-dsh-style="frutiger"] [role="tab"][aria-selected="true"] {
background: rgba(255, 255, 255, 0.66);
border-radius: 999px;
color: var(--dsw-alias-label-primary);
box-shadow: inset 0 1px 0 #ffffff, 0 2px 8px rgba(2, 132, 199, 0.12);
}
[data-dsh-style="frutiger"] [role="tab"][aria-selected="true"]::after {
inset-inline: 40%;
border-radius: 3px;
}
[data-dsh-style="frutiger"] .dsh-progress-bar {
background: linear-gradient(90deg, #67e8f9 0%, #0ea5e9 55%, #0284c7 100%);
box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5);
}
@supports not (backdrop-filter: blur(1px)) {
[data-dsh-style="frutiger"] :where([data-dsh-card], .dsh-card, [data-dsh-panel], .dsh-panel, .dsh-header, [data-dsh-header]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="frutiger"], :has([data-dsh-style="frutiger"])) {
background: rgba(255, 255, 255, 0.92);
}
}
[data-dsh-style="gazette"],
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="gazette"], :has([data-dsh-style="gazette"])) {
color-scheme: light;
accent-color: #9b1c1c;
--dsw-alias-bg-base: #f6f3ec;
--dsw-alias-bg-layer-1: #ede8dd;
--dsw-alias-bg-layer-2: #e3dccd;
--dsw-alias-bg-layer-3: #d6cebc;
--dsw-alias-bg-overlay: #faf8f3;
--dsw-alias-bg-module-platform: #ebe5d8;
--dsw-alias-settings-card-fill: #faf8f3;
--dsw-alias-settings-card-stroke: #161514;
--dsw-specific-menu: #faf8f3;
--dsw-alias-border-l1: #cec6b6;
--dsw-alias-border-l2: #161514;
--dsw-alias-border-l3: #161514;
--dsw-alias-border-l4: #161514;
--dsw-alias-label-primary: #161514;
--dsw-alias-label-secondary: #43403c;
--dsw-alias-label-tertiary: #635f59;
--dsw-alias-label-dimmed: #827d75;
--dsw-alias-brand-primary: #9b1c1c;
--dsw-alias-brand-text: #161514;
--dsw-alias-state-business-primary: #9b1c1c;
--dsw-alias-state-business-tertiary: rgba(155, 28, 28, 0.12);
--dsw-alias-link: #9b1c1c;
--dsw-alias-button-primary-fill: #161514;
--dsw-alias-button-primary-hover: #2d2b28;
--dsw-alias-button-primary-ink: #faf8f3;
--dsw-alias-interactive-bg-hover: rgba(22, 21, 20, 0.06);
--dsw-alias-interactive-bg-active: rgba(155, 28, 28, 0.11);
--dsw-alias-interactive-bg-hover-accent: rgba(155, 28, 28, 0.10);
--dsw-alias-interactive-bg-hover-danger: rgba(155, 28, 28, 0.14);
--dsw-alias-state-error-primary: #9b1c1c;
--dsw-alias-state-warn-primary: #9a5b08;
--dsw-alias-state-warn-label: #6e3f04;
--dsw-alias-state-warn-tertiary: #f6ead2;
--dsw-alias-state-success-primary: #1f5c3a;
--dsw-radius-xs: 0px;
--dsw-radius-sm: 1px;
--dsw-radius-md: 2px;
--dsw-radius-lg: 2px;
--dsw-radius-xl: 2px;
--dsw-elevation-panel: 0 1px 0 #161514, 0 0 0 1px #161514;
--dsw-elevation-prominent: 3px 3px 0 #161514, 0 0 0 1px #161514;
--dsh-control-border-width: 1px;
--dsh-button-shadow: none;
--dsh-button-hover-shadow: 0 2px 0 #161514;
--dsh-card-shadow: none;
--dsh-card-hover-shadow: 2px 2px 0 #161514;
--dsh-surface-spotlight: rgba(155, 28, 28, 0.06);
--dsh-font-display: Garamond, Georgia, "STZhongsong", "华文中宋", "Noto Serif SC Black", serif;
--dsh-font-body: Georgia, "Noto Serif SC", "STSong", "华文宋体", serif;
--dsh-font-mono: "Cascadia Mono", Consolas, "Courier New", monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: -0.01em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
[data-dsh-style="gazette"] {
background-color: #f6f3ec;
}
[data-dsh-style="gazette"] :where(.pageHeader, .dsh-header, [data-dsh-header], .dsh-wb-header) {
background: #faf8f3;
border-block-end: 4px double #161514;
}
[data-dsh-style="gazette"] :where([data-dsh-card], .dsh-card, [data-dsh-panel], .dsh-panel) {
background: #faf8f3;
border: 1px solid #161514;
border-radius: 2px;
box-shadow: none;
}
[data-dsh-style="gazette"] :where([data-dsh-row], .dsh-row) {
border-block-end: 1px solid #161514;
}
[data-dsh-style="gazette"] .dsh-split-leading {
border-inline-end: 1px solid #161514;
}
[data-dsh-style="gazette"] .dsh-split-resizer::before {
background: #161514;
}
[data-dsh-style="gazette"] :where(button:not([role="tab"]), .dsh-btn),
:where([role="dialog"], [role="alertdialog"], dialog):where([data-dsh-style="gazette"], :has([data-dsh-style="gazette"])) :where(button:not([role="tab"]), .dsh-btn) {
border: 1px solid #161514;
border-radius: 1px;
}
[data-dsh-style="gazette"] :where(.dsh-wb-btn-primary, .dsh-btn-primary) {
background: #161514;
color: #faf8f3;
border-color: #161514;
}
[data-dsh-style="gazette"] :where(.dsh-wb-btn-primary, .dsh-btn-primary):hover:not(:disabled) {
background: #9b1c1c;
border-color: #9b1c1c;
}
[data-dsh-style="gazette"] .dsh-header-badge {
background: #9b1c1c;
color: #faf8f3;
border-radius: 1px;
}
[data-dsh-style="gazette"] [role="tab"][aria-selected="true"]::after,
[data-dsh-style="gazette"] .dsh-tab-indicator {
border-block-end-color: #9b1c1c;
border-block-end-width: 2.5px;
}
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="gazette"], :has([data-dsh-style="gazette"])) {
border: 1px solid #161514 !important;
border-radius: 2px !important;
}
:root[data-dsh-font="songkai"] [data-dsh-style],
:root[data-dsh-font="songkai"] [data-dsh-portal-synced],
:root[data-dsh-font="songkai"] :where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]),
[data-dsh-style][data-dsh-font="songkai"],
[data-dsh-portal-synced][data-dsh-font="songkai"] {
--dsh-font-display: "STZhongsong", "华文中宋", "Noto Serif SC Black", "SimSun", "宋体", serif;
--dsh-font-body: "Palatino Linotype", "STKaiti", "华文楷体", "KaiTi", "楷体", "Noto Serif SC", serif;
--dsh-font-mono: "Cascadia Mono", Consolas, "STFangsong", "华文仿宋", monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: 0.04em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
:root[data-dsh-font="fangsong"] [data-dsh-style],
:root[data-dsh-font="fangsong"] [data-dsh-portal-synced],
:root[data-dsh-font="fangsong"] :where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]),
[data-dsh-style][data-dsh-font="fangsong"],
[data-dsh-portal-synced][data-dsh-font="fangsong"] {
--dsh-font-display: "Cascadia Mono SemiBold", "Cascadia Mono", "STZhongsong", "华文中宋", "FangSong", "仿宋", monospace;
--dsh-font-body: "Cascadia Mono", "STFangsong", "华文仿宋", "FangSong", "仿宋", monospace;
--dsh-font-mono: "Cascadia Mono", "STFangsong", "华文仿宋", "FangSong", "仿宋", monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: 0.02em;
--dsh-body-tracking: 0.02em;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
:root[data-dsh-font="poster"] [data-dsh-style],
:root[data-dsh-font="poster"] [data-dsh-portal-synced],
:root[data-dsh-font="poster"] :where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]),
[data-dsh-style][data-dsh-font="poster"],
[data-dsh-portal-synced][data-dsh-font="poster"] {
--dsh-font-display: Impact, "Arial Black", "Noto Sans SC Black", "SimHei", "黑体", sans-serif;
--dsh-font-body: "Source Sans 3", "Noto Sans SC Medium", "Noto Sans SC", sans-serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, monospace;
--dsh-display-weight: 900;
--dsh-display-tracking: -0.02em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
:root[data-dsh-font="retro98"] [data-dsh-style],
:root[data-dsh-font="retro98"] [data-dsh-portal-synced],
:root[data-dsh-font="retro98"] :where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]),
[data-dsh-style][data-dsh-font="retro98"],
[data-dsh-portal-synced][data-dsh-font="retro98"] {
--dsh-font-display: Tahoma, "SimSun", "NSimSun", "宋体", "新宋体", sans-serif;
--dsh-font-body: Tahoma, "SimSun", "NSimSun", "宋体", "新宋体", sans-serif;
--dsh-font-mono: "Fixedsys", Consolas, "Courier New", "SimSun", "宋体", monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: normal;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
:root[data-dsh-font="serif"] [data-dsh-style],
:root[data-dsh-font="serif"] [data-dsh-portal-synced],
:root[data-dsh-font="serif"] :where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]),
[data-dsh-style][data-dsh-font="serif"],
[data-dsh-portal-synced][data-dsh-font="serif"] {
--dsh-font-display: "Palatino Linotype", Georgia, "Noto Serif SC SemiBold", "Noto Serif SC", "STZhongsong", "华文中宋", serif;
--dsh-font-body: Georgia, "Noto Serif SC", "STSong", "华文宋体", serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: -0.01em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
:root[data-dsh-font="arcade"] [data-dsh-style],
:root[data-dsh-font="arcade"] [data-dsh-portal-synced],
:root[data-dsh-font="arcade"] :where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]),
[data-dsh-style][data-dsh-font="arcade"],
[data-dsh-portal-synced][data-dsh-font="arcade"] {
--dsh-font-display: "Cascadia Code SemiBold", "Cascadia Code", "YouYuan", "幼圆", "Noto Sans SC", monospace;
--dsh-font-body: "Cascadia Code", "Cascadia Mono", "YouYuan", "幼圆", "Noto Sans SC", monospace;
--dsh-font-mono: "Cascadia Mono", "Cascadia Code", "YouYuan", "幼圆", Consolas, monospace;
--dsh-display-weight: 700;
--dsh-display-tracking: 0.015em;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
:root[data-dsh-font="modern"] [data-dsh-style],
:root[data-dsh-font="modern"] [data-dsh-portal-synced],
:root[data-dsh-font="modern"] :where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]),
[data-dsh-style][data-dsh-font="modern"],
[data-dsh-portal-synced][data-dsh-font="modern"] {
--dsh-font-display: "Source Sans 3", "Segoe UI", "Noto Sans SC", "Microsoft YaHei UI", sans-serif;
--dsh-font-body: "Source Sans 3", "Segoe UI", "Noto Sans SC", "Microsoft YaHei UI", sans-serif;
--dsh-font-mono: "Cascadia Code", "Cascadia Mono", Consolas, "Microsoft YaHei UI", monospace;
--dsh-display-weight: 650;
--dsh-display-tracking: normal;
--dsh-body-tracking: normal;
--dsw-font-family: var(--dsh-font-body);
--dsw-font-markdown-base: var(--dsh-font-body);
}
:where([data-dsh-style], [data-dsh-portal-synced]),
:where([data-dsh-style], [data-dsh-portal-synced]) :where(button, input, select, textarea),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style], [data-dsh-portal-synced], :has([data-dsh-style])),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style], [data-dsh-portal-synced], :has([data-dsh-style])) :where(button, input, select, textarea) {
font-family: var(--dsh-font-body);
letter-spacing: var(--dsh-body-tracking, normal);
}
:where([data-dsh-style], [data-dsh-portal-synced]) :where(
h1,
h2,
h3,
[role="tab"],
.dsh-header-title,
[data-dsh-serif],
[data-dsh-editorial-heading],
[data-dsh-card] :is(h2, h3, .dsh-card-title),
.dsh-card :is(h2, h3, .dsh-card-title),
[data-dsh-reader] :is(h1, h2),
.dsh-reader :is(h1, h2)
),
:where([role="dialog"], [role="alertdialog"], dialog):where([data-dsh-style], [data-dsh-portal-synced], :has([data-dsh-style])) :where(h1, h2, h3, header h2, [role="tab"], [data-dsh-serif]) {
font-family: var(--dsh-font-display);
font-weight: var(--dsh-display-weight, 700);
letter-spacing: var(--dsh-display-tracking, normal);
}
:where([data-dsh-style], [data-dsh-portal-synced]) :where(code, pre, kbd, samp),
:where([role="dialog"], [role="alertdialog"], dialog):where([data-dsh-style], [data-dsh-portal-synced], :has([data-dsh-style])) :where(code, pre, kbd, samp) {
font-family: var(--dsh-font-mono);
}
:where([data-dsh-style]) :where(button, [role="button"]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]) :where(button, [role="button"]) {
translate: 0px 0px;
scale: 1;
transition-property: background-color, border-color, color, box-shadow, opacity, translate, scale;
transition-duration: var(--dsh-motion-fast);
transition-timing-function: var(--dsh-ease-out);
}
:where([data-dsh-style]) :where(button, [role="button"])[aria-expanded="true"]:not(:disabled):not([aria-disabled="true"]),
:where([role="dialog"], [role="alertdialog"], dialog):has([data-dsh-style]) :where(button, [role="button"])[aria-expanded="true"]:not(:disabled):not([aria-disabled="true"]) {
background-color: var(--dsw-alias-interactive-bg-active);
color: var(--dsw-alias-label-primary);
}
@media (prefers-reduced-motion: no-preference) {
@media (hover: hover) {
:where([data-dsh-style]:not([data-dsh-style="pixel8bit"]):not([data-dsh-style="eink"]):not([data-dsh-style="risograph"])) :where(button:not([role="tab"]):not([role="menuitem"]):not([role="menuitemradio"]):not([role="switch"]), .dsh-btn):hover:not(:disabled):not([aria-disabled="true"]),
:where([role="dialog"], [role="alertdialog"], dialog):has([data-dsh-style]:not([data-dsh-style="pixel8bit"]):not([data-dsh-style="eink"]):not([data-dsh-style="risograph"])) :where(button:not([role="tab"]):not([role="menuitem"]):not([role="menuitemradio"]):not([role="switch"]), .dsh-btn):hover:not(:disabled):not([aria-disabled="true"]) {
translate: 0px -0.5px;
}
[data-dsh-style="pixel8bit"] :where(button:not([role="tab"]):not([role="menuitem"]):not([role="menuitemradio"]), .dsh-btn):hover:not(:disabled):not([aria-disabled="true"]),
:where([role="dialog"], [role="alertdialog"], dialog):where([data-dsh-style="pixel8bit"], :has([data-dsh-style="pixel8bit"])) :where(button:not([role="tab"]):not([role="menuitem"]):not([role="menuitemradio"]), .dsh-btn):hover:not(:disabled):not([aria-disabled="true"]) {
translate: -1px -1px;
box-shadow: 3px 3px 0px #1e2826;
transition-timing-function: steps(2, end);
transition-duration: 70ms;
}
[data-dsh-style="risograph"] :where(button:not([role="tab"]):not([role="menuitem"]):not([role="menuitemradio"]), .dsh-btn):hover:not(:disabled):not([aria-disabled="true"]),
:where([role="dialog"], [role="alertdialog"], dialog):where([data-dsh-style="risograph"], :has([data-dsh-style="risograph"])) :where(button:not([role="tab"]):not([role="menuitem"]):not([role="menuitemradio"]), .dsh-btn):hover:not(:disabled):not([aria-disabled="true"]) {
translate: -1px -1px;
box-shadow: 4px 4px 0px #2563eb;
}
}
:where([data-dsh-style]:not([data-dsh-style="pixel8bit"]):not([data-dsh-style="eink"]):not([data-dsh-style="risograph"])) :where(button:not([role="switch"]), [role="button"]):active:not(:disabled):not([aria-disabled="true"]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]:not([data-dsh-style="pixel8bit"]):not([data-dsh-style="eink"]):not([data-dsh-style="risograph"])) :where(button:not([role="switch"]), [role="button"]):active:not(:disabled):not([aria-disabled="true"]) {
scale: 0.965;
translate: 0px 0.5px;
transition-duration: 80ms;
}
[data-dsh-style="pixel8bit"] :where(button:not([role="tab"]):not([role="switch"]), .dsh-btn):active:not(:disabled):not([aria-disabled="true"]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="pixel8bit"], :has([data-dsh-style="pixel8bit"])) :where(button:not([role="tab"]):not([role="switch"]), .dsh-btn):active:not(:disabled):not([aria-disabled="true"]) {
translate: 1px 1px !important;
scale: 1 !important;
box-shadow: 1px 1px 0px #1e2826 !important;
transition-timing-function: steps(2, end);
transition-duration: 50ms;
}
[data-dsh-style="risograph"] :where(button:not([role="tab"]):not([role="switch"]), .dsh-btn):active:not(:disabled):not([aria-disabled="true"]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style="risograph"], :has([data-dsh-style="risograph"])) :where(button:not([role="tab"]):not([role="switch"]), .dsh-btn):active:not(:disabled):not([aria-disabled="true"]) {
translate: 2px 2px !important;
scale: 1 !important;
box-shadow: 1px 1px 0px #18181b !important;
transition-duration: 60ms;
}
}
:where([data-dsh-style]) :where(button, [role="button"], summary) svg,
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]) :where(button, [role="button"], summary) svg {
translate: 0px 0px;
rotate: 0deg;
scale: 1;
transform-origin: center;
}
@keyframes dsh-icon-spin {
to {
rotate: 360deg;
}
}
@keyframes dsh-icon-wiggle {
0% { rotate: 0deg; }
25% { rotate: -12deg; }
55% { rotate: 10deg; }
80% { rotate: -5deg; }
100% { rotate: 0deg; }
}
@keyframes dsh-icon-pop {
0% { scale: 1; }
45% { scale: 1.26; }
75% { scale: 0.94; }
100% { scale: 1; }
}
@keyframes dsh-icon-bounce {
0%, 100% { translate: 0px 0px; }
45% { translate: 0px 2.5px; }
75% { translate: 0px -1px; }
}
@media (prefers-reduced-motion: no-preference) {
:where([data-dsh-style]) :where(button, [role="button"], summary) svg,
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]) :where(button, [role="button"], summary) svg {
transition:
translate var(--dsh-motion-base) var(--dsh-ease-spring),
rotate 240ms var(--dsh-ease-spring),
scale var(--dsh-motion-base) var(--dsh-ease-spring);
}
:where([data-dsh-style]) :where([aria-expanded="true"], [data-open="true"], details[open] > summary) :is(svg[data-dsh-icon="down"], svg[data-dsh-icon="chevron-down"], svg[data-icon="down"], svg[data-icon="chevron-down"]),
:where([role="dialog"], [role="alertdialog"], dialog):has([data-dsh-style]) :where([aria-expanded="true"], [data-open="true"]) :is(svg[data-dsh-icon="down"], svg[data-dsh-icon="chevron-down"], svg[data-icon="down"], svg[data-icon="chevron-down"]) {
rotate: 180deg;
}
:where([data-dsh-style]) :where(button, [role="button"])[aria-busy="true"] :is(svg[data-dsh-icon="refresh"], svg[data-dsh-icon="sync"], svg[data-icon="refresh"], svg[data-icon="sync"]),
:where([data-dsh-style]) :is(svg[data-dsh-icon="refresh"], svg[data-icon="refresh"])[data-spinning="true"] {
animation: dsh-icon-spin 0.85s linear infinite;
}
@media (hover: hover) {
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"]):hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="refresh"], svg[data-dsh-icon="sync"], svg[data-dsh-icon="reload"], svg[data-icon="refresh"], svg[data-icon="sync"], svg[data-icon="reload"]) {
rotate: 180deg;
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"]):hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="plus"], svg[data-dsh-icon="add"], svg[data-dsh-icon="close"], svg[data-dsh-icon="x"], svg[data-icon="plus"], svg[data-icon="add"], svg[data-icon="close"], svg[data-icon="x"]) {
rotate: 90deg;
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"], a):hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="send"], svg[data-dsh-icon="external"], svg[data-dsh-icon="link"], svg[data-icon="send"], svg[data-icon="external"], svg[data-icon="link"]) {
translate: 2px -1.5px;
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"]):hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="reply"], svg[data-dsh-icon="left"], svg[data-dsh-icon="undo"], svg[data-icon="reply"], svg[data-icon="left"], svg[data-icon="undo"]) {
translate: -2px 0px;
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"]):hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="right"], svg[data-icon="right"]) {
translate: 2px 0px;
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"]):hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="play"], svg[data-icon="play"]) {
translate: 1.5px 0px;
scale: 1.14;
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"]):hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="trash"], svg[data-dsh-icon="delete"], svg[data-icon="trash"], svg[data-icon="delete"]) {
animation: dsh-icon-wiggle 360ms var(--dsh-ease-in-out);
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"]):hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="star"], svg[data-dsh-icon="check"], svg[data-dsh-icon="copy"], svg[data-dsh-icon="bookmark"], svg[data-icon="star"], svg[data-icon="check"], svg[data-icon="copy"], svg[data-icon="bookmark"]) {
scale: 1.18;
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"]):hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="download"], svg[data-dsh-icon="export"], svg[data-icon="download"], svg[data-icon="export"]) {
animation: dsh-icon-bounce 420ms var(--dsh-ease-out);
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"]):hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="palette"], svg[data-dsh-icon="sparkles"], svg[data-dsh-icon="edit"], svg[data-icon="palette"], svg[data-icon="sparkles"], svg[data-icon="edit"]) {
rotate: -12deg;
scale: 1.08;
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"])[aria-expanded="false"]:hover:not(:disabled):not([aria-disabled="true"]) :is(svg[data-dsh-icon="down"], svg[data-dsh-icon="chevron-down"], svg[data-icon="down"], svg[data-icon="chevron-down"]) {
translate: 0px 1.5px;
}
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where([aria-pressed="true"], [aria-checked="true"], [data-active="true"], [data-copied="true"]) :is(svg[data-dsh-icon="star"], svg[data-dsh-icon="check"], svg[data-dsh-icon="copy"], svg[data-icon="star"], svg[data-icon="check"], svg[data-icon="copy"]) {
animation: dsh-icon-pop 300ms var(--dsh-ease-spring);
}
}
:where([data-dsh-style]) :where(.dsh-header, [data-dsh-header]) {
display: flex;
align-items: center;
justify-content: space-between;
gap: 10px;
min-height: 48px;
padding: 6px 14px;
flex: none;
min-width: 0;
background: var(--dsw-alias-bg-base);
border-block-end: var(--dsh-control-border-width, 0.5px) solid var(--dsw-alias-border-l2);
}
.dsh-header-leading {
display: flex;
align-items: center;
gap: 10px;
min-width: 0;
flex: 1 1 auto;
}
.dsh-header-brand {
display: inline-flex;
align-items: center;
gap: 8px;
min-width: 0;
flex: none;
white-space: nowrap;
}
.dsh-header-badge {
display: inline-flex;
align-items: center;
justify-content: center;
flex: none;
width: 24px;
height: 24px;
border-radius: var(--dsw-radius-xs, 6px);
background: var(--dsw-alias-button-primary-fill, #4176e6);
color: var(--dsw-alias-button-primary-ink, #ffffff);
}
.dsh-header-title {
margin: 0;
font-size: 13.5px;
font-weight: var(--dsh-display-weight, 650);
line-height: 1.25;
color: var(--dsw-alias-label-primary);
white-space: nowrap;
}
.dsh-header-tabs {
display: flex;
align-items: center;
min-width: 0;
flex: 1 1 auto;
}
.dsh-header-actions {
display: inline-flex;
align-items: center;
gap: 6px;
flex: none;
white-space: nowrap;
}
@container (max-width: 759px) {
:where([data-dsh-style]) :where(.dsh-header, [data-dsh-header]) {
flex-wrap: wrap;
padding-block: 6px;
}
.dsh-header-leading {
flex-wrap: wrap;
gap: 6px 10px;
}
}
:where([data-dsh-style]) :where([role="tablist"], .dsh-tablist) {
position: relative;
display: flex;
align-items: center;
gap: 2px;
min-width: 0;
overflow-x: auto;
scrollbar-width: thin;
}
:where([data-dsh-style]) [role="tab"] {
position: relative;
flex: none;
white-space: nowrap;
}
:where([data-dsh-style]) [role="tab"][aria-selected="true"]::after {
content: "";
position: absolute;
inset-inline: 6px;
inset-block-end: 0;
border-block-end: 2px solid var(--dsw-alias-state-business-primary);
pointer-events: none;
}
[data-dsh-style] :where([data-dsh-tablist][data-indicator-ready="true"], .dsh-tablist[data-indicator-ready="true"]) [role="tab"][aria-selected="true"]::after {
opacity: 0;
}
.dsh-tab-indicator {
position: absolute;
inset-inline-start: 0;
inset-block-end: 0;
height: 2px;
width: var(--dsh-tab-w, 0px);
translate: var(--dsh-tab-x, 0px) 0px;
border-block-end: 2px solid var(--dsw-alias-state-business-primary);
border-radius: 2px 2px 0 0;
pointer-events: none;
opacity: 0;
transition:
translate 180ms var(--dsh-ease-out),
width 180ms var(--dsh-ease-out),
opacity 120ms ease-out;
}
[data-indicator-ready="true"] > .dsh-tab-indicator {
opacity: 1;
}
.dsh-tablist-pill > .dsh-tab-indicator {
inset-block: 3px;
height: auto;
border-block-end: 2px solid var(--dsw-alias-state-business-primary);
border-radius: var(--dsw-radius-xs, 6px);
background: var(--dsw-alias-interactive-bg-active);
z-index: 0;
}
.dsh-tablist-pill > [role="tab"] {
z-index: 1;
}
[data-dsh-style="eink"] .dsh-tab-indicator {
transition-duration: 60ms;
}
[data-dsh-style="pixel8bit"] .dsh-tab-indicator {
border-radius: 0px !important;
transition-timing-function: steps(4, end);
}
@keyframes dsh-tab-panel-enter {
from {
opacity: 0;
translate: 0px 4px;
}
to {
opacity: 1;
translate: 0px 0px;
}
}
:where([data-dsh-style]) :where(.dsh-tab-panel, [data-dsh-tab-panel]):not([hidden]) {
opacity: 1;
translate: 0px 0px;
transition:
opacity 140ms var(--dsh-ease-out),
translate 140ms var(--dsh-ease-out);
animation: dsh-tab-panel-enter 140ms var(--dsh-ease-out);
}
@starting-style {
:where([data-dsh-style]) :where(.dsh-tab-panel, [data-dsh-tab-panel]):not([hidden]) {
opacity: 0;
translate: 0px 4px;
}
}
.dsh-split-pane {
display: flex;
flex: 1 1 auto;
min-width: 0;
min-height: 0;
width: 100%;
}
.dsh-split-leading {
flex: none;
min-width: 0;
min-height: 0;
width: var(--dsh-split-size, 320px);
}
.dsh-split-trailing {
flex: 1 1 auto;
min-width: 0;
min-height: 0;
}
.dsh-split-resizer {
position: relative;
flex: none;
width: 9px;
min-height: 24px;
display: flex;
align-items: center;
justify-content: center;
cursor: col-resize;
touch-action: none;
user-select: none;
background: transparent;
outline: none;
}
.dsh-split-resizer[aria-orientation="horizontal"] {
width: 100%;
height: 9px;
min-height: 9px;
cursor: row-resize;
}
.dsh-split-resizer::before {
content: "";
width: 1px;
height: 100%;
background: var(--dsw-alias-border-l2);
transition:
width 120ms var(--dsh-ease-out),
background-color 120ms var(--dsh-ease-out);
}
.dsh-split-resizer[aria-orientation="horizontal"]::before {
width: 100%;
height: 1px;
}
.dsh-split-resizer::after {
content: "";
position: absolute;
width: 3px;
height: 28px;
border-radius: 999px;
background: var(--dsw-alias-border-l3);
opacity: 0;
transition:
opacity 120ms var(--dsh-ease-out),
background-color 120ms var(--dsh-ease-out);
}
.dsh-split-resizer[aria-orientation="horizontal"]::after {
width: 28px;
height: 3px;
}
.dsh-split-resizer:hover::before,
.dsh-split-resizer:focus-visible::before,
.dsh-split-resizer[data-dragging="true"]::before {
width: 2px;
background: var(--dsw-alias-state-business-primary);
}
.dsh-split-resizer[aria-orientation="horizontal"]:is(:hover, :focus-visible, [data-dragging="true"])::before {
width: 100%;
height: 2px;
}
.dsh-split-resizer:is(:hover, :focus-visible, [data-dragging="true"])::after {
opacity: 1;
background: var(--dsw-alias-state-business-primary);
}
.dsh-split-resizer:focus-visible {
outline: 2px solid var(--dsw-alias-state-business-primary);
outline-offset: -2px;
}
[data-dsh-style="pixel8bit"] .dsh-split-resizer::before {
width: 2px;
background: #1e2826;
}
[data-dsh-style="pixel8bit"] .dsh-split-resizer::after {
border-radius: 0px;
}
@container (max-width: 759px) {
.dsh-split-pane {
flex-direction: column;
overflow-y: auto;
}
.dsh-split-leading {
width: 100% !important;
max-width: 100%;
flex: none;
}
.dsh-split-resizer {
display: none;
}
}
@media (max-width: 759px) {
.dsh-split-pane {
flex-direction: column;
overflow-y: auto;
}
.dsh-split-leading {
width: 100% !important;
max-width: 100%;
flex: none;
}
.dsh-split-resizer {
display: none;
}
}
@keyframes dsh-skeleton-shimmer {
0% { background-position: 100% 0; }
100% { background-position: -100% 0; }
}
.dsh-skeleton-group {
display: flex;
flex-direction: column;
gap: 8px;
width: 100%;
}
.dsh-skeleton {
display: block;
width: 100%;
height: 12px;
border-radius: var(--dsw-radius-xs, 6px);
background-color: var(--dsw-alias-bg-layer-2, #e5e7eb);
background-image: linear-gradient(
90deg,
var(--dsw-alias-bg-layer-2, #e5e7eb) 0%,
color-mix(in oklab, var(--dsw-alias-bg-overlay, #ffffff) 82%, var(--dsw-alias-state-business-primary, #4176e6) 18%) 48%,
var(--dsw-alias-bg-layer-2, #e5e7eb) 100%
);
background-size: 220% 100%;
background-position: 100% 0;
}
.dsh-skeleton-circle {
width: 32px;
height: 32px;
border-radius: 50%;
flex: none;
}
.dsh-skeleton-card {
display: flex;
flex-direction: column;
gap: 10px;
padding: 12px 14px;
border-radius: var(--dsw-radius-md, 12px);
border: var(--dsh-control-border-width, 0.5px) solid var(--dsw-alias-border-l1);
background: var(--dsw-alias-bg-layer-1);
}
.dsh-skeleton-row {
display: flex;
align-items: center;
gap: 10px;
padding: 8px 10px;
}
@media (prefers-reduced-motion: no-preference) {
:where([data-dsh-style]:not([data-dsh-style="eink"])) .dsh-skeleton[data-animated="true"] {
animation: dsh-skeleton-shimmer 1.35s var(--dsh-ease-in-out) infinite;
}
[data-dsh-style="pixel8bit"] .dsh-skeleton[data-animated="true"] {
border-radius: 0px !important;
border: 1px solid #1e2826;
animation-timing-function: steps(4, end);
}
}
[data-dsh-style="eink"] .dsh-skeleton {
background-image: none;
border: 1px solid #c5c2b8;
}
.dsh-progress {
position: relative;
width: 100%;
height: 6px;
overflow: clip;
border-radius: 999px;
background: var(--dsw-alias-bg-layer-2);
}
.dsh-progress-bar {
height: 100%;
width: var(--dsh-progress-value, 0%);
border-radius: inherit;
background: var(--dsw-alias-state-business-primary);
transition: width 200ms var(--dsh-ease-out);
}
[data-dsh-style="pixel8bit"] .dsh-progress {
height: 10px;
border-radius: 0px !important;
border: 2px solid #1e2826;
background: var(--dsw-alias-bg-layer-1);
box-shadow: 2px 2px 0px #1e2826;
}
[data-dsh-style="pixel8bit"] .dsh-progress-bar {
border-radius: 0px !important;
background: repeating-linear-gradient(
90deg,
#2e7d5b 0px,
#2e7d5b 6px,
#24674a 6px,
#24674a 8px
);
transition-timing-function: steps(8, end);
}
:where([data-dsh-style]) :where([data-dsh-card], .dsh-card, [data-dsh-row], .dsh-row) {
translate: 0px 0px;
transition:
background-color var(--dsh-motion-fast) var(--dsh-ease-out),
border-color var(--dsh-motion-fast) var(--dsh-ease-out),
box-shadow var(--dsh-motion-base) var(--dsh-ease-out),
translate var(--dsh-motion-base) var(--dsh-ease-out);
}
.dsh-row-actions {
display: inline-flex;
align-items: center;
gap: 4px;
flex: none;
translate: 0px 0px;
transition:
opacity var(--dsh-motion-fast) var(--dsh-ease-out),
translate var(--dsh-motion-fast) var(--dsh-ease-out);
}
@media (hover: hover) {
:where([data-dsh-row], .dsh-row) .dsh-row-actions:not([data-always-visible="true"]) {
opacity: 0;
translate: 4px 0px;
pointer-events: none;
}
:where([data-dsh-row], .dsh-row):is(:hover, :focus-within, [data-active="true"], [data-selected="true"], [aria-selected="true"]) .dsh-row-actions {
opacity: 1;
translate: 0px 0px;
pointer-events: auto;
}
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
:where([data-dsh-style]:not([data-dsh-style="pixel8bit"]):not([data-dsh-style="eink"]):not([data-dsh-style="risograph"])) :where([data-dsh-card], .dsh-card):hover {
translate: 0px -1.5px;
box-shadow: var(--dsh-card-hover-shadow);
}
[data-dsh-style="pixel8bit"] :where([data-dsh-card], .dsh-card):hover {
translate: -1px -1px;
box-shadow: 4px 4px 0px #1e2826;
}
[data-dsh-style="risograph"] :where([data-dsh-card], .dsh-card):hover {
translate: -1px -1px;
box-shadow: 5px 5px 0px #ff3e7f;
}
:where([data-dsh-style]) :where([data-dsh-row], .dsh-row):hover:not([data-selected="true"]):not([aria-selected="true"]):not([data-active="true"]) {
background-color: var(--dsh-surface-spotlight, var(--dsw-alias-interactive-bg-hover));
}
}
:where([role="dialog"], [role="alertdialog"], dialog[open]):where([data-dsh-style], :has([data-dsh-style])) {
overscroll-behavior: contain;
opacity: 1;
transition-property: opacity, scale, translate, display, overlay;
transition-duration: var(--dsh-motion-dialog);
transition-timing-function: var(--dsh-ease-out);
transition-behavior: allow-discrete;
}
@starting-style {
:where([role="dialog"], [role="alertdialog"], dialog[open]):where([data-dsh-style], :has([data-dsh-style])) {
opacity: 0;
}
}
@media (prefers-reduced-motion: no-preference) {
:where([role="dialog"], [role="alertdialog"], dialog[open]):where([data-dsh-style], :has([data-dsh-style])) {
scale: 1;
translate: 0px 0px;
}
@starting-style {
:where([role="dialog"], [role="alertdialog"], dialog[open]):where([data-dsh-style], :has([data-dsh-style])) {
scale: 0.965;
translate: 0px 6px;
}
}
}
dialog[open]::backdrop {
overflow: hidden;
overscroll-behavior: contain;
}
:where([data-dsh-style]) [data-plugin-update-footer] {
flex: none;
box-sizing: border-box;
width: 100%;
min-height: 32px;
margin: 0;
padding: 6px 14px;
display: flex;
flex-wrap: wrap;
align-items: center;
justify-content: space-between;
gap: 6px 12px;
font-size: 12px;
line-height: 1.4;
color: var(--dsw-alias-label-secondary);
background: var(--dsw-alias-bg-layer-1);
border-block-start: var(--dsh-control-border-width, 0.5px) solid var(--dsw-alias-border-l2);
}
:where([data-dsh-style]) [data-plugin-update-footer] :where(button, a) {
min-height: 24px;
font-size: 11.5px;
}
:where([data-dsh-style]) [data-show-updates="false"] [data-plugin-update-footer] {
display: none;
}
.dsh-style-switcher {
display: inline-flex;
align-items: center;
gap: 6px;
flex-shrink: 0;
flex: none;
white-space: nowrap;
}
.dsh-style-trigger.dsh-style-trigger,
.dsh-font-trigger.dsh-font-trigger {
display: inline-flex;
align-items: center;
gap: 6px;
min-height: 28px;
height: 28px;
padding-inline: 8px;
width: auto;
flex-shrink: 0;
font-size: 12px;
line-height: 18px;
font-weight: 500;
color: var(--dsw-alias-label-secondary);
background: var(--dsw-alias-bg-layer-1);
border: var(--dsh-control-border-width, 0.5px) solid var(--dsw-alias-border-l2);
border-radius: var(--dsw-radius-sm, 8px);
cursor: pointer;
white-space: nowrap;
}
.dsh-font-trigger.dsh-font-trigger {
gap: 5px;
padding-inline: 7px;
}
.dsh-font-glyph {
display: inline-flex;
align-items: center;
justify-content: center;
flex: none;
min-width: 16px;
height: 16px;
padding-inline: 3px;
border-radius: var(--dsw-radius-xs, 4px);
background: var(--dsw-alias-state-business-tertiary, rgba(65, 118, 230, 0.12));
color: var(--dsw-alias-state-business-primary, var(--dsw-alias-label-primary));
font-family: var(--dsh-font-display);
font-size: 10.5px;
font-weight: 700;
line-height: 1;
}
.dsh-style-label,
.dsh-font-label {
white-space: nowrap;
line-height: 1;
}
@media (hover: hover) {
.dsh-style-trigger.dsh-style-trigger:hover:not(:disabled),
.dsh-font-trigger.dsh-font-trigger:hover:not(:disabled) {
color: var(--dsw-alias-label-primary);
background: var(--dsw-alias-interactive-bg-hover);
}
}
.dsh-style-swatch {
display: inline-block;
flex: none;
width: 10px;
height: 10px;
border-radius: 50%;
corner-shape: round;
background: var(--dsh-swatch-color, var(--dsw-alias-state-business-primary));
box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.16);
}
[data-dsh-style="pixel8bit"] .dsh-style-swatch {
border-radius: 0px !important;
corner-shape: square;
box-shadow: 1px 1px 0px #1e2826;
}
.dsh-style-fallback-wrap {
position: relative;
display: inline-flex;
}
.dsh-style-fallback-menu {
position: absolute;
inset-block-start: calc(100% + 4px);
inset-inline-end: 0;
z-index: 2147483001;
display: grid;
gap: 2px;
min-width: 186px;
max-height: min(420px, 70dvh);
overflow-y: auto;
overscroll-behavior: contain;
padding: 4px;
background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-base));
border: var(--dsh-control-border-width, 0.5px) solid var(--dsw-alias-border-l2);
border-radius: var(--dsw-radius-md, 12px);
box-shadow: var(--dsw-elevation-prominent);
}
.dsh-style-fallback-item {
display: flex;
align-items: center;
justify-content: space-between;
gap: 8px;
width: 100%;
min-height: 28px;
padding: 4px 8px;
border: 0;
border-radius: var(--dsw-radius-xs, 6px);
background: transparent;
color: var(--dsw-alias-label-primary);
font: inherit;
font-size: 12px;
text-align: start;
cursor: pointer;
}
.dsh-style-fallback-item-leading {
display: inline-flex;
align-items: center;
gap: 7px;
min-width: 0;
}
.dsh-style-fallback-item[aria-checked="true"] {
background: var(--dsw-alias-interactive-bg-active);
font-weight: 600;
}
@media (hover: hover) {
.dsh-style-fallback-item:hover:not(:disabled) {
background: var(--dsw-alias-interactive-bg-hover);
}
}
.dsh-fallback-modal-root {
position: fixed;
inset: 0;
z-index: 2147483000;
display: grid;
place-items: center;
padding: 16px;
}
.dsh-fallback-modal-mask {
position: fixed;
inset: 0;
background: rgba(15, 23, 42, 0.36);
}
.dsh-fallback-modal-dialog {
position: relative;
z-index: 1;
max-width: min(560px, calc(100dvw - 32px));
max-height: calc(100dvh - 32px);
overflow: clip;
display: flex;
flex-direction: column;
border-radius: var(--dsw-radius-md, 12px);
background: var(--dsw-alias-bg-layer-1, #f8fafc);
color: var(--dsw-alias-label-primary, #1f232b);
box-shadow: var(--dsw-elevation-prominent);
}
@media (prefers-reduced-motion: reduce) {
:where([data-dsh-style]) :where(button, [role="button"], [data-dsh-card], .dsh-card, [data-dsh-row], .dsh-row, .dsh-row-actions, .dsh-tab-panel, [data-dsh-tab-panel]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]) :where(button, [role="button"]) {
translate: none !important;
scale: none !important;
animation: none !important;
transition-property: background-color, border-color, color, opacity;
transition-duration: 90ms;
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"], summary) svg,
[data-dsh-style="pixel8bit"] :where([data-dsh-row], .dsh-row)::before,
[data-dsh-style="pixel8bit"] .dsh-pixel-cursor {
animation: none !important;
transition: none !important;
translate: none !important;
scale: none !important;
}
.dsh-tab-indicator {
transition-property: opacity;
transition-duration: 90ms;
}
.dsh-skeleton {
animation: none !important;
background-image: none;
}
:where([role="dialog"], [role="alertdialog"], dialog[open]):where([data-dsh-style], :has([data-dsh-style])) {
scale: none !important;
translate: none !important;
transition-duration: 100ms;
}
}
@media (forced-colors: active) {
:where([data-dsh-style]) :where(button, input, select, textarea, [data-dsh-card], .dsh-card),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style], :has([data-dsh-style])) {
border: 1px solid ButtonText;
}
:where([data-dsh-style]) [role="tab"][aria-selected="true"]::after {
opacity: 1 !important;
border-block-end: 3px solid Highlight;
}
.dsh-tab-indicator {
background: transparent !important;
border-block-end: 3px solid Highlight;
}
.dsh-split-resizer::before,
.dsh-split-resizer::after {
background: ButtonText;
}
.dsh-skeleton {
border: 1px solid GrayText;
background: Canvas;
}
}
.dshw,
.dshw[data-dsh-style],
[data-dsh-style] .dshw {
--w-canvas: var(--dsw-alias-bg-base, #ffffff);
--w-bg: var(--dsw-alias-bg-layer-1, #f8fafc);
--w-soft: var(--dsw-alias-bg-layer-2, #f1f5f9);
--w-text: var(--dsw-alias-label-primary, #1e293b);
--w-muted: var(--dsw-alias-label-secondary, #64748b);
--w-border: var(--dsw-alias-border-l2, #e2e8f0);
--w-accent: var(--dsw-alias-state-business-primary, #4176e6);
--w-selected: var(--dsw-alias-interactive-bg-active, color-mix(in oklab, var(--w-accent) 11%, var(--w-canvas)));
--w-primary: var(--dsw-alias-button-primary-fill, var(--w-accent));
--w-on-primary: var(--dsw-alias-button-primary-ink, #ffffff);
container-type: inline-size;
container-name: dsh-workbench;
color: var(--w-text);
font-size: 13.5px;
line-height: 1.6;
font-family: var(--dsh-font-body, var(--dsw-font-family, var(--dsh-font-family-content, system-ui, -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif)));
min-width: 0;
max-width: 100%;
box-sizing: border-box;
text-align: start;
}
.dshw *, .dshw *:before, .dshw *:after { box-sizing: border-box; }
.dshw h1, .dshw h2, .dshw h3, .dshw h4, .dshw p { margin: 0; }
.dshw h1 { font-size: 16px; line-height: 1.3; font-family: var(--dsh-font-display, inherit); letter-spacing: var(--dsh-display-tracking, -0.015em); font-weight: var(--dsh-display-weight, 650); }
.dshw .dsh-header-title { font-size: 13.5px; line-height: 1.25; }
.dshw h2 { font-size: 17px; line-height: 1.35; font-family: var(--dsh-font-display, inherit); font-weight: var(--dsh-display-weight, 650); letter-spacing: var(--dsh-display-tracking, -0.01em); overflow-wrap: anywhere; }
.dshw h3, .dshw h4 { font-size: 14.5px; line-height: 1.4; font-family: var(--dsh-font-display, inherit); font-weight: var(--dsh-display-weight, 600); letter-spacing: var(--dsh-display-tracking, normal); }
.dshw a { color: var(--dsw-alias-link, var(--w-accent)); text-underline-offset: 3px; overflow-wrap: anywhere; }
.dshw button, .dshw input, .dshw select, .dshw textarea { font: inherit; color: inherit; max-width: 100%; }
.dshw [role="tab"] { font-family: var(--dsh-font-display, inherit); font-weight: var(--dsh-display-weight, 600); letter-spacing: var(--dsh-display-tracking, normal); }
.dshw input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]),
.dshw select,
.dshw textarea {
background: var(--dsw-alias-bg-base, var(--w-canvas));
border: var(--dsh-control-border-width, 1px) solid var(--w-border);
border-radius: var(--dsw-radius-sm, 8px);
padding: 7px 10px;
min-width: 0;
line-height: 1.5;
}
.dshw input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]),
.dshw select { min-height: 34px; }
.dshw textarea { resize: vertical; }
.dshw input[type=checkbox], .dshw input[type=radio] {
width: 16px; height: 16px; flex-shrink: 0; accent-color: var(--w-accent);
}
.dshw :focus-visible { outline: 2px solid var(--w-accent); outline-offset: 2px; }
.dshw button:disabled, .dshw input:disabled, .dshw select:disabled, .dshw textarea:disabled {
opacity: 0.48; cursor: not-allowed;
}
.dshw label { font-size: 13px; }
.dshw fieldset { min-width: 0; border: 1px solid var(--w-border); border-radius: var(--dsw-radius-sm, 8px); }
.dshw summary { cursor: pointer; font-weight: 550; list-style: none; display: flex; align-items: center; gap: 8px; }
.dshw summary::-webkit-details-marker { display: none; }
.dshw summary:after {
content: ''; display: block; margin-inline-start: auto; width: 7px; height: 7px;
border-inline-end: 1.75px solid currentColor; border-bottom: 1.75px solid currentColor;
transform: rotate(45deg); flex-shrink: 0;
transition: transform var(--dsh-motion-fast, 140ms) var(--dsh-ease-out, ease);
}
.dshw details[open] > summary:after { transform: rotate(225deg); }
.dshw details > summary + * { margin-top: 12px; }
.dshw pre {
white-space: pre-wrap; overflow-wrap: anywhere;
font: 12px/1.65 var(--ds-font-family-code, ui-monospace, SFMono-Regular, Consolas, monospace);
max-width: 100%; background: var(--w-soft); border-radius: var(--dsw-radius-xs, 6px); padding: 12px;
}
.dshw img, .dshw video, .dshw iframe { max-width: 100%; }
.w-page {
display: flex; flex-direction: column; position: relative;
padding: 0; min-height: 540px; gap: 0;
background-color: var(--w-canvas);
}
.w-page[data-main="true"] {
height: 100%; min-height: 0;
padding-block-start: var(--dsh-frame-top-clearance, 0px);
padding-inline: 0;
padding-block-end: 0;
overflow: hidden;
}
.w-page[data-main="true"] > .dsh-header {
padding-inline-start: max(14px, calc(10px + var(--dsh-frame-leading-clearance, 0px)));
padding-inline-end: 14px;
}
.dshw :where(.dsh-header-actions, .w-header-actions, [data-dsh-header-actions]) {
display: inline-flex;
align-items: center;
gap: 6px;
flex: none;
white-space: nowrap;
}
.dshw .dsh-header-leading {
min-width: 0;
flex: 1 1 auto;
overflow: hidden;
}
.dshw .dsh-header-tabs {
min-width: 0;
flex: 1 1 auto;
overflow: hidden;
}
.dshw .w-tabs {
min-width: 0;
max-width: 100%;
scrollbar-width: none;
}
.w-page[data-main="true"] > .w-body {
padding-inline: 18px;
padding-block-start: 10px;
}
.w-page.w-embedded, .w-page[data-main="false"] { padding: 0; }
.w-page.w-embedded > .dsh-header { padding-inline: 10px; }
.dshw.w-page, .dshw .w-body, .dshw .w-tab-panel { overflow-x: clip; }
.w-brand, .w-empty-icon {
display: grid; place-items: center; flex: none;
color: var(--w-accent);
background: var(--dsw-alias-interactive-bg-hover-accent, color-mix(in oklab, var(--w-accent) 12%, transparent));
border-radius: var(--dsw-radius-sm, 8px);
}
.w-toolbar, .w-actions {
display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-width: 0;
}
.w-body, .w-tabs-layout {
display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; min-width: 0;
}
.w-body { overflow: auto; }
:where([data-dsh-style]) [data-plugin-update-footer],
.w-body > [data-plugin-update-footer] {
flex: none;
box-sizing: border-box;
width: 100%;
min-height: 32px;
margin: auto 0 0;
padding: 6px 14px;
display: flex;
flex-wrap: wrap;
align-items: center;
justify-content: space-between;
gap: 6px 12px;
font-size: 12px;
line-height: 1.4;
color: var(--dsw-alias-label-secondary, var(--w-muted));
background: var(--dsw-alias-bg-layer-1, var(--w-bg));
border-block-start: var(--dsh-control-border-width, 0.5px) solid var(--w-border);
}
.w-page[data-main="true"] > .w-body > [data-plugin-update-footer] {
width: calc(100% + 36px);
margin-inline: -18px;
}
:where([data-dsh-style]) [data-plugin-update-footer] :where(button, a) {
min-height: 24px;
font-size: 11.5px;
}
:where([data-dsh-style]) [data-show-updates="false"] [data-plugin-update-footer] {
display: none;
}
.w-tab-panel {
flex: 1 1 auto; min-width: 0; min-height: 0; display: flex; flex-direction: column; overflow: auto;
}
.w-tabs {
display: flex; align-items: center; gap: 2px;
border-block-end: var(--dsh-control-border-width, 0.5px) solid var(--w-border);
flex-shrink: 0; overflow-x: auto; scrollbar-width: thin;
}
.dshw .w-tabs > button,
.dshw[data-dsh-style] .w-tabs > button {
border: 0 !important; box-shadow: none !important; background: transparent;
padding: 5px 10px; white-space: nowrap;
font-size: 12.5px; font-weight: 550; cursor: pointer;
color: var(--w-muted); display: inline-flex; align-items: center; gap: 5px;
border-radius: var(--dsw-radius-xs, 6px);
min-height: 30px;
}
.dshw .w-tabs > button:hover:not(:disabled),
.dshw[data-dsh-style] .w-tabs > button:hover:not(:disabled) {
color: var(--w-text); background: var(--dsw-alias-interactive-bg-hover, var(--w-soft));
}
.dshw .w-tabs > button[aria-selected="true"],
.dshw[data-dsh-style] .w-tabs > button[aria-selected="true"] {
color: var(--w-accent);
}
.w-count, .w-tag {
font-size: 11px; line-height: 1.4; display: inline-flex; align-items: center;
flex-shrink: 0; background: var(--w-soft); border-radius: var(--dsw-radius-xs, 6px);
padding: 1px 6px; color: var(--w-muted);
}
.w-tabs [aria-selected="true"] .w-count, .w-selected .w-tag {
color: var(--w-accent); background: var(--w-selected);
}
.dshw .w-button {
display: inline-flex; justify-content: center; align-items: center; gap: 5px;
background: var(--dsw-alias-bg-base, var(--w-canvas));
border: var(--dsh-control-border-width, 1px) solid var(--w-border);
border-radius: var(--dsw-radius-sm, 8px);
padding: 5px 10px; min-height: 28px; height: auto;
line-height: 1.35; font-size: 12.5px; font-weight: 500;
cursor: pointer; text-decoration: none; white-space: nowrap;
box-shadow: var(--dsh-button-shadow, none);
}
.dshw .w-button:not(:disabled):hover {
background: var(--dsw-alias-interactive-bg-hover, var(--w-soft));
}
.dshw .w-button.w-primary {
background: var(--w-primary); border-color: var(--w-primary); color: var(--w-on-primary);
}
.dshw .w-button.w-primary:not(:disabled):hover {
background: var(--dsw-alias-button-primary-hover, var(--w-primary));
}
.dshw .w-button.w-ghost {
background: transparent; border-color: transparent; box-shadow: none;
}
.dshw .w-button.w-ghost:not(:disabled):hover {
background: var(--dsw-alias-interactive-bg-hover, var(--w-soft));
}
.dshw .w-button.w-danger {
color: var(--dsw-alias-state-error-primary, #c83240);
}
.dshw .w-button.w-danger:not(:disabled):hover {
background: var(--dsw-alias-interactive-bg-hover-danger, rgba(200, 50, 64, 0.1));
}
.dshw .w-icon-button {
width: 28px; min-width: 28px; padding-inline: 0; flex: none;
}
.dshw .w-button svg, .dshw .dsh-fallback-btn-icon {
display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.dshw .w-input {
display: inline-flex; align-items: center; gap: 8px;
width: 100%; min-width: 0; min-height: 34px; padding-inline: 10px;
background: var(--dsw-alias-bg-base, var(--w-canvas));
border: var(--dsh-control-border-width, 1px) solid var(--w-border);
border-radius: var(--dsw-radius-sm, 8px);
box-shadow: none;
}
.dshw .w-input:focus-within {
border-color: var(--w-accent);
outline: 2px solid color-mix(in oklab, var(--w-accent) 22%, transparent);
outline-offset: 1px;
}
.dshw .w-input > span { display: inline-flex; align-items: center; color: var(--w-muted); flex: none; }
.dshw .w-input > input {
border: 0 !important; background: transparent !important;
padding: 5px 0 !important; min-height: 30px !important;
width: 100%; min-width: 0; font: inherit; color: var(--w-text);
outline: none !important; box-shadow: none !important;
}
.dshw .w-checkbox {
display: inline-flex; align-items: flex-start; gap: 8px;
min-width: 0; cursor: pointer; color: inherit;
}
.dshw .w-checkbox input { margin-block-start: 2px; accent-color: var(--w-accent); }
.dshw .w-checkbox-icon > span {
position: absolute; inline-size: 1px; block-size: 1px;
overflow: hidden; clip-path: inset(50%); white-space: nowrap;
}
.dshw .w-menu { display: inline-block; min-width: 0; }
.dshw .w-menu-button { width: 100%; justify-content: space-between; gap: 8px; text-align: start; }
.dshw .w-menu-value { display: block; min-width: 0; overflow-wrap: anywhere; }
.w-muted { color: var(--w-muted); font-size: 12px; line-height: 1.6; }
.w-section { padding: 18px 0; border-block-end: var(--dsh-control-border-width, 0.5px) solid var(--w-border); min-width: 0; }
.w-section > h3 { margin-block-end: 10px; }
.w-section > p + p { margin-block-start: 8px; }
.w-fields { display: grid; gap: 14px; min-width: 0; }
.w-field { display: grid; gap: 6px; min-width: 0; }
.w-field > input, .w-field > select, .w-field > textarea { width: 100%; }
.w-status {
display: flex; align-items: flex-start; gap: 8px;
padding: 8px 12px; margin: 8px 0;
border: var(--dsh-control-border-width, 0.5px) solid var(--w-border);
border-radius: var(--dsw-radius-sm, 8px);
background: var(--w-bg); font-size: 12.5px; line-height: 1.5;
overflow-wrap: anywhere; flex-shrink: 0;
}
.w-status > svg { flex-shrink: 0; margin-block-start: 2px; }
.w-status-text { min-width: 0; flex: 1; }
.w-status-error {
background: var(--dsw-alias-interactive-bg-hover-danger, color-mix(in oklab, var(--dsw-alias-state-error-primary, #c83240) 10%, var(--w-canvas)));
color: var(--dsw-alias-state-error-primary, #c83240);
}
.w-status-success { color: var(--dsw-alias-state-success-primary, #24794a); }
.w-status-warn {
background: var(--dsw-alias-state-warn-tertiary, var(--w-soft));
color: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-primary, #8a5a00));
}
.w-empty {
display: flex; flex-direction: column; align-items: center; justify-content: center;
text-align: center; gap: 10px; width: 100%; max-width: 560px;
padding: 40px 20px; margin: auto; min-height: 240px; overflow-wrap: anywhere;
}
.w-empty-icon { width: 44px; height: 44px; margin-block-end: 4px; }
.w-empty h2 { font-size: 16px; }
.w-empty .w-muted { font-size: 13px; max-width: 46ch; }
.w-empty .w-toolbar { justify-content: center; margin-block-start: 4px; }
.w-split {
display: grid; grid-template-columns: minmax(240px, var(--w-list-width)) minmax(0, 1fr);
min-height: 460px; flex: 1; min-width: 0;
}
.w-split.dsh-split-pane {
display: flex;
}
.w-master { min-width: 0; border-inline-end: var(--dsh-control-border-width, 0.5px) solid var(--w-border); overflow: auto; padding-block-end: 20px; }
.w-split.dsh-split-pane > .w-master { border-inline-end: 0; }
.w-detail { min-width: 0; padding: 20px 22px; overflow: auto; overflow-wrap: anywhere; display: flex; flex-direction: column; }
.w-master-toolbar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 14px; }
.w-row {
display: flex; gap: 0; min-width: 0; position: relative; align-items: stretch;
border-block-end: var(--dsh-control-border-width, 0.5px) solid var(--w-border);
border-inline-start: 3px solid transparent;
border-radius: var(--dsw-radius-xs, 6px);
}
.w-row-select { display: flex; align-items: flex-start; padding: 16px 0 0 12px; }
.dshw .w-row-button {
display: flex; flex-direction: column; align-items: stretch; gap: 4px;
text-align: start; flex: 1 1 auto; padding: 13px 14px;
border: 0; background: transparent; color: inherit; min-width: 0;
cursor: pointer; line-height: 1.45;
}
.w-row-head { display: flex; align-items: flex-start; gap: 10px; justify-content: space-between; min-width: 0; }
.w-row-title-wrap { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.w-row-head strong { font-size: 14px; line-height: 1.45; font-weight: 600; overflow-wrap: anywhere; }
.w-row-meta, .w-row-description { color: var(--w-muted); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.w-row-description { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.w-selected { background: var(--w-selected); border-inline-start-color: var(--w-accent); }
.w-back { display: none !important; }
.w-dialog-modal { padding: 0 !important; border: 0 !important; background: transparent !important; }
.w-dialog {
width: min(620px, 100%); max-height: min(85dvh, 100%);
display: flex; flex-direction: column; min-height: 0;
background: var(--dsw-alias-bg-overlay, var(--w-canvas));
color: var(--w-text);
border: var(--dsh-control-border-width, 0.5px) solid var(--w-border);
border-radius: var(--dsw-radius-md, 12px);
box-shadow: var(--dsw-elevation-prominent, 0 18px 50px rgba(15, 23, 42, 0.16));
overflow: clip;
}
.w-dialog-header, .w-dialog-footer {
display: flex; justify-content: space-between; align-items: center; gap: 12px;
padding: 14px 18px; background: var(--dsw-alias-bg-base, var(--w-canvas)); flex-shrink: 0;
}
.w-dialog-header { border-block-end: var(--dsh-control-border-width, 0.5px) solid var(--w-border); }
.w-dialog-header > h2 { font-size: 16px; line-height: 1.4; }
.w-dialog-body { overflow: auto; overscroll-behavior: contain; padding: 18px; min-height: 0; }
.w-dialog-footer { justify-content: flex-end; flex-wrap: wrap; border-block-start: var(--dsh-control-border-width, 0.5px) solid var(--w-border); }
.w-preview-empty {
display: flex; flex-direction: column; justify-content: center; align-items: center;
text-align: center; gap: 10px; aspect-ratio: 16 / 9; min-height: 180px;
background: var(--w-bg);
border: var(--dsh-control-border-width, 1px) solid var(--w-border);
border-radius: var(--dsw-radius-md, 12px);
padding: 24px; color: var(--w-muted);
}
@container dsh-workbench (max-width: 1080px) {
.dsh-header { flex-wrap: wrap; }
.dsh-header-leading { flex-wrap: wrap; gap: 6px 10px; }
.dsh-header .w-header-actions { flex-wrap: wrap; }
.w-split { grid-template-columns: minmax(240px, 34%) minmax(0, 1fr); }
}
@container dsh-workbench (max-width: 760px) {
.dsh-split-pane { flex-direction: column; overflow-y: auto; }
.dsh-split-leading { width: 100% !important; max-width: 100%; flex: none; }
.dsh-split-resizer { display: none; }
.w-split { display: block; min-height: 360px; }
.w-split[data-selected="false"] > .w-detail { display: none; }
.w-split[data-selected="true"] > .w-master { display: none; }
.w-master { border-inline-end: 0; }
.w-detail { padding: 18px 0; }
.w-back { display: inline-flex !important; align-self: flex-start; margin: 0 0 14px !important; }
.w-dialog-header, .w-dialog-body, .w-dialog-footer { padding: 14px; }
}
@media (max-width: 700px) {
.w-page[data-main="true"] > .w-body {
padding-inline: 12px;
}
.w-page[data-main="true"] > .w-body > [data-plugin-update-footer] {
width: calc(100% + 24px);
margin-inline: -12px;
}
.w-dialog { width: 100%; }
}
.dshw .w-tour-trigger {
font-weight: 600;
}
.w-tour-layer {
--tour-accent: var(--dsw-alias-state-business-primary, #4176e6);
--tour-bg: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-base, #ffffff));
--tour-ink: var(--dsw-alias-label-primary, #1e293b);
--tour-muted: var(--dsw-alias-label-secondary, #64748b);
--tour-border: var(--dsw-alias-border-l2, #e2e8f0);
--tour-radius: var(--dsw-radius-md, 12px);
container-type: normal;
position: fixed;
inset: 0;
width: 100%;
height: 100%;
max-width: none;
max-height: none;
margin: 0;
padding: 0;
border: 0 !important;
box-shadow: none !important;
background: transparent !important;
overflow: visible;
pointer-events: none;
z-index: 2147483000;
color: var(--tour-ink);
font-size: 13px;
line-height: 1.55;
font-family: var(--dsh-font-body, var(--dsw-font-family, var(--dsh-font-family-content, system-ui, -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif)));
}
.w-tour-layer[popover]:is(:popover-open, .\\:popover-open) {
display: block;
}
.w-tour-layer[data-dsh-style="pixel8bit"] {
--tour-radius: 0px;
}
.w-tour-spotlight {
position: fixed;
pointer-events: none;
border-radius: calc(var(--tour-radius) * 0.75 + 2px);
box-shadow:
0 0 0 2px var(--tour-accent),
0 0 0 5px color-mix(in oklab, var(--tour-accent) 22%, transparent),
0 0 0 9999px rgba(15, 23, 42, 0.26);
}
.w-tour-layer[data-dsh-style="pixel8bit"] .w-tour-spotlight {
border-radius: 0px;
}
.w-tour-backdrop-fallback {
position: fixed;
inset: 0;
pointer-events: none;
background: rgba(15, 23, 42, 0.24);
}
.w-tour-card {
position: fixed;
inset: auto;
margin: 0;
width: min(328px, calc(100vw - 24px));
max-block-size: calc(100dvh - 24px);
padding: 13px 15px 12px;
border: 1px solid var(--tour-border);
border-radius: var(--tour-radius);
background: var(--tour-bg);
color: var(--tour-ink);
box-shadow: var(--dsw-elevation-prominent, 0 16px 40px rgba(15, 23, 42, 0.18));
pointer-events: auto;
display: flex;
flex-direction: column;
gap: 8px;
}
.w-tour-layer[data-dsh-style="pixel8bit"] .w-tour-card {
border: 2px solid #1e2826;
border-radius: 0px;
box-shadow: 4px 4px 0px #1e2826;
}
.w-tour-arrow {
position: absolute;
width: 10px;
height: 10px;
background: var(--tour-bg);
transform: rotate(45deg);
pointer-events: none;
}
.w-tour-card[data-side="bottom"] > .w-tour-arrow {
top: -6px;
left: calc(var(--arrow-x, 28px) - 5px);
border-top: 1px solid var(--tour-border);
border-left: 1px solid var(--tour-border);
}
.w-tour-card[data-side="top"] > .w-tour-arrow {
bottom: -6px;
left: calc(var(--arrow-x, 28px) - 5px);
border-bottom: 1px solid var(--tour-border);
border-right: 1px solid var(--tour-border);
}
.w-tour-card[data-side="right"] > .w-tour-arrow {
left: -6px;
top: calc(var(--arrow-y, 24px) - 5px);
border-bottom: 1px solid var(--tour-border);
border-left: 1px solid var(--tour-border);
}
.w-tour-card[data-side="left"] > .w-tour-arrow {
right: -6px;
top: calc(var(--arrow-y, 24px) - 5px);
border-top: 1px solid var(--tour-border);
border-right: 1px solid var(--tour-border);
}
.w-tour-card[data-side="center"] > .w-tour-arrow {
display: none;
}
.w-tour-layer[data-dsh-style="pixel8bit"] .w-tour-card[data-side="bottom"] > .w-tour-arrow {
top: -7px;
border-top-width: 2px;
border-left-width: 2px;
}
.w-tour-layer[data-dsh-style="pixel8bit"] .w-tour-card[data-side="top"] > .w-tour-arrow {
bottom: -7px;
border-bottom-width: 2px;
border-right-width: 2px;
}
.w-tour-layer[data-dsh-style="pixel8bit"] .w-tour-card[data-side="right"] > .w-tour-arrow {
left: -7px;
border-bottom-width: 2px;
border-left-width: 2px;
}
.w-tour-layer[data-dsh-style="pixel8bit"] .w-tour-card[data-side="left"] > .w-tour-arrow {
right: -7px;
border-top-width: 2px;
border-right-width: 2px;
}
.w-tour-head {
display: flex;
align-items: center;
justify-content: space-between;
gap: 8px;
}
.w-tour-step-meta {
display: inline-flex;
align-items: center;
gap: 8px;
}
.w-tour-step-badge {
display: inline-flex;
align-items: center;
padding: 1px 7px;
border-radius: 999px;
font-size: 11px;
font-weight: 650;
font-variant-numeric: tabular-nums;
background: color-mix(in oklab, var(--tour-accent) 14%, transparent);
color: var(--tour-accent);
}
.w-tour-dots {
display: inline-flex;
align-items: center;
gap: 4px;
}
.w-tour-dot {
width: 6px;
height: 6px;
border-radius: 999px;
background: var(--tour-border);
}
.w-tour-dot[data-active="true"] {
width: 14px;
background: var(--tour-accent);
}
.w-tour-layer[data-dsh-style="pixel8bit"] .w-tour-step-badge,
.w-tour-layer[data-dsh-style="pixel8bit"] .w-tour-dot {
border-radius: 0px;
}
.w-tour-skip {
min-block-size: 24px;
min-inline-size: 24px;
padding: 2px 6px;
border: 0 !important;
box-shadow: none !important;
border-radius: var(--dsw-radius-xs, 6px);
background: transparent;
color: var(--tour-muted);
font: inherit;
font-size: 11.5px;
cursor: pointer;
}
.w-tour-skip:hover {
color: var(--tour-ink);
background: var(--dsw-alias-interactive-bg-hover, rgba(15, 23, 42, 0.05));
}
.dshw .w-tour-title,
.w-tour-title {
margin: 0;
font-size: 14px;
line-height: 1.38;
font-weight: 650;
}
.dshw .w-tour-desc,
.w-tour-desc {
margin: 0;
font-size: 12.5px;
line-height: 1.55;
color: var(--tour-muted);
}
.w-tour-inline-action {
display: flex;
flex-wrap: wrap;
align-items: center;
gap: 6px;
padding-block-start: 2px;
}
.w-tour-footer {
display: flex;
align-items: center;
justify-content: space-between;
gap: 8px;
margin-block-start: 2px;
padding-block-start: 8px;
border-block-start: 0.5px solid var(--tour-border);
}
.w-tour-nav {
display: inline-flex;
align-items: center;
gap: 6px;
margin-inline-start: auto;
}
@media (pointer: coarse) {
.w-tour-skip {
min-block-size: 32px;
padding: 4px 10px;
}
}
@media (prefers-reduced-motion: no-preference) {
.w-tour-spotlight {
transition:
top 0.24s cubic-bezier(0.22, 1, 0.36, 1),
left 0.24s cubic-bezier(0.22, 1, 0.36, 1),
width 0.24s cubic-bezier(0.22, 1, 0.36, 1),
height 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}
.w-tour-card {
transition: top 0.22s cubic-bezier(0.22, 1, 0.36, 1), left 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}
.w-tour-dot {
transition: width 0.18s ease, background-color 0.18s ease;
}
}
@media (prefers-reduced-motion: reduce) {
.w-tour-spotlight,
.w-tour-card,
.w-tour-dot {
transition: none !important;
}
:where([data-dsh-style]) :where(button, [role="button"], a.w-button, [data-dsh-card], .dsh-card, [data-dsh-row], .dsh-row, .dsh-row-actions, .dsh-tab-panel, [data-dsh-tab-panel]),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):has([data-dsh-style]) :where(button, [role="button"], a.w-button) {
translate: none !important;
scale: none !important;
animation: none !important;
transition-property: background-color, border-color, color, opacity;
transition-duration: 90ms;
}
:where([data-dsh-style], [role="dialog"], [role="alertdialog"], dialog) :where(button, [role="button"], summary, a.w-button) svg,
[data-dsh-style="pixel8bit"] :where([data-dsh-row], .dsh-row)::before,
[data-dsh-style="pixel8bit"] .dsh-pixel-cursor {
animation: none !important;
transition: none !important;
translate: none !important;
scale: none !important;
rotate: none !important;
}
.dsh-tab-indicator {
transition-property: opacity;
transition-duration: 90ms;
}
.dsh-skeleton {
animation: none !important;
background-image: none;
}
:where([role="dialog"], [role="alertdialog"], dialog[open]):where([data-dsh-style], :has([data-dsh-style])) {
scale: none !important;
translate: none !important;
transition-duration: 100ms;
}
.dshw .w-tab-panel,
.dshw .ppt-inspector-panel:not([hidden]) {
translate: none !important;
transition: opacity 90ms linear;
}
}
@media (forced-colors: active) {
:where([data-dsh-style]) :where(button, input, select, textarea, [data-dsh-card], .dsh-card),
:where([role="dialog"], [role="alertdialog"], [role="menu"], dialog):where([data-dsh-style], :has([data-dsh-style])) {
border: 1px solid ButtonText;
}
:where([data-dsh-style]) [role="tab"][aria-selected="true"]::after {
opacity: 1 !important;
border-block-end: 3px solid Highlight;
}
.dsh-tab-indicator {
background: transparent !important;
border-block-end: 3px solid Highlight;
}
.dsh-split-resizer::before,
.dsh-split-resizer::after {
background: ButtonText;
}
.dsh-skeleton {
border: 1px solid GrayText;
background: Canvas;
}
}
`;

  const DSH_STYLE_NODE_ID = 'dsh-workbench-ui-v3-styles';

  function ensureStyleNode(id, cssText) {
    if (typeof document === 'undefined' || !document.head || typeof document.getElementById !== 'function') return false;
    let node = document.getElementById(id);
    if (!node) {
      node = document.createElement('style');
      node.id = id;
      node.textContent = cssText;
      if (typeof document.head.appendChild === 'function') document.head.appendChild(node);
      else if (typeof document.head.append === 'function') document.head.append(node);
      else return false;
    } else if (node.textContent !== cssText) {
      node.textContent = cssText;
    }
    return true;
  }

  function Styles({ id = DSH_STYLE_NODE_ID, cssText = styles } = {}) {
    const mounted = ensureStyleNode(id, cssText);
    useLayoutHook(() => { ensureStyleNode(id, cssText); }, [id, cssText]);
    return mounted ? null : h('style', null, cssText);
  }

  return {
    Icon,
    Button,
    IconButton,
    Input,
    Checkbox,
    ChoiceMenu,
    StyleSwitcher,
    FontSwitcher,
    CoachmarkTour,
    computeTourLayout,
    Page,
    TabBar,
    Tabs,
    Status,
    Empty,
    Split,
    SplitResizer,
    DshSplitResizer: SplitResizer,
    Skeleton,
    DshSkeleton: Skeleton,
    Row,
    Search,
    Switch,
    Dialog,
    Styles,
    register,
    styles,
    DSH_STYLES,
    DSH_STYLE_STORAGE_KEY,
    DSH_STYLE_EVENT,
    DSH_DEFAULT_STYLE,
    normalizeDshStyle,
    getDshStylePreset,
    readDshStyle,
    writeDshStyle,
    subscribeDshStyle,
    useDshStyle,
    DSH_FONTS,
    DSH_FONT_STORAGE_KEY,
    DSH_FONT_EVENT,
    DSH_DEFAULT_FONT,
    normalizeDshFont,
    getDshFontPreset,
    readDshFont,
    writeDshFont,
    subscribeDshFont,
    useDshFont,
    syncPortaledOverlays,
    syncPortaledFont,
    useSlidingTabIndicator,
    useResizableSplit,
    createOverlaySyncRef,
    resolveHostPrimitives,
  };
}

// Editable browser entry. Build with node scripts/build-client.mjs.
// Shared original browser source. build-client substitutes the engine identity.
window.__ModuleLoader__.load(__stardustUpdatesWrap({ id: 'dsh-hyperframes', factory: require => {
        const React = require('react'), { useState, useEffect, useRef } = React, h = React.createElement;
        const W = createWorkbenchUI(React, require);
function mediaLayout(p, imageCount, size) {
    const [width, height] = size;
    const count = p.template === 'slideshow' ? Math.max(imageCount, 1) : 1;
    const dark = p.template === 'product', portrait = width <= height;
    const copyWidth = (width - (portrait ? 96 : 128)) * (!portrait && imageCount ? .51 : 1);
    const copyHeight = (height - (portrait ? 120 : 112)) * (portrait && imageCount ? .55 : 1) - 36;
    // Conservatively fit full-width CJK characters and explicit newlines in the safe area.
    const linesAt = (text, size) => text.split('\n').reduce((n, line) => n + Math.max(1, Math.ceil([...line].length / Math.max(1, Math.floor(copyWidth / size)))), 0);
    let titleSize = Math.round((portrait ? 52 : 68) * (p.title.length > 40 ? .72 : p.title.length > 24 ? .85 : 1));
    let bodySize = p.body.length > 200 ? 21 : 27;
    const bodies = count > 1 ? p.body.split('\n').slice(0, count) : [p.body];
    const fits = () => 42 + linesAt(p.title, titleSize) * titleSize * 1.15 + 22 + Math.max(...bodies.map(body => linesAt(body, bodySize) * bodySize * 1.6)) <= copyHeight;
    while (!fits() && (bodySize > 16 || titleSize > 28)) {
        if (bodySize > 16)
            bodySize--;
        else
            titleSize--;
    }
    const problem = p.duration < count * 2 ? 'SLIDESHOW_DURATION'
        : count > 1 && p.body.split('\n').length > count ? 'SLIDESHOW_LINES'
            : !fits() ? 'TEXT_OVERFLOW' : '';
    return { width, height, titleSize, bodySize, count, dark, portrait, problem };
}
const MEDIA_FORMATS = {"landscape":[1280,720],"portrait":[720,1280],"square":[720,720]};
function MediaStart({ engine, templates, lang, t, busy, onSelect }) {
  const captions = {
    title: t('一句标题和一段正文，适合片头或通知。', 'Open with a headline and a short message.'),
    product: t('深色背景配主图，突出一个产品亮点。', 'Spotlight a product photo on a dark canvas.'),
    slideshow: t('每张图片一页，按顺序配上文字。', 'Pair a sequence of images with captions.'),
  };
  return h('section', { className: 'media-start', 'data-tour': 'media-projects' },
    h('div', { className: 'media-start-kicker' }, engine === 'hyperframes' ? 'HTML + GSAP' : 'React · Remotion'),
    h('h2', null, t('选择视频模板', 'Choose a video template')),
    h('p', { className: 'w-muted' }, t('选好模板后填写标题，保存后即可添加素材。随时可以更换模板。', 'Give your video a title, save it and add media. You can switch templates at any time.')),
    h('div', { className: 'media-templates' }, templates.map(template =>
      h('button', {
        type: 'button', key: template.id, disabled: busy, className: 'media-starter',
        'aria-label': template[lang === 'en' ? 'en' : 'zh'],
        'data-template-start': template.id, onClick: () => onSelect(template.id),
      },
        h('span', { className: 'media-cover', 'aria-hidden': 'true' },
          h('span', null, h('small', null, template.id.toUpperCase()),
            h('b', null, template.id === 'product' ? t('微光台灯', 'Glow lamp') : template.id === 'slideshow' ? t('城市漫游', 'City walks') : t('周末放映', 'Movie night'))),
          template.id !== 'title' ? h('i') : null,
          h('em', null, template.id === 'slideshow' ? '1 / 3' : '1 / 1')),
        h('span', { className: 'media-starter-text' },
          h('strong', null, template[lang === 'en' ? 'en' : 'zh'], h('span', { 'aria-hidden': 'true' }, ' ↗')),
          h('span', null, captions[template.id]))))));
}

// Per-view preferences stay in this plugin instance; user files are never changed.
const projectLibraryPreferences = new Map();
function ProjectLibrary({ items, scope = 'projects', language = 'zh', searchText, updatedAt, renderItem, t, searchHint, renderActions }) {
  const saved = projectLibraryPreferences.get(scope);
  const [query, setQuery] = React.useState(saved?.query || '');
  const [order, setOrder] = React.useState(saved?.order || 'updated');
  const controlId = React.useId();
  const useMemoHook = typeof React.useMemo === 'function' ? React.useMemo : (fn => fn());
  const collator = useMemoHook(() => new Intl.Collator(language, { numeric: true, sensitivity: 'base' }), [language]);
  const visible = useMemoHook(() => {
    const normalize = text => String(text ?? '').normalize('NFKC').toLocaleLowerCase(language);
    const words = normalize(query).trim().split(/\s+/).filter(Boolean);
    const timestamp = row => { const value = Date.parse(updatedAt(row)); return Number.isFinite(value) ? value : 0; };
    return items.filter(row => words.every(word => normalize(searchText(row)).includes(word))).sort((a, b) => {
      const tie = collator.compare(String(a.title || ''), String(b.title || '')) || String(a.id).localeCompare(String(b.id));
      return order === 'title' ? tie : (order === 'oldest' ? timestamp(a) - timestamp(b) : timestamp(b) - timestamp(a)) || tie;
    });
  }, [items, query, order, language, collator]);
  function change(nextQuery, nextOrder) {
    projectLibraryPreferences.set(scope, { query: nextQuery, order: nextOrder });
    setQuery(nextQuery); setOrder(nextOrder);
  }
  return h('section', { className: 'project-library', 'aria-label': t('工程查找', 'Find projects') },
    h(W.Styles, { id: 'dsh-project-library-styles', cssText: PROJECT_LIBRARY_CSS }),
    h('search', { className: 'project-library-controls' },
      h('label', { htmlFor: controlId + '-query' }, t('搜索工程', 'Search projects'),
        h(W.Input, { id: controlId + '-query', icon: 'search', type: 'search', value: query, placeholder: searchHint, maxLength: 200, autoCorrect: 'off', autoCapitalize: 'none', spellCheck: false,
          onChange: e => change(e.target.value, order),
          onKeyDown: e => {
            if (e.key !== 'Escape' || !query) return;
            e.stopPropagation();
            if (e.isComposing || e.nativeEvent?.isComposing || e.keyCode === 229 || e.nativeEvent?.keyCode === 229) return;
            e.preventDefault();
            change('', order);
          } })),
      h('label', { htmlFor: controlId + '-order' }, t('排序', 'Sort by'),
        h('select', { id: controlId + '-order', value: order, onChange: e => change(query, e.target.value) },
          h('option', { value: 'updated' }, t('最近更新', 'Recently updated')),
          h('option', { value: 'oldest' }, t('最早更新', 'Oldest updated')),
          h('option', { value: 'title' }, t('标题', 'Title')))),
      query ? h(W.Button, { variant: 'ghost', icon: 'close', onClick: () => change('', order) }, t('清空搜索', 'Clear search')) : null),
    h('p', { className: 'w-muted project-library-count', role: 'status', 'aria-live': 'polite' },
      t('显示 ', 'Showing ') + visible.length + ' / ' + items.length + t(' 个工程', ' projects')),
    renderActions && visible.length ? renderActions(visible, !!query.trim()) : null,
    visible.length ? h('div', { className: 'project-library-list' }, visible.map(renderItem)) : h(W.Empty, { title: t('没有匹配的工程', 'No matching projects'), icon: 'folder' },
      t('换个关键词，或清空搜索查看全部工程。', 'Try another keyword or clear the search to show all projects.')));
}
const PROJECT_LIBRARY_CSS = `.project-library{min-width:0}.project-library-controls{display:flex;gap:12px;align-items:end;flex-wrap:wrap;padding:12px 0}.project-library-controls>label{display:grid;gap:6px;margin:0!important;min-width:0;color:var(--w-muted);font-size:12.5px}.project-library-controls>label:first-child{flex:1 1 240px}.project-library-controls>label:nth-child(2){flex:0 1 180px}.project-library-controls select{width:100%;min-width:0;min-height:34px;font:inherit;color:var(--w-text);background:var(--dsw-alias-bg-base,var(--w-canvas));border:var(--dsh-control-border-width,1px) solid var(--w-border);border-radius:var(--dsw-radius-sm,8px);padding:6px 10px}.project-library-list{display:flex;flex-direction:column;gap:6px}.project-library-count{margin:4px 0 12px;font-size:12px}.project-library-controls :focus-visible{outline:2px solid var(--w-accent);outline-offset:2px}@media(max-width:520px){.project-library-controls>label:first-child{flex-basis:100%}.project-library-controls>label:nth-child(2){flex:1 1 160px}}`;

function mediaFormatTc(seconds) {
  const ticks = Math.max(0, Math.round((Number.isFinite(seconds) ? seconds : 0) * 10));
  const safe = ticks / 10;
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const tenths = ticks % 10;
  return 'TC 00:' + String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0') + '.' + tenths;
}

function buildDirectorScenes(fields, project, t) {
  const duration = Number.isInteger(fields.duration) && fields.duration >= 3 && fields.duration <= 30 ? fields.duration : 8;
  const body = String(fields.body || '').trim();
  const rawLines = body.split('\n');
  const imageAssets = (project?.assets || []).filter(asset => asset.kind === 'image');
  const count = fields.template === 'slideshow' ? Math.max(imageAssets.length, 1) : 1;
  const scenes = [];
  const step = duration / count;
  for (let i = 0; i < count; i++) {
    const start = Number((i * step).toFixed(2));
    const end = i === count - 1 ? duration : Number(((i + 1) * step).toFixed(2));
    const text = count > 1 ? (rawLines[i] ?? '') : body;
    scenes.push({
      index: i,
      start,
      end,
      label: text.trim().slice(0, 18) || t('场景 ', 'Scene ') + (i + 1),
      caption: text,
      colorIndex: i % 4,
      imageAsset: imageAssets[i] || null,
    });
  }
  return { duration, rawLines, imageAssets, scenes };
}

function MediaDirectorConsole({
  engine, title, project, fields, setFields, durationText, setDurationText, setDurationTouched, durationValid,
  dirty, setDirty, setError, syncFields, fieldsOf, templates, lang, render, stale, job, running, ready, busy,
  start, perform, setNotice, setEditorTab, setExportReview, slideshowWarning, exportHint, controlId, t, layout, assetsAction, assetsLabel, saveHint
}) {
  const [playhead, setPlayhead] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [scriptOpen, setScriptOpen] = useState(true);
  const [stageView, setStageView] = useState('monitor');
  const showingVideo = !!render && stageView === 'mp4';
  const [scrubbing, setScrubbing] = useState(false);
  const trackRef = useRef(null), drag = useRef(null);
  const lastOutput = useRef(render?.id);
  useEffect(() => {
    if (render && render.id !== lastOutput.current && !stale) {
      setPlaying(false); setStageView('mp4');
    }
    lastOutput.current = render?.id;
  }, [render?.id, stale]);
  useEffect(() => { if (dirty) setStageView('monitor'); }, [dirty]);

  const { duration, scenes } = buildDirectorScenes(fields, project, t);
  const clampedPlayhead = Math.max(0, Math.min(duration, playhead));
  const activeScene = scenes.find(scene => clampedPlayhead >= scene.start && clampedPlayhead < scene.end) || scenes[scenes.length - 1];
  const progressRatio = duration > 0 ? Math.max(0, Math.min(1, clampedPlayhead / duration)) : 0;
  const activeLedIndex = Math.min(23, Math.floor(progressRatio * 24));
  const canvasUnit = n => (100 * n / (layout?.width || 1280)) + 'cqw';
  const previewing = job?.kind === 'preview' && job.state === 'running';
  const ratioCss = fields.format === 'portrait' ? '9 / 16' : fields.format === 'square' ? '1 / 1' : '16 / 9';
  const [videoWidth, videoHeight] = fields.format === 'portrait' ? [720, 1280] : fields.format === 'square' ? [720, 720] : [1280, 720];
  const audioAsset = (project?.assets || []).find(asset => asset.kind === 'audio');
  const videoAsset = (project?.assets || []).find(asset => asset.kind === 'video');
  const templateList = templates?.length ? templates : [{ id: fields.template || 'title', zh: '标题卡', en: 'Title card' }];
  const activeTemplateLabel = templateList.find(row => row.id === fields.template)?.[lang === 'en' ? 'en' : 'zh'] || fields.template;
  const formatOptions = [
    { id: 'landscape', label: '16:9', title: t('横屏 16:9', 'Landscape 16:9') },
    { id: 'portrait', label: '9:16', title: t('竖屏 9:16', 'Portrait 9:16') },
    { id: 'square', label: '1:1', title: t('正方形 1:1', 'Square 1:1') },
  ];

  useEffect(() => {
    setPlayhead(prev => (prev > duration ? duration : prev));
  }, [duration]);

  useEffect(() => {
    if (!playing) return undefined;
    let lastTime = Date.now();
    let timerId = null;
    let rafId = null;
    const tick = () => {
      const now = Date.now();
      const dt = Math.min(0.1, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      setPlayhead(prev => {
        const next = prev + dt;
        return next >= duration ? 0 : next;
      });
      if (typeof requestAnimationFrame === 'function') {
        rafId = requestAnimationFrame(tick);
      }
    };
    if (typeof requestAnimationFrame === 'function') {
      rafId = requestAnimationFrame(tick);
    } else {
      timerId = setInterval(tick, 50);
    }
    return () => {
      if (rafId !== null && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
      if (timerId !== null) clearInterval(timerId);
    };
  }, [playing, duration]);

  function scrubFromClientX(clientX) {
    const el = trackRef.current;
    if (!el || typeof el.getBoundingClientRect !== 'function') return;
    const rect = el.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setPlayhead(Number((ratio * duration).toFixed(2)));
  }

  function onTrackPointerDown(event) {
    if ((event.button !== undefined && event.button !== 0) || drag.current !== null) return;
    drag.current = event.pointerId;
    setPlaying(false);
    setScrubbing(true);
    try { event.currentTarget.setPointerCapture?.(event.pointerId); } catch {}
    scrubFromClientX(event.clientX);
  }

  function onTrackPointerMove(event) {
    if (drag.current !== event.pointerId) return;
    scrubFromClientX(event.clientX);
  }

  function onTrackPointerEnd(event) {
    if (drag.current !== event.pointerId) return;
    drag.current = null;
    if (event.type === 'pointerup' && Number.isFinite(event.clientX)) scrubFromClientX(event.clientX);
    setScrubbing(false);
    try { event.currentTarget.releasePointerCapture?.(event.pointerId); } catch {}
  }

  function stepScene(delta) {
    setPlaying(false);
    const nextIdx = Math.max(0, Math.min(scenes.length - 1, (activeScene?.index ?? 0) + delta));
    setPlayhead(scenes[nextIdx]?.start ?? 0);
  }

  const sceneProgress = activeScene && activeScene.end > activeScene.start
    ? Math.max(0, Math.min(1, (clampedPlayhead - activeScene.start) / (activeScene.end - activeScene.start)))
    : 0;

  return h('div', { className: 'media-director-console', 'data-director-console': 'true', 'data-engine': engine },
    h('div', { className: 'media-director-upper' },
      h('section', { className: 'media-director-stage', 'data-tour': 'media-preview', 'aria-label': t('分镜布局预览', 'Storyboard preview') },
        h('div', { className: 'media-stage-hud' },
          showingVideo ? null : h('div', { className: 'media-stage-tc-group' },
            h('span', { className: 'media-stage-dot', 'data-live': playing || previewing ? 'true' : 'false', 'aria-hidden': 'true' }),
            h('span', { className: 'media-stage-tc', 'data-stage-timecode': '' }, mediaFormatTc(clampedPlayhead) + ' / ' + mediaFormatTc(duration).replace('TC ', '')),
            h('span', { className: 'media-stage-badge' }, activeTemplateLabel + ' · ' + (formatOptions.find(f => f.id === fields.format)?.label || '16:9'))),
          showingVideo ? null : h('div', { className: 'media-led-matrix', role: 'group', 'aria-label': t('24 个时间点', '24 timeline positions') },
            Array.from({ length: 24 }, (_, idx) => {
              const lit = idx <= activeLedIndex;
              const isHead = idx === activeLedIndex;
              return h('button', {
                key: idx,
                type: 'button',
                className: 'media-led-dot',
                'data-led-index': idx,
                'data-lit': lit ? 'true' : 'false',
                'data-head': isHead ? 'true' : 'false',
                title: t('跳转到 ', 'Jump to ') + ((idx / 24) * duration).toFixed(1) + 's',
                'aria-label': t('矩阵时间点 ', 'Matrix step ') + (idx + 1) + ' / 24',
                onClick: () => { setPlaying(false); setPlayhead(Number(((idx / 24) * duration).toFixed(2))); },
              });
            })),
          render ? h('div', { className: 'media-stage-view-pills' },
            h('button', { type: 'button', className: 'media-mini-pill', 'aria-pressed': stageView === 'monitor', onClick: () => setStageView('monitor') }, t('实时监看', 'Monitor')),
            h('button', { type: 'button', className: 'media-mini-pill', 'aria-pressed': stageView === 'mp4', onClick: () => { setPlaying(false); setStageView('mp4'); } }, (stale ? t('旧成片', 'Older MP4') : t('成片 MP4', 'MP4')) + ' · R' + render.revision)) : null),
        h('div', { className: 'media-stage-bezel' },
          render && stageView === 'mp4'
            ? h('div', { className: 'media-stage-video-wrap' },
                h('video', { key: render.id, controls: true, preload: 'metadata', width: videoWidth, height: videoHeight, src: urlFor(project, 'mp4', { render: render.id }), 'aria-label': t('已导出视频', 'Exported video') }))
            : h('div', {
                className: 'media-stage-frame',
                'data-format': fields.format,
                'data-template': fields.template,
                style: { aspectRatio: ratioCss },
              },
                h('div', { className: 'media-scene-layout' },
                  h('div', {
                    className: 'media-stage-frame-body',
                    style: { transform: 'translateY(' + (playing ? Math.max(0, 1 - sceneProgress * 5) * 6 : 0) + 'px)' },
                  },
                    h('div', { className: 'media-scene-type' }, fields.template.toUpperCase()),
                    h('div', { className: 'media-stage-title', style: { fontSize: canvasUnit(layout?.titleSize || 68) } }, fields.title.trim() || t('输入视频标题', 'Your headline')),
                    h('p', { className: 'media-stage-caption', style: { fontSize: canvasUnit(layout?.bodySize || 27) }, 'data-stage-active-line': '' }, activeScene?.caption || '')),
                  activeScene?.imageAsset && project
                    ? h('img', { className: 'media-scene-image',
                        src: urlFor(project, 'asset', { asset: activeScene.imageAsset.id }),
                        alt: activeScene.imageAsset.name })
                    : null),
                h('span', { className: 'media-scene-page' }, (activeScene.index + 1) + ' / ' + scenes.length))),
        h('div', { className: 'media-stage-footer' },
          !showingVideo ? h('span', { className: 'media-stage-scene-tag' }, 'SCENE ' + String(activeScene.index + 1).padStart(2, '0') + ' / ' + String(scenes.length).padStart(2, '0')) : null,
          h('span', { className: 'media-stage-status' },
            showingVideo ? t('已导出的文件', 'Rendered file') : t('布局预览 · 音视频和动效请在 Studio 核对', 'Layout preview · Check media and motion in Studio'),
            render ? ' · ' + (dirty ? t('成片基于已保存修订', 'MP4 from saved revision') : stale ? t('有新修改待重新导出', 'New edits pending export') : t('最新修订已导出', 'Latest revision exported')) : ''),
          render ? h('a', { className: 'media-stage-download-link', href: urlFor(project, 'mp4', { render: render.id, download: '1' }), download: '' }, h(W.Icon, { name: 'download', size: 14 }), t('下载 MP4', 'Download MP4') + ' · R' + render.revision) : null)),
      h('aside', { className: 'media-director-strip', 'data-tour': 'media-inspector', 'data-dsh-card': '', 'aria-label': t('实体参数控制台', 'Tactile parameter strip') },
        h('div', { className: 'media-strip-block' },
          h('label', { className: 'media-strip-label', htmlFor: controlId + '-director-title' }, t('工程标题', 'Project title')),
          h(W.Input, {
            id: controlId + '-director-title',
            value: fields.title,
            disabled: running,
            maxLength: 72,
            placeholder: t('输入视频标题…', 'Enter video title…'),
            onChange: e => { setFields({ title: e.target.value }); setDirty(true); },
          })),
        h('div', { className: 'media-strip-block' },
          h('span', { className: 'media-strip-label' }, t('画幅比例', 'Aspect ratio')),
          h('div', { className: 'media-keycap-row', role: 'group', 'aria-label': t('画幅切换', 'Aspect ratio keys') },
            formatOptions.map(opt => h('button', {
              key: opt.id,
              type: 'button',
              className: 'media-mech-key',
              'aria-pressed': fields.format === opt.id,
              title: opt.title,
              disabled: running,
              onClick: () => { if (fields.format !== opt.id) { setFields({ format: opt.id }); setDirty(true); } },
            }, h('span', { className: 'media-mech-led', 'aria-hidden': 'true' }), opt.label)))),
        h('div', { className: 'media-strip-block' },
          h('span', { className: 'media-strip-label' }, t('视觉模板', 'Template')),
          h('div', { className: 'media-pill-grid', role: 'group', 'aria-label': t('模板选择', 'Template pills') },
            templateList.map(row => h('button', {
              key: row.id,
              type: 'button',
              className: 'media-tpl-pill',
              'aria-pressed': fields.template === row.id,
              disabled: running,
              onClick: () => { if (fields.template !== row.id) { setFields({ template: row.id }); setDirty(true); } },
            }, lang === 'en' ? row.en : row.zh)))),
        h('div', { className: 'media-strip-block' },
          h('div', { className: 'media-strip-row-head' },
            h('label', { className: 'media-strip-label', htmlFor: controlId + '-director-duration' }, t('时长', 'Duration')),
            h('span', { className: 'media-duration-badge' }, (durationValid ? fields.duration : duration) + 's')),
          h('div', { className: 'media-slider-row' },
            h('button', {
              type: 'button',
              className: 'media-step-key',
              disabled: running || duration <= 3,
              'aria-label': t('减少 1 秒', 'Decrease 1 second'),
              onClick: () => { const next = Math.max(3, duration - 1); setDurationText(String(next)); setFields({ duration: next }); setDirty(true); },
            }, '−'),
            h('input', {
              id: controlId + '-director-duration',
              className: 'media-tactile-slider',
              type: 'range',
              min: 3,
              max: 30,
              step: 1,
              value: durationValid ? fields.duration : duration,
              disabled: running,
              onChange: e => {
                const next = Number(e.target.value);
                setDurationText(String(next));
                setDurationTouched(true);
                setFields({ duration: next });
                setDirty(true);
              },
            }),
            h('button', {
              type: 'button',
              className: 'media-step-key',
              disabled: running || duration >= 30,
              'aria-label': t('增加 1 秒', 'Increase 1 second'),
              onClick: () => { const next = Math.min(30, duration + 1); setDurationText(String(next)); setFields({ duration: next }); setDirty(true); },
            }, '+'))),
        h('div', { className: 'media-strip-block' },
          h('div', { className: 'media-strip-inline-actions' },
            h(W.Button, {
              size: 'sm',
              icon: 'edit',
              'aria-expanded': scriptOpen,
              onClick: () => setScriptOpen(prev => !prev),
            }, t('分镜脚本', 'Script') + ' (' + scenes.length + ')'),
            h(W.Button, {
              size: 'sm',
              icon: 'image',
              ...assetsAction,
            }, assetsLabel || t('素材', 'Media'))),
          scriptOpen ? h('div', { className: 'media-inline-script-box' },
            h('textarea', {
              id: controlId + '-director-body',
              'aria-label': t('分镜正文', 'Scene text'),
              value: fields.body,
              disabled: running,
              maxLength: 360,
              rows: 4,
              placeholder: fields.template === 'slideshow' && scenes.length > 1
                ? t('每张图片对应一页，正文每行对应一张图片…', 'Each image is one scene; one caption line per image…')
                : t('输入正文，换行会保留在同一场景中…', 'Enter body text; line breaks stay in the same scene…'),
              onChange: e => { setFields({ body: e.target.value }); setDirty(true); },
            })) : null),
        slideshowWarning ? h(W.Status, { tone: 'warn' }, slideshowWarning) : null,
        h('div', { className: 'media-strip-actions' },
          h(W.Button, {
            icon: 'play',
            disabled: !project || running || dirty || !ready || !!slideshowWarning,
            title: !project ? saveHint : exportHint,
            onClick: () => start('preview'),
          }, t('启动 Studio 预览', 'Start Studio preview')),
          previewing ? h(W.Button, {
            icon: 'close',
            disabled: busy,
            onClick: () => perform(async () => { await api({ action: 'cancel', job: job.id }); setNotice(t('已请求停止；正在关闭本次任务。', 'Stopping this job.')); }),
          }, t('停止预览', 'Stop preview')) : null,
          previewing && job.url ? h('a', { className: 'w-button', href: job.url, target: '_blank', rel: 'noopener noreferrer' }, h(W.Icon, { name: 'external', size: 16 }), t('打开 Studio', 'Open Studio')) : null,
          project ? h(W.Button, {
            variant: 'primary',
            icon: 'download',
            disabled: running || dirty || !ready || !!slideshowWarning,
            title: exportHint,
            onClick: () => setExportReview(true),
          }, t('导出 MP4', 'Export MP4')) : null,
          project && dirty ? h(W.Button, {
            variant: 'ghost',
            icon: 'close',
            disabled: running,
            onClick: () => { syncFields(fieldsOf(project)); setDirty(false); setError(''); },
          }, t('取消修改', 'Discard changes')) : null))),
    showingVideo ? null : h('section', { className: 'media-timeline-deck', 'data-tour': 'media-timeline', 'data-dsh-card': '', 'aria-label': t('非线性多轨时间线', 'Multi-track hardware timeline') },
      h('div', { className: 'media-transport-bar' },
        h('div', { className: 'media-transport-controls' },
          h('button', {
            type: 'button',
            className: 'media-transport-play',
            'data-playing': playing ? 'true' : 'false',
            onClick: () => setPlaying(prev => !prev),
          }, playing ? t('❚❚ 暂停', '❚❚ Pause') : t('▶ 播放', '▶ Play')),
          h('button', {
            type: 'button',
            className: 'media-transport-key',
            'aria-label': t('回到起点', 'Rewind to start'),
            onClick: () => { setPlaying(false); setPlayhead(0); },
          }, '|<'),
          h('button', {
            type: 'button',
            className: 'media-transport-key',
            disabled: activeScene.index === 0,
            'aria-label': t('上一镜', 'Previous scene'),
            onClick: () => stepScene(-1),
          }, '◀'),
          h('button', {
            type: 'button',
            className: 'media-transport-key',
            disabled: activeScene.index === scenes.length - 1,
            'aria-label': t('下一镜', 'Next scene'),
            onClick: () => stepScene(1),
          }, '▶')),
        h('div', { className: 'media-transport-meta' },
          h('span', { className: 'media-stage-tc' }, mediaFormatTc(clampedPlayhead)),
          h('span', { className: 'w-muted' }, scenes.length + t(' 镜 · ', ' scenes · ') + duration + 's'))),
      h('div', { className: 'media-tracks-wrap' },
        h('div', { className: 'media-track-labels', 'aria-hidden': 'true' },
          h('span', { className: 'media-track-label-spacer' }, 'TIME'),
          h('span', { className: 'media-track-label' }, t('画面轨', 'VIDEO')),
          h('span', { className: 'media-track-label' }, t('字幕轨', 'CAPTION')),
          h('span', { className: 'media-track-label' }, t('音视频', 'MEDIA'))),
        h('div', {
          ref: trackRef,
          className: 'media-tracks-lane',
          role: 'slider',
          tabIndex: 0,
          'aria-label': t('时间线指针拖动条', 'Timeline playhead scrubber'),
          'aria-valuemin': 0,
          'aria-valuemax': duration,
          'aria-valuenow': Number(clampedPlayhead.toFixed(1)),
          'aria-valuetext': clampedPlayhead.toFixed(1) + 's / ' + duration + 's · ' + activeScene.label,
          onPointerDown: onTrackPointerDown,
          onPointerMove: onTrackPointerMove,
          onPointerUp: onTrackPointerEnd,
          onPointerCancel: onTrackPointerEnd,
          onLostPointerCapture: onTrackPointerEnd,
          onKeyDown: e => {
            const step = { ArrowLeft: -0.5, ArrowDown: -0.5, ArrowRight: 0.5, ArrowUp: 0.5 }[e.key];
            if (step === undefined && e.key !== 'Home' && e.key !== 'End') return;
            e.preventDefault();
            setPlaying(false);
            if (e.key === 'Home') setPlayhead(0);
            else if (e.key === 'End') setPlayhead(duration);
            else setPlayhead(p => Math.max(0, Math.min(duration, Number((p + step).toFixed(2)))));
          },
        },
          h('div', { className: 'media-ruler', 'aria-hidden': 'true' },
            Array.from({ length: 5 }, (_, i) => h('span', { key: i, className: 'media-ruler-tick' }, ((i / 4) * duration) + 's'))),
          h('div', { className: 'media-track-row media-track-video' },
            scenes.map(scene => h('div', {
              key: scene.index,
              className: 'media-clip-block',
              'data-color': scene.colorIndex,
              'data-active': activeScene?.index === scene.index ? 'true' : 'false',
              style: { width: (((scene.end - scene.start) / duration) * 100).toFixed(3) + '%' },
              title: scene.label + ' (' + scene.start.toFixed(1) + 's–' + scene.end.toFixed(1) + 's)',
            }, h('span', { className: 'media-clip-index' }, 'S' + String(scene.index + 1).padStart(2, '0')), h('span', { className: 'media-clip-name' }, scene.label)))),
          h('div', { className: 'media-track-row media-track-caption' },
            scenes.map(scene => h('div', {
              key: scene.index,
              className: 'media-caption-pill',
              'data-active': activeScene?.index === scene.index ? 'true' : 'false',
              style: { width: (((scene.end - scene.start) / duration) * 100).toFixed(3) + '%' },
            }, scene.caption))),
          h('div', { className: 'media-track-row media-track-pace' },
            audioAsset || videoAsset ? h('div', { className: 'media-pace-bars', 'aria-hidden': 'true' },
              Array.from({ length: 24 }, (_, idx) => h('span', {
                key: idx,
                className: 'media-pace-bar',
                'data-lit': idx <= activeLedIndex ? 'true' : 'false',
                style: { height: '80%' },
              }))) : null,
            h('span', { className: 'media-pace-tag' },
              [audioAsset && '♪ ' + audioAsset.name, videoAsset && '▣ ' + videoAsset.name].filter(Boolean).join(' · ') || t('未添加音视频', 'No audio or video'))),
          h('div', {
            className: 'media-playhead-needle',
            'data-playhead-needle': 'true',
            style: { left: (progressRatio * 100).toFixed(3) + '%' },
            'aria-hidden': 'true',
          }, h('span', { className: 'media-playhead-cap' }))))));
}

function MediaEnvironment({ engine, environment, activeJob, job, busy, start, t }) {
  const installed = engine === 'hyperframes' && environment.installed;
  return h('section', { className: 'media-environment card', 'data-dsh-card': '' },
    h('h3', { 'data-dsh-serif': '' }, t('渲染环境', 'Render environment') + (environment.ready ? t(' · 已准备', ' · ready') : installed ? t(' · 待检查', ' · check required') : t(' · 首次需下载', ' · first download required'))),
    h('p', { className: 'muted' }, t(environment?.hint, engine === 'hyperframes'
      ? (installed ? 'Using the installed official CLI and GSAP. ' : 'First use downloads the official CLI. ') + 'Windows uses the official rendering browser. Other platforms reuse installed Chrome when available. Set HYPERFRAMES_BROWSER_PATH to use a local browser. FFmpeg and FFprobe must be in PATH.'
      : 'First use downloads the official CLI and chrome-headless-shell. Set REMOTION_BROWSER_EXECUTABLE to use a local browser and skip the browser download. The Remotion license applies.')),
    engine === 'remotion' && h('p', null, h('a', { href: 'https://www.remotion.dev/license', target: '_blank', rel: 'noreferrer' }, t('查看 Remotion 使用许可证', 'Read the Remotion license'))),
    h(W.Button, { variant: 'primary', icon: 'refresh', 'aria-busy': activeJob && job?.kind === 'prepare' ? 'true' : undefined, disabled: busy || activeJob, onClick: () => start('prepare') }, environment?.ready ? t('重新检查 / 修复环境', 'Check / repair environment') : t('准备渲染环境', 'Prepare render environment')));
}

function MediaCanvas({ project, fields, render, dirty, stale, job, running, ready, exportHint, busy, start, perform, setNotice, t }) {
  const previewing = job?.kind === 'preview' && job.state === 'running';
  const ratio = fields.format === 'portrait' ? '9 / 16' : fields.format === 'square' ? '1 / 1' : '16 / 9';
  const [videoWidth, videoHeight] = fields.format === 'portrait' ? [720, 1280] : fields.format === 'square' ? [720, 720] : [1280, 720];
  return h('div', { className: 'media-preview-workspace', 'data-tour': 'media-preview' },
    h('div', { className: 'w-toolbar' },
      h(W.Button, { icon: 'play', disabled: !project || running || dirty || !ready, title: !ready || dirty ? exportHint : undefined, onClick: () => start('preview') }, t('启动 Studio 预览', 'Start Studio preview')),
      h(W.Button, { icon: 'close', disabled: busy || !previewing, onClick: () => perform(async () => { await api({ action: 'cancel', job: job.id }); setNotice(t('已请求停止；正在关闭本次任务。', 'Stopping this job.')); }) }, t('停止预览', 'Stop preview')),
      previewing && job.url ? h('a', { className: 'w-button', href: job.url, target: '_blank', rel: 'noopener noreferrer' }, h(W.Icon, { name: 'external', size: 16 }), t('打开 Studio', 'Open Studio')) : null),
    render ? h('div', { className: 'media-player-wrap', 'data-dsh-card': '' }, h('video', { key: render.id, controls: true, preload: 'metadata', width: videoWidth, height: videoHeight, src: urlFor(project, 'mp4', { render: render.id }), 'aria-label': t('已导出视频', 'Exported video') })) :
      job?.state === 'running' ? h('div', { className: 'w-preview-empty media-empty-preview', 'data-dsh-card': '', style: { aspectRatio: ratio, width: fields.format === 'portrait' ? 'min(100%, 240px)' : fields.format === 'square' ? 'min(100%, 440px)' : 'min(100%, 960px)', maxHeight: 'none', minHeight: '0px', alignSelf: 'center' } }, h(W.Skeleton, { variant: 'card', label: t('正在准备预览或渲染视频…', 'Preparing preview or rendering video…'), style: { width: '100%', maxWidth: '380px' } }), h('p', { className: 'w-muted' }, t('任务运行中，完成后可在此播放 MP4。', 'Job in progress. Play the MP4 here once complete.'))) :
      h('div', { className: 'w-preview-empty media-empty-preview', 'data-dsh-card': '', style: { aspectRatio: ratio, width: fields.format === 'portrait' ? 'min(100%, 240px)' : fields.format === 'square' ? 'min(100%, 440px)' : 'min(100%, 960px)', maxHeight: 'none', minHeight: '0px', alignSelf: 'center' } }, h(W.Icon, { name: 'video', size: 32 }), h('strong', { 'data-dsh-serif': '' }, t('导出 MP4 后可在这里播放', 'Play the MP4 here after exporting')), h('p', { className: 'w-muted' }, t('Studio 预览会在单独页面打开。', 'Studio preview opens in a separate page.'))),
    h('p', { className: 'w-muted media-render-caption' }, render ? dirty ? t('此 MP4 反映已保存修订；当前编辑尚未保存。', 'This MP4 reflects a saved revision. Current edits are not saved.') : t('此 MP4 来自修订 ', 'This MP4 uses revision ') + render.revision + (stale ? t('，工程已有更新，请重新导出。', '; your project has newer changes. Export again.') : t('，请播放检查最终画面。', '. Play it to check the final output.')) : t('尚未导出本次修改。', 'No export for these changes yet.')),
    render ? h('a', { className: 'w-button', href: urlFor(project, 'mp4', { render: render.id, download: '1' }), download: '' }, h(W.Icon, { name: 'download', size: 16 }), t('下载这份 MP4', 'Download this MP4')) : null);
}

function MediaAssets({ project, dirty, running, assetsAction, assetsLabel, saveHint, goBack, fileRef, upload, perform, setProject, t }) {
  const [remove, setRemove] = useState(null);
  const [orderStatus, setOrderStatus] = useState('');
  if (!project) return h(W.Empty, {
    title: t('先保存工程，再添加素材', 'Save before adding media'), icon: 'image',
    action: h(W.Button, { variant: 'primary', disabled: running,
      onClick: saveHint ? goBack : assetsAction.onClick }, saveHint ? t('返回填写内容', 'Back to content') : assetsLabel)
  }, saveHint || t('保存后会留在这里，继续上传图片、音频或视频。', 'Save here and continue adding media.'));
  const imageIds = project.assets.filter(asset => asset.kind === 'image').map(asset => asset.id);
  const move = (asset, offset) => perform(async () => {
    const order = [...imageIds], index = order.indexOf(asset.id), next = index + offset;
    if (index < 0 || next < 0 || next >= order.length) return;
    [order[index], order[next]] = [order[next], order[index]];
    setOrderStatus(t('正在保存图片顺序…', 'Saving image order…'));
    try {
      const updated = await api({ action: 'reorderImages', id: project.id, revision: project.revision, imageIds: order });
      setProject(updated);
      setOrderStatus(t('已保存图片顺序 · 修订 ', 'Image order saved · Revision ') + updated.revision);
    } catch (error) {
      setOrderStatus('');
      throw error;
    }
  });
  return h('section', { className: 'media-assets-view' },
    h('div', { className: 'w-toolbar' }, h(W.Button, { icon: 'left', onClick: goBack }, t('返回编辑', 'Back to editor')), h('h3', null, t('工程素材', 'Project media') + ' · ' + project.assets.length), h(W.Button, { icon: 'upload', variant: 'primary', disabled: running || dirty, onClick: () => fileRef.current?.click() }, t('上传素材', 'Upload media'))),
    h('p', { className: 'w-muted' }, t('PNG/JPEG/WebP 图片、一个背景音频（MP3/WAV/M4A）和一个静音背景视频（MP4）；每个 ≤20 MB，总共 ≤40 MB。轮播按下方图片顺序，每张至少两秒。', 'PNG/JPEG/WebP images, one background audio (MP3/WAV/M4A) and one muted background video (MP4); each ≤20 MB, total ≤40 MB. Slideshow follows the image order below, at least two seconds per image.')),
    imageIds.length > 1 ? h('p', { className: 'w-muted' }, t('移动图片会立即保存，文字按原页码保留。请核对图文对应关系后重新导出。', 'Reordering saves immediately. Captions stay on their original pages. Check each pairing and export again.')) : null,
    imageIds.length > 1 ? h('p', { className: 'media-order-status', role: 'status' }, orderStatus) : null,
    dirty ? h(W.Status, null, saveHint || t('先保存内容修改，再操作素材。', 'Save your edits before changing media.'),
      h(W.Button, { ...assetsAction }, assetsLabel)) : null,
    h('input', { ref: fileRef, type: 'file', accept: '.png,.jpg,.jpeg,.webp,.mp3,.wav,.m4a,.mp4', disabled: running || dirty, onChange: upload, 'aria-label': t('上传素材副本', 'Upload a media copy'), style: { display: 'none' } }),
    project.assets.length ? h('ul', { className: 'media-asset-list' }, project.assets.map(asset => h('li', { key: asset.id, className: 'media-asset-card dsh-row', 'data-dsh-row': '', 'data-dsh-card': '' }, asset.kind === 'image' ? h('img', { src: urlFor(project, 'asset', { asset: asset.id }), alt: asset.name, width: 80, height: 60, loading: 'lazy' }) : h(W.Icon, { name: asset.kind === 'video' ? 'video' : 'file', size: 28 }),
      h('div', null, h('strong', { 'data-dsh-serif': '' }, asset.name), h('p', { className: 'w-muted' }, (asset.kind === 'image' ? t('图片 ', 'Image ') + (imageIds.indexOf(asset.id) + 1) + ' / ' + imageIds.length : asset.kind === 'audio' ? t('背景音频', 'Background audio') : t('背景视频', 'Background video')) + ' · ' + Math.ceil(asset.bytes / 1024) + ' KB'),
        project.template === 'slideshow' && imageIds.length > 1 && asset.kind === 'image'
          ? h('p', { className: 'media-slide-caption' }, (project.body.split(String.fromCharCode(10))[imageIds.indexOf(asset.id)] || '').trim() || t('本页没有字幕', 'No caption on this page')) : null),
      h('div', { className: 'dsh-row-actions', 'data-always-visible': 'true', 'data-window-drag-exclude': '' },
        asset.kind === 'image' && imageIds.length > 1 ? h('div', { className: 'w-toolbar media-asset-order' },
          h(W.Button, { variant: 'ghost', icon: 'up', disabled: running || dirty || imageIds.indexOf(asset.id) === 0, 'aria-label': t('上移图片：', 'Move image up: ') + asset.name, onClick: () => move(asset, -1) }, t('上移', 'Move up')),
          h(W.Button, { variant: 'ghost', icon: 'down', disabled: running || dirty || imageIds.indexOf(asset.id) === imageIds.length - 1, 'aria-label': t('下移图片：', 'Move image down: ') + asset.name, onClick: () => move(asset, 1) }, t('下移', 'Move down'))) : null,
        h(W.Button, { variant: 'danger', icon: 'trash', disabled: running || dirty, onClick: () => setRemove(asset) }, t('移除上传副本', 'Remove uploaded copy')))))) : h(W.Empty, { title: t('还没有上传素材', 'No media uploaded yet'), icon: 'video' }, t('标题卡可以直接导出。需要图片或配乐时，再上传自己的素材。', 'Title cards can be exported as they are. Upload your own media when you need images or music.')),
    remove ? h(W.Dialog, { className: 'dmw media-dialog', title: t('移除素材副本', 'Remove media copy'), closeLabel: t('取消', 'Cancel'), busy: running, onClose: () => setRemove(null) }, h('p', null, remove.name), h('p', { className: 'w-muted' }, t('仅移除本工程中的上传副本，原文件保留。', 'Only the uploaded project copy is removed. Your original file is preserved.')), h('div', { className: 'w-toolbar' }, h(W.Button, { variant: 'danger', icon: 'trash', disabled: running || dirty, onClick: () => perform(async () => { setProject(await api({ action: 'removeAsset', id: project.id, revision: project.revision, asset: remove.id })); setRemove(null); }) }, t('确认移除副本', 'Confirm removal')), h(W.Button, { disabled: running, onClick: () => setRemove(null) }, t('取消', 'Cancel')))) : null);
}

function MediaExports({ project, dirty, running, activeJob, busy, setArchiveReview, onTrash, t }) {
  if (!project) return h(W.Empty, { title: t('工程尚未保存', 'Project not saved yet'), icon: 'video' }, t('保存后才能导出视频和可编辑工程。', 'Save the project to export video and editable source.'));
  return h('section', { className: 'media-exports-view' },
    h('h3', null, t('已导出成品', 'Exported videos')),
    h('p', { className: 'w-muted' }, t('每份 MP4 对应已保存的工程修订。修改内容后，需要重新导出。', 'Each MP4 corresponds to a saved project revision. Export again after editing.')),
    project.renders.length ? h('ul', { className: 'media-export-list' }, project.renders.map(render => h('li', { key: render.id, className: 'media-export-card dsh-row', 'data-dsh-row': '', 'data-dsh-card': '' },
      h('div', null, h('strong', { 'data-dsh-serif': '' }, t('修订 ', 'Revision ') + render.revision), h('p', { className: 'w-muted' }, new Date(render.created).toLocaleString() + ' · ' + Math.ceil(render.bytes / 1024) + ' KB'), render.revision === project.revision && !dirty ? h('span', { className: 'w-tag' }, t('当前已保存版本', 'Current saved version')) : null),
      h('div', { className: 'dsh-row-actions', 'data-always-visible': 'true', 'data-window-drag-exclude': '' },
        h('a', { className: 'w-button', href: urlFor(project, 'mp4', { render: render.id, download: '1' }), download: '' }, h(W.Icon, { name: 'download', size: 16 }), t('下载 MP4', 'Download MP4')))))) : h(W.Empty, { title: t('尚无 MP4 成品', 'No MP4 yet'), icon: 'video' }, t('先准备环境、保存并预览工程，再点击“导出 MP4”。', 'Prepare the renderer, save and preview the project, then choose Export MP4.')),
    h('section', { className: 'w-section' }, h('h3', null, t('工程备份', 'Editable project backup')), h('a', { className: 'w-button', href: urlFor(project, 'source'), download: '' }, h(W.Icon, { name: 'download', size: 16 }), t('下载可编辑工程', 'Download editable project'))),
    h('section', { className: 'w-section' }, h('h3', null, t('归档与移入回收站', 'Archive & Recycle Bin')), h('p', { className: 'w-muted' }, t('归档保留素材与成品，不占当前 30 个工程名额；移入回收站会将该工程目录送入系统回收站，可在系统回收站还原。', 'Archiving preserves media and exports while freeing a slot; moving to the Recycle Bin sends the project folder to your OS Recycle Bin where it can be restored.')), h('div', { className: 'w-toolbar' }, h(W.Button, { icon: 'folder', disabled: busy || dirty || activeJob, onClick: () => setArchiveReview(true) }, t('归档此工程', 'Archive this project')), onTrash ? h(W.Button, { variant: 'danger', icon: 'trash', disabled: busy || dirty || activeJob, onClick: onTrash }, t('移入回收站', 'Move to Recycle Bin')) : null)));
}

const MEDIA_WORKBENCH_CSS = `
.media-workbench.dmw{--media-ink:#142D39;--media-paper:#FFF8ED;--fg:var(--w-text);--fg-muted:var(--w-muted);--border:var(--w-border);--bg:var(--w-canvas);--bg-surface:var(--w-bg)}
.media-workbench .media-loading-skeleton{display:flex;flex-direction:column;gap:12px;max-width:860px;padding:18px 0}
.media-workbench .media-header-meta{font-variant-numeric:tabular-nums;font-weight:600}
.media-workbench .media-editor{display:flex;align-items:stretch;min-height:480px;flex:1 1 auto;min-width:0}
.media-workbench .media-content-fields{flex:none;width:var(--media-fields-width,272px);padding:16px 14px 16px 14px;margin:8px 4px 8px 0;border:var(--dsh-control-border-width,0.5px) solid var(--w-border);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-settings-card-fill,var(--w-canvas));min-width:0;overflow:auto}
.media-workbench .media-properties{flex:none;width:var(--media-inspector-width,244px);padding:16px 14px;margin:8px 0 8px 4px;border:var(--dsh-control-border-width,0.5px) solid var(--w-border);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-settings-card-fill,var(--w-canvas));min-width:0;overflow:auto}
.media-workbench .media-content-fields h3,.media-workbench .media-properties h3{margin-bottom:14px}
.media-workbench .media-field{display:grid;gap:6px;margin:0 0 14px;font-size:12.5px}
.media-workbench .media-field label{margin:0;color:var(--w-muted)}
.media-workbench .media-field input,.media-workbench .media-field select,.media-workbench .media-field textarea{width:100%;font-size:13.5px}
.media-workbench .media-field textarea{min-height:140px}
.media-workbench .media-preview-workspace{display:flex;flex-direction:column;align-items:stretch;gap:14px;padding:16px 18px;background:var(--w-bg);flex:1 1 auto;min-width:0;border-radius:var(--dsw-radius-md,10px);margin:8px 0}
.media-workbench .media-preview-workspace>.w-toolbar{justify-content:flex-start}
.media-workbench .media-empty-preview{margin:auto 0;max-height:600px;min-height:180px;width:100%;justify-content:center;background:var(--dsw-alias-settings-card-fill,var(--w-canvas));border-radius:var(--dsw-radius-md,10px);box-shadow:var(--dsh-card-shadow,var(--dsw-elevation-panel,0 4px 14px rgba(15,23,42,0.05)))}
.media-workbench .media-player-wrap{display:flex;justify-content:center;align-items:center;min-height:220px;flex:1;min-width:0;padding:8px;border:var(--dsh-control-border-width,1px) solid var(--w-border);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-settings-card-fill,var(--w-canvas))}
.media-workbench .media-player-wrap video{width:100%;height:auto;max-height:calc(100dvh - 340px);object-fit:contain;border-radius:var(--dsw-radius-sm,8px);background:var(--dsw-alias-bg-document-preview,#272c36)}
.media-workbench .media-render-caption{margin-top:0}
.media-workbench .media-preview-workspace>.w-button{align-self:flex-start}
.media-workbench .media-properties .w-section{padding:14px 0}
.media-workbench .media-properties .w-button{width:100%;margin-top:8px}
.media-workbench .media-properties p{margin:10px 0}
.media-workbench .media-job{border:var(--dsh-control-border-width,0.5px) solid var(--w-border);padding:10px 14px;margin:8px 0;border-radius:var(--dsw-radius-sm,8px);background:var(--dsw-alias-settings-card-fill,var(--w-bg));font-size:13px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.media-workbench .media-job details{width:100%}
.media-workbench .media-job pre{font-size:12px;max-height:240px}
.media-workbench .media-job .media-job-progress{width:180px;flex:none}
.media-workbench .media-job[data-state=failed]>strong{color:var(--dsw-alias-state-error-primary,#c83240)}
.media-workbench .media-job[data-state=done]>strong{color:var(--dsw-alias-state-success-primary,#24794a)}
:is(.media-workbench,.media-dialog) .media-export-checks{list-style:none;padding:0;margin:12px 0;display:grid;gap:6px;font-size:13px;overflow-wrap:anywhere}
.media-workbench .media-project-list{max-width:960px;padding:8px 0 24px}
.media-workbench .media-project-list .w-row-button{padding:14px 16px;border:0;border-radius:0;background:transparent}
.media-workbench .media-assets-view,.media-workbench .media-exports-view,.media-workbench .media-environment{padding:16px 0;width:min(940px,100%)}
.media-workbench .media-environment{padding:18px 20px}
.media-workbench .media-assets-view>.w-muted,.media-workbench .media-exports-view>.w-muted{margin-top:10px}
.media-workbench .media-asset-list,.media-workbench .media-export-list{list-style:none;padding:0;margin:16px 0;display:flex;flex-direction:column;gap:10px}
.media-workbench .media-asset-list>li,.media-workbench .media-export-list>li{display:flex;align-items:center;gap:14px;flex-wrap:wrap;min-width:0;padding:12px 16px;border:var(--dsh-control-border-width,1px) solid var(--w-border);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-settings-card-fill,var(--w-canvas))}
.media-workbench .media-asset-list>li>div:first-of-type,.media-workbench .media-export-list>li>div:first-of-type{flex:1;min-width:180px;overflow-wrap:anywhere}
.media-workbench .media-asset-list img{width:80px;height:60px;object-fit:contain;border-radius:var(--dsw-radius-xs,6px);background:var(--w-soft)}
.media-workbench .media-export-list p{margin-top:4px}
.media-workbench .media-export-list .w-tag{margin-top:6px}
.media-workbench .media-environment>p{margin:12px 0}
.media-workbench .media-environment>.w-button{margin-top:10px}
.media-workbench.dmw button.primary,:is(.media-workbench,.media-dialog) button.primary{background:var(--w-primary);border-color:var(--w-primary);color:var(--w-on-primary)}
.media-workbench .card{border:var(--dsh-control-border-width,1px) solid var(--w-border);border-radius:var(--dsw-radius-md,10px);padding:16px;background:var(--dsw-alias-settings-card-fill,var(--w-canvas));box-shadow:var(--dsh-card-shadow,none)}
:is(.media-workbench,.media-dialog) .notice{background:var(--w-bg);color:var(--w-text);border:var(--dsh-control-border-width,1px) solid var(--w-border);border-radius:var(--dsw-radius-sm,8px)}
:is(.media-workbench,.media-dialog) .notice.error{color:var(--dsw-alias-state-error-primary,#c83240);background:var(--dsw-alias-interactive-bg-hover-danger,var(--w-bg))}
.media-workbench .media-project-list .bar{display:flex;align-items:center;justify-content:space-between;gap:12px;border:var(--dsh-control-border-width,1px) solid var(--w-border);border-radius:var(--dsw-radius-sm,8px);background:var(--dsw-alias-settings-card-fill,var(--w-canvas));padding:12px 16px;margin:0}
.media-workbench .media-exports-view .w-section h3{margin-bottom:10px}
.media-workbench .media-properties a:not(.w-button){font-size:12px}
.media-workbench :focus-visible{outline:2px solid var(--w-accent);outline-offset:2px}
@container dsh-workbench (max-width:1050px){.media-workbench .media-editor{flex-wrap:wrap}.media-workbench .media-content-fields{width:var(--media-fields-width,250px)}.media-workbench .media-preview-workspace{flex:1 1 320px;margin-inline-end:0}.media-workbench .media-split-resizer-right{display:none}.media-workbench .media-properties{width:100%;margin:8px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:18px}.media-workbench .media-properties>h3{grid-column:1/-1;margin:0}.media-workbench .media-properties>.w-section{padding:0;border:0}}
@container dsh-workbench (max-width:760px){.media-workbench .media-editor{flex-direction:column}.media-workbench .media-split-resizer{display:none}.media-workbench .media-content-fields{width:100%;margin:8px 0}.media-workbench .media-preview-workspace{order:-1;padding:14px 0;background:var(--w-canvas);margin:0}.media-workbench .media-properties{width:100%;display:block;margin:8px 0}.media-workbench .media-properties>.w-section{padding:16px 0;border-top:var(--dsh-control-border-width,0.5px) solid var(--w-border)}.media-workbench .media-empty-preview{max-height:440px}.media-workbench .media-player-wrap video{max-height:480px}.media-workbench .media-asset-list>li>div:first-of-type{min-width:120px}}
.media-workbench .media-console-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:4px 0 8px;padding:4px 2px}
.media-workbench .media-console-id{display:inline-flex;align-items:center;gap:8px;font-size:12px;color:var(--w-muted)}
.media-workbench .media-console-chip{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:999px;border:var(--dsh-control-border-width,1px) solid var(--w-border);background:var(--w-bg);font-family:var(--dsh-font-mono,ui-monospace,monospace);font-size:11px;font-weight:700;letter-spacing:0.04em;color:var(--w-text)}
.media-workbench .media-mode-switch{display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:var(--dsw-radius-md,10px);border:var(--dsh-control-border-width,1px) solid var(--w-border);background:var(--w-bg)}
.media-workbench .media-mode-btn{border:0!important;border-radius:var(--dsw-radius-sm,7px)!important;padding:4px 11px!important;font-size:12px!important;font-weight:600;background:transparent!important;color:var(--w-muted)!important}
.media-workbench .media-mode-btn[aria-pressed=true]{background:var(--w-canvas)!important;color:var(--w-text)!important;box-shadow:0 1px 3px rgba(15,23,42,0.1)}
.media-workbench .media-director-console{display:flex;flex-direction:column;gap:12px;min-width:0}
.media-workbench .media-director-upper{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(272px,336px);gap:12px;align-items:stretch;min-width:0}
.media-workbench .media-director-stage{display:flex;flex-direction:column;gap:10px;padding:12px 14px;border-radius:var(--dsw-radius-lg,14px);background:#1f242d;color:#eef2f7;border:1px solid #343b49;box-shadow:inset 0 1px 0 rgba(255,255,255,0.06),0 8px 24px rgba(15,23,42,0.14);min-width:0}
.media-workbench .media-stage-hud{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;min-width:0}
.media-workbench .media-stage-tc-group{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
.media-workbench .media-stage-dot{width:8px;height:8px;border-radius:50%;background:#6b7280;flex:none}
.media-workbench .media-stage-dot[data-live=true]{background:#e85d2a;box-shadow:0 0 8px rgba(232,93,42,0.75)}
.media-workbench .media-stage-tc{font-family:var(--dsh-font-mono,ui-monospace,monospace);font-variant-numeric:tabular-nums;font-size:12px;font-weight:700;letter-spacing:0.03em;color:#f3f6fb}
.media-workbench .media-stage-badge{font-size:11px;padding:2px 7px;border-radius:999px;background:#2b323f;border:1px solid #3f4859;color:#cbd5e1;white-space:nowrap}
.media-workbench .media-led-matrix{display:grid;grid-template-columns:repeat(12,8px);gap:3px;padding:4px 6px;border-radius:6px;background:#181c23;border:1px solid #2e3542;flex:none}
.media-workbench .media-led-dot{width:8px;height:8px;padding:0!important;border:0!important;border-radius:2px!important;background:#323946!important;cursor:pointer;display:block;min-width:0;min-height:0}
.media-workbench .media-led-dot[data-lit=true]{background:#4ea88a!important;box-shadow:0 0 4px rgba(78,168,138,0.45)}
.media-workbench .media-led-dot[data-head=true]{background:#e85d2a!important;box-shadow:0 0 6px rgba(232,93,42,0.85)}
.media-workbench .media-stage-view-pills{display:inline-flex;gap:4px}
.media-workbench .media-mini-pill{padding:2px 8px!important;font-size:11px!important;border-radius:6px!important;background:#2a313e!important;border:1px solid #3f4859!important;color:#cbd5e1!important}
.media-workbench .media-mini-pill[aria-pressed=true]{background:#e85d2a!important;border-color:#e85d2a!important;color:#ffffff!important}
.media-workbench .media-stage-bezel{flex:1 1 auto;display:flex;align-items:center;justify-content:center;padding:12px;border-radius:10px;background:#262c37;border:1px solid #363e4d;min-height:240px;min-width:0;overflow:hidden}
.media-workbench .media-stage-frame{position:relative;container-type:size;flex:none;width:100%;max-width:600px;margin:auto;border-radius:6px;overflow:hidden;background:var(--media-paper);color:var(--media-ink);box-shadow:0 6px 22px #0a162842}
.media-workbench .media-stage-frame[data-format=portrait]{width:min(100%,184px)}
.media-workbench .media-stage-frame[data-format=square]{width:min(100%,308px)}
.media-workbench .media-stage-frame[data-template=product]{background:var(--media-ink);color:var(--media-paper)}
.media-workbench .media-scene-layout{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:2.8125cqw;padding:4.375cqw 5cqw;font-family:system-ui,sans-serif}
.media-workbench .media-scene-layout::before{content:'';position:absolute;inset:0 auto 0 0;width:1.094cqw;background:#f26445}
.media-workbench .media-stage-frame-body{flex:1;min-width:0;width:100%;overflow-wrap:anywhere}
.media-workbench .media-scene-type{color:#f26445;font-size:1.406cqw;letter-spacing:.31cqw;font-weight:700;margin-bottom:1.406cqw}
.media-workbench .media-stage-title{font-weight:700;line-height:1.15}
.media-workbench .media-stage-caption{white-space:pre-line;margin:1.72cqw 0 0;color:inherit;line-height:1.6}
.media-workbench .media-scene-image{flex:none;width:45%;height:80%;object-fit:contain;border-radius:1.4cqw}
.media-workbench .media-scene-page{position:absolute;bottom:1.72cqw;right:3.125cqw;font-size:1.406cqw;line-height:1.2;opacity:.7}
.media-workbench .media-stage-frame:not([data-format=landscape]) .media-scene-layout{flex-direction:column;gap:5cqw;padding:8.33cqw 6.67cqw}
.media-workbench .media-stage-frame:not([data-format=landscape]) .media-scene-type{font-size:2.5cqw;margin-bottom:2.5cqw}
.media-workbench .media-stage-frame:not([data-format=landscape]) .media-stage-caption{margin-top:3.06cqw}
.media-workbench .media-stage-frame:not([data-format=landscape]) .media-scene-page{font-size:2.5cqw;bottom:3cqw;right:5.55cqw}
.media-workbench .media-stage-frame:not([data-format=landscape]) .media-scene-image{width:100%;height:40%}
.media-workbench .media-stage-scene-tag{color:#ffd1af;white-space:nowrap;font:600 11px/1.4 var(--dsh-font-mono,monospace)}
.media-workbench .media-stage-video-wrap{width:100%;display:flex;justify-content:center}
.media-workbench .media-stage-video-wrap video{max-width:100%;max-height:280px;border-radius:6px}
.media-workbench .media-stage-footer{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:11.5px;color:#94a3b8;flex-wrap:wrap}
.media-workbench .media-stage-download-link{display:inline-flex;align-items:center;gap:5px;color:#ffb092;text-decoration:none;font-weight:600}
.media-workbench .media-director-strip{display:flex;flex-direction:column;gap:10px;padding:12px 14px;border:var(--dsh-control-border-width,1px) solid var(--w-border);border-radius:var(--dsw-radius-lg,14px);background:var(--dsw-alias-settings-card-fill,var(--w-canvas));min-width:0}
.media-workbench .media-strip-block{display:flex;flex-direction:column;gap:5px;min-width:0}
.media-workbench .media-strip-label{margin:0!important;font-size:11.5px;font-weight:600;color:var(--w-muted)}
.media-workbench .media-strip-row-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.media-workbench .media-duration-badge{font-family:var(--dsh-font-mono,ui-monospace,monospace);font-variant-numeric:tabular-nums;font-size:12px;font-weight:700;padding:1px 7px;border-radius:6px;background:var(--w-bg);border:1px solid var(--w-border)}
.media-workbench .media-keycap-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.media-workbench .media-mech-key{display:inline-flex!important;align-items:center;justify-content:center;gap:6px;padding:7px 8px!important;font-size:12px!important;font-weight:650;border-radius:var(--dsw-radius-sm,8px)!important;background:var(--w-bg)!important;border:var(--dsh-control-border-width,1px) solid var(--w-border)!important;box-shadow:0 2px 0 var(--w-border)}
.media-workbench .media-mech-key[aria-pressed=true]{background:var(--w-selected)!important;border-color:var(--w-accent)!important;color:var(--w-accent)!important;box-shadow:inset 0 1px 2px rgba(15,23,42,0.12)}
.media-workbench .media-mech-led{width:6px;height:6px;border-radius:50%;background:var(--w-border);flex:none}
.media-workbench .media-mech-key[aria-pressed=true] .media-mech-led{background:#e85d2a;box-shadow:0 0 5px rgba(232,93,42,0.75)}
.media-workbench .media-pill-grid{display:flex;flex-wrap:wrap;gap:5px}
.media-workbench .media-tpl-pill{padding:4px 9px!important;font-size:11.5px!important;font-weight:600;border-radius:999px!important;background:var(--w-bg)!important;border:var(--dsh-control-border-width,1px) solid var(--w-border)!important}
.media-workbench .media-tpl-pill[aria-pressed=true]{background:var(--w-primary)!important;border-color:var(--w-primary)!important;color:var(--w-on-primary)!important}
.media-workbench .media-slider-row{display:flex;align-items:center;gap:6px}
.media-workbench .media-tactile-slider{flex:1;min-width:0;accent-color:#e85d2a;cursor:pointer}
.media-workbench .media-step-key{width:26px;height:26px;padding:0!important;display:inline-grid;place-items:center;font-weight:700;flex:none}
.media-workbench .media-strip-inline-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.media-workbench .media-inline-script-box textarea{min-height:84px;font-size:12.5px}
.media-workbench .media-strip-actions{margin-top:auto;display:flex;flex-wrap:wrap;gap:6px;padding-top:4px;border-top:var(--dsh-control-border-width,0.5px) solid var(--w-border)}
.media-workbench .media-strip-actions .w-button{flex:1 1 auto;justify-content:center}
.media-workbench .media-timeline-deck{display:flex;flex-direction:column;gap:10px;padding:12px 14px;border:var(--dsh-control-border-width,1px) solid var(--w-border);border-radius:var(--dsw-radius-lg,14px);background:var(--dsw-alias-settings-card-fill,var(--w-canvas));min-width:0}
.media-workbench .media-transport-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.media-workbench .media-transport-controls{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}
.media-workbench .media-transport-play{background:#e85d2a!important;border-color:#d65020!important;color:#ffffff!important;font-weight:700!important;padding:6px 14px!important;border-radius:var(--dsw-radius-sm,8px)!important;box-shadow:0 2px 0 #b84118}
.media-workbench .media-transport-play[data-playing=true]{background:#d65020!important}
.media-workbench .media-transport-key{padding:5px 10px!important;font-family:var(--dsh-font-mono,ui-monospace,monospace);font-size:12px!important;font-weight:700}
.media-workbench .media-transport-meta{display:inline-flex;align-items:center;gap:10px;font-size:12px}
.media-workbench .media-transport-meta .media-stage-tc{color:var(--w-text)}
.media-workbench .media-tracks-wrap{display:grid;grid-template-columns:64px minmax(0,1fr);gap:8px;align-items:stretch;min-width:0}
.media-workbench .media-track-labels{display:grid;grid-template-rows:18px 34px 26px 26px;gap:5px;font-family:var(--dsh-font-mono,ui-monospace,monospace);font-size:10.5px;font-weight:700;color:var(--w-muted);align-items:center}
.media-workbench .media-track-label-spacer{opacity:0.7}
.media-workbench .media-tracks-lane{position:relative;display:grid;grid-template-rows:18px 34px 26px 26px;gap:5px;min-width:0;cursor:ew-resize;touch-action:none;user-select:none;padding:0 2px;border-radius:var(--dsw-radius-sm,8px);background:var(--w-bg);border:var(--dsh-control-border-width,1px) solid var(--w-border)}
.media-workbench .media-ruler{display:flex;justify-content:space-between;align-items:center;padding:0 4px;font-family:var(--dsh-font-mono,ui-monospace,monospace);font-size:10px;color:var(--w-muted);border-bottom:1px solid var(--w-border)}
.media-workbench .media-track-row{display:flex;align-items:stretch;gap:3px;min-width:0;padding:2px 3px}
.media-workbench .media-clip-block{display:flex;align-items:center;gap:5px;min-width:0;padding:0 7px;border-radius:5px;font-size:11px;font-weight:600;overflow:hidden;white-space:nowrap;border:1px solid transparent}
.media-workbench .media-clip-block[data-color="0"]{background:color-mix(in oklab,#3b82f6 18%,var(--w-canvas));border-color:color-mix(in oklab,#3b82f6 38%,transparent)}
.media-workbench .media-clip-block[data-color="1"]{background:color-mix(in oklab,#10b981 18%,var(--w-canvas));border-color:color-mix(in oklab,#10b981 38%,transparent)}
.media-workbench .media-clip-block[data-color="2"]{background:color-mix(in oklab,#f59e0b 20%,var(--w-canvas));border-color:color-mix(in oklab,#f59e0b 40%,transparent)}
.media-workbench .media-clip-block[data-color="3"]{background:color-mix(in oklab,#8b5cf6 18%,var(--w-canvas));border-color:color-mix(in oklab,#8b5cf6 38%,transparent)}
.media-workbench .media-clip-block[data-active=true]{outline:2px solid #e85d2a;outline-offset:-1px}
.media-workbench .media-clip-index{font-family:var(--dsh-font-mono,ui-monospace,monospace);font-size:10px;opacity:0.75;flex:none}
.media-workbench .media-clip-name{overflow:hidden;text-overflow:ellipsis}
.media-workbench .media-caption-pill{display:flex;align-items:center;min-width:0;padding:0 7px;border-radius:4px;background:var(--w-canvas);border:1px solid var(--w-border);font-size:11px;color:var(--w-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.media-workbench .media-caption-pill[data-active=true]{color:var(--w-text);border-color:#e85d2a}
.media-workbench .media-track-pace{position:relative;align-items:center;justify-content:space-between;background:color-mix(in oklab,var(--w-soft) 50%,transparent);border-radius:4px}
.media-workbench .media-pace-bars{display:grid;grid-template-columns:repeat(24,minmax(0,1fr));gap:3px;align-items:end;width:100%;height:18px;padding:0 4px}
.media-workbench .media-pace-bar{border-radius:2px;background:var(--w-border);opacity:0.55}
.media-workbench .media-pace-bar[data-lit=true]{background:#e85d2a;opacity:0.85}
.media-workbench .media-pace-tag{position:absolute;right:6px;font-size:10px;font-family:var(--dsh-font-mono,ui-monospace,monospace);padding:1px 6px;border-radius:4px;background:var(--w-canvas);border:1px solid var(--w-border);color:var(--w-muted);pointer-events:none}
.media-workbench .media-playhead-needle{position:absolute;top:0;bottom:0;width:2px;background:#e85d2a;pointer-events:none;transform:translateX(-1px);z-index:3}
.media-workbench .media-playhead-cap{position:absolute;top:0;left:-5px;width:12px;height:8px;border-radius:2px 2px 4px 4px;background:#e85d2a}
@media(prefers-reduced-motion:no-preference){.media-workbench .media-stage-frame-body{transition:transform 120ms linear}.media-workbench .media-led-dot{transition:background-color 120ms ease,box-shadow 120ms ease}}
.media-workbench>.dsh-header .w-tabs>button{padding:4px 8px;flex:none}
.media-workbench>.dsh-header .w-header-actions{gap:5px}
.media-workbench>.dsh-header .w-header-actions .w-button{padding-inline:9px}
@container dsh-workbench (max-width:1060px){.media-workbench>.dsh-header{flex-wrap:wrap;height:auto;min-height:48px;padding-block:6px;row-gap:6px;column-gap:8px;overflow:visible}.media-workbench>.dsh-header>.dsh-header-leading{flex:0 1 auto;max-width:100%;overflow:visible;flex-wrap:wrap;gap:6px 8px}.media-workbench>.dsh-header .dsh-header-tabs{flex:0 1 auto;overflow:visible}.media-workbench>.dsh-header .w-tabs{flex-wrap:wrap;overflow:visible}.media-workbench>.dsh-header>.w-header-actions{margin-inline-start:auto;flex-wrap:wrap;gap:4px}}
.media-workbench .media-start {width:min(960px,100%);margin:auto;padding:clamp(24px,6cqw,84px) 0}
.media-workbench .media-start-kicker{font-size:12px;font-weight:600;color:var(--w-accent);letter-spacing:.05em}
.media-workbench .media-start h2{margin:5px 0;font-size:clamp(20px,3.5cqw,28px);letter-spacing:-.02em}
.media-workbench .media-start p{font-size:14px;line-height:1.65;margin:4px 0 22px}
.media-workbench .media-templates{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.media-workbench button.media-starter{display:flex;flex-direction:column;align-items:stretch;text-align:start;min-width:0;padding:0;cursor:pointer;border:1px solid var(--w-border);border-radius:12px;overflow:hidden;background:var(--w-canvas);color:var(--w-text)}
.media-workbench button.media-starter:is(:hover,:focus-visible){border-color:var(--w-accent);box-shadow:0 2px 12px #16355e16}
.media-workbench .media-starter-text{display:grid;gap:6px;padding:16px;line-height:1.6;white-space:normal}
.media-workbench .media-starter-text>span{font-size:13px;color:var(--w-muted)}
.media-workbench .media-starter-text strong{font-size:15px;display:flex;justify-content:space-between}
.media-workbench .media-starter-text strong span{color:var(--w-accent)}
.media-workbench .media-cover{container-type:inline-size;aspect-ratio:16/9;display:flex;align-items:center;width:100%;background:var(--media-paper);color:var(--media-ink);position:relative;line-height:1.3;font-family:system-ui,sans-serif}
.media-workbench .media-cover:before{content:'';position:absolute;inset:0 auto 0 0;width:1.6cqw;background:#f26445}
.media-workbench .media-cover>span{margin-left:8cqw;display:grid;gap:2cqw}
.media-workbench .media-cover small{font-weight:700;color:#e15b3c;font-size:3.4cqw;letter-spacing:.35cqw}
.media-workbench .media-cover b{font-size:7.5cqw;letter-spacing:-.03em}
.media-workbench .media-cover em{position:absolute;right:5cqw;bottom:3cqw;font:500 3cqw/1.2 system-ui;opacity:.7}
.media-workbench [data-template-start=title] .media-cover b{font-size:10.5cqw}
.media-workbench [data-template-start=product] .media-cover{background:var(--media-ink);color:var(--media-paper)}
.media-workbench .media-cover i{position:absolute;right:9cqw;width:33cqw;height:33cqw;border-radius:2cqw}
.media-workbench [data-template-start=product] i{background:radial-gradient(circle at 50% 53%,#ffecb3 0 3cqw,transparent 3.5cqw),linear-gradient(#e6d3a8 0 0) 50% 75% / 1cqw 12cqw no-repeat,linear-gradient(#ff9769 0 0) 50% 92% / 15cqw 1.5cqw no-repeat,radial-gradient(circle,#ff9e5c42,transparent 70%)}
.media-workbench [data-template-start=product] i:after{content:'';position:absolute;background:#f26445;inset:12% 8% 47%;border-radius:15cqw 15cqw 3px 3px}
.media-workbench [data-template-start=slideshow] i{background:linear-gradient(#243d50 0 0) 92% 100% / 7cqw 21cqw no-repeat,linear-gradient(#ba533b 0 0) 63% 100% / 9cqw 12cqw no-repeat,linear-gradient(#255b64 0 0) 5% 100% / 11cqw 15cqw no-repeat,radial-gradient(circle at 42% 36%,#fa7e50 0 5cqw,transparent 5.2cqw),#a9ded3;box-shadow:4px -4px var(--media-paper),5px -5px #abc9c0,9px -9px #edd2b7}
.media-workbench .media-stage-footer{flex-wrap:wrap;gap:5px 10px;line-height:1.5}
.media-workbench .media-stage-status{flex:1 1 180px;color:#ced8e6}
.media-workbench .media-director-strip textarea{display:block;resize:vertical;min-height:68px;width:100%}
.media-workbench .media-transport-key:disabled{opacity:.45;cursor:default}
.media-workbench .media-assets-view .dsh-row-actions,.media-workbench .media-exports-view .dsh-row-actions{opacity:1;visibility:visible;pointer-events:auto;position:static;transform:none;display:flex;flex-wrap:wrap;max-width:100%;gap:8px}
.media-workbench .media-order-status{min-height:1.5em;font-size:12px;color:var(--w-accent);margin:4px 0}
.media-workbench .media-slide-caption{overflow-wrap:anywhere;margin:4px 0 0;color:var(--w-text);font-size:13px}
.media-workbench .media-pace-tag{max-width:96%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.media-workbench .media-job{overflow-wrap:anywhere}
.media-workbench .media-asset-card h3{font-size:14px}
@container dsh-workbench (max-width:920px){
 .media-workbench .media-director-upper{grid-template-columns:minmax(0,1fr) minmax(242px,35%)}
 .media-workbench .media-tracks-wrap{grid-template-columns:52px minmax(0,1fr)}
 .media-workbench .media-director-stage,.media-workbench .media-director-strip{padding:10px}
 .media-workbench .media-templates{gap:10px}
 .media-workbench .media-starter-text{padding:12px}
 .media-workbench .media-stage-bezel{min-height:200px;padding:6px}
}
@container dsh-workbench (max-width:680px){
 .media-workbench .media-start{padding:10px 0}
 .media-workbench .media-start p{margin-bottom:14px;font-size:13px}
 .media-workbench .media-templates{grid-template-columns:1fr}
 .media-workbench button.media-starter{display:grid;grid-template-columns:38% minmax(0,1fr);align-items:center}
 .media-workbench .media-cover{height:100%;aspect-ratio:auto;min-height:94px}
 .media-workbench .media-starter-text{padding:10px;gap:4px}
 .media-workbench .media-starter-text>span{font-size:12px}
 .media-workbench .media-director-upper{grid-template-columns:minmax(0,1fr)}
 .media-workbench .media-stage-bezel{min-height:0;padding:4px}
 .media-workbench .media-stage-frame[data-format=portrait]{max-width:128px}
 .media-workbench .media-stage-frame[data-format=square]{max-width:208px}
 .media-workbench .media-director-stage{gap:6px}
 .media-workbench .media-stage-hud{gap:5px}
 .media-workbench .media-stage-tc{font-size:10.5px}
 .media-workbench .media-stage-scene-tag{font-size:10px}
 .media-workbench .media-asset-list>li,.media-workbench .media-export-list>li{padding:10px;gap:8px}
 .media-workbench .media-asset-list>li>div:first-of-type{min-width:120px}
 .media-workbench .media-director-strip{display:grid;grid-template-columns:1fr 1fr;gap:10px}
 .media-workbench .media-director-strip>div{grid-column:1/-1}
 .media-workbench>.dsh-header>.w-header-actions{flex:1 1 auto;min-width:0;max-width:100%;margin-inline-start:0;flex-wrap:wrap}
 .media-workbench .media-console-chip,.media-workbench .media-header-meta{display:none}
 .media-workbench .media-console-bar{gap:4px;margin-block:0 4px}
 .media-workbench .media-strip-actions .w-button{white-space:normal}
 .media-workbench .media-timeline-deck{padding:8px}
 .media-workbench .media-job .media-job-progress{width:100%}
 .media-workbench>.dsh-header .w-tabs>button{padding-inline:5px;font-size:12px}
 .media-workbench>.dsh-header .w-tabs>button svg{display:none}
 .media-workbench .media-console-id{flex:1;min-width:85px}
}
@media(max-width:720px){
 .media-workbench.w-page[data-main="true"]>.dsh-header{padding-inline:10px}
 .media-workbench.w-page[data-main="true"]>.w-body{padding:6px 10px}
}
@media(pointer:coarse){
 .media-workbench :is(.w-button,.media-step-key,.media-mode-btn,.media-mech-key,.media-tpl-pill,.media-transport-key,.media-transport-play,.dsh-style-trigger,.dsh-font-trigger,[role=tab]),.media-dialog .w-button{min-height:40px}
 .media-workbench :is(.media-transport-key,.media-step-key){min-width:40px}
 .media-workbench .media-director-strip input:not([type=range]){min-height:40px}
}
.media-workbench .media-doc-actions{display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap;max-width:100%}
.media-workbench .media-project-list .bar,.media-workbench .media-project-list .bar .dsh-row-actions{flex-wrap:wrap;max-width:100%}
.media-workbench .media-archive-summary{min-width:0;overflow-wrap:anywhere}
.media-workbench .media-archive-summary p{margin:4px 0 0;font-size:12px}
.media-workbench .media-project-list .w-row-title-wrap{min-width:0}
.media-workbench .media-project-list .w-row-description{white-space:normal;overflow-wrap:anywhere}
.media-workbench .media-track-pace:has(.media-pace-tag:only-child){background:var(--w-soft)}
.media-workbench .media-stage-video-wrap video{width:100%;height:auto;object-fit:contain;max-height:342px}
.media-workbench .media-stage-frame .media-stage-caption{margin-inline:0}
@container dsh-workbench (max-width:680px){
  .media-workbench>.dsh-header{justify-content:space-between;column-gap:5px}
  .media-workbench>.dsh-header>.dsh-header-leading,.media-workbench>.dsh-header>.w-header-actions{display:contents}
  .media-workbench>.dsh-header .dsh-header-brand{margin-inline-end:auto;order:-2}
  .media-workbench>.dsh-header :is(.dsh-style-switcher,.w-tour-trigger){order:-1}
  .media-workbench>.dsh-header .dsh-header-tabs{flex:1 0 100%;order:1}
  .media-workbench>.dsh-header .w-tabs{justify-content:space-between;flex-wrap:wrap}
  .media-workbench>.dsh-header :is(.dsh-style-label,.dsh-font-label,.dsh-style-trigger svg,.dsh-font-trigger svg){display:none}
  .media-workbench>.dsh-header :is(.dsh-style-trigger,.dsh-font-trigger){min-width:34px;padding-inline:5px;justify-content:center}
  .media-workbench .media-doc-actions{justify-content:flex-end;order:2;width:100%;flex-wrap:wrap}
  .media-workbench .media-doc-actions>.w-button{flex:auto;justify-content:center}
  .media-workbench .media-doc-actions>.w-icon-button{flex:none}
  .media-workbench .media-doc-actions .w-button{padding-inline:5px!important}
  .media-workbench .media-start p{margin:3px 0 10px}
  .media-workbench .media-starter-text>span{line-height:1.45}
  .media-workbench .media-cover{min-height:74px}
  .media-workbench .media-assets-view>.w-toolbar{flex-wrap:wrap}
  .media-workbench .media-project-list .w-row-head{flex-wrap:wrap}
}
@media(pointer:coarse){.media-workbench>.dsh-header :is(.dsh-style-trigger,.dsh-font-trigger){min-width:40px}}
`;

        const engine = 'hyperframes', title = engine === 'hyperframes' ? 'HyperFrames' : 'Remotion', route = 'api/dsh-' + engine + '/workbench';
        function mediaError(error, en) {
            const message = typeof error === 'string' ? error : error?.message || String(error || '');
            const code = typeof error === 'object' && error ? error.code : undefined;
            if (!en || (!code && !/[\u3400-\u9fff]/.test(message)))
                return message;
            if (error?.status === 401)
                return 'Your session expired. Reopen DSH and try again.';
            const byCode = {
                SLIDESHOW_DURATION: 'Slideshow needs at least 2 seconds per image. Increase the duration.',
                TEXT_OVERFLOW: 'Text exceeds the readable area for this canvas. Shorten the body or split it into slideshow pages.',
                SLIDESHOW_LINES: 'Body has more lines than slideshow images. Add images or merge lines.',
                TITLE_INVALID: 'Enter a title between 1 and 72 characters.',
                BODY_TOO_LONG: 'Use body text up to 360 characters.',
                DURATION_INVALID: 'Set a duration between 3 and 30 whole seconds.',
                REORDER_REVISION_REQUIRED: 'Reload the project before changing its image order.',
                REORDER_INVALID: 'Use every current image exactly once. Reload the project before trying again.',
                PROJECT_LIMIT: 'The 30 active project slots are full. Archive another project before creating or restoring one.',
                PROJECT_NOT_FOUND: 'This project folder no longer exists on disk. The list has been refreshed.',
                PROJECT_NOT_CORRUPT: 'This project is healthy and cannot be removed as a damaged folder.',
                CONFIRM_REQUIRED: 'Confirm this action before continuing.',
                ARCHIVE_CHANGED: 'The archive changed. Nothing was moved. Review the updated list and try again.',
                CONFLICT: 'The project changed. Reopen the latest version and compare it with your preserved input.',
                JOB_CONFLICT: 'A similar job is already running. Wait for it to finish or cancel it first.',
                JOB_TIMEOUT: 'The job timed out and was stopped. Your project is preserved.',
                PREVIEW_TIMEOUT: 'Official preview did not become ready within 90 seconds. Check the job log and retry.',
                LOCK_LOST: 'The runtime lock was lost and the job stopped safely. Your project is preserved.',
                ENV_NOT_READY: 'Prepare the render environment first before previewing or exporting.',
                ASSET_SIZE: 'Each asset must be between 1 byte and 20 MB.',
                ASSET_FORMAT: 'Use PNG, JPEG, WebP, MP3, WAV, M4A or MP4 files whose contents match their extension.',
                ASSET_LIMIT: 'A project supports at most 12 assets and 40 MB total.',
                AUDIO_EXISTS: 'Background audio already exists. Remove it before uploading a replacement.',
                VIDEO_EXISTS: 'Background video already exists. Remove it before uploading a replacement.',
            };
            if (code && byCode[code])
                return byCode[code];
            if (/调整图片顺序需要/.test(message))
                return 'Reload the project before changing its image order.';
            if (/图片顺序/.test(message))
                return 'Use every current image exactly once. Reload the project before trying again.';
            if (/先归档|已达 30/.test(message))
                return 'The 30 active project slots are full. Archive another project before creating or restoring one.';
            if (/已有预览或渲染/.test(message))
                return 'Stop the active preview or cancel the render before archiving, restoring or trashing a project.';
            if (/网络共享路径/.test(message))
                return 'Network share paths do not support the system Recycle Bin. Clean them up manually.';
            if (/回收站/.test(message))
                return 'Could not move the folder to the Recycle Bin. Close any app using its files and try again.';
            if (error?.status === 409 || /已.*更新|另一窗口|修订/.test(message))
                return 'The project changed. Reopen the latest version and compare it with your preserved input.';
            if (/轮播 .*至少需要/.test(message))
                return byCode.SLIDESHOW_DURATION;
            if (/可读空间/.test(message))
                return byCode.TEXT_OVERFLOW;
            if (/正文行数/.test(message))
                return byCode.SLIDESHOW_LINES;
            if (/标题/.test(message))
                return byCode.TITLE_INVALID;
            if (/时长/.test(message))
                return byCode.DURATION_INVALID;
            if (/正文/.test(message))
                return byCode.BODY_TOO_LONG;
            if (/素材|PNG|JPEG|WebP|MP3|WAV|M4A|MP4/.test(message))
                return 'Check the media format and file contents. Each asset must be ≤20 MB; a project supports 12 assets and 40 MB total, with one audio and one video background.';
            if (/启动超时/.test(message))
                return byCode.PREVIEW_TIMEOUT;
            if (/执行超时/.test(message))
                return byCode.JOB_TIMEOUT;
            if (/运行锁失效/.test(message))
                return byCode.LOCK_LOST;
            if (/任务|官方|FFmpeg|FFprobe|Chrome|环境/.test(message))
                return 'The official task did not finish. Open the job log and check the render environment, then retry. Your project is preserved.';
            if (/工程记录|项目目录|文件/.test(message))
                return 'The project files could not be read safely. Back them up and check their location and permissions before retrying.';
            return 'The operation failed. Check the DSH logs and reload the project before retrying; your input is preserved.';
        }
        let cache = { project: null, fields: null, dirty: false, job: null, creating: false };
        const empty = () => ({ template: 'title', title: '', body: '', format: 'landscape', duration: 8 });
        const fieldsOf = p => ({ template: p.template, title: p.title, body: p.body, format: p.format, duration: p.duration });
        // Official stage codes are mapped per engine instead of inventing percentages or showing another engine's steps.
        const jobSteps = engine === 'hyperframes'
            ? { prepare: ['init', 'ffmpeg', 'ffprobe', 'install', 'verify-cli', 'browser', 'browser-download'], preview: ['snapshot', 'preview-start', 'preview-ready'], render: ['snapshot', 'lint', 'render', 'done'] }
            : { prepare: ['init', 'install', 'verify-cli', 'browser'], preview: ['snapshot', 'preview-start', 'preview-ready'], render: ['snapshot', 'render', 'done'] };
        const stageNameToCode = { '下载环境': 'init', '检查 FFmpeg': 'ffmpeg', '检查 FFprobe': 'ffprobe', '下载官方依赖': 'install', '检查官方环境': 'verify-cli', '检查或下载 Chrome': 'browser', '准备修订快照': 'snapshot', '启动官方预览': 'preview-start', '官方预览已就绪': 'preview-ready', '检查合成': 'lint', '渲染 MP4': 'render', '已完成': 'done' };
        const jobStepOf = (step, environment) => {
            const steps = engine === 'hyperframes' && environment?.installed && step?.kind === 'prepare'
                ? jobSteps.prepare.filter(code => code !== 'install')
                : jobSteps[step?.kind] || [];
            const code = step?.stageCode || stageNameToCode[step?.stage] || (/^下载专用渲染浏览器/.test(step?.stage || '') ? 'browser-download' : '');
            const index = steps.indexOf(code);
            return { index: index < 0 ? 0 : index, total: steps.length || 1 };
        };
        const css = `.dmw{color:var(--fg);min-width:0}.dmw *{box-sizing:border-box}.dmw h2{margin:0;font-size:20px}.dmw h3{font-size:15.5px;margin:8px 0}.dmw .muted{color:var(--fg-muted);font-size:12.5px}.dmw .bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}.dmw button:not(.w-button):not(.dsh-style-trigger):not(.dsh-font-trigger):not(.dsh-style-fallback-item):not([role=tab]):not(.w-row-button){font:inherit;color:inherit;background:var(--bg-surface);border:var(--dsh-control-border-width,1px) solid var(--border);border-radius:var(--dsw-radius-sm,8px);padding:6px 11px;cursor:pointer;white-space:normal;text-decoration:none}.dmw button:disabled{opacity:.48;cursor:not-allowed}.dmw input:not([type=file]):not([type=checkbox]):not([type=radio]),.dmw textarea,.dmw select{font:inherit;color:inherit;width:100%;border:var(--dsh-control-border-width,1px) solid var(--border);border-radius:var(--dsw-radius-sm,8px);padding:7px 10px;background:var(--bg)}.dmw .w-input>input{border:0!important;background:transparent!important;padding:5px 0!important}.dmw label:not(.w-checkbox){display:block;margin:10px 0 4px}.dmw pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;margin:8px 0;max-height:220px;overflow:auto}.dmw [aria-invalid=true]{border-color:var(--dsw-alias-state-error-primary,#c83240)!important}.w-dialog-modal.media-dialog,.dsh-fallback-modal-dialog.media-dialog{width:min(560px,calc(100dvw - 32px));container-type:normal}[role=dialog]:has(.dmw.w-page){width:min(1160px,calc(100dvw - 40px))!important;max-width:1160px!important}@media(max-width:700px){[role=dialog]:has(.dmw.w-page){width:100%!important;max-width:100%!important;flex-direction:column!important}[role=dialog]:has(.dmw.w-page)>nav+div{min-width:0;width:100%}[role=dialog]:has(.dmw.w-page)>nav+div>div:has(.dmw.w-page){padding:12px!important;min-width:0}[role=dialog]:has(.dmw.w-page) nav{width:100%!important;flex-basis:auto!important;border-right:0;max-height:170px;overflow:auto}[role=dialog]:has(.dmw.w-page) nav>div:has(>button){display:flex;flex-direction:row!important;flex-wrap:wrap;gap:4px}}`;
        async function api(body, signal) {
            const response = await fetch(new URL(route + '/actions', document.baseURI), { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json', 'x-dsh-media': '1' }, body: JSON.stringify(body), signal });
            let data;
            try {
                data = await response.json();
            }
            catch {
                throw new Error('无法读取插件响应，请检查是否已经重启 DSH。');
            }
            if (!response.ok || !data.ok) {
                const error = new Error(data.message || '操作未完成');
                error.status = response.status;
                if (data.code)
                    error.code = data.code;
                throw error;
            }
            return data.value;
        }
        function urlFor(project, kind, extra = {}) { const url = new URL(route, document.baseURI); url.search = new URLSearchParams({ id: project.id, kind, ...(kind === 'source' ? { revision: project.revision } : {}), ...extra }); return url.href; }
        function Workbench({locale,workbench=false}={}) {
            const [editorTab,setEditorTab]=useState('content'),[libraryTab,setLibraryTab]=useState('projects'),[editorMode,setEditorMode]=useState('director');const controlId=React.useId();
            const [lang, setLang] = useState('zh'), [projects, setProjects] = useState([]), [archived, setArchived] = useState([]), [corruptedCount, setCorruptedCount] = useState(0), [corruptedProjects, setCorruptedProjects] = useState([]), [corruptedDialog, setCorruptedDialog] = useState(false), [clearArchivedDialog, setClearArchivedDialog] = useState(false), [archiveReview, setArchiveReview] = useState(false), [archiveTarget, setArchiveTarget] = useState(null), [trashTarget, setTrashTarget] = useState(null), [environment, setEnvironment] = useState(null), [templates, setTemplates] = useState([]);
            const initialFields = cache.fields || empty();
            const [project, setProject] = useState(cache.project), [fields, setFields] = useState(initialFields), [durationText, setDurationText] = useState(cache.durationText ?? String(initialFields.duration ?? 8)), [durationTouched, setDurationTouched] = useState(false), [dirty, setDirty] = useState(cache.dirty), [creating, setCreating] = useState(cache.creating);
            const [job, setJob] = useState(cache.job), [busy, setBusy] = useState(false), [error, setError] = useState(''), [notice, setNotice] = useState(''), [pending, setPending] = useState(null), [conflict, setConflict] = useState(cache.conflict || false), [review, setReview] = useState(null), [exportReview, setExportReview] = useState(false);
            const fieldsSplit = W.useResizableSplit({ key: 'dsh-' + engine + ':fields-width', initial: 272, min: 210, max: 420 });
            const inspectorSplit = W.useResizableSplit({ key: 'dsh-' + engine + ':inspector-width', initial: 244, min: 196, max: 380, reverse: true });
            const busyRef = useRef(false), fileRef = useRef(null), latest = useRef({ project, fields, dirty });
            const listing = useRef(null), mounted = useRef(true);
            latest.current = { project, fields, dirty };
            function editFields(changes) {
                latest.current.dirty = true;
                setFields(current => ({ ...current, ...changes }));
                setDirty(true);
            }
            const t = (zh, en) => lang === 'en' ? en : zh, activeJob = job?.state === 'running', running = busy || activeJob && job.kind !== 'prepare' && job.projectId === project?.id, jobStep = jobStepOf(job, environment);
// Update protection: dsh-hyperframes
__stardustUpdatesGuard(React, "dsh-hyperframes", { dirty, busy: busy || activeJob, retainOnClose: true });

            const enStageByCode = {
                init: 'Preparing environment',
                ffmpeg: 'Checking FFmpeg',
                ffprobe: 'Checking FFprobe',
                install: 'Downloading official dependencies',
                'verify-cli': 'Checking official CLI',
                browser: 'Checking or downloading browser',
                'browser-download': 'Downloading the official rendering browser',
                snapshot: 'Preparing saved revision',
                'preview-start': 'Starting official preview',
                'preview-ready': 'Official preview is ready',
                lint: 'Checking composition',
                render: 'Rendering MP4',
                done: 'Completed',
                cancelled: 'Cancelled; project preserved',
                timeout: 'The job timed out and was stopped; your project is preserved.',
                'startup-timeout': 'Official preview did not become ready within 90 seconds. Check the job log and retry.',
                'lock-lost': 'The runtime lock was lost and the job stopped safely; your project is preserved.',
            };
            const stage = lang === 'en' ? (enStageByCode[job?.stageCode] || ({ '下载环境': 'Preparing environment', '检查 FFmpeg': 'Checking FFmpeg', '检查 FFprobe': 'Checking FFprobe', '下载官方依赖': 'Downloading official dependencies', '检查官方环境': 'Checking official CLI', '检查或下载 Chrome': 'Checking or downloading browser', '下载专用渲染浏览器': 'Downloading the official rendering browser', '准备修订快照': 'Preparing saved revision', '启动官方预览': 'Starting official preview', '官方预览已就绪': 'Official preview is ready', '检查合成': 'Checking composition', '渲染 MP4': 'Rendering MP4', '已完成': 'Completed', '已取消': 'Cancelled', '已取消；工程已保留': 'Cancelled; project preserved', '官方任务未完成，请展开运行记录后重试。工程已保留。': 'The official task failed. Open the job log and retry; your project is preserved.', '未找到 FFmpeg，请安装并加入 PATH，重启 DSH 后重试。工程已保留。': 'FFmpeg was not found. Install it, add it to PATH, then restart DSH and retry; your project is preserved.', '未找到 FFprobe。请安装包含 FFmpeg 和 FFprobe 的完整工具包并加入 PATH，重启 DSH 后重新准备环境。工程已保留。': 'FFprobe was not found. Install the full FFmpeg + FFprobe bundle, add it to PATH, restart DSH and retry; your project is preserved.' }[job?.stage] || mediaError(job?.stage, true))) : job?.stage;
            useEffect(() => { const update = () => setLang(String(locale?.getSnapshot?.().active || '').startsWith('en') ? 'en' : 'zh'); update(); return locale?.subscribe?.(update); }, [locale]);
            useEffect(() => { cache = { project, fields, dirty, job, creating, durationText, conflict }; }, [project, fields, dirty, job, creating, durationText, conflict]);
            useEffect(() => { const exit = e => { if (latest.current.dirty) {
                e.preventDefault();
                e.returnValue = '';
            } }; window.addEventListener('beforeunload', exit); return () => window.removeEventListener('beforeunload', exit); }, []);
            function syncFields(nextFields) {
                setFields(nextFields);
                setDurationText(String(nextFields.duration ?? 8));
                setDurationTouched(false);
            }
            function cancelListing() {
                listing.current?.controller?.abort();
                listing.current = null;
            }
            async function refresh() {
                if (!mounted.current) return;
                cancelListing();
                const request = { controller: typeof AbortController === 'function' ? new AbortController() : null };
                listing.current = request;
                let data;
                try {
                    data = await api({ action: 'list' }, request.controller?.signal);
                    if (listing.current !== request) return;
                } catch (e) {
                    if (listing.current === request) throw e;
                    return;
                } finally {
                    if (listing.current === request) listing.current = null;
                }
                setProjects(data.projects);
                setArchived(data.archivedProjects || []);
                setCorruptedCount(Number(data.corruptedCount || 0));
                setCorruptedProjects(Array.isArray(data.corruptedProjects) ? data.corruptedProjects : []);
                setEnvironment(data.environment);
                setTemplates(data.templates);
                const current = latest.current, saved = current.project && !current.dirty && data.projects.find(row => row.id === current.project?.id);
                if (saved && saved.revision >= current.project.revision) {
                    setProject(saved);
                    syncFields(fieldsOf(saved));
                    setConflict(false);
                }
                setJob(previous => {
                    const active = data.jobs.filter(row => row.state === 'running');
                    return active.find(row => row.projectId === current.project?.id && row.kind !== 'prepare')
                        || active.find(row => row.id === previous?.id) || active[0]
                        || data.jobs.find(row => row.id === previous?.id) || null;
                });
            }
            useEffect(() => {
                mounted.current = true;
                refresh().catch(e => setError(e));
                return () => { mounted.current = false; cancelListing(); };
            }, []);
            useEffect(() => {
                if (project || creating || archiveTarget || trashTarget || corruptedDialog || clearArchivedDialog)
                    return;
                let inflight = false, cancelled = false;
                function syncLibrary() {
                    if (cancelled || inflight || busyRef.current || (typeof document !== 'undefined' && document.visibilityState === 'hidden'))
                        return;
                    inflight = true;
                    refresh().catch(() => { /* silent background sync */ }).finally(() => { inflight = false; });
                }
                const onFocus = () => syncLibrary();
                const onVisibility = () => { if (typeof document === 'undefined' || document.visibilityState !== 'hidden') syncLibrary(); };
                if (typeof window !== 'undefined' && window.addEventListener)
                    window.addEventListener('focus', onFocus);
                if (typeof document !== 'undefined' && document.addEventListener)
                    document.addEventListener('visibilitychange', onVisibility);
                const timer = typeof setInterval === 'function' ? setInterval(syncLibrary, 8000) : null;
                timer?.unref?.();
                return () => {
                    cancelled = true;
                    if (timer != null && typeof clearInterval === 'function') clearInterval(timer);
                    if (typeof window !== 'undefined' && window.removeEventListener)
                        window.removeEventListener('focus', onFocus);
                    if (typeof document !== 'undefined' && document.removeEventListener)
                        document.removeEventListener('visibilitychange', onVisibility);
                };
            }, [!!project, creating, !!archiveTarget, !!trashTarget, corruptedDialog, clearArchivedDialog]);
            useEffect(() => {
                if (!job || job.state !== 'running')
                    return;
                let live = true, polling = false, consecutiveFailures = 0;
                const controller = typeof AbortController === 'function' ? new AbortController() : null;
                const timer = setInterval(async () => {
                    if (polling)
                        return;
                    polling = true;
                    try {
                        const next = await api({ action: 'job', job: job.id }, controller?.signal);
                        if (!live)
                            return;
                        consecutiveFailures = 0;
                        // Release controls even if fetching the new artifact list fails.
                        setJob(current => current?.id === job.id ? next : current);
                        if (next.state !== 'running') refresh().catch(e => setError(e));
                    }
                    catch (e) {
                        if (!live)
                            return;
                        consecutiveFailures++;
                        const gone = e?.code === 'JOB_NOT_FOUND' || /任务不存在/.test(e?.message || '');
                        if (gone || consecutiveFailures >= 3) {
                            setError(e);
                            setJob(null);
                        }
                    }
                    finally {
                        polling = false;
                    }
                }, 1000);
                return () => { live = false; controller?.abort(); clearInterval(timer); };
            }, [job?.id, job?.state]);
            async function perform(fn) { if (busyRef.current || !mounted.current)
                return; cancelListing(); busyRef.current = true; setBusy(true); setError(''); setNotice(''); try {
                return await fn();
            }
            catch (e) {
                setError(e);
                if (project && e.code === 'PROJECT_NOT_FOUND') {
                    setPending(null); setConflict(false);
                } else if (project && (e.code === 'CONFLICT' || (!e.code && e.status === 409))) {
                    setConflict(true);
                    setPending(null);
                }
            }
            finally {
                busyRef.current = false;
                setBusy(false);
            } }
            async function open(id) {
                try {
                    const next = await api({ action: 'get', id });
                    setLibraryTab('projects'); setEditorTab('content'); setProject(next); syncFields(fieldsOf(next)); setCreating(false); setDirty(false); setConflict(false); setPending(null); setArchiveReview(false);
                } catch (e) {
                    if (e?.status === 404 || e?.code === 'PROJECT_NOT_FOUND') {
                        await refresh().catch(() => {});
                        if (latest.current.project?.id === id) {
                            setPending(null);
                            if (!latest.current.dirty) { setProject(null); setCreating(false); setConflict(false); }
                        }
                    }
                    throw e;
                }
            }
            function beginProject(template = 'title') {
                setProject(null);
                syncFields({ ...empty(), template });
                setCreating(true); setEditorTab('content');
                setDirty(false); setConflict(false); setPending(null); setNotice(''); setError('');
            }
            function navigate(target) { if (dirty) {
                setPending(target);
                return;
            } perform(() => move(target)); }
            async function move(target) {
                if (target === 'new') return beginProject();
                if (target !== 'list') return open(target);
                // A cached list can resolve before React commits navigation.
                latest.current.project = null;
                setProject(null); setCreating(false); setDirty(false); setPending(null); setConflict(false);
                await refresh();
            }
            async function save() {
                const next = await api(project ? { action: 'update', id: project.id, revision: project.revision, fields } : { action: 'create', fields });
                // Saving succeeded. A later list failure must never invite a second create.
                setProjects(rows => [next, ...rows.filter(row => row.id !== next.id)]);
                setLibraryTab('projects'); setProject(next); syncFields(fieldsOf(next));
                setCreating(false); setDirty(false); setConflict(false);
                setNotice(t('工程已保存。', 'Project saved.'));
                return next;
            }
            function acceptChanges({ saved, merged }) {
                setProject(saved);
                setFields(merged);
                if (Object.is(merged.duration, saved.duration)) setDurationText(String(saved.duration));
                setDirty(Object.keys(merged).some(key => !Object.is(merged[key], saved[key])));
                setReview(null); setPending(null); setConflict(false); setError('');
                setNotice(t('已载入最新版并保留本地修改，请核对后再保存。', 'Loaded the latest revision with your edits. Review before saving.'));
            }
            async function compareChanges() {
                const saved = await api({ action: 'get', id: project.id });
                const base = fieldsOf(project), merged = fieldsOf(saved), overlaps = [];
                for (const key of Object.keys(base)) {
                    if (Object.is(fields[key], base[key])) continue;
                    if (!Object.is(saved[key], base[key]) && !Object.is(saved[key], fields[key])) overlaps.push(key);
                    merged[key] = fields[key];
                }
                if (overlaps.length) setReview({ saved, merged, overlaps });
                else acceptChanges({ saved, merged });
            }
            async function upload(event) {
                const file = event.target.files?.[0];
                if (!file)
                    return;
                await perform(async () => {
                    if (!project || dirty)
                        throw new Error(t('请先保存工程，再上传素材。', 'Save your project before uploading media.'));
                    if (file.size > 20 * 1024 * 1024)
                        throw new Error(t('单个素材不能超过 20 MB。', 'Each asset must be at most 20 MB.'));
                    const response = await fetch(new URL(route + '/upload', document.baseURI), { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/octet-stream', 'x-dsh-media': '1', 'x-project-id': project.id, 'x-project-revision': String(project.revision), 'x-file-name': encodeURIComponent(file.name) }, body: file });
                    let result;
                    try {
                        result = await response.json();
                    }
                    catch {
                        throw new Error('无法读取上传响应，请检查是否已经重启 DSH。');
                    }
                    if (!response.ok || !result.ok) {
                        const e = new Error(result.message || '上传未完成');
                        e.status = response.status;
                        if (result.code)
                            e.code = result.code;
                        throw e;
                    }
                    setProject(result.value);
                    setNotice(t('素材副本已保存，原文件未改变。', 'A media copy was saved; your original is unchanged.'));
                });
                event.target.value = '';
            }
            async function start(action) { await perform(async () => { if (action !== 'prepare' && preflight) throw new Error(preflight);
                if (action !== 'prepare' && dirty)
                throw new Error(t('请先保存修改。', 'Save changes first.')); setJob(await api({ action, id: project?.id, revision: project?.revision })); }); }
            async function archiveProject(target = project) {
                if (!target) return;
                try {
                    await api({ action: 'archive', id: target.id, revision: target.revision, confirmed: true });
                } catch (e) {
                    if (e?.status === 404 || e?.code === 'PROJECT_NOT_FOUND') {
                        setArchiveReview(false); setArchiveTarget(null);
                        if (project?.id === target.id) { setProject(null); setCreating(false); setDirty(false); }
                        await refresh().catch(() => {});
                    }
                    throw e;
                }
                setArchiveReview(false);
                setArchiveTarget(null);
                if (project?.id === target.id) {
                    setProject(null);
                    setCreating(false);
                    setDirty(false);
                }
                await refresh();
                setNotice(t('工程已归档。可在「已归档」恢复工程、素材和成品。', 'Project archived. Restore the project and its media in Archived.'));
            }
            async function trashProject(target = trashTarget) {
                if (!target?.project) return;
                const row = target.project;
                let alreadyMissing = false;
                try {
                    await api({ action: 'trash', id: row.id, revision: row.revision, archived: Boolean(target.archived), confirmed: true });
                } catch (e) {
                    if (e?.status === 404 || e?.code === 'PROJECT_NOT_FOUND') {
                        alreadyMissing = true;
                    } else {
                        throw e;
                    }
                }
                setTrashTarget(null);
                setArchiveReview(false);
                setArchiveTarget(null);
                if (project?.id === row.id) {
                    setProject(null);
                    setCreating(false);
                    setDirty(false);
                }
                await refresh().catch(() => {});
                setNotice(alreadyMissing
                    ? t('原工程目录已不存在，已从列表清理。', 'Project folder was already missing on disk; removed the stale entry from the list.')
                    : t('工程已移入系统回收站，可在系统回收站还原。', 'Project moved to the system Recycle Bin. Restore it from your OS Recycle Bin if needed.'));
            }
            async function trashArchiveSelection() {
                if (!clearArchivedDialog?.length) return;
                const items = clearArchivedDialog.map(({ id, revision, updated }) => ({ id, revision, updated }));
                let result;
                try {
                    result = await api({ action: 'trashArchiveSelection', items, confirmed: true });
                } catch (error) {
                    if (error?.code === 'ARCHIVE_CHANGED') {
                        setClearArchivedDialog(false);
                        await refresh().catch(() => {});
                    }
                    throw error;
                }
                setClearArchivedDialog(false);
                await refresh().catch(() => {});
                setNotice(result?.trashedCount > 0
                    ? t(`已将 ${result.trashedCount} 个已归档工程移入系统回收站，可在系统回收站还原。`, `Moved ${result.trashedCount} archived project(s) to the system Recycle Bin.`)
                    : t('没有需要清理的已归档工程。', 'No archived projects to clean up.'));
            }
            async function trashCorruptedFolders() {
                const result = await api({ action: 'trashCorrupted', confirmed: true });
                setCorruptedDialog(false);
                await refresh().catch(() => {});
                setNotice(result?.trashedCount > 0
                    ? t(`已将 ${result.trashedCount} 个损坏工程目录移入系统回收站，黄色提示已清除。`, `Moved ${result.trashedCount} damaged project folder(s) to the system Recycle Bin.`)
                    : t('损坏工程目录已不存在，列表已自动同步。', 'Damaged project folders were already gone; list refreshed.'));
            }
            const render=project?.renders?.[0],stale=render && (dirty || render.revision!==project.revision);
            const durationValid = Number.isInteger(fields.duration) && fields.duration >= 3 && fields.duration <= 30;
            const canSave = fields.title.trim().length > 0 && fields.title.length <= 72 && fields.body.length <= 360 && durationValid;
            const saveHint = !fields.title.trim() ? t('先填写标题再保存。', 'Enter a title before saving.')
                : fields.title.length > 72 ? t('标题最多 72 字符。', 'Titles are limited to 72 characters.')
                : fields.body.length > 360 ? t('正文最多 360 字符。', 'Body text is limited to 360 characters.')
                : !durationValid ? t('时长需在 3–30 整秒之间。', 'Set a duration between 3 and 30 whole seconds.')
                : project && !dirty ? t('没有需要保存的修改。', 'There is nothing to save yet.') : null;
            const imageCount = project ? project.assets.filter(a => a.kind === 'image').length : 0;
            const layout = mediaLayout({ ...fields, title: fields.title.trim(), body: fields.body.trim() }, imageCount, MEDIA_FORMATS[fields.format]);
            const minDuration = layout.count * 2;
            const preflight = {
                SLIDESHOW_DURATION: minDuration > 30
                    ? t('轮播最多支持 15 张图片。请移除多余的图片副本。', 'Use at most 15 images in a slideshow. Remove the extra copies.')
                    : t('轮播 ' + imageCount + ' 张图片至少需要 ' + minDuration + ' 秒。', 'A slideshow of ' + imageCount + ' images needs at least ' + minDuration + ' seconds.'),
                SLIDESHOW_LINES: t('正文超过 ' + imageCount + ' 行。请合并文字或添加图片。', 'More than ' + imageCount + ' lines. Combine captions or add images.'),
                TEXT_OVERFLOW: t('当前画幅放不下全部文字，请缩短文案或调整画幅。', 'The text does not fit. Shorten it or change the aspect ratio.'),
            }[layout.problem] || '';
            const slideshowWarning = preflight ? h(React.Fragment, null, preflight,
                layout.problem === 'SLIDESHOW_DURATION' && minDuration <= 30 ? h(W.Button, {
                    disabled: running, size: 'sm', onClick: () => {
                        editFields({ duration: minDuration });
                        setDurationText(String(minDuration)); setDurationTouched(false);
                    }
                }, t('调整到 ' + minDuration + ' 秒', 'Set to ' + minDuration + ' seconds')) : null) : null;
            const exportHint = preflight || (activeJob ? t('请等待当前任务结束或先停止任务。', 'Wait for the active job or stop it first.') : !environment?.ready
                ? t('请先在「环境」中准备渲染工具。', 'Prepare the renderer in Environment first.')
                : dirty ? t('请先保存修改。', 'Save your changes first.')
                : t('先检查导出内容，再开始渲染。', 'Review the export summary before rendering.'));
            const openAssets = () => {
                if (project && !dirty) { setEditorTab('assets'); return; }
                if (canSave && !conflict) perform(async () => { await save(); setEditorTab('assets'); });
            };
            const assetsAction = { onClick: openAssets, disabled: running || conflict || !canSave, title: saveHint || undefined };
            const assetsLabel = !project || dirty ? t('保存并添加素材', 'Save and add media') : t('素材', 'Media') + ' (' + project.assets.length + ')';
            const studioIcon = engine === 'hyperframes' ? 'layers' : 'play';
            const tourStorageKey = 'dsh-' + engine + '.tour.v1';
            async function copyTourPrompt(text) {
                try {
                    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
                        await navigator.clipboard.writeText(text);
                        setNotice(t('已复制对话提示词，可直接粘贴到聊天框发送。', 'Prompt copied. Paste it into chat to generate.'));
                        return true;
                    }
                }
                catch (_) { /* fall through */ }
                try {
                    const ta = document.createElement('textarea');
                    ta.value = String(text);
                    ta.setAttribute('readonly', '');
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.append?.(ta);
                    ta.select?.();
                    const ok = typeof document.execCommand === 'function' ? document.execCommand('copy') : true;
                    ta.remove?.();
                    if (ok) setNotice(t('已复制对话提示词，可直接粘贴到聊天框发送。', 'Prompt copied. Paste it into chat to generate.'));
                    return ok;
                }
                catch (_) {
                    return false;
                }
            }
            const mediaTourSteps = [
                {
                    id: 'create',
                    selector: project || creating ? '[data-tour="media-mode"]' : '[data-tour="media-create"]',
                    fallback: '.w-header-actions',
                    side: 'bottom',
                    title: t('从模板开始', 'Start with a template'),
                    desc: t('选一个模板，填写标题和正文。点「保存并添加素材」可继续上传图片和配乐。也可以复制下方指令。', 'Pick a template, enter a title and write the text. Save and add media to bring in images or music.'),
                    prompt: t('帮我制作一段 30 秒的产品亮点展示动画视频，配置好镜头节奏并准备导出 MP4', 'Create a 30-second product highlight motion video with clean scene pacing ready for MP4 export'),
                    promptLabel: t('复制视频生成指令', 'Copy video prompt'),
                },
                {
                    id: 'preview',
                    selector: '[data-tour="media-preview"]',
                    fallback: '[data-tour="media-tab-preview"], [data-tour="media-tab-projects"], .w-empty',
                    side: 'bottom',
                    title: t('检查构图和字幕', 'Check framing and captions'),
                    desc: t('切换横屏、竖屏或方形画幅，查看文字和图片的位置。点时间矩阵可以跳转，音视频和动效请在 Studio 核对。', 'Switch formats to check text and images. Jump using the time grid. Use Studio for motion and sound.'),
                },
                {
                    id: 'timeline',
                    selector: '[data-tour="media-timeline"]',
                    fallback: '[data-tour="media-projects"], .w-tabs',
                    side: 'top',
                    title: t('播放和切换分镜', 'Play or step through scenes'),
                    desc: t('拖动时间线或按左右方向键定位。图文轮播中，上一镜和下一镜可逐页核对图片与字幕。', 'Drag the playhead or use the arrow keys. Step through a slideshow to check each image and caption.'),
                },
                {
                    id: 'inspector',
                    selector: project || creating ? '[data-tour="media-inspector"]' : '.dsh-style-switcher',
                    fallback: '.w-tabs',
                    side: project || creating ? 'left' : 'bottom',
                    title: t('调整时长和画幅', 'Adjust duration and format'),
                    desc: t('每张轮播图片至少显示两秒。可按提示延长时长，再保存工程。顶栏可以切换风格和字体。', 'Allow at least two seconds per slide. Apply a suggested duration and save. Change the UI style and font in the header.'),
                },
                {
                    id: 'export',
                    selector: '[data-tour="media-export"]',
                    fallback: '[role="tab"][data-tab-id="environment"], .w-header-actions',
                    side: 'bottom',
                    title: t('预览与导出', 'Preview and export'),
                    desc: t('首次使用请在「环境」准备工具。保存工程，启动 Studio 核对效果，停止预览后再导出 MP4。导出记录会保留旧版成片。', 'Prepare the renderer in Environment and save your project. Check it in Studio, stop preview and export MP4. Older versions stay in Exports.'),
                },
            ];
            const activeViewTab = project || creating ? editorTab : libraryTab;
            const headerTabsConfig = {
                label: t('视频工作台视图', 'Video workbench views'),
                value: activeViewTab,
                onChange: project || creating ? setEditorTab : setLibraryTab,
                items: project || creating
                    ? [{ id: 'content', icon: 'play', 'data-tour': 'media-tab-preview', label: t('内容与预览', 'Content') }, { id: 'assets', icon: 'image', label: t('素材', 'Media') }, { id: 'exports', icon: 'download', label: t('导出记录', 'Exports') }, { id: 'environment', icon: 'settings', label: t('环境', 'Environment') }]
                    : [{ id: 'projects', icon: 'video', 'data-tour': 'media-tab-projects', label: t('当前工程', 'Projects'), count: projects.length }, { id: 'archives', icon: 'folder', label: t('已归档', 'Archived'), count: archived.length }, { id: 'environment', icon: 'settings', label: t('环境', 'Environment') }],
            };
            const headerMeta = (project || creating)
                ? h('span', { className: 'w-tag media-header-meta' }, project ? (dirty ? t('未保存', 'Unsaved') : 'R' + project.revision) : t('新建', 'New'))
                : null;
            const mediaClientCss = css + '\n' + MEDIA_WORKBENCH_CSS;
            if(!environment) return __stardustUpdatesInlinePage(React,h(W.Page,{workbench,lang,icon:studioIcon,tourSteps:mediaTourSteps,tourStorageKey,onTourCopyPrompt:copyTourPrompt,title,subtitle:t('编辑视频工程，预览并导出 MP4。','Edit video projects, preview and export MP4.'),className:'dmw media-workbench','aria-busy':busy?'true':undefined},h(W.Styles,{id:'dsh-media-workbench-styles',cssText:mediaClientCss}),error?h(W.Empty,{title:t('暂时无法读取工程','Projects are unavailable'),action:h(W.Button,{icon:'refresh','aria-busy':busy?'true':undefined,disabled:busy,onClick:()=>perform(refresh)},t('重新读取项目','Reload projects'))},mediaError(error,lang==='en')):h('div',{className:'media-loading-skeleton'},h(W.Skeleton,{variant:'card',label:t('正在读取工程与渲染环境…','Loading projects and render environment…')}),h(W.Skeleton,{variant:'row'}),h(W.Skeleton,{variant:'row'}),h(W.Skeleton,{variant:'row'}))),"dsh-hyperframes");
            return __stardustUpdatesInlinePage(React,h(W.Page,{workbench,lang,icon:studioIcon,headerMeta,tabs:headerTabsConfig,tourSteps:mediaTourSteps,tourStorageKey,onTourCopyPrompt:copyTourPrompt,title,subtitle:t('编辑视频工程，预览并导出 MP4。','Edit video projects, preview and export MP4.'),className:'dmw media-workbench','aria-busy':running?'true':undefined,actions:h('div',{className:'media-doc-actions'},
 project || creating ? h(W.Button,{icon:'left','data-tour':'media-create',disabled:busy,title:t('返回项目','Back to projects'),onClick:()=>navigate('list')},t('返回项目','Back')) : h(W.Button,{icon:'plus','data-tour':'media-create',variant:'primary',disabled:running,onClick:()=>navigate('new')},t('新建视频','New video')),
 project || creating ? h(W.Button,{variant:'primary',icon:'check',disabled:running || conflict || !canSave || !!project && !dirty,title:saveHint || t('保存工程','Save project'),onClick:()=>perform(save)},t('保存工程','Save')) : h(W.IconButton,{icon:'refresh',label:t('刷新项目','Refresh projects'),'aria-busy':busy?'true':undefined,disabled:running,onClick:()=>perform(refresh)}),
 project ? h(W.Button,{icon:'download','data-tour':'media-export',disabled:running || activeJob || dirty || !environment.ready || !!preflight,title:exportHint,onClick:()=>setExportReview(true)},t('导出 MP4','Export MP4')) : null)},
 h(W.Styles,{id:'dsh-media-workbench-styles',cssText:mediaClientCss}),h(W.Status,{tone:'error'},conflict && (!error || error.code==='CONFLICT' || error.status===409) ? t('工程已在别处更新，请比较修改或载入最新修订。', 'The project changed elsewhere. Compare your edits or load the latest revision.') : error && mediaError(error,lang==='en')),h(W.Status,{tone:'success'},notice),corruptedCount > 0 ? h(W.Status,{tone:'warn'},t(`发现 ${corruptedCount} 个损坏工程目录（原文件已保留），其余工程不受影响。`, `Found ${corruptedCount} damaged project folder(s) (original files preserved). Other projects remain available.`),' ',h(W.Button,{size:'sm',variant:'ghost',icon:'trash',disabled:busy || activeJob,onClick:()=>{setError('');setCorruptedDialog(true);}},t('查看并移入回收站清理','Inspect & move to Recycle Bin'))) : null,conflict && project ? h('div',{className:'w-toolbar'},
 dirty ? h(W.Button,{icon:'edit',disabled:running,onClick:()=>perform(compareChanges)},t('比较并保留我的修改','Compare and keep my edits')) : null,
 h(W.Button,{icon:'refresh',disabled:running,onClick:()=>dirty?setPending(project.id):perform(()=>open(project.id))},t('重新载入最新版本（放弃我的输入）','Reload the latest version (discard my input)')),h(W.Button,{variant:'ghost',disabled:running,onClick:()=>{setConflict(false);setError('');}},t('保留我的输入，稍后处理','Keep my input for now'))) : null,
 review ? h(W.Dialog,{className:'dmw media-dialog',title:t('两边都修改了以下内容','Both versions changed these fields'),closeLabel:t('取消','Cancel'),onClose:()=>setReview(null)},
  review.overlaps.map(key=>h('section',{key},
   h('strong',null,({title:t('标题','Title'),body:t('正文','Body'),template:t('模板','Template'),format:t('画幅','Canvas'),duration:t('时长','Duration')})[key]),
   h('p',null,t('最新版：','Latest: ')+review.saved[key]),
   h('p',null,t('我的输入：','Mine: ')+(key==='duration'?durationText:review.merged[key])))),
  h('p',null,t('选择保留后仍需手动保存。','You will still need to save manually.')),
  h(W.Button,{onClick:()=>acceptChanges(review)},t('保留我的版本并继续编辑','Keep mine and continue editing')),
  h(W.Button,{onClick:()=>setReview(null)},t('取消','Cancel'))) : null,
 error?.code === 'PROJECT_NOT_FOUND' && project && dirty ? h(W.Button,{disabled:busy,onClick:()=>{
   setProject(null); setCreating(true); setEditorTab('content'); setConflict(false); setError(''); setPending(null);
   setNotice(t('文字和视频设置已保留为新草稿。原工程素材不可用，请保存后重新添加。','Your text and video settings are in a new draft. Save and re-add the missing media.'));
 }},t('保留文字和设置为新草稿（不含素材）','Keep text and settings as a new draft (no media)')) : null,
 error && !conflict && !pending && !archiveTarget && !trashTarget && !corruptedDialog && !clearArchivedDialog ? h(W.Button,{icon:'refresh',disabled:busy,onClick:()=>perform(refresh)},t('刷新工程和任务','Refresh projects and jobs')) : null,
 (project || creating) && !environment.ready && editorTab !== 'environment' && !activeJob ? h(W.Status,null,t('可先编辑，预览和导出前需准备环境。','Set up the renderer before Studio preview or export.'),' ',h(W.Button,{variant:'ghost',icon:'right',onClick:()=>setEditorTab('environment')},t('查看环境','View environment'))) : null,
 job && (activeJob || (job.kind === 'prepare' ? activeViewTab === 'environment' : job.projectId === project?.id)) ? h('div',{className:'media-job','data-dsh-card':'',role:job.state==='failed'?'alert':'status','data-state':job.state,'aria-live':job.state==='failed'?'assertive':'polite'},h('strong',null,(job.projectId ? (projects.find(row=>row.id===job.projectId)?.title || job.projectId)+' · R'+job.revision+' · ' : '')+t('任务状态：','Job status: ')+stage),job.state==='running'?h('span',{className:'w-muted'},t('步骤 '+(jobStep.index+1)+' / '+jobStep.total,'Step '+(jobStep.index+1)+' / '+jobStep.total)):null,
 job.state==='running'?h('div',{className:'dsh-progress media-job-progress',role:'progressbar','aria-valuemin':0,'aria-valuemax':jobStep.total,'aria-valuenow':jobStep.index+1,'aria-label':t('任务步骤进度','Job step progress')},h('div',{className:'dsh-progress-bar',style:{'--dsh-progress-value':Math.round(((jobStep.index+1)/jobStep.total)*100)+'%'}})):null,
 activeJob && job.url?h('a',{className:'w-button',href:job.url,target:'_blank',rel:'noopener noreferrer'},h(W.Icon,{name:'external',size:16}),t('打开官方 Studio 预览','Open official Studio preview')):null,
 job.state==='running'?h(W.Button,{icon:'close',disabled:busy,onClick:()=>perform(async()=>{await api({action:'cancel',job:job.id});setNotice(t('已请求停止；正在关闭本次任务。','Stopping this job.'));})},job.kind==='preview'?t('停止预览，返回编辑','Stop preview and return to editing'):t('取消任务','Cancel job')):null,
 job.state==='failed'?h(W.Button,{variant:'primary',icon:'refresh',disabled:running || job.kind!=='prepare' && (dirty || !project || !!preflight || job.projectId!==project.id),title:dirty?t('先保存修改，再用同一修订重试。','Save your changes before retrying the same revision.'):job.kind!=='prepare' && !project?t('先在工程库打开工程，再重试本次任务。','Open the project from the list before retrying this task.'):t('重试失败的官方任务；工程已保留。','Retry the failed official task; your project is preserved.'),onClick:()=>start(job.kind==='prepare'?'prepare':job.kind)},t('重试本次任务','Retry this task')):null,
 h('details',null,h('summary',null,t('查看运行记录','Show job log')),h('pre',null,job.lines.join('\n')))) : null,
 h('div',{key:(project||creating?'ed:':'lib:')+activeViewTab,className:'w-tab-panel dsh-tab-panel','data-dsh-tab-panel':'',role:'tabpanel'},
 !project && !creating ? libraryTab === 'environment' ? h(MediaEnvironment,{engine,environment,activeJob,job,busy,start,t}) : libraryTab === 'archives' ? archived.length ? h('section',{className:'media-project-list'},h('div', { className: 'bar', style: { justifyContent: 'space-between' } }, h('p', { className: 'muted', style: { margin: 0 } }, t('归档保留素材与成品，不占当前 30 个工程名额。恢复后可以继续编辑。', 'Archives retain media and output, freeing an active project slot. Restore to edit again.'))),
h(ProjectLibrary,{items:archived,scope:'archives',language:lang,t,
 renderActions: (visible, filtered) => h('div', { className:'w-toolbar' },
   h(W.Button, { variant:'outline', icon:'trash', disabled: busy || dirty || activeJob,
     onClick: () => { setError(''); setClearArchivedDialog(visible.slice(0, 100)); } },
     visible.length > 100 ? t('将前 100 个结果移入回收站', 'Move first 100 results to Recycle Bin')
       : filtered ? t('将搜索结果移入回收站（' + visible.length + '）', 'Move matches to Recycle Bin (' + visible.length + ')')
       : t('清空已归档（' + visible.length + '）', 'Clear archived (' + visible.length + ')'))),
 searchHint:t('搜索标题、正文、模板或编号','Search title, body, template or ID'),searchText:p=>[p.title,p.body,p.template,p.id].join(' '),updatedAt:p=>p.updated,renderItem:p=>h('div', { className: 'bar dsh-row', 'data-dsh-row': '', 'data-dsh-card': '', key: p.id }, h('div', { className: 'media-archive-summary' },
 h('strong', { 'data-dsh-serif': '' }, p.title),
 h('p', { className: 'w-muted' }, [p.duration + 's', 'R' + p.revision, p.updated && new Date(p.updated).toLocaleString(lang === 'en' ? 'en-US' : 'zh-CN'), p.id.slice(0,8)].filter(Boolean).join(' · '))),
 h('div', { className: 'dsh-row-actions', 'data-always-visible': 'true', 'data-window-drag-exclude': '' }, h(W.Button, { variant: 'primary', icon: 'reply', disabled: busy || dirty || activeJob, onClick: () => perform(async () => { try { await api({ action: 'restore', id: p.id, revision: p.revision, confirmed: true }); } catch (e) { if (e?.status === 404 || e?.code === 'PROJECT_NOT_FOUND') await refresh().catch(() => {}); throw e; } await refresh(); await open(p.id); setNotice(t('工程已恢复。', 'Project restored.')); }) }, t('恢复工程', 'Restore project')), h(W.Button, { variant: 'danger', icon: 'trash', disabled: busy || dirty || activeJob, onClick: () => setTrashTarget({ project: p, archived: true }) }, t('移入回收站', 'Move to Recycle Bin'))))})) : h(W.Empty,{title:t('没有归档工程','No archived projects'),icon:'folder'}) : projects.length ? h('div',{className:'media-project-list','data-tour':'media-projects'},h(ProjectLibrary,{items:projects,language:lang,t,searchHint:t('搜索标题、正文或模板','Search titles, text or templates'),searchText:p=>[p.title,p.body,p.template,templates.find(row=>row.id===p.template)?.[lang==='en'?'en':'zh']].join(' '),updatedAt:p=>p.updated,renderItem:p=>h(W.Row,{key:p.id,title:p.title,disabled:running,
 status:p.renders?.length ? (p.renders[0].revision===p.revision?t('已导出','Exported'):t('需重新导出','Export out of date')) : t('未导出','No export'),
 meta:({landscape:'16:9',portrait:'9:16',square:'1:1'}[p.format] || '')+' · '+p.duration+t(' 秒 · 修订 ',' sec · revision ')+p.revision,description:[templates.find(row=>row.id===p.template)?.[lang==='en'?'en':'zh'] || p.template,p.body?.trim().replace(/\s+/g,' ').slice(0,54),p.updated && new Date(p.updated).toLocaleString(lang==='en'?'en-US':'zh-CN')].filter(Boolean).join(' · '),actions:h('div',{className:'media-doc-actions'},h(W.Button,{size:'sm',icon:'edit',disabled:running,onClick:()=>{setEditorTab('content');navigate(p.id);}},t('编辑','Open')),h(W.Button,{size:'sm',variant:'ghost',icon:'folder',disabled:busy||dirty||activeJob,onClick:()=>setArchiveTarget(p)},t('归档','Archive')),h(W.Button,{size:'sm',variant:'ghost',icon:'trash',disabled:busy||dirty||activeJob,onClick:()=>setTrashTarget({project:p,archived:false})},t('移入回收站','Trash'))),onClick:()=>{setEditorTab('content');navigate(p.id);}})})) : h(MediaStart,{engine,templates,lang,t,busy:running,onSelect:beginProject}) :
 editorTab === 'environment' ? h(MediaEnvironment,{engine,environment,activeJob,job,busy,start,t}) : editorTab === 'assets' ? h(MediaAssets,{project,dirty,running,assetsAction,assetsLabel,saveHint,goBack:()=>setEditorTab('content'),fileRef,upload,perform,setProject,t}) : editorTab === 'exports' ? h(MediaExports,{project,dirty,running,activeJob,busy,setArchiveReview,onTrash:()=>setTrashTarget({project,archived:false}),t}) :
 h(React.Fragment,null,
  h('div',{className:'media-console-bar'},
   h('div',{className:'media-console-id'},
    h('span',{className:'media-console-chip'},engine==='hyperframes'?'HTML + GSAP':'React'),
    h('span',{role:'status'},saveHint && !canSave ? saveHint : project?(dirty?t('有未保存修改','Unsaved changes'):t('已保存 · 修订 ','Saved · revision ')+project.revision):t('新建视频工程','New video project'))),
   h('div',{className:'media-mode-switch','data-tour':'media-mode',role:'group','aria-label':t('编辑模式切换','Editor mode switch')},
    h('button',{type:'button',className:'media-mode-btn','data-director-mode':'director','aria-pressed':editorMode==='director',onClick:()=>setEditorMode('director')},t('导演台','Director')),
    h('button',{type:'button',className:'media-mode-btn','data-director-mode':'form','aria-pressed':editorMode==='form',onClick:()=>setEditorMode('form')},t('表单','Form')))),
  editorMode === 'director'
   ? h(MediaDirectorConsole,{engine,title,project,fields,setFields:editFields,durationText,setDurationText,setDurationTouched,durationValid,dirty,setDirty,setError,syncFields,fieldsOf,templates,lang,render,stale,job:project && job?.projectId===project.id?job:null,running,ready:environment.ready && !activeJob,busy,start,perform,setNotice,setEditorTab,setExportReview,slideshowWarning,exportHint,controlId,t,layout,assetsAction,assetsLabel,saveHint})
   : h('div',{className:'media-editor',style:{'--media-fields-width':fieldsSplit.size+'px','--media-inspector-width':inspectorSplit.size+'px'}},h('section',{className:'media-content-fields','data-dsh-card':''},h('h3',{'data-dsh-serif':''},t('模板与内容','Template and content')),h('div',{className:'media-field'},h('label', { htmlFor: controlId+'-template' }, t('模板', 'Template')),h('select', { id: controlId+'-template', disabled: running, value: fields.template, onChange: e => { editFields({ template: e.target.value }); } }, templates.map(row => h('option', { key: row.id, value: row.id }, lang === 'en' ? row.en : row.zh)))),
h('div',{className:'media-field'},h('label', { htmlFor: controlId+'-title' }, t('标题（最多 72 字符）', 'Title (up to 72 characters)')),h(W.Input, { id: controlId+'-title', value: fields.title, disabled: running, maxLength: 72, onChange: e => { editFields({ title: e.target.value }); } })),
h('div',{className:'media-field'},h('label', { htmlFor: controlId+'-body' }, t('正文（轮播时每行对应一页）', 'Body (one line per slideshow page)')),h('textarea', { id: controlId+'-body', value: fields.body, disabled: running, maxLength: 360, rows: 4, onChange: e => { editFields({ body: e.target.value }); } })),slideshowWarning ? h(W.Status,{tone:'warn'},slideshowWarning) : null,dirty?h('p',{className:'w-muted'},t('有未保存修改；切换工程前会提醒。','Unsaved changes. You will be asked before switching projects.')):project?h('p',{className:'w-muted'},t('已保存 · 修订 ','Saved · revision ')+project.revision):null,project && h(W.Button, { icon: 'close', disabled: running || !dirty, onClick: () => { syncFields(fieldsOf(project)); setDirty(false); setError(''); } }, t('取消修改', 'Discard changes'))),
 h(W.SplitResizer,{...fieldsSplit.resizerProps,className:'media-split-resizer media-split-resizer-left',label:t('调整内容栏宽度','Resize content column')}),
 h(MediaCanvas,{project,fields,render,dirty,stale,job:project && job?.projectId===project.id?job:null,running,ready:environment.ready && !activeJob && !preflight,exportHint,busy,start,perform,setNotice,t}),
 h(W.SplitResizer,{...inspectorSplit.resizerProps,className:'media-split-resizer media-split-resizer-right',label:t('调整设置栏宽度','Resize inspector column')}),
 h('aside',{className:'media-properties','data-tour':'media-inspector','data-dsh-card':''},h('h3',{'data-dsh-serif':''},t('视频设置','Video settings')),h('div',{className:'media-field'},h('label', { htmlFor: controlId+'-format' }, t('画幅', 'Canvas')),h('select', { id: controlId+'-format', value: fields.format, disabled: running, onChange: e => { editFields({ format: e.target.value }); } }, ['landscape', 'portrait', 'square'].map((key, i) => h('option', { key, value: key }, [t('横屏 16:9', 'Landscape 16:9'), t('竖屏 9:16', 'Portrait 9:16'), t('正方形', 'Square')][i])))),
h('div',{className:'media-field'},h('label', { htmlFor: controlId+'-duration' }, t('时长（3–30 秒）', 'Duration (3–30 seconds)')),h(W.Input, { id: controlId+'-duration', type: 'number', inputMode: 'numeric', min: 3, max: 30, step: 1, value: durationText, disabled: running, 'aria-invalid': durationTouched && !durationValid ? 'true' : 'false', onBlur: () => setDurationTouched(true), onChange: e => { const raw = e.target.value; setDurationText(raw); editFields({ duration: raw.trim() === '' ? NaN : Number(raw) }); } })),
 h('section',{className:'w-section'},h('p',null,t('已上传素材 ','Uploaded media ')+(project?.assets.length || 0)),h(W.Button,{icon:'upload',...assetsAction},assetsLabel),project?h('a',{className:'w-button',href:urlFor(project,'source'),download:''},h(W.Icon,{name:'download',size:16}),t('下载可编辑工程','Download editable project')):null),
 h('p',{className:'w-muted'},t('导出使用本地 ','Exports use the local ')+title+t(' 引擎。',' engine.')),h('p',{className:'w-muted'},t('图片、音频和无声视频；单文件 20 MB，工程合计 40 MB。','Images, audio and muted video; 20 MB per file, 40 MB per project.')),engine==='remotion'?h('a',{href:'https://www.remotion.dev/license',target:'_blank',rel:'noopener noreferrer'},t('Remotion 许可说明','Remotion license')):null)))),
 project && exportReview ? h(W.Dialog,{className:'dmw media-dialog',title:t('导出前检查','Check before export'),closeLabel:t('取消导出','Cancel export'),busy:running,onClose:()=>setExportReview(false)},
 h('p', null, t('确认后启动官方渲染，生成新 MP4；工程内容不会被修改。', 'Rendering starts after you confirm and produces a new MP4. Your project is not modified.')),
 h('ul', { className: 'media-export-checks' }, h('li', null, t('标题：', 'Title: ') + project.title), h('li', null, t('画幅与时长：', 'Canvas and duration: ') + ({ landscape: t('横屏 16:9', 'Landscape 16:9'), portrait: t('竖屏 9:16', 'Portrait 9:16'), square: t('正方形', 'Square') }[project.format] || project.format) + ' · ' + project.duration + t(' 秒', ' sec')), h('li', null, t('素材：', 'Media: ') + project.assets.length + t(' 个', ' items')), h('li', null, t('修订：', 'Revision: ') + project.revision), h('li', null, t('渲染环境：', 'Renderer: ') + (environment.ready ? t('已准备', 'ready') : t('未准备', 'not ready'))), h('li', null, t('上次导出：', 'Last export: ') + (render ? t('修订 ', 'revision ') + render.revision : t('尚未导出', 'none yet')))),
 !project.assets.length ? h(W.Status, null, t('没有上传素材，本次只渲染模板内容。', 'No media uploaded; this export renders the template only.')) : null,
 render && render.revision !== project.revision ? h(W.Status, null, t('上一份 MP4 对应修订 ', 'The last MP4 uses revision ') + render.revision + t('，本次会生成修订 ', '; this export creates revision ') + project.revision + t(' 的新成品；旧成品保留在导出记录中。', '. Older files stay in Exports.')) : null,
 h('div', { className: 'w-toolbar' }, h(W.Button, { variant: 'primary', icon: 'download', disabled: running || dirty || !environment.ready || !!preflight, title: exportHint, onClick: () => { setExportReview(false); start('render'); } }, t('开始导出', 'Start export')), h(W.Button, { disabled: running, onClick: () => setExportReview(false) }, t('取消导出', 'Cancel export')))) : null,
 pending ? h(W.Dialog,{className:'dmw media-dialog',title:t('有未保存的修改','Unsaved changes'),closeLabel:t('留在当前','Stay here'),busy:running,onClose:()=>setPending(null)},h('p', null, t('有未保存内容，如何继续？', 'You have unsaved changes.')),
error && !conflict ? h(W.Status,{tone:'error'},mediaError(error,lang==='en')) : null,
conflict ? h(W.Status, { tone: 'error' }, t('此工程已在别处更新，直接保存会再次冲突。请选择放弃修改并载入最新版本，或留在当前复制需要的输入。', 'This project changed elsewhere, so saving again would conflict. Discard and load the latest revision, or stay here to copy your input.')) : null,
 !canSave && !conflict ? h(W.Status, { tone: 'warn' }, saveHint) : null,
 h('div', { className: 'w-toolbar' },
  h(W.Button, { variant: 'primary', icon: 'check', disabled: running || conflict || !canSave, title: conflict ? t('工程已更新，无法直接保存。', 'The project changed, so saving is blocked.') : saveHint,
    onClick: () => perform(async () => { await save(); await move(pending); }) }, t('保存后继续', 'Save and continue')),
  h(W.Button, { icon: 'close', disabled: running, onClick: () => perform(() => move(pending)) }, t('放弃修改并继续', 'Discard and continue')),
  h(W.Button, { variant: 'ghost', onClick: () => setPending(null) }, t('留在当前', 'Stay here')))) : null,
 (archiveTarget || (project && archiveReview)) ? h(W.Dialog,{className:'dmw media-dialog',title:t('归档此工程','Archive this project'),closeLabel:t('取消归档','Cancel archive'),busy:busy || activeJob,onClose:()=>{setArchiveReview(false);setArchiveTarget(null);}},h('p', null, t('归档后将从当前项目列表移走；工程、上传素材和已导出 MP4 全部保留，可随时恢复。未保存修改需先处理。', 'Archiving removes this project from the active list. The project, uploaded media and exported MP4s are preserved and can be restored. Save or discard pending edits first.')),
h('div', { className: 'w-toolbar' }, h(W.Button, { variant: 'primary', icon: 'folder', disabled: busy || dirty || activeJob, onClick: () => perform(() => archiveProject(archiveTarget || project)) }, t('确认归档', 'Confirm archive')), h(W.Button, { disabled: busy, onClick: () => {setArchiveReview(false);setArchiveTarget(null);} }, t('取消归档', 'Cancel archive')))) : null,
 trashTarget ? h(W.Dialog,{className:'dmw media-dialog',title:t('移入系统回收站','Move project to Recycle Bin'),closeLabel:t('取消','Cancel'),busy:busy || activeJob,onClose:()=>setTrashTarget(null)},
  h('p', null, h('strong', null, trashTarget.project.title)),
  h('p', { className: 'w-muted' }, t('将把该工程目录（含工程配置、已上传素材副本和已导出 MP4）移入系统回收站，可在系统回收站中还原；未保存修改需先处理。', 'Moves this project folder (settings, uploaded media copies and exported MP4s) to the system Recycle Bin / Trash so you can restore it later. Save or discard pending edits first.')),
  error ? h(W.Status, { tone: 'error' }, mediaError(error, lang === 'en')) : null,
  h('div', { className: 'w-toolbar' }, h(W.Button, { variant: 'danger', icon: 'trash', disabled: busy || dirty || activeJob, onClick: () => perform(() => trashProject(trashTarget)) }, t('确认移入回收站', 'Move to Recycle Bin')), h(W.Button, { disabled: busy, onClick: () => setTrashTarget(null) }, t('取消', 'Cancel')))) : null,
 clearArchivedDialog ? h(W.Dialog,{className:'dmw media-dialog',title:t('核对归档工程','Review archived projects'),closeLabel:t('取消','Cancel'),busy:busy || activeJob,onClose:()=>setClearArchivedDialog(false)},
  h('p', null, t('仅将下列 ' + clearArchivedDialog.length + ' 个工程连同素材和成品移入系统回收站。清单外的工程会保留。',
    'Only these ' + clearArchivedDialog.length + ' projects, their media and exports will move to the system Recycle Bin. Other projects will stay in the archive.')),
  h('ul', { className: 'media-export-checks', style: {maxHeight:'36vh', overflowY:'auto'} },
    clearArchivedDialog.map(item => h('li', { key: item.id }, item.title, ' · R', item.revision, ' · ', new Date(item.updated).toLocaleString(lang === 'en' ? 'en-US' : 'zh-CN'), ' · ', item.id.slice(0,8)))),
  error ? h(W.Status, { tone: 'error' }, mediaError(error, lang === 'en')) : null,
  h('div', { className: 'w-toolbar' }, h(W.Button, { variant: 'danger', icon: 'trash', disabled: busy || dirty || activeJob, onClick: () => perform(trashArchiveSelection) }, t('确认移入回收站（' + clearArchivedDialog.length + '）', 'Move to Recycle Bin (' + clearArchivedDialog.length + ')')), h(W.Button, { disabled: busy, onClick: () => setClearArchivedDialog(false) }, t('取消', 'Cancel')))) : null,
 corruptedDialog ? h(W.Dialog,{className:'dmw media-dialog',title:t('清理损坏工程目录','Clean up damaged project folders'),closeLabel:t('取消','Cancel'),busy:busy || activeJob,onClose:()=>setCorruptedDialog(false)},
  h('p', null, t(`共检测到 ${corruptedProjects.length || corruptedCount} 个损坏工程目录。移入系统回收站后黄色提醒将消除，且可在系统回收站中找回原始文件。`, `Found ${corruptedProjects.length || corruptedCount} damaged project folder(s). Moving them to the OS Recycle Bin clears the warning while keeping the original files recoverable.`)),
  corruptedProjects.length > 0 ? h('ul', { className: 'media-export-checks' }, corruptedProjects.map(item => h('li', { key: (item.archived ? 'a:' : 'p:') + item.id }, h('code', null, (item.archived ? 'archives/' : 'projects/') + item.id), ' — ', item.detail))) : null,
  error ? h(W.Status, { tone: 'error' }, mediaError(error, lang === 'en')) : null,
  h('div', { className: 'w-toolbar' }, h(W.Button, { variant: 'danger', icon: 'trash', disabled: busy || activeJob, onClick: () => perform(trashCorruptedFolders) }, t('全部移入系统回收站', 'Move all to Recycle Bin')), h(W.Button, { disabled: busy, onClick: () => setCorruptedDialog(false) }, t('取消', 'Cancel')))) : null),"dsh-hyperframes");
        }
        function apply(ctx) { let locale; try {
            locale = ctx.get?.('locale') || ctx.locale;
        }
        catch { } W.register(ctx,{id:'dsh-'+engine+'.workbench',label:()=>title,icon:engine==='hyperframes'?'layers':'play',component:Workbench,inject:()=>({locale}),order:engine==='hyperframes'?65:66});
ctx.slots.inject('settings.section', () => ctx.slots.register({ name: 'settings.section', id: 'dsh-hyperframes', order: engine === 'hyperframes' ? 62 : 63, label: () => title, inject: () => ({ locale }) }, Workbench)); }
        return { inject: ['slots', 'locale'], apply };
    } },{"name":"dsh-hyperframes","version":"0.1.0","hasWorkbench":true,"packageVersion":"0.15.6","label":"HyperFrames","labelEn":"HyperFrames","suiteComponent":true,"sectionIds":["dsh-hyperframes"],"iconData":"data:image/webp;base64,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"}));

})();

/* STARDUSTLC_UPDATE_CLIENT_BODY_END */
})();
