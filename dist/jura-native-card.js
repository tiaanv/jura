// Jura Native Graphical Card 2.1.12 — native ESPHome entities, no MQTT or external dependencies.
(() => {
  const GRAPHIC = "<svg viewBox=\"0 0 540 300\" role=\"img\" aria-labelledby=\"jura-title jura-desc\">\n    <title id=\"jura-title\">Jura E8 and Cool Control</title><desc id=\"jura-desc\">Outlined coffee machine with water tank, grounds tray, cup and connected milk cooler. Highlighted parts reflect live machine status and operation phase.</desc>\n    <defs><linearGradient id=\"jura-metal\" x1=\"0\" x2=\"1\"><stop stop-color=\"currentColor\" stop-opacity=\".04\"/><stop offset=\".5\" stop-color=\"currentColor\" stop-opacity=\".14\"/><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\".04\"/></linearGradient></defs>\n    <g class=\"shell\" stroke-width=\"2\" stroke-linejoin=\"round\">\n     <path d=\"M112 46 Q112 32 126 32 H306 Q320 32 320 46 V255 H112Z\" fill=\"url(#jura-metal)\"/>\n     <path d=\"M139 68 H294 V221 H139Z\" fill=\"none\" opacity=\".3\"/><path d=\"M112 62 H320 M135 62 V223 M299 62 V223\" fill=\"none\" opacity=\".45\"/>\n     <path d=\"M155 32 V23 H279 V32\" fill=\"none\" opacity=\".6\"/>\n     <path d=\"M155 23 L165 16 H269 L279 23\" fill=\"none\" opacity=\".35\"/>\n     <rect x=\"168\" y=\"76\" width=\"97\" height=\"49\" rx=\"5\" fill=\"var(--jura-screen)\"/>\n     <path d=\"M149 82 V88 M149 104 V110 M282 82 V88 M282 104 V110\" stroke-linecap=\"round\" opacity=\".7\"/>\n     <path d=\"M177 145 H252 V165 H177Z\" fill=\"url(#jura-metal)\"/>\n     <path d=\"M191 165 V177 H202 V165 M226 165 V177 H237 V165\" fill=\"var(--jura-surface)\"/>\n     <path d=\"M123 230 H309 V255 H123Z\" fill=\"var(--jura-surface)\"/>\n     <path d=\"M136 238 H297 M143 244 H290\" opacity=\".35\"/>\n     <path d=\"M125 256 V263 H145 V256 M287 256 V263 H307 V256\" fill=\"none\"/>\n    </g>\n    <g class=\"water-part\" stroke-width=\"2\"><path d=\"M113 72 H93 Q85 72 85 80 V218 H113Z\" fill=\"currentColor\" fill-opacity=\".05\"/><path d=\"M92 92 H106 M92 105 H106 M92 118 H106\" opacity=\".4\"/></g>\n    <g class=\"tray-part\" stroke-width=\"2\"><rect x=\"154\" y=\"249\" width=\"122\" height=\"7\" rx=\"2\" fill=\"currentColor\" fill-opacity=\".1\"/></g>\n    <g class=\"coffee-part\" stroke-width=\"2\" fill=\"none\"><path d=\"M185 191 H242 L237 221 Q214 231 190 221Z\"/><path d=\"M242 196 H248 Q260 207 239 214\"/><path d=\"M183 229 H244\" stroke-linecap=\"round\" opacity=\".4\"/></g>\n    <g class=\"streams\" stroke-width=\"2.5\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M197 178 V203 M232 178 V203\"/></g>\n    <g class=\"shell cooler\" stroke-width=\"2\" fill=\"none\"><title id=\"jura-cooler-title\">Cool Control</title><path d=\"M320 118 C347 118 338 168 364 169\" opacity=\".4\"/><rect x=\"362\" y=\"149\" width=\"96\" height=\"104\" rx=\"17\" fill=\"url(#jura-metal)\"/><path d=\"M366 151 Q410 138 453 151 M374 253 V260 H446 V253\"/><path d=\"M383 143 V137 H438 V143\"/><circle cx=\"408\" cy=\"168\" r=\"3\" fill=\"var(--jura-accent)\" stroke=\"none\"/></g>\n    <circle class=\"milk-flow cooler\" r=\"2.7\" fill=\"currentColor\" stroke=\"none\" aria-hidden=\"true\"><animateMotion dur=\"2.4s\" repeatCount=\"indefinite\" calcMode=\"paced\" path=\"M364 169 C338 168 347 118 320 118\"/></circle><g class=\"milk-part\"><rect x=\"382\" y=\"188\" width=\"53\" height=\"43\" rx=\"6\" fill=\"currentColor\" opacity=\".10\"/><rect id=\"jura-milk-fill\" x=\"382\" y=\"204\" width=\"53\" height=\"27\" rx=\"4\" fill=\"currentColor\" opacity=\".35\"/><path d=\"M383 187 H434\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".3\"/></g>\n    <g class=\"screen-brand\" role=\"img\" aria-label=\"jura\"><title>jura</title><g transform=\"translate(192 36)\" fill=\"none\" stroke=\"var(--text)\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 8 L4 19 Q2 24 0 21 Q-1 19 2 18 L11 13 M13 9 L10 16 Q9 20 13 17 L19 9 M19 9 L17 16 Q16 20 21 15 M21 15 L25 9 L23 15 Q28 6 31 9 Q33 11 29 12 M29 12 Q27 16 30 17 L34 14 M34 14 Q39 6 43 9 Q46 11 40 16 Q34 21 35 15 Q36 10 43 9 M44 9 L41 16 Q41 20 47 15\"/><circle cx=\"9.5\" cy=\"4\" r=\"1\" fill=\"var(--text)\" stroke=\"none\"/></g></g><text id=\"jura-screen-status\" class=\"screen-state\" x=\"216.5\" y=\"104\" text-anchor=\"middle\">Ready</text>\n    <g id=\"jura-cooler-warning\" class=\"cooler\" display=\"none\" aria-hidden=\"true\"><circle cx=\"450\" cy=\"151\" r=\"11\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M450 145 V152 M450 156 V157\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/></g>\n   </svg>";
  const STYLES = ":host{display:block;container-type:inline-size}*{box-sizing:border-box}\n.jura-card{--surface:var(--ha-card-background,var(--card-background-color,#1c1c1e));--text:var(--primary-text-color,#e3e5e7);--muted:var(--secondary-text-color,#a3a6aa);--line:var(--divider-color,#35373a);--secondary:var(--secondary-background-color,#252527);--blue:var(--info-color,#4aa9e7);--warn:var(--warning-color,#eeb05b);--danger:var(--error-color,#e57878);--accent:var(--blue);--frame:color-mix(in srgb,var(--text) 40%,var(--surface));--jura-screen:var(--secondary);--jura-surface:var(--surface);--jura-accent:var(--accent);background:var(--surface);color:var(--text);padding:18px 18px 8px;border-radius:var(--ha-card-border-radius,14px);font:14px/1.45 var(--primary-font-family,Roboto,Arial,sans-serif);overflow:hidden}\n.jura-card[data-mode=blocked]{--accent:var(--danger)}.jura-card[data-mode=heating]{--accent:var(--warn)}.jura-card[data-mode=offline],.jura-card[data-mode=connecting],.jura-card[data-mode=unknown]{--accent:var(--muted)}\nbutton,input,select{font:inherit}button{cursor:pointer}button:disabled{cursor:default;opacity:.45}button:focus-visible,select:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid var(--blue);outline-offset:3px;border-radius:5px}[hidden]{display:none!important}strong{font-weight:500}header{display:flex;justify-content:space-between;align-items:center;gap:8px}header strong{font-size:16px}.subtitle{display:block;font-size:11px;color:var(--muted);margin-top:2px}.status{display:flex;align-items:center;gap:6px;padding:4px 9px;border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 9%,var(--surface));color:var(--accent);border-radius:20px;font-size:11px;white-space:nowrap}.dot{width:6px;height:6px;background:currentColor;border-radius:50%}.status-detail{font-size:12px;color:var(--muted);margin-top:10px;min-height:17px}.alert-banner{font-size:12px;padding:9px 11px;margin-top:10px;border-radius:8px;color:var(--warn);background:color-mix(in srgb,var(--warn) 10%,var(--surface));overflow-wrap:anywhere}\n.machine-stage{max-width:440px;margin:0 auto}.machine-stage>svg{width:100%;display:block;color:var(--frame)}.shell{stroke:var(--frame)}.water-part,.tray-part{stroke:var(--frame);color:var(--frame)}.coffee-part{stroke:var(--frame)}.milk-part{color:var(--blue)}.screen-brand{fill:var(--text);font:500 11px Arial;letter-spacing:2px}.screen-state{fill:var(--accent);font:10px Arial}.graphic-label{fill:var(--muted);font:11px Arial;letter-spacing:1px}.streams{stroke:var(--accent);opacity:0}.shell.cooler circle{fill:var(--blue)}\n.tank-alert .water-part,.tray-alert .tray-part{stroke:var(--warn);color:var(--warn)}.beans-alert .shell>path:nth-child(4){stroke:var(--warn)}[data-mode=offline] .shell:not(.cooler),[data-mode=offline] .water-part,[data-mode=offline] .coffee-part,[data-mode=offline] .tray-part{opacity:.3}\n[data-phase=grinding] .shell>path:nth-child(4),[data-phase=grinding] .shell>path:nth-child(5){stroke:var(--accent);filter:drop-shadow(0 0 3px var(--accent));animation:jura-grind .22s linear infinite alternate}\n[data-phase=coffee] .streams,[data-phase=water] .streams,[data-phase=milk] .streams,[data-phase=foam] .streams,[data-phase=rinse] .streams{opacity:1;stroke-dasharray:4 5;animation:jura-flow .8s linear infinite}[data-phase=milk] .streams,[data-phase=foam] .streams{stroke:var(--text)}\n[data-phase=coffee] .coffee-part,[data-phase=water] .coffee-part,[data-phase=milk] .coffee-part,[data-phase=foam] .coffee-part{stroke:var(--accent);filter:drop-shadow(0 0 3px color-mix(in srgb,var(--accent) 40%,transparent))}[data-phase=milk] .cooler path:first-child,[data-phase=foam] .cooler path:first-child{stroke:var(--text);opacity:.35}[data-phase=heating] .shell:not(.cooler)>rect{stroke:var(--warn);animation:jura-glow 1.5s ease-in-out infinite alternate}[data-phase=finished] .coffee-part{stroke:var(--success-color,#65b98b)}\n@keyframes jura-flow{to{stroke-dashoffset:-18}}@keyframes jura-grind{to{transform:translateY(.6px)}}@keyframes jura-glow{to{filter:drop-shadow(0 0 4px var(--warn))}}\n.operation{padding:12px;margin:0 0 10px;border-radius:9px;background:var(--secondary)}.operation-heading,.phase-row{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.operation-heading strong{font-size:14px}.operation-heading>span{font:12px ui-monospace,Consolas,monospace;color:var(--accent)}.phase-row{font-size:12px;color:var(--muted);margin:5px 0 8px;flex-wrap:wrap}.progress-track,.meter-track{height:4px;border-radius:4px;background:color-mix(in srgb,var(--text) 8%,transparent);overflow:hidden}.progress-track>div,.meter-track>div{height:100%;background:var(--accent);border-radius:inherit;transition:width .25s linear}\n.readings{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;padding:8px 0 16px;border-bottom:1px solid var(--line)}.reading{padding:0;border:0;background:none;color:var(--text);display:flex;align-items:center;flex-direction:column;gap:5px;min-width:0;min-height:64px}.reading ha-icon{--mdc-icon-size:17px;color:var(--muted)}.reading strong{font-size:11px;font-variant-numeric:tabular-nums;text-align:center;overflow-wrap:anywhere}.reading>span{font-size:11px;color:var(--muted)}.reading.alert strong,.reading.alert ha-icon{color:var(--warn)}.readings:not(:has([data-reading=milk_level])){grid-template-columns:repeat(4,minmax(0,1fr))}\n.drink-section{padding:15px 0 12px}.section-label{display:flex;justify-content:space-between;gap:8px;font-size:11px;letter-spacing:.06em;color:var(--muted);margin-bottom:12px}.section-label>span{letter-spacing:0}.drink-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.drink-tile{background:var(--secondary);border:1px solid transparent;border-radius:10px;color:var(--text);padding:5px 4px 8px;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;transition:background .15s,border-color .15s}.drink-tile:hover:not(:disabled){background:color-mix(in srgb,var(--blue) 9%,var(--secondary))}.drink-tile[aria-pressed=true]{border-color:color-mix(in srgb,var(--blue) 70%,transparent);background:color-mix(in srgb,var(--blue) 10%,var(--surface))}.drink-tile>span{font-size:12px;text-align:center}.drink-tile small{font-size:10px;color:var(--muted);font-variant-numeric:tabular-nums}.drink-art{width:69px;height:50px;color:var(--frame)}.cup-body{stroke:currentColor;stroke-width:1.7;fill:none}.cup-handle,.saucer{stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round}.saucer{opacity:.5}.drink-coffee{fill:var(--warn);opacity:.4}.drink-milk{fill:var(--text);opacity:.35}.drink-foam{fill:var(--text);opacity:.6}.drink-water{fill:var(--blue);opacity:.45}.drink-tile[aria-pressed=true] .drink-art{color:var(--blue)}\ndetails{border-top:1px solid var(--line)}summary{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;padding:12px 0;color:var(--muted);font-size:12px}summary::-webkit-details-marker{display:none}summary>span:first-child{display:flex;align-items:center;gap:7px}summary ha-icon{--mdc-icon-size:15px}summary:after{content:'\u203a';margin-left:auto;transform:rotate(90deg);font-size:15px}details[open]>summary:after{transform:rotate(-90deg)}#more-drinks{border:0;margin-top:5px}#more-drinks>summary{padding:8px 0 2px}#more-drinks[open]>summary{padding-bottom:10px}#more-count{font-size:11px}\n.recipe{background:var(--secondary);border-radius:10px;padding:13px;margin-bottom:14px}.recipe-heading{display:flex;justify-content:space-between;align-items:center;gap:8px}.recipe-heading strong{font-size:14px}.source-chip{font-size:10px;white-space:nowrap;color:var(--muted)}.source-chip[data-fallback=true]{color:var(--warn)}#recipe-summary{font-size:12px;margin-top:8px}#recipe-message{font-size:11px;color:var(--muted);margin:5px 0 8px;overflow-wrap:anywhere}.recipe details{border-color:color-mix(in srgb,var(--text) 10%,transparent)}.recipe details summary{padding:9px 0}.recipe-controls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:7px 0 9px}.recipe-controls label{font-size:12px;display:flex;flex-direction:column;gap:5px;min-width:0}.recipe-controls .unit{display:inline;color:var(--muted)}input,select{width:100%;padding:7px 8px;min-height:36px;border:1px solid var(--line);border-radius:6px;background:var(--surface);color:var(--text);min-width:0}.bounds{font-size:10px;color:var(--muted)}.brew-button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:11px;border:1px solid color-mix(in srgb,var(--blue) 50%,transparent);border-radius:8px;background:color-mix(in srgb,var(--blue) 18%,var(--surface));color:var(--text);font-size:14px;margin-top:8px}.brew-button:hover:not(:disabled){background:color-mix(in srgb,var(--blue) 28%,var(--surface))}.brew-button ha-icon{--mdc-icon-size:19px}.brew-reason{font-size:11px;color:var(--muted);text-align:center;margin-top:5px}.brew-reason:empty{display:none}.text-button{color:var(--blue);padding:8px 0;background:none;border:0;font-size:12px}.command{font-size:12px;color:var(--muted);margin-top:9px;overflow-wrap:anywhere}.error{font-size:12px;color:var(--danger);margin-top:8px;overflow-wrap:anywhere}\n.maintenance-meters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:3px 0 12px}.maintenance-meter{display:flex;flex-direction:column;gap:7px;align-items:flex-start;color:var(--text);background:none;border:0;padding:0}.maintenance-meter>span{font-size:11px;color:var(--muted)}.maintenance-meter strong{font:13px ui-monospace,Consolas,monospace}.meter-track{width:100%;height:3px}.detail-rows{padding-bottom:10px}.detail-row{width:100%;display:flex;justify-content:space-between;gap:12px;padding:5px 0;border:0;background:none;color:var(--muted);font-size:12px;text-align:left}.detail-row strong{color:var(--text);font-family:ui-monospace,Consolas,monospace}.diagnostic-row{display:block;width:100%;padding:6px 0;border:0;background:none;color:var(--muted);text-align:left;overflow-wrap:anywhere;font-size:11px}.diagnostic-row>span{display:block;text-transform:capitalize}.diagnostic-row code{color:var(--text);white-space:pre-wrap;overflow-wrap:anywhere;font-size:11px}.diagnostic-note{font-size:11px;color:var(--muted);padding:10px 0}\n@container(max-width:380px){.jura-card{padding:14px 12px 6px}.status{font-size:10px;padding:4px 7px}.reading strong{font-size:10px}.drink-art{width:61px;height:45px}.drink-tile>span{font-size:11px}.source-chip{white-space:normal;text-align:right}.recipe-heading{align-items:baseline}.operation-heading{flex-wrap:wrap}.readings{gap:4px}.recipe-controls{gap:10px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}\n\n.milk-flow{display:none;color:var(--text)}[data-phase=milk] .milk-flow,[data-phase=foam] .milk-flow{display:block}\n@media(prefers-reduced-motion:reduce){.milk-flow{display:none!important}}\n\n.drink-tile.hold-enabled{position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:pan-y}.drink-tile.hold-enabled:after{content:\"\";position:absolute;top:0;left:0;height:5px;width:0;background:var(--blue);pointer-events:none}.drink-tile.holding:after{animation:jura-hold var(--jura-hold-duration,1s) linear forwards}@keyframes jura-hold{from{width:0}to{width:100%}}\n\n.jura-card[data-milk-state=empty],.jura-card[data-milk-state=no-signal]{--milk-alert:var(--warn)}.jura-card[data-milk-state=fault]{--milk-alert:var(--danger)}\n.jura-card:not([data-milk-state=ok]) .shell.cooler{stroke:var(--milk-alert)}.jura-card:not([data-milk-state=ok]) .shell.cooler circle{fill:var(--milk-alert)}.jura-card:not([data-milk-state=ok]) .milk-part{color:var(--milk-alert)}#jura-cooler-warning{color:var(--milk-alert)}.jura-card:not([data-milk-state=ok]) [data-reading=milk_level]{color:var(--milk-alert)}.jura-card:not([data-milk-state=ok]) [data-reading=milk_level] ha-icon{color:var(--milk-alert)}.jura-card[data-milk-state=no-signal] .shell.cooler>rect{stroke-dasharray:5 4}\n\n.cooler-override{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px;margin:12px 0 0;border:1px solid color-mix(in srgb,var(--warn) 35%,transparent);border-radius:9px;background:color-mix(in srgb,var(--warn) 6%,var(--surface))}.cooler-override strong{font-size:12px}.cooler-override p{font-size:11px;color:var(--muted);margin:4px 0 0}.cooler-override.enabled strong{color:var(--warn)}#cooler-override-toggle{flex-shrink:0;width:38px;height:22px;border:1px solid var(--muted);border-radius:15px;padding:2px;background:var(--secondary)}#cooler-override-toggle span{display:block;width:16px;height:16px;border-radius:50%;background:var(--muted)}#cooler-override-toggle[aria-checked=true]{background:var(--warn);border-color:var(--warn)}#cooler-override-toggle[aria-checked=true] span{transform:translateX(14px);background:var(--surface)}\n\n.section-disclosure>summary.section-label{padding:0;margin:0;letter-spacing:.06em;font-size:11px}.section-disclosure[open]>summary.section-label{margin-bottom:12px}.section-disclosure>summary.section-label>span{font-size:11px;letter-spacing:0}.drink-section.section-disclosure{border-top:0}.recipe.section-disclosure>summary.section-label{padding:0}\n\n#more-drinks.more-drinks-section{margin:0;padding:0 0 12px}#more-drinks.more-drinks-section>summary{padding:8px 0}#more-drinks.more-drinks-section[open]>summary{padding-bottom:10px}\n\n.screen-state{fill:var(--accent);font-family:Arial,sans-serif;font-size:10px}\n\n\n.screen-brand{fill:var(--text);stroke:none}\n.drink-tile[aria-invalid=true]{border-color:var(--warn)}.drink-tile [data-recipe-validation]{color:var(--warn);white-space:normal;overflow-wrap:anywhere}\n.jura-card[data-motion=paused] .machine-stage *{animation-play-state:paused!important}.jura-card[data-motion=paused] .machine-stage .shell>path,.jura-card[data-motion=paused] .machine-stage .coffee-part,.jura-card[data-motion=paused] .machine-stage .shell>rect{filter:none!important}\n#machine{border:0;margin:0;padding:0}#machine>summary{padding:0;align-items:flex-start;color:var(--text)}#machine>summary:after{margin-top:2px;flex-shrink:0;color:var(--muted)}.machine-heading{flex:1;min-width:0}.machine-content{padding-top:0}\n";
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const known = value => value !== null && value !== undefined && !['','unknown','unavailable','not available'].includes(String(value).trim().toLowerCase());
  const numeric = value => known(value) && Number.isFinite(Number(value)) && Number(value) >= 0 ? Number(value) : null;
  const percentage = value => {
    if(!['number','string'].includes(typeof value)||String(value).trim()==='')return null;
    const n=Number(value);return Number.isFinite(n)&&n>=0&&n<=100?n:null;
  };
  const terminalUncertain = value => /uncertain|unconfirmed|no start confirmation|connection lost/i.test(value || '');
  const pendingCommand = value => /^(queued|reading saved|sent[; ]|awaiting start|accepted[; ]|machine active|started$)/i.test(value || '');
  const pretty = name => String(name || '').replace(/^1\s+/, '').replace(/^Hotwater Portion\(normal\)$/i,'Hot water').replace(/^Milk Portion$/i,'Milk').replace(/^2 Espressi$/,'Double espresso').replace(/^2 Ristretti$/,'Double ristretto').replace(/^2 Coffee$/,'Double coffee');
  // Exact machine labels, including Info variants, share the same display wording.
  // Keep unknown text intact and do not alter the machine's readiness decisions.
  const ALERT_MESSAGES = {
  "insert tray": "Insert the Drip Tray",
  "fill water": "Fill the Water Tank",
  "empty grounds": "Empty the Coffee Grounds Container",
  "empty tray": "Empty the Drip Tray",
  "insert coffee bin": "Insert the Coffee Grounds Container",
  "outlet missing": "Refit the Coffee Spout",
  "rear cover missing": "Refit the Rear Cover",
  "milk alert": "Milk System Alert — Check the machine display",
  "fill system": "Water System Needs Attention — Check the machine display",
  "system filling": "Filling the Water System",
  "no beans": "Fill the Bean Container",
  "welcome": "Starting Up",
  "heating up": "Heating Up",
  "coffee ready": "Ready",
  "no milk (milk sensor)": "Milk Container Empty",
  "error milk (milk sensor)": "Milk Cooler Error — Check the Milk Cooler",
  "no signal (milk sensor)": "Milk Cooler Not Responding — Check Its Connection",
  "please wait": "Please Wait",
  "coffee rinsing": "Rinsing the Coffee System",
  "ventilation closed": "Ventilation Alert — Check the machine display",
  "close powder cover": "Close the Ground Coffee Cover",
  "fill powder": "Add Ground Coffee",
  "system emptying": "Emptying the Water System",
  "not enough powder": "Not Enough Ground Coffee",
  "remove water tank": "Remove the Water Tank",
  "press rinse": "Start the Rinse Cycle",
  "goodbye": "Switching Off",
  "periphery alert": "Accessory Alert — Check the machine display",
  "powder product": "Ground Coffee Mode",
  "program-mode status": "Machine Settings Open",
  "error status": "Machine Error — Check the machine display",
  "enjoy product": "Your Drink Is Ready",
  "filter alert": "Change the Water Filter",
  "decalc alert": "Descale the Machine",
  "cleaning alert": "Clean the Machine",
  "cappu rinse alert": "Rinse the Milk System",
  "energy safe": "Energy Saving Mode",
  "active rf filter": "Water Filter Detected",
  "remotescreen": "Remote Screen Active — Check the machine display",
  "lockedkeys": "Machine Controls Locked",
  "close tab": "Machine Needs Attention — Check the machine display",
  "cappu clean alert": "Clean the Milk System",
  "info - cappu clean alert": "Clean the Milk System",
  "info - coffee clean alert": "Clean the Machine",
  "info - decalc alert": "Descale the Machine",
  "info - filter used up alert": "Change the Water Filter",
  "steam ready": "Steam Ready",
  "switchoff delay active": "Preparing to Switch Off",
  "coffee rinse": "Rinse the Coffee System",
  "coffee rinse alert": "Rinse the Coffee System",
  "filter change alert": "Change the Water Filter",
  "cappu rinse": "Rinse the Milk System",
  "cappu clean": "Clean the Milk System"
};
  const friendlyAlert = value => String(value || '').split(/([,;]\s*)/).map(part => ALERT_MESSAGES[part.trim().toLowerCase().replace(/_/g,' ')] || part).join('');
  function friendlyStage(phase, product, heatingForMilk=false) {
    const name=known(product)?pretty(product):'', milkDrink=/flat white|cappuccino|latte|milk portion/i.test(product || '');
    // Unknown TV stage codes describe no verified substage. Use the known
    // operation context for presentation; retain the original in Diagnostics.
    if(/^(?:state\s+)?0x[0-9a-f]+$/i.test(String(phase || '').trim())) {
      if(/milk.*rins/i.test(product || ''))return 'Rinsing the Milk System';
      if(/coffee.*rins/i.test(product || ''))return 'Rinsing the Coffee System';
      if(/milk.*clean/i.test(product || ''))return 'Cleaning the Milk System';
      if(/descal/i.test(product || ''))return 'Descaling the Machine';
      if(/clean/i.test(product || ''))return 'Cleaning the Machine';
      if(/filter change/i.test(product || ''))return 'Changing the Water Filter';
      return 'Machine Operation in Progress';
    }
    switch(String(phase || '').toLowerCase()) {
      case 'grinding': case 'grinding (milk drink)': return 'Grinding the Coffee';
      case 'dispensing water (milk drink)': return 'Brewing the Coffee';
      case 'dispensing coffee': return /espresso|espressi|ristrett/i.test(product || '')?'Brewing the Espresso':'Brewing the Coffee';
      case 'heating': case 'heating up': return milkDrink&&heatingForMilk?'Heating for Milk':'Heating Up';
      case 'dispensing milk': return 'Adding Milk';
      case 'dispensing milk foam': return 'Adding Milk Foam';
      case 'milk pause': return 'Letting the Milk Settle';
      case 'dispensing water': return 'Pouring Hot Water';
      case 'finished': return /rins|clean|descal|filter change/i.test(product || '')?'Cycle Complete':name?'Your '+name+' Is Ready':'Your Drink Is Ready';
      case 'rinsing': return /milk/i.test(product || '')?'Rinsing the Milk System':/coffee/i.test(product || '')?'Rinsing the Coffee System':'Rinsing';
      case 'cleaning': return /milk/i.test(product || '')?'Cleaning the Milk System':'Cleaning the Machine';
      case 'descaling': return 'Descaling the Machine';
      case 'started': return 'Preparing Your Drink';
      default: return friendlyAlert(phase);
    }
  }
  const drinkKind = name => /hotwater|hot water/i.test(name) ? 'water' : /latte/i.test(name) ? 'latte' : /cappuccino/i.test(name) ? 'cappuccino' : /flat white/i.test(name) ? 'flat' : /milk/i.test(name) ? 'milk' : /ristrett/i.test(name) ? 'ristretto' : /espresso|espressi/i.test(name) ? 'espresso' : 'coffee';
  // Cup artwork is local vector geometry, scaled by drink type; it is not a volume meter.
  function cup(name) {
    const kind=drinkKind(name),glass=['latte','milk','water'].includes(kind),double=/^2\s/.test(name);
    const shape=glass?'M26 8 H61 L57 48 Q44 53 30 48Z':kind==='espresso'||kind==='ristretto'?'M24 22 H63 L59 45 Q43 52 28 45Z':'M20 15 H66 L61 46 Q43 54 25 46Z';
    const layer=kind==='latte'?'<path d="M29 20 H59 L57 34 H30Z" class="drink-milk"/><path d="M30 34 H57 L56 45 H31Z" class="drink-coffee"/><path d="M28 13 H60 L59 20 H29Z" class="drink-foam"/>':kind==='flat'||kind==='cappuccino'?'<path d="M24 29 H62 L59 44 Q43 49 28 44Z" class="drink-coffee"/><path d="M23 21 H63 L62 29 H24Z" class="drink-foam"/>':kind==='milk'?'<path d="M29 18 H59 L56 45 H31Z" class="drink-milk"/>':kind==='water'?'<path d="M29 23 H59 L56 45 H31Z" class="drink-water"/>':`<path d="${kind==='espresso'||kind==='ristretto'?'M28 31 H59 L57 43 Q43 48 30 43Z':'M24 26 H62 L59 44 Q43 49 28 44Z'}" class="drink-coffee"/>`;
    return `<svg class="drink-art" viewBox="0 0 88 62" aria-hidden="true"><g${double?' transform="translate(-5 0)"':''}><path d="${shape}" class="cup-body"/>${layer}${glass?'':'<path d="M65 24 H69 C81 24 78 41 63 40" class="cup-handle"/>'}<path d="M18 55 H69" class="saucer"/></g>${double?'<path d="M71 13 H80 L78 26 H72Z" class="cup-handle"/><path d="M68 30 H83" class="saucer"/>':''}</svg>`;
  }
  const numberControls = [
    ['water','water_amount','water','Water','ml'],['milk','milk_amount','milk','Milk','s'],
    ['foam','milk_foam_amount','milk_foam','Milk foam','s'],['bypass','bypass_amount','bypass','Bypass water','ml'],['pause','milk_pause','milk_pause','Milk pause','s']
  ];
  const choiceControls=[['strength','coffee_strength','current_strength_choices','Strength'],['temperature','temperature','current_temperature_choices','Temperature'],['grinder','grinder_ratio','current_grinder_choices','Grinder ratio']];
  const maintenance=[['cleaning','Cleaning'],['filterchange','Filter'],['decalc','Descaling'],['cappurinse','Milk rinses'],['coffeerinse','Coffee rinses'],['cappuclean','Milk cleaning']];
  const recipeKeys={strength:'strength',water_ml:'water',milk_seconds:'milk',foam_seconds:'foam',temperature:'temperature',bypass_ml:'bypass',pause_seconds:'pause'};
  const recipeRenderKeys=['connected','status','brew_active','alerts_stale','active_alerts','command_result','requested_product','drink','catalogue','coolcontrol_override','recipe_loading','recipe_modified','recipe_source','recipe_status',...numberControls.flatMap(([key])=>[key,key+'_min',key+'_max',key+'_step']),...choiceControls.flatMap(([key,,choices])=>[key,choices])];
  class JuraNativeCard extends HTMLElement {
    constructor(){ super();this.attachShadow({mode:'open'});this._timers=new Set();this._edits=new Map();this._selection=null;this._brewLock=false;this._writeError=''; }
    setConfig(config){
      const defaults={machine:'expanded',my_recipes:'expanded',choose_a_drink:'expanded',more_drinks:'collapsed',brew:'expanded',maintenance:'collapsed',diagnostics:'collapsed'};
      if(config.sections!==undefined&&(!config.sections||typeof config.sections!=='object'||Array.isArray(config.sections)))throw new Error('sections must be a mapping');
      for(const [key,value]of Object.entries(config.sections||{}))if(!(key in defaults)||!['expanded','collapsed','hidden'].includes(value))throw new Error('Invalid section setting: '+key+' (use expanded, collapsed or hidden)');
      this._sections={...defaults,...config.sections};

      if(config.hold_to_brew!==undefined&&typeof config.hold_to_brew!=='boolean')throw new Error('hold_to_brew must be true or false');
      if(config.hold_to_brew_seconds!==undefined&&(typeof config.hold_to_brew_seconds!=='number'||!Number.isFinite(config.hold_to_brew_seconds)||config.hold_to_brew_seconds<=0||config.hold_to_brew_seconds>60))throw new Error('hold_to_brew_seconds must be a number greater than 0 and at most 60');
      this._holdSeconds=config.hold_to_brew_seconds??1;
      if(config.animations!==undefined&&typeof config.animations!=='boolean')throw new Error('animations must be true or false');
      this._cancelHold?.();this._holdBrewPending=false;this._holdJob=null;this._heldClicks=new WeakSet();
      if(config.recipes!==undefined&&!Array.isArray(config.recipes))throw new Error('recipes must be a list');
      this._recipes=(config.recipes||[]).map((recipe,index)=>{
        if(!recipe||typeof recipe.name!=='string'||!recipe.name.trim()||typeof recipe.base_drink!=='string'||!recipe.base_drink.trim())throw new Error(`Recipe ${index+1} needs a name and base_drink`);
        const overrides=recipe.overrides??{};
        if(typeof overrides!=='object'||Array.isArray(overrides))throw new Error(`Recipe ${recipe.name}: overrides must be a mapping`);
        for(const [key,value]of Object.entries(overrides)){
          if(!Object.hasOwn(recipeKeys,key))throw new Error(`Recipe ${recipe.name}: unsupported override ${key}`);
          if(['strength','temperature'].includes(key)){if(!['string','number'].includes(typeof value)||String(value).trim()==='')throw new Error(`Recipe ${recipe.name}: invalid ${key}`);}
          else if(typeof value!=='number'||!Number.isInteger(value)||value<0)throw new Error(`Recipe ${recipe.name}: ${key} must be a nonnegative integer`);
        }
        return {name:recipe.name.trim(),base_drink:recipe.base_drink.trim(),overrides:{...overrides}};
      });
      this._recipeRun=null;this._customRecipe=null;this._recipeError='';this._capabilityCache=null;
      this._config={entity_prefix:'jura_e8',name:'Jura E8',...config};
      const p=this._config.entity_prefix,sensor=suffix=>`sensor.${p}_${suffix}`,binary=suffix=>`binary_sensor.${p}_${suffix}`;
      const textKeys=['recipe_capabilities','status','status_detail','active_alerts','current_product','progress_state','stage_unit','command_result','requested_product','recipe_source','recipe_status','saved_recipe_raw','command_recipe_source','command_recipe_status','command_recipe_raw','session','profile','tf_raw','tv_raw','progress','stage_progress','stage_current','stage_target','product_code','stage_code','total_products','uart_timeouts','uart_framing_errors'];
      this._entities=Object.fromEntries(textKeys.map(k=>[k,sensor(`jura_${k}`)]));
      for(const k of ['connected','brew_active','alerts_stale','recipe_loading','recipe_modified'])this._entities[k]=binary(`jura_${k}`);
      for(const k of ['tray_status','water_tank_status','grounds_level','changed_counters'])this._entities[k]=sensor(k);
      for(const k of ['empty_grounds','insert_coffee_bin','no_beans','fill_water','insert_tray','empty_tray'])this._entities[k]=binary(k);
      this._entities.drink=`select.${p}_jura_drink`;
      for(const [key,field,choices] of choiceControls){this._entities[key]=`select.${p}_jura_${field}`;this._entities[choices]=sensor(`jura_${choices}`);}
      for(const [key,field,bounds] of numberControls){this._entities[key]=`number.${p}_jura_${field}`;for(const limit of ['min','max','step'])this._entities[`${key}_${limit}`]=sensor(`jura_${bounds}_${limit}`);}
      for(const key of ['brew','reset_recipe','refresh'])this._entities[key]=`button.${p}_jura_${key}`;
      this._entities.detected_model=sensor('detected_jura_model');
      for(const [key]of maintenance){this._entities[`${key}_count`]=sensor(`${key}_count`);this._entities[`${key}_maintenance`]=sensor(`${key}_maintenance`);}
      this._cooler=config.coolcontrol!==false;
      if(this._cooler){this._entities.milk_level=config.coolcontrol?.level||'sensor.jura_coolcontrol_jura_coolcontrol_level';this._entities.milk_temperature=config.coolcontrol?.temperature||'sensor.jura_coolcontrol_jura_coolcontrol_temperature';}
      this._entities.coolcontrol_override=`switch.${p}_jura_cool_control_override`;
      Object.assign(this._entities,config.entities||{});
      this._signature=null;this._tileSignature=null;this._watchSnapshot=new Map();this._counterEntities=new Map();this._discoveryAt=0;this._discoveryOptions=null;this._groupReady=new Set();this._screenValue=null;this._catalogueRevision=0;this._catalogueMemo=null;this._validationCache=new WeakMap();this._build();this._update();
    }
    set hass(hass){this._hass=hass;this._update();}
    getCardSize(){return 15;}
    getGridOptions(){return {columns:12,min_columns:6};}
    static getStubConfig(){return {name:'Jura E8',entity_prefix:'jura_e8'};}
    disconnectedCallback(){this._cancelHold();this._holdJob=null;this._holdBrewPending=false;for(const id of this._timers)clearTimeout(id);this._timers.clear();this._visibilityObserver?.disconnect();this._visibilityObserver=null;if(this._visibilityHandler)document.removeEventListener('visibilitychange',this._visibilityHandler);this._visibilityHandler=null;}
    connectedCallback(){this._startVisibility();this._update();}
    _startVisibility(){
      if(!this._visibilityHandler){this._visibilityHandler=()=>this._motion();document.addEventListener('visibilitychange',this._visibilityHandler);}
      if(!this._visibilityObserver&&typeof IntersectionObserver!=='undefined'){this._visibilityObserver=new IntersectionObserver(entries=>{this._onScreen=entries[0]?.isIntersecting!==false;this._motion();if(this._onScreen&&this._pendingScreenValue!==undefined)this._screenText(this._pendingScreenValue);});this._visibilityObserver.observe(this);}
      this._motion();
    }
    _motion(){if(this._card){const machine=this._root.querySelector('#machine'),mode=this._config.animations===false||document.hidden||this._onScreen===false||machine&&(!machine.open||machine.hidden)?'paused':'running';if(this._card.dataset.motion!==mode)this._card.dataset.motion=mode;}}
    _later(fn,delay){const id=setTimeout(()=>{this._timers.delete(id);fn();},delay);this._timers.add(id);return id;}
    _entity(key){return this._hass?.states?.[this._entities[key]];}
    _state(key){return this._entity(key)?.state;}
    _stamp(key){const e=this._entity(key);return e?`${e.state}|${e.last_updated||e.last_changed||''}`:'';}
    _format(value,digits=0){const n=numeric(value);return n===null?'—':n.toLocaleString(this._hass?.locale?.language||undefined,{maximumFractionDigits:digits,minimumFractionDigits:digits});}
    _text(key,fallback='—'){return known(this._state(key))?this._state(key):fallback;}
    _info(key){const entityId=this._entities[key];if(this._hass?.states?.[entityId])this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId},bubbles:true,composed:true}));}
    _build(){
      this.shadowRoot.innerHTML=`<style>${STYLES}</style><ha-card class="jura-card">
       <details id="machine" aria-label="Machine status"><summary aria-label="Machine status and display"><div class="machine-heading">
       <header><div><strong>${escapeHTML(this._config.name)}</strong><span class="subtitle">Coffee station</span></div><span class="status"><span class="dot"></span><span id="status">Connecting</span></span></header>
       <div id="detail" class="status-detail" role="status"></div><div id="alerts" class="alert-banner" hidden></div>
       </div></summary><div class="machine-content">
       <div class="machine-stage">${GRAPHIC}</div>
       <section id="operation" class="operation" hidden aria-label="Observed machine operation"><div class="operation-heading"><strong id="actual-product"></strong><span id="overall"></span></div><div class="phase-row"><span id="phase"></span><span id="stage"></span></div><div id="progress-track" class="progress-track" role="progressbar" aria-label="Overall drink progress" aria-valuemin="0" aria-valuemax="100"><div id="progress-fill"></div></div></section>
       <div class="readings">${this._reading('water_tank_status','water-check','Water')}${this._reading('tray_status','tray','Tray')}${this._reading('empty_grounds','hockey-puck','Grounds')}${this._reading('no_beans','seed-outline','Beans')}${this._cooler?this._reading('milk_level','water-percent','Milk'):''}</div>
       <section id="cooler-override" class="cooler-override" hidden><div><strong id="cooler-override-label">Ignore milk cooler fault</strong><p id="cooler-override-help"></p></div><button id="cooler-override-toggle" type="button" role="switch" aria-label="Ignore milk cooler fault" aria-checked="false"><span></span></button></section>
       </div></details>
       <details id="my-recipes" class="drink-section section-disclosure" hidden aria-label="My Recipes"><summary class="section-label">MY RECIPES<span>${this._config.hold_to_brew?'Tap or hold to brew':'Select, then brew'}</span></summary><div id="recipe-tiles" class="drink-tiles">${this._recipes.map((recipe,index)=>`<button class="drink-tile" data-recipe="${index}" aria-label="Select ${escapeHTML(recipe.name)}" aria-pressed="false">${cup(recipe.base_drink)}<span>${escapeHTML(recipe.name)}</span><small>Based on ${escapeHTML(pretty(recipe.base_drink))}</small></button>`).join('')}</div></details>
       <details id="choose-a-drink" class="drink-section section-disclosure" aria-label="Drink selection"><summary class="section-label">CHOOSE A DRINK<span>${this._config.hold_to_brew?'Tap or hold to brew':'Select, then brew'}</span></summary><div id="drink-tiles" class="drink-tiles"></div></details>
       <details id="more-drinks" class="more-drinks-section" aria-label="More drinks"><summary>More drinks<span id="more-count"></span></summary><div id="extra-tiles" class="drink-tiles"></div></details>
       <details id="recipe" class="recipe section-disclosure" aria-label="Selected drink recipe"><summary class="section-label">BREW SETTINGS</summary><div class="recipe-heading"><strong id="selected-name">Select a drink</strong><span id="recipe-source" class="source-chip"></span></div><div id="recipe-summary"></div><div id="recipe-message" class="recipe-message"></div><details id="adjust"><summary>Adjust this drink<span id="modified"></span></summary><div class="recipe-controls">${choiceControls.map(([key,,,label])=>`<label data-control="${key}" hidden>${label}<select data-input="${key}" aria-label="${label}"></select></label>`).join('')}${numberControls.map(([key,,,label,unit])=>`<label data-control="${key}" hidden>${label} <span class="unit">${unit}</span><input type="number" data-input="${key}" aria-label="${label}" inputmode="numeric"><span class="bounds" data-bounds="${key}"></span></label>`).join('')}</div><button id="reset" class="text-button" type="button">Reset to saved recipe</button></details><button id="brew" class="brew-button" type="button" disabled><ha-icon icon="mdi:coffee-maker"></ha-icon><span>Brew</span></button><div id="brew-reason" class="brew-reason"></div><div id="command" class="command" role="status" hidden></div><button id="acknowledge" class="text-button" type="button" hidden>I checked the machine</button><div id="error" class="error" role="alert" hidden></div></details>
       <details id="maintenance"><summary><span><ha-icon icon="mdi:wrench-outline"></ha-icon>Maintenance & totals</span><span id="total"></span></summary><div class="maintenance-meters">${maintenance.slice(0,3).map(([key,label])=>`<button class="maintenance-meter" data-info="${key}_maintenance"><span>${label}</span><strong data-number="${key}_maintenance" data-unit="%">—</strong><div class="meter-track"><div data-meter="${key}_maintenance"></div></div></button>`).join('')}</div><div class="detail-rows">${maintenance.map(([key,label])=>`<button data-info="${key}_count" class="detail-row"><span>${label} count</span><strong data-number="${key}_count">—</strong></button>`).join('')}</div><div id="all-counters" class="detail-rows"></div><button id="refresh" class="text-button">Refresh readings</button></details>
       <details id="diagnostics"><summary><span><ha-icon icon="mdi:pulse"></ha-icon>Diagnostics</span></summary>${['detected_model','profile','session','current_product','progress_state','stage_code','stage_progress','requested_product','command_result','command_recipe_source','command_recipe_status','recipe_status','saved_recipe_raw','command_recipe_raw','tf_raw','tv_raw','uart_timeouts','uart_framing_errors','grounds_level','changed_counters'].map(key=>`<button class="diagnostic-row" data-info="${key}"><span>${key.replaceAll('_',' ')}</span><code data-diagnostic="${key}">—</code></button>`).join('')}<div class="diagnostic-note">Legacy grounds and raw counters are unverified. They are not used for drink totals or readiness.</div></details>
      </ha-card>`;
      this._root=this.shadowRoot;this._card=this._root.querySelector('ha-card');this._nodes=new Map();
      this._motion();
      this._root.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{this._motion();if(el.open)this._update(true);}));
      this._root.addEventListener('click',event=>{const node=event.target.closest('[data-info]');if(node)this._info(node.dataset.info);});
      this._root.querySelectorAll('[data-recipe]').forEach(button=>this._bindDrinkButton(button,'recipe',Number(button.dataset.recipe)));
      for(const [key,id]of Object.entries({machine:'machine',my_recipes:'my-recipes',choose_a_drink:'choose-a-drink',more_drinks:'more-drinks',brew:'recipe',maintenance:'maintenance',diagnostics:'diagnostics'})){const section=this._root.querySelector('#'+id);section.hidden=this._sections[key]==='hidden';section.open=this._sections[key]==='expanded';}
      this._motion();
      this._root.querySelector('#cooler-override-toggle').addEventListener('click',()=>this._toggleCoolerOverride());
      this._root.querySelector('#brew').addEventListener('click',()=>this._brew());
      this._root.querySelector('#reset').addEventListener('click',()=>this._reset());
      this._root.querySelector('#refresh').addEventListener('click',()=>this._service('button','press','refresh'));
      this._root.querySelector('#acknowledge').addEventListener('click',()=>{if(this._state('status')!=='ready'||this._state('connected')!=='on')return;this._ack=this._stamp('command_result');this._brewLock=false;this._localUncertain=false;this._update(true);});
      this._root.querySelectorAll('[data-input]').forEach(input=>input.addEventListener('change',()=>this._edit(input.dataset.input,input.value)));
      if(!this._cooler)this._root.querySelectorAll('.cooler,.milk-part').forEach(el=>el.setAttribute('display','none'));
    }
    _screenText(value){
      this._pendingScreenValue=value;
      if(!this._visible('machine'))return;
      if(this._screenValue===value)return;
      const el=this._root.querySelector('#jura-screen-status'),text=String(value||''),ns='http://www.w3.org/2000/svg';
      // Hidden or detached SVGs cannot provide usable text measurements.
      if(!el.getBoundingClientRect().width&&!el.closest('svg').getBoundingClientRect().width)return;
      this._screenValue=value;
      el.setAttribute('aria-label',text);
      const wrap=size=>{
        el.style.fontSize=size+'px';const lines=[];let line='';
        const fits=value=>{el.textContent=value;return el.getComputedTextLength()<=82;};
        for(const word of text.split(/\s+/).filter(Boolean)){
          if(fits(line?line+' '+word:word)){line=line?line+' '+word:word;continue;}
          if(line){lines.push(line);line='';}
          for(const character of word){if(line&&!fits(line+character)){lines.push(line);line='';}line+=character;}
        }
        if(line)lines.push(line);return lines;
      };
      let size=14,lines=wrap(size);while((lines.length>4||lines.length*(size+1)>39)&&size>9)lines=wrap(--size);
      if(lines.length>4){lines=lines.slice(0,4);lines[3]=lines[3].slice(0,-1)+'…';}
      el.textContent='';const spacing=size+1,start=101-(lines.length-1)*spacing/2+size*.34;
      lines.forEach((line,index)=>{const span=document.createElementNS(ns,'tspan');span.setAttribute('x','216.5');span.setAttribute('y',String(start+index*spacing));span.textContent=line+(index<lines.length-1?' ':'');el.appendChild(span);});
    }
    _reading(key,icon,label){return `<button class="reading" data-info="${key}"><ha-icon icon="mdi:${icon}"></ha-icon><strong data-reading="${key}">—</strong><span>${label}</span></button>`;}
    async _service(domain,service,key,data={}){
      try{await this._hass.callService(domain,service,{entity_id:this._entities[key],...data});return true;}
      catch(error){this._writeError=error?.message||String(error);this._update(true);return false;}
    }
    _options(){return (this._entity('drink')?.attributes?.options||[]).filter(known);}
    _countEntity(name){return this._counterEntities.get(name)||`sensor.${this._config.entity_prefix}_${name.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')}_count`;}
    _node(selector){if(!this._nodes.has(selector))this._nodes.set(selector,this._root.querySelector(selector));return this._nodes.get(selector);}
    _setText(el,value){const text=String(value);if(el.textContent!==text)el.textContent=text;}
    _setAttr(el,key,value){const text=String(value);if(el.getAttribute(key)!==text)el.setAttribute(key,text);}
    _setProp(el,key,value){if(el[key]!==value)el[key]=value;}
    _visible(id){let el=this._node('#'+id);if(!el||el.hidden||!el.open)return false;for(el=el.parentElement;el&&el!==this._root;el=el.parentElement)if(el.hidden||el.tagName==='DETAILS'&&!el.open)return false;return true;}
    _dirty(group,keys,force){const dirty=force||!this._groupReady.has(group)||keys.some(key=>this._changed.has(key));if(dirty)this._groupReady.add(group);return dirty;}
    _discoverCounters(){
      const options=this._options(),signature=JSON.stringify(options),now=Date.now();
      const renamed=[...this._counterEntities.values()].some(id=>{const old=this._watchSnapshot.get(id),entity=this._hass.states[id];return old?.exists&&(!entity||old.name!==entity.attributes?.friendly_name);});
      if(signature===this._discoveryOptions&&!renamed&&now-this._discoveryAt<60000)return;
      this._discoveryOptions=signature;this._discoveryAt=now;
      const prefix=`sensor.${this._config.entity_prefix}_`,strip=new RegExp(`^${this._config.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}\\s+`,'i'),names=new Map();
      // One discovery pass, not one full HA scan per drink counter per update.
      for(const id of Object.keys(this._hass.states))if(id.startsWith(prefix)){
        const label=String(this._hass.states[id].attributes?.friendly_name||'').replace(strip,'').toLowerCase();
        if(!names.has(label))names.set(label,id);
      }
      this._counterEntities=new Map(options.map(name=>[name,names.get(`${name} Count`.toLowerCase())||`${prefix}${name.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')}_count`]));
      this._watchList=null;
    }
    _collectChanges(){
      this._discoverCounters();
      const manifest=this._state('recipe_capabilities');
      if(manifest!==this._watchManifest){this._watchManifest=manifest;this._watchList=null;}
      if(!this._watchList){
        this._watchList=new Map();const add=(id,key)=>{if(!this._watchList.has(id))this._watchList.set(id,[]);this._watchList.get(id).push(key);};
        for(const [key,id]of Object.entries(this._entities))add(id,key);
        for(const id of this._counterEntities.values())add(id,'counters');
        let count=0;try{const n=JSON.parse(manifest).n;if(Number.isInteger(n)&&n>0&&n<=128)count=n;}catch{}
        for(let i=1;i<=count;i++)add(this._entities[`recipe_capabilities_${i}`]||`sensor.${this._config.entity_prefix}_jura_recipe_capabilities_${i}`,'catalogue');
      }
      const changed=new Set();
      for(const [id,keys]of this._watchList){
        const e=this._hass.states[id],old=this._watchSnapshot.get(id),stamp=keys.some(key=>key==='recipe_status'||key==='command_result')?e?.last_updated||e?.last_changed:'',options=keys.includes('drink')?this._discoveryOptions:'',name=keys.includes('counters')?e?.attributes?.friendly_name:undefined;
        if(!old||old.state!==e?.state||old.stamp!==stamp||old.options!==options||old.name!==name){for(const key of keys)changed.add(key);this._watchSnapshot.set(id,{state:e?.state,stamp,options,name,exists:!!e});}
      }
      if(this._language!==this._hass.locale?.language){this._language=this._hass.locale?.language;changed.add('locale');}
      if(changed.has('profile')||changed.has('recipe_capabilities')||changed.has('catalogue')){this._catalogueRevision++;changed.add('catalogue');}
      this._changed=changed;return changed.size>0;
    }
    _renderTiles(){
      const options=this._options(),signature=JSON.stringify(options);if(signature===this._tileSignature)return;
      this._tileSignature=signature;const primary=['Espresso','Coffee','1 Flat White','Flat White','Cappuccino','Latte Macchiato','Ristretto'];
      const main=primary.map(label=>options.find(x=>x.toLowerCase()===label.toLowerCase())).filter((x,i,a)=>x&&a.indexOf(x)===i),extra=options.filter(x=>!main.includes(x));
      const tiles=items=>items.map(name=>`<button class="drink-tile" data-drink="${escapeHTML(name)}" aria-label="Select ${escapeHTML(pretty(name))}" aria-pressed="false">${cup(name)}<span>${escapeHTML(pretty(name))}</span><small data-count="${escapeHTML(name)}">— made</small></button>`).join('');
      this._root.querySelector('#drink-tiles').innerHTML=tiles(main);this._root.querySelector('#extra-tiles').innerHTML=tiles(extra);
      this._root.querySelector('#more-drinks').hidden=!extra.length||this._sections.more_drinks==='hidden';this._root.querySelector('#more-count').textContent=extra.length?String(extra.length):'';
      this._root.querySelectorAll('[data-drink]').forEach(button=>this._bindDrinkButton(button,'drink',button.dataset.drink));
      this._root.querySelector('#all-counters').innerHTML=options.map(name=>`<button class="detail-row" data-counter-info="${escapeHTML(name)}"><span>${escapeHTML(pretty(name))}</span><strong data-count="${escapeHTML(name)}">—</strong></button>`).join('');
      this._root.querySelectorAll('[data-counter-info]').forEach(button=>button.addEventListener('click',()=>{const id=this._countEntity(button.dataset.counterInfo);if(this._hass.states[id])this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));}));
    }
    _holdHint(){return this._config.hold_to_brew?`Tap to select; hold for ${this._holdSeconds} second${this._holdSeconds===1?'':'s'} to prepare and brew`:'';}
    _bindDrinkButton(button,kind,value){
      const select=()=>kind==='recipe'?this._selectRecipe(value):this._selectDrink(value);
      button.addEventListener('click',event=>{
        if(this._heldClicks.has(button)){this._heldClicks.delete(button);event.preventDefault();return;}
        if(!this._holdBrewPending)select();
      });
      if(!this._config.hold_to_brew)return;
      button.title=this._holdHint();
      button.style.setProperty('--jura-hold-duration',`${this._holdSeconds}s`);
      button.classList.add('hold-enabled');
      button.addEventListener('contextmenu',event=>event.preventDefault());
      button.addEventListener('pointerdown',event=>{
        this._heldClicks.delete(button);
        if(!event.isPrimary||event.button!==0||button.disabled||this._holdBrewPending||this._brewReason(kind==='drink'&&this._state('drink')===value&&!this._customRecipe))return;
        this._cancelHold();
        const hold={button,kind,value,pointerId:event.pointerId};this._hold=hold;
        button.classList.add('holding');
        hold.cancel=()=>this._cancelHold();window.addEventListener('scroll',hold.cancel,true);window.addEventListener('blur',hold.cancel);
        hold.timer=setTimeout(()=>{
          if(this._hold!==hold)return;
          this._heldClicks.add(button);this._cancelHold();
          this._holdAndBrew(kind,value);
        },this._holdSeconds*1000);
      });
      for(const type of ['pointerup','pointercancel','pointerleave','lostpointercapture'])button.addEventListener(type,()=>{if(this._hold?.button===button)this._cancelHold();});
    }
    _cancelHold(){
      const hold=this._hold;if(!hold)return;
      clearTimeout(hold.timer);hold.button.classList.remove('holding');
      window.removeEventListener('scroll',hold.cancel,true);window.removeEventListener('blur',hold.cancel);this._hold=null;
    }
    async _holdAndBrew(kind,value){
      if(this._holdBrewPending||this._brewReason(kind==='drink'&&this._state('drink')===value&&!this._customRecipe))return;
      if(this._milkReason(kind==='recipe'?this._recipes[value]?.base_drink:value))return;
      const job={};this._holdJob=job;this._holdBrewPending=true;this._writeError='';this._update(true);
      const valid=()=>this._holdJob===job&&this.isConnected&&this._state('connected')==='on'&&this._state('status')==='ready'&&this._state('alerts_stale')==='off'&&!pendingCommand(this._state('command_result'));
      try{
        if(kind==='recipe'){if(this._customRecipe?.index!==value)await this._selectRecipe(value);}
        else if(this._state('drink')!==value)await this._selectDrink(value);
        else if(this._customRecipe||(this._state('recipe_loading')==='off'&&this._state('recipe_source')!=='Machine'))await this._reset();
        const started=Date.now();
        while(this._selection||this._recipeRun||this._state('recipe_loading')!=='off'||this._edits.size){
          if(!valid()||this._editUnconfirmed||this._recipeError||this._writeError||Date.now()-started>18000)throw new Error('Hold-to-brew cancelled: recipe or machine state was not confirmed.');
          await new Promise(resolve=>setTimeout(resolve,100));
        }
        const matches=kind==='recipe'?this._customRecipe?.index===value&&this._state('drink')===this._recipes[value]?.base_drink:!this._customRecipe&&this._state('drink')===value;
        if(!valid()||!matches||this._brewReason()||this._writeError||this._state('recipe_source')!=='Machine')throw new Error('Hold-to-brew cancelled. Check the recipe and machine before brewing.');
        await this._brew(true);
      }catch(error){if(this._holdJob===job){this._writeError=error.message;}}
      finally{if(this._holdJob===job){this._holdJob=null;this._holdBrewPending=false;this._update(true);}}
    }
    async _selectDrink(name,fromRecipe=false){
      if(this._milkReason(name)||!this._options().includes(name)||this._selection||this._brewLock||this._state('connected')!=='on'||this._state('status')!=='ready'||pendingCommand(this._state('command_result')))return;
      if(this._recipeRun&&!fromRecipe)return;
      if(!fromRecipe){this._customRecipe=null;this._recipeError='';}
      if(name===this._state('drink')){if(this._state('recipe_modified')==='on'||this._editUnconfirmed)await this._reset();else this._update(true);return;}
      this._writeError='';this._selection={name,sawLoading:false,recipeStamp:this._stamp('recipe_status')};this._update(true);
      if(!await this._service('select','select_option','drink',{option:name})){this._selection=null;this._update(true);return;}
      this._selectionTimeout();
    }
    _selectionTimeout(){const selection=this._selection;if(!selection)return;this._later(()=>{if(this._selection===selection){this._selection=null;this._editUnconfirmed=true;this._writeError='Recipe change unconfirmed. Reset the recipe before brewing.';this._update(true);}},15000);}
    async _reset(fromRecipe=false){
      if(this._recipeRun&&!fromRecipe)return;
      if(!fromRecipe){this._customRecipe=null;this._recipeError='';}
      if(this._state('connected')!=='on'||this._state('status')!=='ready'||pendingCommand(this._state('command_result'))||this._brewLock)return;
      if(!this._editUnconfirmed&&!this._selection&&!this._edits.size&&this._state('recipe_loading')==='off'&&this._state('recipe_modified')==='off'&&this._state('recipe_source')==='Machine'){this._writeError='';this._update(true);return;}
      this._writeError='';this._editUnconfirmed=false;this._edits.clear();this._selection={name:this._state('drink'),sawLoading:false,recipeStamp:this._stamp('recipe_status'),requireFresh:true};this._update(true);
      if(!await this._service('button','press','reset_recipe')){this._selection=null;this._editUnconfirmed=true;this._update(true);return;}this._selectionTimeout();
    }
    async _waitRecipe(test,run,timeout=16000){
      const started=Date.now();
      while(!test()){
        if(this._recipeRun!==run||!this.isConnected||this._state('connected')!=='on'||this._state('status')!=='ready'||pendingCommand(this._state('command_result')))throw new Error('Recipe preparation interrupted. Select the recipe again when the machine is ready.');
        if(this._editUnconfirmed||Date.now()-started>timeout)throw new Error('Recipe settings were not confirmed. Reset or select the recipe again before brewing.');
        await new Promise(resolve=>setTimeout(resolve,100));
      }
      if(this._recipeRun!==run||this._state('connected')!=='on'||this._state('status')!=='ready')throw new Error('Recipe preparation interrupted.');
    }
    async _selectRecipe(index){
      if(this._recipeRun||this._selection||this._edits.size||this._brewLock||this._state('connected')!=='on'||this._state('status')!=='ready'||pendingCommand(this._state('command_result')))return;
      const recipe=this._recipes[index];if(!recipe)return;
      this._customRecipe={...recipe,index};this._recipeError='';this._writeError='';
      const preflight=this._catalogueErrors(recipe);
      if(preflight.length){this._recipeError=preflight.join(' ');this._update(true);return;}
      if(this._milkReason(recipe.base_drink))return;
      if(!this._options().includes(recipe.base_drink)){this._recipeError=`Base drink "${recipe.base_drink}" is unavailable. Use the component's exact drink label.`;this._update(true);return;}
      const run={};this._recipeRun=run;this._update(true);
      try{
        // Restore the baseline if a previous recipe left overrides on the same drink.
        if(this._state('drink')!==recipe.base_drink)await this._selectDrink(recipe.base_drink,true);
        else if(this._editUnconfirmed||this._state('recipe_modified')!=='off'||this._state('recipe_source')!=='Machine')await this._reset(true);
        if(this._writeError)throw new Error(this._writeError);
        await this._waitRecipe(()=>!this._selection&&this._state('recipe_loading')==='off'&&this._state('drink')===recipe.base_drink,run);
        if(this._state('recipe_source')!=='Machine')throw new Error('Saved machine recipe unavailable. Custom recipes require a confirmed machine-saved baseline.');
        const edits=Object.entries(recipe.overrides).map(([field,value])=>({field,key:recipeKeys[field],value:String(value)}));
        // Validate the complete recipe before sending any override.
        const errors=this._recipeValidationErrors(recipe);
        if(errors.length)throw new Error(errors.join(' '));
        for(const {key,value}of edits){
          if(this._sameValue(key,value))continue;
          await this._edit(key,value);
          if(this._editUnconfirmed||this._writeError)throw new Error(this._writeError||'Could not apply the recipe.');
          await this._waitRecipe(()=>!this._edits.has(key),run,11000);
        }
      }catch(error){if(this._recipeRun===run){this._recipeError=error.message;this._writeError='';}}
      finally{if(this._recipeRun===run){this._recipeRun=null;this._update(true);}}
    }
    _catalogue(){
      if(this._catalogueMemo?.revision===this._catalogueRevision)return this._catalogueMemo.data;
      const data=this._readCatalogue();this._catalogueMemo={revision:this._catalogueRevision,data};return data;
    }
    _readCatalogue(){
      try{
        const manifest=JSON.parse(this._state('recipe_capabilities'));
        if(manifest.v!==1||manifest.p!==this._state('profile')||!Number.isInteger(manifest.n)||manifest.n<1||manifest.n>128||!Number.isInteger(manifest.h))return null;
        let raw='';
        for(let i=1;i<=manifest.n;i++){
          const id=this._entities[`recipe_capabilities_${i}`]||`sensor.${this._config.entity_prefix}_jura_recipe_capabilities_${i}`,part=this._hass.states[id]?.state;
          if(typeof part!=='string'||new TextEncoder().encode(part).length>240)return null;
          raw+=part;
        }
        const identity=JSON.stringify(manifest);
        if(this._capabilityCache?.identity===identity&&this._capabilityCache.raw===raw)return this._capabilityCache.data;
        let hash=2166136261;for(const byte of new TextEncoder().encode(raw))hash=Math.imul(hash^byte,16777619)>>>0;
        if(hash!==manifest.h)return null;
        const data=JSON.parse(raw),fields=[...Object.keys(recipeKeys),'grinder'];
        if(data.v!==1||data.p!==manifest.p||!data.d||typeof data.d!=='object'||Array.isArray(data.d))return null;
        for(const options of Object.values(data.d)){
          if(!options||typeof options!=='object'||Array.isArray(options))return null;
          for(const [field,spec]of Object.entries(options)){
            if(!fields.includes(field))return null;
            if(Array.isArray(spec)){if(!spec.length||spec.some(x=>typeof x!=='string'))return null;}
            else if(!spec||!Array.isArray(spec.n)||spec.n.length!==3||!spec.n.every(Number.isInteger)||spec.n[0]<0||spec.n[1]<spec.n[0]||spec.n[2]<=0)return null;
          }
        }
        this._capabilityCache={identity,raw,data};return data;
      }catch{return null;}
    }
    _catalogueErrors(recipe,catalogue=this._catalogue()){
      if(!catalogue)return [];
      const cached=this._validationCache.get(recipe);if(cached?.catalogue===catalogue)return cached.errors;
      const errors=!Object.hasOwn(catalogue.d,recipe.base_drink)?[`${recipe.name}: base drink "${recipe.base_drink}" is unavailable on ${catalogue.p}. Use the component’s exact drink label.`]:this._recipeValidationErrors(recipe,catalogue.d[recipe.base_drink],catalogue.p);
      this._validationCache.set(recipe,{catalogue,errors});return errors;
    }
    _recipeValidationErrors(recipe,capabilities=null,profile=this._text('profile','')){
      const drink=`${recipe.base_drink}${profile?` on ${profile}`:''}`;
      const specFor=field=>capabilities&&Object.hasOwn(capabilities,field)?capabilities[field]:null;
      const boundsFor=field=>{const n=specFor(field)?.n;return capabilities?(n?{min:n[0],max:n[1],step:n[2]}:null):this._bounds(recipeKeys[field]);};
      const available=field=>capabilities?!!specFor(field):!!this._entity(recipeKeys[field])&&known(this._state(recipeKeys[field]));
      return Object.entries(recipe.overrides).flatMap(([field,raw])=>{
        const key=recipeKeys[field],value=String(raw),choice=['strength','temperature'].includes(key),bounds=boundsFor(field),choices=capabilities?(Array.isArray(specFor(field))?specFor(field):[]):this._choices(key);
        const supported=available(field)&&(choice?choices.length>0:!!bounds);
        if(!supported){
          const alternative=field==='milk_seconds'?'foam_seconds':field==='foam_seconds'?'milk_seconds':null,other=recipeKeys[alternative];
          const hint=other&&available(alternative)&&boundsFor(alternative)?` This drink supports ${alternative}; check its meaning and update the recipe YAML.`:' Check this drink’s available settings after its saved recipe has loaded.';
          return [`${recipe.name}: ${drink} does not support ${field} (${value}).${hint}`];
        }
        if(choice)return choices.includes(value)?[]:[`${recipe.name}: ${field} (${value}) is not a supported choice for ${drink}. Choose: ${choices.join(', ')}.`];
        const n=Number(value);
        return n>=bounds.min&&n<=bounds.max&&Math.abs((n-bounds.min)/bounds.step-Math.round((n-bounds.min)/bounds.step))<=1e-7?[]:[`${recipe.name}: ${field} (${value}) is outside the supported range or step for ${drink}. Use ${bounds.min}–${bounds.max}, step ${bounds.step}.`];
      });
    }
    _bounds(key){const min=numeric(this._state(`${key}_min`)),max=numeric(this._state(`${key}_max`)),step=numeric(this._state(`${key}_step`));return min!==null&&max!==null&&step!==null&&step>0&&max>=min?{min,max,step}:null;}
    _sameValue(key,value){
      const state=this._state(key),wanted=String(value);
      if(String(state)===wanted)return true;
      if(!numberControls.some(([control])=>control===key))return false;
      const current=numeric(state);
      return current!==null&&current===numeric(wanted);
    }
    _choices(key){const spec=choiceControls.find(x=>x[0]===key);return spec?String(this._state(spec[2])||'').split('|').map(s=>s.trim()).filter(known):[];}
    async _edit(key,value){
      if(this._selection||this._state('recipe_loading')!=='off'||this._state('status')!=='ready'||this._state('connected')!=='on'||pendingCommand(this._state('command_result'))||this._brewLock)return;
      const choice=choiceControls.some(x=>x[0]===key);const bounds=this._bounds(key);const number=Number(value);
      if(choice?!this._choices(key).includes(value):(!bounds||value.trim()===''||!Number.isInteger(number)||number<bounds.min||number>bounds.max||Math.abs((number-bounds.min)/bounds.step-Math.round((number-bounds.min)/bounds.step))>1e-7)){
        const input=this._root.querySelector(`[data-input="${key}"]`);if(input)input.value=this._state(key);
        this._writeError='Choose a supported value within this drink’s range and step.';this._update(true);return;
      }
      const expected=choice?value:String(number);
      if(this._sameValue(key,expected))return;
      this._edits.set(key,expected);this._writeError='';this._update(true);
      const ok=await this._service(choice?'select':'number',choice?'select_option':'set_value',key,choice?{option:value}:{value:number});
      if(!ok){this._edits.delete(key);this._editUnconfirmed=true;this._update(true);return;}
      this._later(()=>{
        if(this._edits.get(key)!==expected)return;
        this._edits.delete(key);
        if(!this._sameValue(key,expected)){
          this._editUnconfirmed=true;
          this._writeError='Setting change unconfirmed. Reset the recipe before brewing.';
        }
        this._update(true);
      },10000);
    }
    async _toggleCoolerOverride(){
      const state=this._state('coolcontrol_override');
      if(this._overridePending||!['on','off'].includes(state)||this._state('connected')!=='on'||this._state('brew_active')==='on')return;
      const target=state==='on'?'off':'on';this._overridePending=target;this._writeError='';this._update(true);
      if(!await this._service('switch',target==='on'?'turn_on':'turn_off','coolcontrol_override')){this._overridePending=null;this._update(true);return;}
      this._later(()=>{if(this._overridePending===target){this._overridePending=null;this._writeError='Milk cooler override change not confirmed. Check the switch state.';this._update(true);}},10000);
    }
    _milkReason(name,includeOverridden=false){
      if(!includeOverridden&&this._state('coolcontrol_override')==='on')return '';

      // Use the Jura's own alerts, rather than inferring readiness from cooler telemetry.
      if(!/flat white|cappuccino|latte|milk|foam/i.test(name||''))return '';
      const labels=this._text('active_alerts','').split(/[,;]/).map(s=>s.trim().toLowerCase().replace(/_/g,' '));
      for(const label of ['no milk (milk sensor)','error milk (milk sensor)','no signal (milk sensor)'])
        if(labels.includes(label))return friendlyAlert(label);
      return '';
    }
    _brewReason(waitForCurrentRecipe=false){
      if(this._state('connected')!=='on')return 'Machine disconnected';
      if(this._state('brew_active')==='on')return 'Machine operation in progress';
      if(this._state('status')!=='ready')return friendlyAlert(this._text('status_detail','Waiting for the machine to be ready'));
      if(this._state('alerts_stale')!=='off')return 'Waiting for fresh machine alerts';
      if(this._milkReason(this._state('drink')))return this._milkReason(this._state('drink'));
      if(this._recipeRun)return 'Preparing your custom recipe…';
      if(this._recipeError||this._customRecipe&&this._catalogueErrors(this._customRecipe).length)return 'Custom recipe not ready — reset or choose a recipe';
      if(!waitForCurrentRecipe&&(this._selection||this._state('recipe_loading')!=='off'))return 'Loading the saved recipe…';
      if(this._edits.size)return 'Applying your settings…';
      if(this._editUnconfirmed)return 'Reset the recipe to verify its settings';
      if(this._brewLock||pendingCommand(this._state('command_result')))return this._localUncertain?'Check the machine before another request':'Request in progress…';
      if(this._localUncertain||(terminalUncertain(this._state('command_result'))&&this._ack!==this._stamp('command_result')))return 'Check the previous request before brewing again';
      if(!this._options().includes(this._state('drink')))return 'Select an available drink';
      if(!['Machine','Profile defaults'].includes(this._state('recipe_source')))return 'Recipe source unavailable';
      if(!this._entity('brew')||!known(this._state('brew'))&&this._state('brew')!=='unknown')return 'Brew control unavailable';
      return '';
    }
    async _brew(fromHold=false){
      if(this._holdBrewPending&&!fromHold)return;
      if(this._brewReason())return;
      this._brewLock=true;this._localUncertain=false;this._brewStamp=this._stamp('command_result');this._writeError='';this._update(true);
      if(!await this._service('button','press','brew')){this._localUncertain=true;this._brewLock=false;this._update(true);return;}
      this._later(()=>{if(this._brewLock){this._localUncertain=true;this._brewLock=false;this._writeError='No command confirmation received. Check the machine; this request will not be retried.';this._update(true);}},25000);
    }
    _update(force=false){
      if(!this._hass||!this._root)return;
      const changed=this._collectChanges();if(!force&&!changed)return;
      force=force||this._changed.has('locale');
      const $=selector=>this._node(selector),set=(selector,text)=>{this._setText($(selector),text);};
      const status=this._text('status','unknown').toLowerCase(),connected=this._state('connected')==='on',stale=this._state('alerts_stale')!=='off',phase=this._text('progress_state',''),code=numeric(this._state('stage_code'));
      const activeAlerts=this._text('active_alerts',''),alertLabels=activeAlerts.split(/[,;]/).map(s=>s.trim().toLowerCase());
      // Fresh TF shutdown status can outlive the last rinse TV frame. Preserve a
      // rinse explicitly still flagged by TF, and never infer standby or ready.
      const shuttingDown=connected&&!stale&&alertLabels.includes('switchoff delay active')&&!alertLabels.includes('coffee rinsing')&&(!/rins/i.test(phase)||/coffee rins/i.test(this._text('current_product','')));
      const active=connected&&!shuttingDown&&(status==='busy'||this._state('brew_active')==='on'),finished=connected&&!shuttingDown&&phase==='Finished';
      if(this._brewLock&&this._stamp('command_result')!==this._brewStamp){this._brewLock=false;this._localUncertain=false;}
      if(this._selection){
        if(this._state('recipe_loading')==='on')this._selection.sawLoading=true;
        if(this._state('drink')===this._selection.name&&this._state('recipe_loading')==='off'&&(this._selection.sawLoading||!this._selection.requireFresh&&this._text('recipe_status','')===`Saved recipe loaded for ${this._selection.name}`||this._stamp('recipe_status')!==this._selection.recipeStamp))this._selection=null;
      }
      for(const [key,expected]of this._edits){if(this._sameValue(key,expected))this._edits.delete(key);}
      const observedProduct=this._text('current_product','');
      if(!active||this._phaseProduct!==observedProduct||/grinding/i.test(phase))this._coffeeBeforeMilk=false;
      if(active&&phase==='Dispensing water (milk drink)')this._coffeeBeforeMilk=true;
      this._phaseProduct=observedProduct;
      const displayPhase=friendlyStage(phase,observedProduct,this._coffeeBeforeMilk);
      const mode=!connected?(status==='connecting'?'connecting':'offline'):shuttingDown?'switching_off':status==='blocked'?'blocked':status==='heating'?'heating':active?'busy':status;
      this._setAttr(this._card,'data-mode',mode);this._setAttr(this._card,'data-phase',active?(code===33?'heating':code===49||code===57?'grinding':code===50?'milk':code===52?'foam':code===51?'pause':code===55||code===60?'coffee':code===65?'water':/rins|clean|descal/i.test(displayPhase)?'rinse':'working'):mode==='heating'?'heating':finished?'finished':'idle');
      const statusNames={switching_off:'Switching off',ready:'Ready',busy:'Making a drink',blocked:'Needs attention',heating:'Heating',finishing:'Finishing',not_ready:'Not ready',connecting:'Connecting',offline:'Offline',unknown:'Unknown'};
      set('#status',statusNames[mode]||'Unknown');set('#detail',shuttingDown?'Preparing to Switch Off':!connected&&status!=='connecting'?'Machine disconnected':active?displayPhase||'Machine operation in progress':friendlyAlert(this._text('status_detail','Waiting for machine status')));
      // Active operations report TV progress instead of TF. Suppress only the
      // expected stale-status notice, preserving physical machine alert labels.
      const suppressStaleNotice=active||connected&&status==='finishing';
      const visibleAlerts=suppressStaleNotice?activeAlerts.split(/[,;]/).filter(label=>!/^(?:unknown\s*\(\s*stale alerts\s*\)|alert readings are stale|stale alerts|alerts stale)$/i.test(label.trim().replace(/_/g,' '))).join(', '):activeAlerts;
      const alerts=[];if(visibleAlerts&&visibleAlerts.toLowerCase()!=='none')alerts.push(friendlyAlert(visibleAlerts));if(stale&&!suppressStaleNotice&&!/stale/i.test(activeAlerts))alerts.push('Alert readings are stale');
      this._setProp($('#alerts'),'hidden',!connected||!alerts.length);set('#alerts',connected?alerts.join(' · '):'');
      const freshReady=connected&&!stale&&status==='ready';
      const operation=connected&&!shuttingDown&&!freshReady&&(active||finished||/progress timeout/i.test(phase));this._setProp($('#operation'),'hidden',!operation);
      set('#actual-product',pretty(this._text('current_product','Machine operation')));set('#phase',displayPhase||'Waiting for progress');
      const overall=connected?percentage(this._state('progress')):null;
      const stageProgress=active&&!/progress timeout|^idle$|^finished$/i.test(phase)?percentage(this._state('stage_progress')):null;
      const useStage=overall===null&&stageProgress!==null,percent=overall??stageProgress;
      const percentText=percent===null?'':useStage?`${displayPhase||'Current stage'} — ${this._format(percent)}%`:`${this._format(percent)}%`;
      this._setProp($('#overall'),'hidden',percent===null);set('#overall',percentText);
      this._setProp($('#progress-track'),'hidden',percent===null);this._setAttr($('#progress-track'),'aria-valuenow',percent===null?'0':String(percent));
      this._setAttr($('#progress-track'),'aria-label',useStage?`${displayPhase||'Current stage'} stage progress`:'Overall drink progress');
      this._setAttr($('#progress-track'),'aria-valuetext',percentText);this._setProp($('#progress-fill').style,'width',`${percent??0}%`);
      const current=numeric(this._state('stage_current')),target=numeric(this._state('stage_target')),unit=this._text('stage_unit','');
      set('#stage',(current!==null||target!==null)&&['ml','s','level'].includes(unit)?`${this._format(current)} / ${this._format(target)} ${unit}`:'');
      const screen=shuttingDown?'Switching Off':connected?(active?displayPhase:statusNames[status]||'Unknown'):'Offline';
      this._screenText(screen);
      const reading=(key,value,alert=false)=>{const el=$(`[data-reading="${key}"]`);if(el){this._setText(el,value);el.closest('button').classList.toggle('alert',alert);}};
      reading('water_tank_status',connected&&!stale?this._text('water_tank_status'):'—',this._state('fill_water')==='on');
      const trayFresh=connected&&!stale,trayMissing=this._state('insert_tray')==='on'||this._state('tray_status')==='Missing',trayFull=this._state('empty_tray')==='on';
      reading('tray_status',trayFresh?(trayMissing?'Missing':trayFull?'Full':this._text('tray_status')):'—',trayFresh&&(trayMissing||trayFull));
      reading('empty_grounds',!connected||stale||!['on','off'].includes(this._state('empty_grounds'))?'—':this._state('insert_coffee_bin')==='on'?'Missing':this._state('empty_grounds')==='on'?'Empty bin':'OK',this._state('empty_grounds')==='on'||this._state('insert_coffee_bin')==='on');
      reading('no_beans',!connected||stale||!['on','off'].includes(this._state('no_beans'))?'—':this._state('no_beans')==='on'?'Refill':'OK',this._state('no_beans')==='on');
      const milkReason=connected&&!stale?this._milkReason('Milk',true):'';
      const milkState=!milkReason?'ok':milkReason==='Milk Container Empty'?'empty':milkReason.startsWith('Milk Cooler Error')?'fault':'no-signal';
      this._setAttr(this._card,'data-milk-state',milkState);
      const overrideState=this._state('coolcontrol_override'),overrideOn=overrideState==='on';
      if(this._overridePending===overrideState)this._overridePending=null;
      this._setProp($('#cooler-override'),'hidden',!this._entity('coolcontrol_override')||!(overrideOn||milkReason));
      $('#cooler-override').classList.toggle('enabled',overrideOn);
      set('#cooler-override-label',overrideOn?'Milk cooler override is on':'Ignore milk cooler fault');
      set('#cooler-override-help',this._overridePending?'Waiting for the machine to confirm...':!['on','off'].includes(overrideState)?'Override switch unavailable.':overrideOn?'Milk cooler protection is bypassed. Check the milk supply before brewing.':'Allow milk drinks despite the cooler fault. Check the milk supply first.');
      this._setAttr($('#cooler-override-toggle'),'aria-checked',String(overrideOn));
      this._setProp($('#cooler-override-toggle'),'disabled',!!this._overridePending||!['on','off'].includes(overrideState)||!connected||active);

      this._setAttr($('#jura-cooler-warning'),'display',milkReason?'inline':'none');
      set('#jura-cooler-title',milkReason||'Cool Control');
      if(this._cooler)reading('milk_level',`${this._format(this._state('milk_level'))}% · ${this._format(this._state('milk_temperature'),1)}°C`,!!milkReason);
      const milkReading=$('[data-reading=milk_level]');if(milkReading)milkReading.closest('button').title=milkReason;
      const level=numeric(this._state('milk_level')),height=level===null?0:43*Math.min(100,level)/100;this._setAttr($('#jura-milk-fill'),'height',height);this._setAttr($('#jura-milk-fill'),'y',231-height);
      this._card.classList.toggle('tank-alert',connected&&!stale&&this._state('fill_water')==='on');this._card.classList.toggle('tray-alert',connected&&!stale&&(this._state('insert_tray')==='on'||this._state('empty_tray')==='on'));this._card.classList.toggle('beans-alert',connected&&!stale&&this._state('no_beans')==='on');
      this._renderTiles();const selected=this._state('drink');
      if(this._customRecipe&&!this._recipeRun&&!this._selection&&!this._recipeError&&(selected!==this._customRecipe.base_drink||this._state('recipe_modified')==='off'&&Object.entries(this._customRecipe.overrides).some(([field,value])=>!this._sameValue(recipeKeys[field],value)))){this._customRecipe=null;this._recipeError='';}
      if(this._hold&&(active||!connected||stale||status!=='ready'))this._cancelHold();
      const controlsBlocked=!!this._holdBrewPending||!!this._recipeRun||shuttingDown||!connected||status!=='ready'||this._brewLock||pendingCommand(this._state('command_result'));
      const controlsDirty=this._dirty('controls',recipeRenderKeys,force);
      if(controlsDirty){
      this._root.querySelectorAll('[data-drink]').forEach(button=>{const milkReason=this._milkReason(button.dataset.drink);this._setProp(button,'disabled',controlsBlocked||!!this._selection||this._edits.size>0||!!milkReason);const section=button.closest('details');if(this._visible(section.id)){this._setAttr(button,'aria-pressed',String(!this._customRecipe&&button.dataset.drink===selected));this._setProp(button,'title',milkReason||this._holdHint());}});
      this._setProp($('#my-recipes'),'hidden',!this._recipes.length||this._sections.my_recipes==='hidden');
      if(this._visible('my-recipes')){
      this._root.querySelectorAll('[data-recipe]').forEach(button=>{this._setAttr(button,'aria-pressed',String(Number(button.dataset.recipe)===this._customRecipe?.index));const milkReason=this._milkReason(this._recipes[Number(button.dataset.recipe)]?.base_drink);this._setProp(button,'disabled',controlsBlocked||!!this._selection||this._edits.size>0||!!milkReason);this._setProp(button,'title',milkReason||this._holdHint());});
      const catalogue=this._catalogue();
      this._root.querySelectorAll('[data-recipe]').forEach(button=>{
        const recipe=this._recipes[Number(button.dataset.recipe)],errors=catalogue?this._catalogueErrors(recipe,catalogue):[];
        this._setAttr(button,'aria-invalid',String(errors.length>0));
        let note=button.querySelector('[data-recipe-validation]');if(!note){note=document.createElement('small');note.dataset.recipeValidation='';button.append(note);}
        this._setText(note,errors[0]||'');this._setProp(note,'hidden',!errors.length);
        if(errors.length)this._setProp(button,'title',errors.join(' '));
      });
      }
      }
      if(this._dirty('counters',['counters','drink'],force))this._root.querySelectorAll('[data-count]').forEach(el=>{const section=el.closest('details');if(section&&!this._visible(section.id))return;const state=this._hass.states[this._countEntity(el.dataset.count)]?.state;this._setText(el,`${this._format(state)}${el.tagName==='SMALL'?' made':''}`);});
      const catalogueError=this._customRecipe?this._catalogueErrors(this._customRecipe).join(' '):'';
      const loading=!!this._recipeRun||!!this._selection||this._state('recipe_loading')==='on';
      if(controlsDirty&&this._visible('recipe')){
      set('#selected-name',this._customRecipe?.name||(known(selected)?pretty(selected):'Select a drink'));const source=this._text('recipe_source','Unknown');
      set('#recipe-source',loading?'Loading…':source==='Machine'?(this._customRecipe?'Custom recipe':'Machine saved'):source==='Profile defaults'?'Profile defaults':'Source unknown');$('#recipe-source').dataset.fallback=String(source==='Profile defaults'&&!loading);
      set('#modified',this._state('recipe_modified')==='on'?'One-shot changes':'');
      const summary=[];for(const [key,,,label,unit]of numberControls){if(numeric(this._state(key))!==null&&this._bounds(key))summary.push(`${this._format(this._state(key))} ${unit}${key==='water'?'':` ${label.toLowerCase()}`}`);}for(const [key,,,label]of choiceControls){if(known(this._state(key))&&this._choices(key).includes(this._state(key)))summary.push(key==='temperature'?this._state(key):`${label} ${this._state(key)}`);}
      const failedRecipe=this._customRecipe&&!!(this._recipeError||catalogueError),requested=failedRecipe?Object.entries(this._customRecipe.overrides).map(([field,value])=>`${field}: ${value}`).join(' · '):'';
      set('#recipe-summary',loading?'Reading saved settings…':failedRecipe?`Requested overrides — not ready: ${requested||'None'}`:summary.join(' · ')||'No supported settings available');
      set('#recipe-message',this._recipeRun?'Loading the saved base recipe and applying your overrides…':loading?'Wait for the machine’s recipe to load.':this._customRecipe?`Based on ${pretty(this._customRecipe.base_drink)}. Unspecified settings use the machine-saved recipe; further edits apply to this brew only.`:source==='Profile defaults'?this._text('recipe_status','Machine settings unavailable; using profile defaults.'):this._state('recipe_modified')==='on'?'Changes apply to the next brew only.':'Uses this drink’s saved machine settings.');
      if(failedRecipe&&!loading)set('#recipe-message',`Recipe not ready. The requested values above are not confirmed for brewing. ${source==='Machine'?'Current machine settings':'Current reported settings'}: ${summary.join(' · ')||'unavailable'}. Correct the recipe YAML and select it again, or reset to saved recipe.`);
      if(this._visible('adjust')){
      for(const [key]of choiceControls){const choices=this._choices(key),input=$(`[data-input="${key}"]`),show=choices.length>0&&known(this._state(key));this._setProp($(`[data-control="${key}"]`),'hidden',!show);if(show){const html=choices.map(c=>`<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join('');if(input.innerHTML!==html)input.innerHTML=html;if(this._root.activeElement!==input)input.value=this._state(key);}this._setProp(input,'disabled',controlsBlocked||loading||this._edits.has(key));}
      for(const [key,,,label,unit]of numberControls){const bounds=this._bounds(key),input=$(`[data-input="${key}"]`),show=!!bounds&&numeric(this._state(key))!==null;this._setProp($(`[data-control="${key}"]`),'hidden',!show);if(show){input.min=bounds.min;input.max=bounds.max;input.step=bounds.step;if(this._root.activeElement!==input)input.value=this._state(key);set(`[data-bounds="${key}"]`,`${bounds.min}–${bounds.max} ${unit} · step ${bounds.step}`);}this._setProp(input,'disabled',controlsBlocked||loading||this._edits.has(key));}
      }
      }
      if(controlsDirty){
      this._setProp($('#reset'),'disabled',controlsBlocked||loading);this._setProp($('#refresh'),'disabled',!connected||active);
      const reason=this._holdBrewPending?'Preparing held drink…':shuttingDown?'Preparing to Switch Off':this._brewReason();this._setProp($('#brew'),'disabled',!!reason);$('#brew span').textContent=this._brewLock||pendingCommand(this._state('command_result'))?'Preparing drink…':`Brew ${this._customRecipe?.name||(known(selected)?pretty(selected):'drink')}`;set('#brew-reason',reason);
      const command=this._text('command_result','');this._setProp($('#command'),'hidden',!command||command==='No command');set('#command',command?`${this._text('requested_product','')}${known(this._state('requested_product'))?' · ':''}${command}`:'');
      this._setProp($('#acknowledge'),'hidden',!(this._localUncertain||terminalUncertain(command)&&this._ack!==this._stamp('command_result')));this._setProp($('#acknowledge'),'disabled',!connected||status!=='ready'||active||pendingCommand(command));
      this._setProp($('#error'),'hidden',!(this._recipeError||catalogueError||this._writeError));set('#error',this._recipeError||catalogueError||this._writeError);
      }
      if(!$('#maintenance').hidden)set('#total',`${this._format(this._state('total_products'))} products`);
      if(this._visible('maintenance')){
      this._root.querySelectorAll('[data-number]').forEach(el=>this._setText(el,this._format(this._state(el.dataset.number))+(numeric(this._state(el.dataset.number))!==null?(el.dataset.unit||''):'')));
      this._root.querySelectorAll('[data-meter]').forEach(el=>{const width=`${Math.min(100,numeric(this._state(el.dataset.meter))||0)}%`;if(el.style.width!==width)el.style.width=width;});
      }
      if(this._visible('diagnostics'))this._root.querySelectorAll('[data-diagnostic]').forEach(el=>this._setText(el,this._text(el.dataset.diagnostic)));
    }
  }
  if(!customElements.get('jura-native-card'))customElements.define('jura-native-card',JuraNativeCard);
  window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type==='jura-native-card'))window.customCards.push({type:'jura-native-card',name:'Jura Native Graphical Card',description:'Native Jura status, drink selection, saved recipes and observed progress',preview:true});
})();
