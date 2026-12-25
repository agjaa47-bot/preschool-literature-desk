window.__ModuleLoader__.load({
  id: '@local/preschool-literature-desk',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const PANEL_ID = 'preschool-literature-desk'
    const STORAGE_KEY = 'dsh.preschool-literature-desk.v1'
    const API_BASE = '/dsh-plugins/preschool-literature-desk'
    const HEALTH_URL = `${API_BASE}/health`
    const SCREEN_URL = `${API_BASE}/screen`
    const MAX_ARTICLES = 30

    const RELEVANCE = ['优先精读', '参考阅读', '暂缓', '信息不足']
    const STUDY_TYPES = ['定量', '定性', '混合方法', '理论/概念', '综述', '无法判断']
    const MANUAL_PRIORITIES = [
      { value: '', label: '未设置' },
      { value: 'high', label: '高' },
      { value: 'medium', label: '中' },
      { value: 'low', label: '低' },
      { value: 'skip', label: '暂不读' },
    ]
    const EMPTY_SCREEN = { phase: 'idle', done: 0, total: 0, provider: '', model: '', message: '', lastError: '' }

    const CSS = `
      .pld-root{--pld-ink:#23314e;--pld-ink-soft:#5e6b85;--pld-ink-faint:#738099;--pld-line:#cdd6e8;--pld-orange-deep:#986415;color:var(--pld-ink);font:14px/1.6 'Segoe UI','Microsoft YaHei',sans-serif;height:100%;min-height:100%;overflow:auto;background:radial-gradient(ellipse at 12% 0%,#dce2ff 0,transparent 48%),radial-gradient(ellipse at 90% 80%,#e7dfff 0,transparent 50%),#eef2fa;color-scheme:light}
      .pld-root *{box-sizing:border-box}.pld-root button,.pld-root input,.pld-root textarea,.pld-root select{font:inherit}.pld-root button{cursor:pointer}.pld-root button:disabled{opacity:.44;cursor:not-allowed}.pld-root button:focus-visible,.pld-root summary:focus-visible{outline:3px solid #8096ed;outline-offset:3px}.pld-root h1,.pld-root h2,.pld-root h3,.pld-root p{margin:0}.pld-root h2{font-size:22px;letter-spacing:-.4px}.pld-root h3{font-size:15px}.pld-root small{font-size:12px}.pld-shell{display:grid;grid-template-columns:198px minmax(0,1fr);min-height:100%}
      .pld-rail{padding:27px 14px;background:#ffffff45;border-right:1px solid #ffffffb8;backdrop-filter:blur(24px);display:flex;flex-direction:column;gap:22px}.pld-brand{display:flex;align-items:center;gap:10px;padding:0 8px}.pld-brand-mark{display:grid;place-items:center;background:#ffffffa8;border:1px solid #fff;width:39px;height:39px;border-radius:14px;color:#5366bb;box-shadow:0 5px 15px #43528a0b}.pld-brand strong{display:block;font-size:15px}.pld-brand small{display:block;color:var(--pld-ink-soft);font-size:11px}.pld-rail-head{display:flex;align-items:center;justify-content:space-between;color:var(--pld-ink-soft);font-size:12px;padding:0 6px}.pld-project-list{display:grid;gap:8px;align-content:start;flex:1}.pld-project{border:1px solid transparent;background:transparent;text-align:left;padding:12px;border-radius:14px;color:var(--pld-ink);width:100%}.pld-project:hover{background:#ffffff70}.pld-project.is-active{background:#ffffffa8;border-color:#fff;box-shadow:0 5px 20px #5264aa0c}.pld-project-title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12px;font-weight:650;line-height:1.65}.pld-project-meta{display:flex;gap:4px;font-size:11px;color:var(--pld-ink-soft);margin-top:5px}.pld-rail-foot{border-top:1px solid #ffffffa0;padding-top:14px}.pld-rail-note{font-size:11px;color:var(--pld-ink-soft);margin-top:9px;line-height:1.7}
      .pld-main{min-width:0;padding:28px clamp(18px,3vw,48px) 42px}.pld-main-inner{max-width:1190px;margin:auto}.pld-eyebrow{color:#6474ac;font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin-bottom:8px}.pld-title-row{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:24px}.pld-title-input{font-size:clamp(19px,2vw,27px)!important;font-weight:700;border:0;background:transparent;color:#23314e;width:100%;padding:0;outline:none;line-height:1.5}.pld-title-input:focus{box-shadow:0 2px #8e9fd8}.pld-subtitle{color:var(--pld-ink-soft);font-size:12px;margin-top:5px!important}.pld-actions,.pld-header-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.pld-btn{border:1px solid #cbd4e7;background:#ffffff91;padding:9px 15px;border-radius:11px;color:#3d4c70;font-size:12px!important;white-space:nowrap;transition:background .15s,box-shadow .15s}.pld-btn:hover:not(:disabled){background:#fff;box-shadow:0 4px 14px #4f5c8b13}.pld-btn-primary{color:#fff;background:linear-gradient(125deg,#596dd2,#7c69c8);border-color:#6372c4;box-shadow:0 6px 14px #596dd225;font-weight:650}.pld-btn-primary:hover:not(:disabled){background:#6373cd}.pld-btn-small{padding:5px 9px;font-size:11px!important}.pld-btn-ghost{background:transparent;border-color:transparent}.pld-btn-danger{color:#a84e62}.pld-mini,.pld-hint{font-size:12px;color:var(--pld-ink-soft)}.pld-hint{font-size:11px}.pld-dot{display:none}
      .pld-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:24px}.pld-step-button{padding:14px 16px;border:1px solid #ffffffd0;background:#ffffff55;border-radius:16px;display:flex;align-items:center;gap:12px;color:#738099;text-align:left}.pld-step-button.is-active{background:#ffffffc7;border-color:#a7b5e2;box-shadow:0 6px 24px #5264aa10;color:#354b9b}.pld-step-button.is-complete{color:#4f608a}.pld-step-number{height:30px;width:30px;display:grid;place-items:center;border-radius:10px;background:#e3e8f7;flex:none;font-size:13px;font-weight:700}.is-active .pld-step-number{background:#6374ca;color:white}.pld-step-button strong{display:block;font-size:13px}.pld-step-button small{display:block;font-size:10px;margin-top:1px;font-weight:400}
      .pld-glass,.pld-card{border:1px solid #ffffffed;background:#ffffff82;border-radius:22px;box-shadow:0 10px 35px #3e4d850b,inset 0 1px #fff;backdrop-filter:blur(22px);padding:27px;margin-bottom:18px}.pld-section-head{display:flex;justify-content:space-between;align-items:start;gap:12px;margin-bottom:22px}.pld-section-head p{font-size:12px;color:var(--pld-ink-soft);margin-top:6px}.pld-step-label{font-size:11px;color:#7a88b1;letter-spacing:1px;margin-bottom:5px}.pld-field{display:grid;gap:7px;min-width:0}.pld-field label{font-size:12px;font-weight:650;color:#3f4f72}.pld-textarea,.pld-input,.pld-select{width:100%;border:1px solid #ccd5e9;border-radius:12px;background:#ffffffa6!important;color:#263653!important;outline:none;padding:12px 14px;line-height:1.7;transition:border-color .15s,box-shadow .15s}.pld-textarea{resize:vertical;min-height:85px}.pld-textarea::placeholder,.pld-input::placeholder{color:#8792aa!important}.pld-textarea:focus,.pld-input:focus,.pld-select:focus{border-color:#8a9bd7;box-shadow:0 0 0 3px #8695d513;background:#fff!important}.pld-direction-input{font-size:16px!important;min-height:126px}.pld-grid-2{display:grid;grid-template-columns:1fr 1fr;gap:16px}.pld-fold{border-top:1px solid #d5ddef;margin-top:22px;padding-top:17px}.pld-fold summary,.pld-format summary{cursor:pointer;color:#5c6d99;font-size:12px;list-style:revert}.pld-fold[open] summary{margin-bottom:17px}.pld-format{margin:12px 0}.pld-format pre,.pld-material{font:12px/1.8 inherit;white-space:pre-wrap;background:#f4f6fc;padding:16px;border:1px solid #d9e0ef;border-radius:12px;color:#4d5a77;max-height:340px;overflow:auto}.pld-step-footer{display:flex;justify-content:space-between;align-items:center;gap:15px;border-top:1px solid #d5ddef;padding-top:20px;margin-top:25px}.pld-callout{background:#e4e9ff80;border:1px solid #cbd5f2;color:#576994;padding:12px 16px;border-radius:12px;font-size:12px;margin:14px 0}.pld-notice{border:1px solid #cbd5f2;border-radius:12px;background:#edf1ffb3;color:#586991;padding:11px 15px;font-size:12px;margin-bottom:12px}.pld-notice-warn,.pld-demo-banner{background:#fff6e5ac;color:#856335;border:1px solid #e6d2ae;padding:11px 15px;border-radius:12px;font-size:12px;margin-bottom:14px}.pld-notice-danger{color:#a44f62;background:#fff0f2;border-color:#ebc5cf}.pld-list{padding-left:19px;margin:6px 0}.pld-list li+li{margin-top:7px}.pld-input-row{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-top:1px solid #dce2f0;align-items:center;font-size:12px}.pld-input-row strong{font-weight:500}.pld-input-row span{color:#738099;flex:none}
      .pld-results-top{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:18px}.pld-results-top p{font-size:12px;color:#687894;margin-top:5px}.pld-screen-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.pld-status-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#7b8fd2;margin-right:6px}.pld-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px}.pld-stat-tile{border:1px solid #ffffffdc;background:#ffffff76;border-radius:16px;padding:16px 18px;text-align:left;color:var(--pld-ink);position:relative}.pld-stat-tile.is-active{border-color:#91a2d8;background:#fff9}.pld-stat-tile b{display:block;font-size:25px;line-height:1.3;margin-bottom:5px;font-weight:650}.pld-stat-tile span{font-size:12px;color:#6c7891}.pld-stat-tile em{position:absolute;right:17px;top:20px;width:7px;height:7px;border-radius:50%;background:#7c8fce}.pld-stat-tile:nth-child(2) em{background:#a492d1}.pld-stat-tile:nth-child(3) em{background:#a2acc2}.pld-stat-tile:nth-child(4) em{background:#d2ac72}.pld-results-card{padding:20px 22px}.pld-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:17px;flex-wrap:wrap}.pld-filter-row{display:flex;gap:6px;flex-wrap:wrap}.pld-filter{font-size:11px!important;border:1px solid transparent;background:transparent;color:#71809d;padding:7px 11px;border-radius:9px}.pld-filter.is-active{background:#e3e9fc;border-color:#c9d3ee;color:#4961ab}.pld-search{max-width:235px;font-size:12px!important;padding:8px 12px}.pld-select{font-size:12px!important}.pld-result-list{display:grid;gap:10px}.pld-paper-row{width:100%;display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:13px;align-items:start;border:1px solid #d7dfef;background:#ffffff91;border-radius:15px;padding:17px 18px;color:#263653;text-align:left}.pld-paper-row:hover{border-color:#9cacd9;box-shadow:0 7px 18px #5264aa10;background:#ffffffc9}.pld-paper-num{font-size:12px;color:#9ba7c0;padding-top:3px}.pld-paper-row h3{font-size:14px;line-height:1.55;font-weight:650;max-width:760px}.pld-article-meta{font-size:11px;color:#7b87a0;margin-top:5px!important}.pld-paper-summary{font-size:12px;color:#63728d;margin-top:7px!important;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}.pld-row-tail{display:flex;align-items:center;gap:8px;white-space:nowrap;padding-top:1px}.pld-row-tail .pld-open{font-size:18px;color:#94a2c4}.pld-badge{display:inline-block;border-radius:7px;padding:3px 8px;font-size:10px;white-space:nowrap;border:1px solid #dbe1ee;background:#eff2f9;color:#6e7c97;line-height:1.6}.pld-badge-priority{background:#e6ebff;color:#536ab5;border-color:#cdd7f6}.pld-badge-reference{background:#eee9fa;color:#8770b3;border-color:#ded2f0}.pld-badge-defer{background:#eef0f5;color:#7a859b}.pld-badge-warn,.pld-badge-insufficient,.pld-badge-orange{background:#fff3df;color:#9a733a;border-color:#e9d5b1}.pld-badges{display:flex;gap:7px;flex-wrap:wrap;margin:12px 0}.pld-count-note{font-size:11px;color:#8290a9;margin-top:15px!important}.pld-progress{height:5px;background:#dce3f3;border-radius:8px;overflow:hidden;margin:12px 0}.pld-progress span{display:block;height:100%;background:#7b88d5;transition:width .3s}.pld-health{font-size:11px;color:#72819e;margin-top:13px}
      .pld-backdrop{position:fixed;inset:0;z-index:1000;background:#27334c42;backdrop-filter:blur(7px);display:flex;justify-content:flex-end;padding:18px}.pld-drawer{width:min(740px,100%);height:100%;background:#f6f8feeF;border:1px solid #ffffff;border-radius:23px;box-shadow:-12px 0 60px #29365420;display:flex;flex-direction:column;overflow:hidden;outline:0}.pld-drawer-head{padding:23px 27px 18px;border-bottom:1px solid #dce2f0;flex:none}.pld-drawer-title{display:flex;align-items:start;gap:16px;justify-content:space-between}.pld-drawer-title h2{font-size:19px;line-height:1.55}.pld-close{border:1px solid #d5ddec;background:#ffffffab;color:#72809b;border-radius:10px;padding:5px 12px;font-size:13px;flex:none}.pld-tabs{display:flex;gap:5px;margin-top:18px}.pld-tabs button{border:0;border-radius:8px;background:transparent;padding:8px 13px;font-size:12px;color:#79859d}.pld-tabs button.is-active{background:#e1e7fa;color:#4e63a9;font-weight:650}.pld-drawer-content{overflow:auto;padding:25px 27px;flex:1}.pld-panel{padding:18px 20px;border-radius:14px;border:1px solid #dce2f0;background:#ffffffa6;margin-bottom:15px}.pld-panel h3{font-size:12px;color:#6b7ca5;margin-bottom:9px}.pld-panel p,.pld-panel dd{font-size:13px;line-height:1.9;white-space:pre-wrap;overflow-wrap:anywhere}.pld-fact-grid{margin:0;display:grid;gap:18px}.pld-fact dt{font-size:11px;color:#8995ad;margin-bottom:4px}.pld-fact dd{margin:0}.pld-quote{padding:14px;border-left:3px solid #a2b0d9;background:#eef2fb;margin-top:12px;border-radius:0 10px 10px 0}.pld-quote blockquote{margin:0 0 7px;font-size:13px;line-height:1.8}.pld-quote-warn{border-color:#c9a76d}.pld-human{display:grid;gap:22px}.pld-divider{height:1px;background:#d8dfee;margin:16px 0}.pld-welcome{max-width:850px;margin:55px auto}.pld-welcome h1{font-size:clamp(26px,3.5vw,42px);line-height:1.4;letter-spacing:-1.3px;margin:12px 0 15px}.pld-welcome>p{color:#6c7994;font-size:14px;max-width:550px}.pld-welcome .pld-actions{margin:25px 0 35px}.pld-welcome-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}.pld-welcome-grid .pld-glass{padding:22px}.pld-welcome-grid h3{margin:13px 0 7px;font-size:14px}.pld-welcome-grid p{font-size:12px;color:#78859e}.pld-empty{text-align:center;padding:45px 20px;color:#71809a}.pld-empty h2{font-size:19px;margin-bottom:8px}.pld-empty p{font-size:13px}.pld-empty-art{height:55px;width:55px;color:#8394cf;margin-bottom:15px}.pld-project-menu{position:relative;flex:none}.pld-project-menu>summary{list-style:none}.pld-menu-body{position:absolute;right:0;top:45px;z-index:10;background:#f8fafff5;border:1px solid #d4ddef;box-shadow:0 10px 30px #3d4b7a20;padding:8px;border-radius:13px;min-width:178px;display:grid;gap:3px}.pld-menu-body button{text-align:left}.pld-demo-banner{margin-top:12px}
      @media(max-width:1100px){.pld-shell{grid-template-columns:170px minmax(0,1fr)}.pld-main{padding:24px 22px}.pld-glass{padding:23px}.pld-steps{gap:8px}.pld-step-button{padding:12px}.pld-step-button small{display:none}.pld-row-tail{display:block}.pld-row-tail .pld-open{display:none}}
      @media(max-width:760px){.pld-shell{grid-template-columns:1fr}.pld-rail{padding:12px 16px;display:grid;grid-template-columns:1fr auto;gap:10px}.pld-brand small,.pld-project-list,.pld-rail-foot{display:none}.pld-brand strong{font-size:12px}.pld-brand-mark{height:30px;width:30px}.pld-main{padding:20px 16px}.pld-title-input{font-size:19px!important}.pld-title-row{margin-bottom:18px}.pld-steps{gap:6px;margin-bottom:18px}.pld-step-button{gap:7px;padding:10px 7px;border-radius:12px}.pld-step-number{height:24px;width:24px;border-radius:8px;font-size:11px}.pld-step-button strong{font-size:11px}.pld-grid-2{grid-template-columns:1fr}.pld-glass{padding:20px;border-radius:18px}.pld-step-footer{align-items:flex-start;flex-direction:column}.pld-stats{gap:7px}.pld-stat-tile{padding:12px}.pld-stat-tile b{font-size:22px}.pld-stat-tile span{font-size:10px}.pld-stat-tile em{display:none}.pld-results-top{align-items:start;flex-direction:column;gap:12px}.pld-paper-row{padding:14px;gap:8px;grid-template-columns:23px minmax(0,1fr)}.pld-row-tail{grid-column:2}.pld-paper-row h3{font-size:13px}.pld-backdrop{padding:8px}.pld-drawer{border-radius:17px}.pld-drawer-head,.pld-drawer-content{padding:19px}.pld-drawer-title h2{font-size:16px}.pld-tabs{gap:0}.pld-tabs button{padding:8px 10px;font-size:11px}.pld-welcome{margin:25px auto}.pld-welcome-grid{grid-template-columns:1fr}.pld-welcome-grid .pld-glass{margin:0}.pld-welcome-grid h3{margin-top:5px}.pld-search{max-width:100%}}
      @media(prefers-reduced-transparency:reduce){.pld-glass,.pld-card,.pld-rail,.pld-drawer{background:#f7f9ff;backdrop-filter:none}}
      .pld-root{font-size:16px}.pld-main{padding:32px clamp(24px,4vw,58px) 60px}.pld-shell{grid-template-columns:190px minmax(0,1fr)}.pld-project-title{font-size:14px}.pld-rail-foot{display:none}.pld-brand small{font-size:12px}.pld-project-meta{font-size:12px}.pld-main-inner{max-width:1160px}.pld-v3 h1{font-size:34px;letter-spacing:-1px}.desk-header{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:28px}.desk-header p{font-size:16px;color:#60708c;margin-top:5px}.direction-bar{background:#fff9;border:1px solid #fff;border-radius:17px;padding:17px 22px;display:flex;justify-content:space-between;gap:24px;align-items:center;margin-bottom:20px}.direction-bar b{font-size:14px;color:#6173a5}.direction-bar p{font-size:17px;margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.direction-editor{margin-top:-12px}.direction-editor textarea{font-size:18px}.desk-nav{display:flex;gap:26px;border-bottom:1px solid #cbd4e7;margin:26px 0 32px}.desk-nav button{border:0;background:transparent;font-size:21px;font-weight:650;padding:0 0 14px;color:#8390aa;border-bottom:3px solid transparent}.desk-nav button.active{color:#364f9a;border-bottom-color:#6278cc}.desk-nav span,.library-head span{font-size:15px;font-weight:500;background:#e1e7f7;border-radius:8px;padding:3px 9px;margin-left:10px}.import-heading h2{font-size:27px}.import-heading p{font-size:16px;color:#71819a;margin-top:4px}.import-choices{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:22px 0}.import-choice{border:1px solid #ffffff;background:#ffffff82;box-shadow:0 8px 26px #53639109;border-radius:20px;text-align:left;padding:25px 24px;color:#253959;display:flex;flex-direction:column;transition:transform .15s,border-color .15s}.import-choice:hover{transform:translateY(-3px);border-color:#96a9da;background:#fff}.import-choice.selected{border-color:#8b9fd8;background:#ffffffb8}.import-icon{display:grid;place-items:center;width:45px;height:45px;border-radius:13px;background:#e4eafb;color:#647ac1;font-size:30px;line-height:1;margin-bottom:20px}.import-choice strong{font-size:22px;line-height:1.5}.import-choice>span:last-child{font-size:15px;color:#6f7e96;margin-top:6px}.import-form{margin:20px 0;padding:25px}.import-form label{display:block;font-size:17px;font-weight:650;margin-bottom:13px}.doi-line{display:flex;gap:12px}.doi-line input{min-width:0;font-size:17px}.pld-v3 .pld-btn{font-size:15px!important;padding:11px 17px}.pld-v3 .pld-btn-primary{font-size:17px!important}.pld-v3 .pld-textarea{font-size:17px}.doi-preview{border-top:1px solid #cdd7eb;padding-top:20px;margin-top:24px}.doi-preview h3{font-size:21px}.doi-preview p{font-size:16px;color:#6b7a93;margin:12px 0}.pdf-drop{padding:22px;border:1px dashed #9caed8;border-radius:15px;text-align:center;margin:12px 0 24px;background:#fff5}.pdf-drop p{font-size:18px}.pdf-drop span{font-size:14px;color:#72829d}.import-status{font-size:17px;color:#4d63a5;margin:16px 0}.import-library{margin-top:36px}.library-head{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #cdd7e9;padding-bottom:17px}.library-head h2{font-size:23px}.library-empty{padding:36px;text-align:center;color:#7a88a0;border:1px solid #fff;border-radius:17px;background:#ffffff5c;margin-top:17px;font-size:17px}.imported-row{display:grid;grid-template-columns:28px 1fr auto;gap:15px;padding:21px 5px;align-items:start;border-bottom:1px solid #d3dbec}.imported-row h3{font-size:18px;font-weight:600;line-height:1.6}.imported-row p{font-size:15px;color:#6a7b97;margin-top:5px}.paper-no{font-size:14px;color:#8796b6;padding-top:4px}.needs-pdf{font-size:15px;color:#916f40}.analyze-bar{border:1px solid white;background:#ffffffa0;border-radius:18px;padding:22px;display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:28px}.analyze-bar strong{font-size:18px}.analyze-bar p{font-size:14px;color:#71819d;margin-top:4px}.pld-v3 .pld-results-top h2{font-size:27px}.pld-v3 .pld-results-top p{font-size:16px}.pld-v3 .pld-stat-tile{padding:15px 20px}.pld-v3 .pld-stat-tile span{font-size:15px}.pld-v3 .pld-filter{font-size:14px!important}.pld-v3 .pld-paper-row{padding:21px}.pld-v3 .pld-paper-row h3{font-size:18px}.pld-v3 .pld-paper-summary{font-size:16px}.pld-v3 .pld-article-meta{font-size:14px}.pld-v3 .pld-badge{font-size:13px}.pld-v3 .pld-drawer-title h2{font-size:22px}.pld-v3 .pld-panel p,.pld-v3 .pld-panel dd,.pld-v3 .pld-list{font-size:16px}.pld-v3 .pld-panel h3{font-size:16px}.pld-v3 .pld-tabs button{font-size:15px}.pld-v3 .pld-drawer{width:min(820px,100%)}.pld-v3 .pld-hint,.pld-v3 .pld-mini{font-size:14px}.pld-v3 .pld-fold summary{font-size:15px}
      @media(max-width:1000px){.pld-shell{grid-template-columns:155px 1fr}.pld-main{padding:26px}.import-choices{gap:10px}.import-choice{padding:20px 15px}.import-choice strong{font-size:20px}.import-choice>span:last-child{font-size:14px}}
      @media(max-width:760px){.pld-shell{grid-template-columns:1fr}.pld-main{padding:20px}.pld-v3 h1{font-size:28px}.desk-header p{font-size:15px}.import-choices{grid-template-columns:1fr}.import-choice{display:grid;grid-template-columns:45px 1fr;gap:0 17px;padding:18px}.import-icon{grid-row:span 2;margin:0}.import-choice>span:last-child{margin-top:0}.direction-bar{padding:15px}.direction-bar p{font-size:16px}.doi-line{flex-direction:column}.analyze-bar{flex-direction:column;align-items:stretch}.imported-row{grid-template-columns:20px 1fr}.imported-row>.pld-btn{grid-column:2}.desk-nav button{font-size:19px}}

      .import-area{display:flex;flex-direction:column}.import-library{order:2}.analyze-bar{order:1;margin-top:18px}.pld-v3 .pld-card-head p{font-size:16px}.pld-v3 .pld-paper-summary{color:#526580}.pld-v3 .pld-search{font-size:15px!important}.pld-v3 .pld-drawer-content .pld-field label{font-size:16px}.pld-v3 .pld-field input,.pld-v3 .pld-field textarea{font-size:16px}.pld-v3 .pld-close{font-size:16px}.pld-v3 .pld-drawer .pld-material{font-size:15px;line-height:1.8}.pld-v3 .pld-drawer .pld-material textarea{min-height:220px}.pld-v3 .pld-card-index{font-size:16px}

      .pld-root{--pld-ink:#373a43;--pld-ink-soft:#77736e}.pld-shell{background:transparent}.pld-rail{background:#ffffff42!important;border-color:#fff8}.pld-main{color:var(--reader-ink)}.direction-bar,.pld-glass,.pld-stat-tile,.import-choice{background:var(--reader-glass)!important;border:1px solid #fff;border-bottom-color:#d9d1c6!important;box-shadow:0 9px 24px #6d544809!important}.import-icon{background:var(--reader-tint)!important;color:var(--reader-accent)!important}.desk-nav button.active{color:var(--reader-accent)!important;border-bottom-color:var(--reader-accent)!important}.pld-btn-primary{background:var(--reader-accent)!important;border-color:var(--reader-accent)!important;box-shadow:0 5px 14px #8b5d3925!important}.pld-v3 .pld-paper-row h3,.imported-row h3{color:#3e3c3a}.pld-v3 .pld-paper-summary{font-size:var(--reader-font)!important;color:#716d66!important}.pld-paper-row{background:var(--reader-glass)!important;border-color:#dfd8cd!important}.pld-filter.is-active{background:var(--reader-tint)!important;border-color:#dacbbe!important;color:#8d5f48!important}.pld-v3 .pld-results-card{background:#fff8!important}.pld-project.is-active{background:#fffc!important;border-color:#fff}.pld-badge-priority{background:#f0e6dc!important;color:#946045!important;border-color:#dbcab9!important}.reader-settings{position:fixed;right:26px;bottom:24px;z-index:2200;color:#423f3b}.reader-settings-toggle{display:flex;gap:9px;align-items:center;padding:12px 17px;border:1px solid #fff;background:#fffaf4ed;box-shadow:0 7px 30px #73513c24;border-radius:28px;color:#95654e;font-size:23px!important}.reader-settings-toggle span{font-size:14px}.reader-settings-panel{width:280px;padding:22px;background:#fffdf8f5;border:1px solid #fff;box-shadow:0 12px 55px #70544024;border-radius:19px;margin-bottom:12px;backdrop-filter:blur(20px)}.reader-setting-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:23px}.reader-setting-head strong{font-size:18px}.reader-setting-head button{border:0;background:transparent;font-size:24px;color:#8d8179}.reader-settings-panel label{display:flex;justify-content:space-between;font-size:15px;margin:16px 0 8px}.reader-settings-panel label span{color:#9a7963;font-size:13px}.reader-settings-panel input{width:100%;accent-color:var(--reader-accent)}.reader-tone{display:flex;gap:10px;margin-top:20px}.reader-tone button{flex:1;background:#f3f0ea;border:1px solid #e4ded4;border-radius:10px;padding:8px;color:#827669}.reader-tone button.active{border-color:#b68b6e;background:#f2e4d8;color:#8f5d40}
      .reader-overlay{position:fixed;inset:40px 0 0;z-index:2000;background:#42392f4a;backdrop-filter:blur(12px);padding:20px 30px;display:flex;justify-content:center}.reader-sheet{width:min(1160px,100%);height:100%;display:flex;flex-direction:column;overflow:hidden;background:#faf8f2f5;border:1px solid #fff;border-radius:25px;box-shadow:0 18px 80px #3d302d30;color:#393b40;outline:none}.reader-header{padding:21px 32px 19px;background:linear-gradient(115deg,#fffaf5,#f4eee7);border-bottom:1px solid #e7ddd0;flex:none}.reader-top-line{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.reader-kicker{font-size:12px;letter-spacing:1px;color:#a47b61;font-weight:600}.reader-close{border:1px solid #e2d9ce;background:#fff9;border-radius:10px;padding:7px 13px;color:#8a7c70;font-size:14px}.reader-header h1{font-size:23px;line-height:1.5;letter-spacing:-.4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:0;max-width:1030px}.reader-meta-line{display:flex;gap:16px;align-items:center;flex-wrap:wrap;font-size:13px;color:#847b70;margin:8px 0 17px}.reader-authors{position:relative}.reader-authors summary{cursor:pointer;color:#9c7259;list-style:none}.reader-authors p{position:absolute;top:26px;left:0;width:min(440px,68vw);z-index:5;padding:16px;border:1px solid #e6dacc;border-radius:12px;background:#fffcf7;box-shadow:0 9px 22px #73513c20;font-size:14px;line-height:1.8;max-height:180px;overflow:auto}.reader-action-line{display:flex;justify-content:space-between;align-items:center;gap:14px}.reader-chips{display:flex;gap:7px;flex-wrap:wrap}.reader-chip{font-size:11px;padding:4px 10px;border-radius:7px;background:#eeeae2;color:#81796d}.reader-chip.accent{background:#ead9ca;color:#9d6443}.reader-chip.warm{background:#f3e6cc;color:#a27b40}.reader-quick-actions{display:flex;gap:8px;flex:none}.reader-primary,.reader-secondary{display:inline-flex;align-items:center;justify-content:center;padding:9px 15px;border:1px solid #d9cbbc;border-radius:10px;font-size:14px!important;font-weight:500;text-decoration:none;cursor:pointer;line-height:1.5}.reader-primary{background:var(--reader-accent);border-color:var(--reader-accent);color:white!important;box-shadow:0 4px 12px #975c3e18}.reader-secondary{background:#fffc;color:#8a6c56!important}.reader-secondary:disabled{opacity:.6}.reader-tabs{display:flex;gap:24px;padding:0 32px;border-bottom:1px solid #e6ded2;background:#fffaf3a0;flex:none}.reader-tabs button{border:0;border-bottom:2px solid transparent;padding:15px 2px 13px;background:transparent;color:#948878;font-size:15px!important}.reader-tabs button.active{color:var(--reader-accent);border-bottom-color:var(--reader-accent);font-weight:650}.reader-content{flex:1;overflow:auto;padding:28px 32px 90px;min-height:0;overscroll-behavior:contain}.reader-overview{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(250px,1fr);gap:26px;align-items:start}.reader-lead{padding:24px 26px;background:#f2e7dc;border:1px solid #e8d7c7;border-radius:17px;margin-bottom:23px;position:relative;overflow:hidden}.reader-lead:after{content:'❞';position:absolute;right:20px;bottom:-15px;font:90px Georgia,serif;color:#dac3ad55;pointer-events:none}.reader-lead p{position:relative;z-index:1;font-size:calc(var(--reader-font) + 2px);line-height:1.9;margin-top:10px!important;color:#594536}.reader-block{padding:0 0 24px;margin:0 0 23px;border-bottom:1px solid #e5ddcf}.reader-block:last-child{border-bottom:0;margin-bottom:0}.reader-block h3,.reader-facts h3{font-size:14px;color:#9b8068;margin-bottom:10px;font-weight:600}.reader-block p,.reader-block li{font-size:var(--reader-font);line-height:1.95;color:#4e4b46;white-space:pre-wrap}.reader-block ul{padding-left:20px;margin:0}.reader-block li+li{margin-top:10px}.reader-block.accented{border-left:3px solid #c8a585;padding-left:18px}.reader-facts{border:1px solid #e6dfd3;background:#ffffffa8;border-radius:17px;padding:23px}.reader-facts>.reader-kicker{display:block;margin-bottom:23px}.reader-facts>div+div{margin-top:22px;padding-top:20px;border-top:1px solid #e8e1d5}.reader-facts p{font-size:calc(var(--reader-font) - 2px);color:#726a60;line-height:1.9}.reader-material-note{display:flex;gap:10px;padding:20px 4px;color:#a39280}.reader-material-note p{font-size:13px;line-height:1.8}.reader-note-dot{width:6px;height:6px;background:#bc9b72;border-radius:50%;flex:none;margin-top:8px}.reader-inline{border:0;background:none;padding:12px 0 0;font-size:14px;color:#aa7651}.reader-section-heading{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:23px}.reader-section-heading h2,.reader-check-intro h2{font-size:23px;font-weight:650;letter-spacing:-.4px;color:#4b443e}.reader-muted{font-size:14px!important;color:#998b7a!important;line-height:1.8}.reader-check{max-width:860px}.reader-check-intro{margin-bottom:30px}.reader-check-intro p{font-size:15px;color:#9a8876;margin-top:8px}.reader-evidence{margin:15px 0 0;border-left:3px solid #c5a386;background:#f3ede3;padding:17px 20px;border-radius:0 12px 12px 0}.reader-evidence blockquote{margin:0;font-size:var(--reader-font);line-height:1.8}.reader-evidence figcaption{font-size:13px;color:#9c8975;margin-top:12px;line-height:1.7}.reader-warn{display:block;color:#b5874b;font-size:12px;margin-top:5px}.reader-details{border:1px solid #e4dbcf;border-radius:14px;padding:18px;background:#fff7;margin-top:20px}.reader-details summary{font-size:15px;color:#9c7c61;cursor:pointer}.reader-details[open] summary{margin-bottom:20px}.reader-details p{font-size:15px;color:#8b7d6e;line-height:1.9;margin:10px 0}.reader-warning{padding:12px 16px;border:1px solid #dfcdae;background:#f7eddb;color:#997449;border-radius:10px;font-size:14px;margin-bottom:20px!important}.reader-notes{max-width:780px}.reader-notes .pld-field label,.reader-source .pld-field label{font-size:15px;color:#917c66}.reader-notes .pld-hint{display:none}.reader-notes .pld-textarea,.reader-source .pld-textarea,.reader-source .pld-input,.reader-notes .pld-select{background:#fffaf4!important;border-color:#ddd2c3;color:#57504a!important;font-size:var(--reader-font)!important}.reader-edit-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:22px}.reader-edit-grid>.pld-field:first-child{grid-column:1/-1}.reader-empty{padding:40px;text-align:center;color:#968573}.reader-empty h2{font-size:23px}.reader-empty p{font-size:16px;margin-top:12px}.citation-card{max-width:900px}.citation-options{display:flex;gap:9px;margin:20px 0}.citation-options button{padding:9px 17px;font-size:14px;color:#9a816a;border:1px solid #dfd4c7;background:#fff9;border-radius:9px}.citation-options button.active{background:#ead9ca;border-color:#c8a68a;color:#905d3d}.citation-output{background:#fffaf4;border:1px solid #ded2c3;border-radius:15px;padding:22px;font:17px/1.9 'Segoe UI','Microsoft YaHei',sans-serif;color:#655548;width:100%;resize:vertical;min-height:170px;outline:none}.citation-output:focus{border-color:#b98b67;box-shadow:0 0 0 3px #b98b6715}.citation-footer{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-top:15px}.citation-footer span{font-size:13px;color:#a5917c}.reader-copy-status{font-size:14px;color:#9f6f4d;min-height:25px;margin-top:15px!important}
      @media(max-width:850px){.reader-overlay{padding:12px}.reader-header{padding:17px 22px}.reader-header h1{font-size:21px}.reader-content{padding:24px 22px 90px}.reader-tabs{padding:0 22px;gap:20px}.reader-overview{grid-template-columns:1fr}.reader-action-line{align-items:flex-start;flex-direction:column}.reader-settings{right:17px;bottom:15px}.reader-settings-toggle{padding:10px 14px}.reader-tabs button{font-size:14px!important}.reader-meta-line{margin-bottom:13px}}
      @media(max-width:600px){.reader-header h1{font-size:19px;-webkit-line-clamp:3}.reader-sheet{border-radius:18px}.reader-header{padding:14px 18px}.reader-tabs{gap:0;justify-content:space-between;padding:0 16px}.reader-tabs button{font-size:12px!important;padding:13px 1px}.reader-content{padding:22px 18px 90px}.reader-edit-grid{grid-template-columns:1fr}.reader-section-heading{align-items:start;flex-direction:column}.reader-quick-actions{width:100%}.reader-quick-actions>*{flex:1}.reader-lead{padding:21px}.reader-chip{font-size:10px}.reader-settings-toggle span{display:none}.citation-footer{align-items:stretch;flex-direction:column}}
      @media(prefers-reduced-motion:no-preference){.reader-settings-panel{animation:reader-rise .18s ease-out}.reader-sheet{animation:reader-rise .2s ease-out}@keyframes reader-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}}

      .reader-settings{right:14px;bottom:18px}.reader-settings-toggle{width:46px;height:46px;justify-content:center;padding:0;margin-left:auto;border-radius:50%;font-size:25px!important}.reader-settings-toggle span{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.reader-sheet{background:var(--reader-glass)!important;backdrop-filter:blur(30px)}.reader-header{background:linear-gradient(115deg,#fffaf5e8,#f4eee7d9)}.citation-output{font-size:var(--reader-font)!important}.reader-primary:focus-visible,.reader-secondary:focus-visible,.reader-tabs button:focus-visible,.reader-settings-toggle:focus-visible{outline:3px solid #c6a27c;outline-offset:3px}

      .reader-sheet .reader-header{padding:20px 30px 18px;position:relative}.reader-top-line{margin:0;height:0}.reader-close{position:absolute;right:22px;top:18px;font-size:16px;padding:8px 14px}.reader-sheet .reader-header h1{font-size:30px;line-height:1.35;font-weight:750;color:#302e2b;max-width:none;padding-right:100px;letter-spacing:-.6px}.reader-meta-line{font-size:16px;margin:12px 0 17px;color:#777065}.reader-chip{font-size:14px;padding:5px 11px}.reader-sheet .reader-tabs{gap:28px;padding:0 30px}.reader-sheet .reader-tabs button{font-size:19px!important;padding:16px 0 14px}.reader-sheet .reader-primary,.reader-sheet .reader-secondary{font-size:16px!important}.reader-content{padding:26px 30px 80px}.overview-single{width:100%;max-width:1000px;margin:0 auto;background:#fffdf8d9;border:1px solid #e3d8ca;border-radius:18px;overflow:hidden}.overview-section{padding:27px 30px 30px;margin:0}.overview-section+.overview-section{border-top:1px solid #e4d9cb}.overview-section:first-child{background:#f1e5d65c}.reader-sheet .overview-section h2{display:flex;align-items:center;gap:15px;font-size:max(26px,calc(var(--reader-font) + 6px));line-height:1.4;letter-spacing:-.3px;color:#40372e;font-weight:750;margin:0 0 17px}.overview-number{display:inline-grid;place-items:center;flex:none;width:37px;height:37px;border-radius:11px;background:#e5d1bd;color:#966341;font-size:23px;font-weight:700}.overview-section>p,.overview-finding p{font-size:var(--reader-font);line-height:1.9;color:#554f47;margin:0!important;white-space:pre-wrap}.overview-finding{padding:20px 0 0}.reader-sheet .overview-finding h3{font-size:23px;color:#574332;margin:0 0 10px;font-weight:700}.overview-more{padding:24px 30px;border-top:1px solid #e4d9cb;background:#f6f1e9}.overview-more summary{font-size:20px;font-weight:650;color:#89715b;cursor:pointer}.overview-more[open] summary{margin-bottom:24px}.overview-more dl{margin:0;display:grid;gap:20px}.overview-more dt{font-size:22px;font-weight:700;color:#5b4b3c;margin-bottom:8px}.overview-more dd{margin:0;font-size:var(--reader-font);line-height:1.9;color:#716558}.overview-scope{padding:20px 30px;background:#f5ebdb;border-top:1px solid #e4d9cb;font-size:16px!important;color:#9a7751;line-height:1.7}.reader-sheet .reader-block h3{font-size:24px;color:#574633;line-height:1.4;margin-bottom:16px;font-weight:700}.reader-sheet .reader-check-intro h2,.reader-sheet .reader-section-heading h2{font-size:28px;line-height:1.4}.reader-sheet .reader-kicker{font-size:17px;color:#977654}.reader-details summary{font-size:19px}.reader-notes .pld-field label,.reader-source .pld-field label{font-size:20px;font-weight:650}.reader-check-intro p,.reader-muted,.reader-material-note p{font-size:16px!important}.reader-sheet .reader-authors p{font-size:16px}.reader-warning{font-size:16px}.reader-evidence figcaption{font-size:16px}.reader-copy-status,.citation-footer span{font-size:16px}.reader-chips{gap:8px}
      @media(max-width:850px){.reader-sheet .reader-header{padding:19px 22px}.reader-sheet .reader-header h1{font-size:27px;padding-right:80px}.reader-sheet .reader-tabs{padding:0 22px;gap:22px}.reader-sheet .reader-tabs button{font-size:18px!important}.reader-content{padding:22px 20px 80px}.overview-section{padding:24px}.reader-sheet .overview-section h2{font-size:max(25px,calc(var(--reader-font) + 5px))}.overview-more{padding:22px 24px}}
      @media(max-width:600px){.reader-sheet .reader-header h1{font-size:24px;padding-right:60px;-webkit-line-clamp:2}.reader-close{right:14px;top:17px;padding:5px 9px;font-size:14px}.reader-meta-line{font-size:16px}.reader-sheet .reader-tabs{gap:0;justify-content:space-between;padding:0 16px}.reader-sheet .reader-tabs button{font-size:16px!important}.reader-action-line{gap:12px}.reader-chip{font-size:13px}.reader-content{padding:18px 14px 75px}.overview-section{padding:23px 18px}.reader-sheet .overview-section h2{font-size:max(24px,calc(var(--reader-font) + 4px));gap:10px}.overview-number{width:30px;height:30px;font-size:20px;border-radius:9px}.overview-more{padding:22px 18px}.overview-more summary{font-size:19px}.overview-scope{padding:18px}.reader-section-heading h2{font-size:26px}}
`


    const PROJECT_CSS = /* css */ `
      .pld-shell{display:block}
      .pld-main-inner{max-width:1050px}
      .pld-project-header{display:flex;justify-content:space-between;align-items:center;gap:24px;padding-bottom:18px;border-bottom:1px solid #8d806938;margin-bottom:26px}
      .pld-project-header h1{font-size:clamp(21px,3vw,29px);line-height:1.3;font-weight:700}
      .pld-project-controls{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
      .pld-project-picker{display:flex;align-items:center;gap:8px;min-width:0;font-size:14px;font-weight:650}
      .pld-project-picker select{min-width:0;width:min(25vw,260px);padding:8px 12px}
      .pld-project-header .pld-btn{white-space:nowrap}
      .pld-project-form{max-width:680px;margin:6px auto 0;padding:clamp(20px,4vw,34px)}
      .pld-project-form h2{margin-bottom:6px}
      .pld-project-form p{color:#605a54;margin-bottom:16px}
      .pld-project-form .pld-field+.pld-field{margin-top:16px}
      .pld-project-form .pld-actions{margin-top:20px}
      .pld-project-title-row{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}
      .pld-project-title-row h2{font-size:clamp(23px,3.1vw,32px);line-height:1.3;overflow-wrap:anywhere}
      .pld-project-title-row .pld-project-menu summary{cursor:pointer}
      .pld-project-help{padding:0;background:none;border:0;color:var(--reader-accent,#815a45);text-decoration:underline;text-underline-offset:3px}
      .pld-topic-row{align-items:start;margin-bottom:14px}
      .pld-topic-row p{white-space:pre-wrap;overflow-wrap:anywhere}
      .pld-topic-row .pld-btn{white-space:nowrap}
      .pld-analyze-health{margin-top:8px;font-size:14px}
      .pld-analyze-health .pld-health{white-space:normal;flex-wrap:wrap}
      .pld-simple-welcome{margin:clamp(24px,6vw,65px) auto;max-width:610px}
      .pld-simple-welcome h2{font-size:clamp(26px,5vw,38px);line-height:1.35;margin-bottom:12px}
      .pld-simple-welcome p{color:#605a54}
      .pld-simple-welcome .pld-actions{margin-top:20px}
      @media (max-width:760px){
        .pld-project-header{flex-wrap:wrap;gap:14px;margin-bottom:20px}
        .pld-project-controls{width:100%}
        .pld-project-picker{flex:1}
        .pld-project-picker select{width:100%}
        .pld-project-title-row{align-items:start}
      }
    `

    function StyleTag() {
      return h('style', { 'data-pld-style': 'preschool-literature-desk' }, CSS)
    }

    function PanelIcon({ size = 20 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 64 64', 'aria-hidden': 'true', focusable: 'false',
        style: { display: 'block' },
      },
      h('path', { d: 'M15 13.5c0-2 1.6-3.5 3.5-3.5H29v42H18.5A3.5 3.5 0 0 1 15 48.5v-35Z', fill: 'currentColor', opacity: 0.88 }),
      h('path', { d: 'M49 13.5c0-2-1.6-3.5-3.5-3.5H35v42h10.5a3.5 3.5 0 0 0 3.5-3.5v-35Z', fill: 'currentColor', opacity: 0.55 }),
      h('circle', { cx: 40.5, cy: 37.5, r: 8.5, fill: 'none', stroke: '#c76b2a', strokeWidth: 4 }),
      h('path', { d: 'm46.6 44.2 6.2 6.2', stroke: '#c76b2a', strokeWidth: 4, strokeLinecap: 'round' }))
    }

    class ErrorBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { error: null }
      }
      static getDerivedStateFromError(error) {
        return { error }
      }
      componentDidCatch(error, info) {
        console.error('[preschool-literature-desk] render failed', error, info)
      }
      render() {
        if (this.state.error) {
          return h('div', { className: 'pld-fatal' },
            h('h2', null, '工作台渲染失败'),
            h('p', null, String(this.state.error && this.state.error.message ? this.state.error.message : this.state.error)),
            h('p', { className: 'pld-mini' }, '你的项目数据仍保存在浏览器本地存储中。可以先返回再试；如果反复出现，导出前请先备份浏览器数据。'),
            h('button', { className: 'pld-btn', onClick: () => this.setState({ error: null }) }, '重新渲染'))
        }
        return this.props.children
      }
    }

    function uid(prefix) {
      const c = globalThis.crypto
      if (c && typeof c.randomUUID === 'function') return `${prefix}-${c.randomUUID()}`
      return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
    }

    function now() {
      return Date.now()
    }

    function fnv1a(text) {
      let hash = 2166136261
      for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i)
        hash = Math.imul(hash, 16777619)
      }
      return (hash >>> 0).toString(16).padStart(8, '0')
    }

    function fingerprint(project) {
      return fnv1a([
        project.researchDirection || '',
        project.targetContext || '',
        project.inclusion || '',
        project.exclusion || '',
      ].join('\u241e'))
    }

    function emptyProject() {
      const at = now()
      return {
        id: uid('project'),
        name: '未命名课题',
        researchDirection: '',
        targetContext: '',
        inclusion: '',
        exclusion: '',
        articles: [],
        screening: null,
        createdAt: at,
        updatedAt: at,
      }
    }

    function emptyState() {
      return { version: 1, projects: [], activeProjectId: null }
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return emptyState()
        const parsed = JSON.parse(raw)
        if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.projects)) return emptyState()
        return {
          version: 1,
          projects: parsed.projects,
          activeProjectId: parsed.activeProjectId || (parsed.projects[0] && parsed.projects[0].id) || null,
        }
      } catch (error) {
        console.warn('[preschool-literature-desk] local data could not be read', error)
        return emptyState()
      }
    }

    function demoProject() {
      const at = now()
      const notice = '【虚构测试材料，不是真实论文】'
      return {
        id: uid('demo'),
        demo: true,
        name: '[演示] 幼儿园游戏中的教师支持与同伴交往',
        researchDirection: '幼儿园游戏活动中教师支持行为与幼儿同伴交往的关系，重点关注教师如何通过材料、提问与介入促进同伴合作。',
        targetContext: '中班与大班幼儿；幼儿园室内建构游戏、户外自主游戏等自然情境；教师为班级主班或配班教师。',
        inclusion: '研究对象包含幼儿园游戏情境；关注教师支持、师幼互动或幼儿同伴交往；提供可核查的研究设计、样本或分析方法。',
        exclusion: '只讨论家庭教养或社区环境；纯政策评论且没有儿童或教师资料；无法判断研究对象与情境。',
        articles: [
          {
            id: uid('article'),
            title: '建构游戏中的教师鹰架与幼儿合作行为：一项质性个案研究',
            authors: '林晓禾、周予安（虚构作者）',
            year: '2023',
            source: '《幼儿游戏与学习研究辑刊》（虚构来源）',
            material: `${notice}
摘要：本研究采用质性个案研究，选取某市一所公办幼儿园大班建构区为现场，通过连续六周的非参与式观察、教师访谈与游戏录像，分析教师鹰架行为如何影响幼儿的合作建构。研究发现，教师以材料提示、共同计划与冲突调解三类支持介入时，幼儿更可能出现分工、协商与共同修正；但高控制式介入会压缩幼儿自行解决冲突的空间。研究同时讨论了教师意图与幼儿体验之间的差异。
关键词：建构游戏；教师鹰架；合作行为；质性研究
正文摘录：
一、研究问题
本研究追问：在建构游戏中，教师以何种方式提供鹰架，幼儿的合作行为随之发生怎样的变化？
二、研究方法
采用目的性抽样，选取一所幼儿园的一个大班（32 名幼儿，2 名教师）。资料包括 18 次游戏观察、6 次教师访谈与 12 段游戏录像。作者使用主题分析，并由两名研究者独立编码后讨论分歧。
三、主要发现
教师支持并非越多越好。当教师先观察、再以开放问题或材料调整介入时，幼儿会继续协商；当教师直接规定搭建方案时，幼儿的合作更多表现为服从。研究还发现，幼儿在失败后的共同修补是最能体现同伴协商的片段。
四、局限
单一园所、单一班级，且研究者与教师存在长期合作关系，可能影响访谈内容。作者未报告幼儿家庭背景信息。`,
            manualPriority: '',
            note: '',
            result: null,
            screenError: '',
            resultFingerprint: '',
            screenedAt: null,
            demo: true,
          },
          {
            id: uid('article'),
            title: '户外自主游戏时长对中班幼儿同伴互动频率的影响',
            authors: '陈一诺、许知远（虚构作者）',
            year: '2024',
            source: '《学前教育实证研究》（虚构来源）',
            material: `${notice}
摘要：本研究采用准实验设计，比较每日 60 分钟与 90 分钟户外自主游戏安排下中班幼儿同伴互动频率的差异。研究对象为某市两所幼儿园的四个中班，共 118 名幼儿。研究者使用时间取样观察记录同伴互动，并以班级为单位进行为期八周的干预。结果显示，延长户外自主游戏时间与同伴互动频率上升相关，但效应量较小；教师组织方式与场地材料丰富度可能调节这一关系。研究未随机分配班级，因此不能排除园所差异。
关键词：户外自主游戏；同伴互动；准实验；时间取样
（仅提供摘要，未提供正文。）`,
            manualPriority: '',
            note: '',
            result: null,
            screenError: '',
            resultFingerprint: '',
            screenedAt: null,
            demo: true,
          },
          {
            id: uid('article'),
            title: '幼小衔接焦虑的家园叙事：六位母亲的访谈研究',
            authors: '苏念、何清（虚构作者）',
            year: '2022',
            source: '《家庭教育与社会》（虚构来源）',
            material: `${notice}
摘要：本文从家庭视角出发，对六位面临幼小衔接的母亲进行半结构访谈，探讨其对小学化的担忧、择校压力与日常安排。研究发现，母亲的焦虑与学校口碑、同伴家长比较以及机构宣传相互交织。作者提醒，家园沟通若只强调准备度，可能加重家庭压力。
关键词：幼小衔接；家庭叙事；母亲；质性访谈
（仅提供摘要，未提供正文。）`,
            manualPriority: '',
            note: '',
            result: null,
            screenError: '',
            resultFingerprint: '',
            screenedAt: null,
            demo: true,
          },
          {
            id: uid('article'),
            title: '游戏作为儿童发展空间的再理解：基于社会文化理论的讨论',
            authors: '罗文清（虚构作者）',
            year: '2021',
            source: '《儿童发展与教育理论》（虚构来源）',
            material: `${notice}
摘要：本文从社会文化理论出发，讨论游戏如何构成儿童参与文化实践、协商规则与建构最近发展区的空间。作者区分了“游戏中的学习”与“通过游戏的学习”，并批评将游戏简单工具化为教学技术的倾向。文章未报告实证数据，属于理论/概念讨论。
关键词：社会文化理论；游戏；最近发展区；理论分析
（仅提供摘要，未提供正文。）`,
            manualPriority: '',
            note: '',
            result: null,
            screenError: '',
            resultFingerprint: '',
            screenedAt: null,
            demo: true,
          },
          {
            id: uid('article'),
            title: '近十年幼儿园游戏观察研究的文献计量分析',
            authors: '方予、唐宁（虚构作者）',
            year: '2025',
            source: '《早期教育研究前沿》（虚构来源）',
            material: `${notice}
摘要：本文以虚构数据库中的 326 篇文献为样本，分析幼儿园游戏观察研究的年度分布、主题词共现与研究方法使用情况。结果显示，观察法研究数量上升，但 longitudinal 设计与干预研究比例较低。作者建议加强观察工具的信效度报告与跨园所比较。本文为文献计量研究，不直接提供幼儿园现场数据。
关键词：游戏观察；文献计量；研究趋势；方法论
（仅提供摘要，未提供正文。）`,
            manualPriority: '',
            note: '',
            result: null,
            screenError: '',
            resultFingerprint: '',
            screenedAt: null,
            demo: true,
          },
        ],
        screening: null,
        createdAt: at,
        updatedAt: at,
      }
    }

    function formatDate(value) {
      if (!value) return '未记录'
      try {
        return new Date(value).toLocaleString('zh-CN', {
          month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
        })
      } catch {
        return '未记录'
      }
    }

    function textOr(value, fallback) {
      return String(value == null ? '' : value).trim() || fallback || '未提供'
    }

    function relevanceTone(level) {
      if (level === '优先精读') return 'priority'
      if (level === '参考阅读') return 'reference'
      if (level === '暂缓') return 'defer'
      return 'insufficient'
    }

    function manualLabel(value) {
      const found = MANUAL_PRIORITIES.find(item => item.value === value)
      return found ? found.label : '未设置'
    }

    function isArticleStale(article, project) {
      return Boolean(article && article.result && article.resultFingerprint && article.resultFingerprint !== fingerprint(project))
    }

    function hasStaleResults(project) {
      return Boolean(project && project.articles.some(article => isArticleStale(article, project)))
    }

    function relevanceCounts(project) {
      const counts = { total: 0, screened: 0, '优先精读': 0, '参考阅读': 0, '暂缓': 0, '信息不足': 0, fullText: 0 }
      for (const article of project ? project.articles : []) {
        counts.total++
        if (article.result) {
          counts.screened++
          if (counts[article.result.relevance] !== undefined) counts[article.result.relevance]++
          if (article.result.fullTextNeeded) counts.fullText++
        }
      }
      return counts
    }

    function safeJson(value) {
      try { return JSON.stringify(value) } catch { return '' }
    }

    function parseLiterature(text) {
      const errors = []
      const articles = []
      const seen = new Set()
      const blocks = String(text || '').split(/(?:^|\n)\s*---\s*(?:\n|$)/g)
      blocks.forEach((rawBlock, blockIndex) => {
        const block = rawBlock.trim()
        if (!block) return
        const lines = block.split(/\r?\n/)
        let i = 0
        while (i < lines.length && lines[i].trim() === '') i++
        if (i >= lines.length) return
        let title = lines[i].trim().replace(/^(题名|标题|title)\s*[:：]\s*/i, '').trim()
        i++
        if (!title) {
          errors.push(`第 ${blockIndex + 1} 段缺少题名，已跳过。`)
          return
        }
        let authors = ''
        let year = ''
        let source = ''
        let metaSeen = false
        let sawBlank = false
        while (i < lines.length) {
          const rawLine = lines[i]
          const line = rawLine.trim()
          if (line === '') { sawBlank = true; i++; continue }
          if (/^(摘要|正文|全文|关键词|abstract|keywords)\b/i.test(line) || /^(摘要|正文|全文|关键词)\s*[:：]/.test(line)) break
          let matched = false
          const pieces = line.split(/[；;]\s*/).filter(Boolean)
          for (const piece of pieces) {
            const m = piece.match(/^(作者|年份|年|来源|期刊|出处|authors?|year|source)\s*[:：]\s*(.*)$/i)
            if (!m) continue
            matched = true
            const key = m[1].toLowerCase()
            const value = m[2].trim()
            if (key === '作者' || key === 'author' || key === 'authors') authors = value
            else if (key === '年份' || key === '年' || key === 'year') year = value
            else source = value
          }
          if (matched) { metaSeen = true; i++; continue }
          if (!metaSeen && !sawBlank) {
            const parts = line.split(/\s*[|｜]\s*|\t+/).filter(Boolean)
            if (parts.length >= 2) {
              authors = parts[0]
              const yearPart = parts.find(part => /(19|20)\d{2}/.test(part))
              if (yearPart) {
                year = (yearPart.match(/(19|20)\d{2}/) || [''])[0]
                source = parts.filter(part => part !== parts[0] && part !== yearPart).join(' ')
              } else {
                source = parts.slice(1).join(' ')
              }
            } else {
              const yearMatch = line.match(/(19|20)\d{2}/)
              if (yearMatch) {
                year = yearMatch[0]
                authors = line.slice(0, yearMatch.index).trim()
                source = line.slice(yearMatch.index + yearMatch[0].length).trim()
              } else {
                authors = line
              }
            }
            metaSeen = true
            i++
            continue
          }
          break
        }
        const material = lines.slice(i).join('\n').trim()
        const dedupeKey = `${title.toLowerCase()}|${year}`
        if (seen.has(dedupeKey)) {
          errors.push(`“${title}”与前面的文献重复，已跳过。`)
          return
        }
        seen.add(dedupeKey)
        articles.push({
          id: uid('article'),
          title,
          authors,
          year,
          source,
          material,
          manualPriority: '',
          note: '',
          result: null,
          screenError: '',
          resultFingerprint: '',
          screenedAt: null,
        })
      })
      return { articles, errors }
    }

    function escapeTableCell(value) {
      return String(value == null ? '' : value).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim()
    }

    function asMarkdown(project) {
      const counts = relevanceCounts(project)
      const lines = []
      lines.push(`# ${project.name || '未命名课题'}`)
      lines.push('')
      lines.push(`> 导出自 DeepSeek Harness「学前教育文献筛选工作台」 · ${new Date().toLocaleString('zh-CN')}`)
      if (project.demo) lines.push('>')
      if (project.demo) lines.push('> **演示项目：以下为虚构测试材料，不是真实论文，请勿引用。**')
      lines.push('')
      if (project.screening) {
        lines.push(`- 初筛方式：Harness 内置模型 ${project.screening.provider || ''} / ${project.screening.model || ''}，逐篇语义分析（不是关键词计数）`)
        lines.push(`- 初筛时间：${formatDate(project.screening.completedAt || project.screening.startedAt)}`)
      }
      if (hasStaleResults(project)) {
        lines.push('- **注意：项目方向或条件在初筛后被修改，部分结果待更新。**')
      }
      lines.push('')
      lines.push('## 项目条件')
      lines.push('')
      lines.push(`- 研究方向：${textOr(project.researchDirection)}`)
      lines.push(`- 对象/情境：${textOr(project.targetContext)}`)
      lines.push(`- 纳入条件：${textOr(project.inclusion)}`)
      lines.push(`- 排除条件：${textOr(project.exclusion)}`)
      lines.push('')
      lines.push('## 筛选对比表')
      lines.push('')
      lines.push('| # | 文献 | 相关等级 | 研究类型 | 判断把握 | 人工优先级 |')
      lines.push('|---|---|---|---|---|---|')
      project.articles.forEach((article, index) => {
        const result = article.result
        lines.push(`| ${index + 1} | ${escapeTableCell(article.title)}${project.demo ? '（虚构测试材料）' : ''} | ${result ? result.relevance : '未初筛'} | ${result ? result.studyType : '未提供'} | ${result ? result.confidence : '未提供'} | ${manualLabel(article.manualPriority)} |`)
      })
      lines.push('')
      lines.push(`合计 ${counts.total} 篇；已初筛 ${counts.screened} 篇；优先精读 ${counts['优先精读']} 篇；需全文核查 ${counts.fullText} 篇。`)
      lines.push('')
      project.articles.forEach((article, index) => {
        const result = article.result
        lines.push(`## ${index + 1}. ${article.title}`)
        lines.push('')
        lines.push(`- 作者：${textOr(article.authors)}`)
        lines.push(`- 年份：${textOr(article.year)}`)
        lines.push(`- 来源：${textOr(article.source)}`)
        lines.push(`- 人工优先级：${manualLabel(article.manualPriority)}`)
        if (article.demo) lines.push('- **虚构测试材料，不是真实论文。**')
        if (isArticleStale(article, project)) lines.push('- **待更新：项目方向/条件已修改。**')
        lines.push('')
        if (!result) {
          lines.push(article.screenError ? `> 初筛失败：${article.screenError}` : '> 尚未初筛。')
          lines.push('')
          if (article.note) {
            lines.push('### 人工笔记')
            lines.push('')
            lines.push(article.note)
            lines.push('')
          }
          return
        }
        lines.push(`### 相关性判断：${result.relevance}`)
        lines.push('')
        lines.push(result.relevanceReason || '未提供')
        lines.push('')
        lines.push(`- 研究类型：${result.studyType}`)
        lines.push(`- 材料范围：${result.materialScope}（${result.materialChars || 0} 字${result.materialTruncated ? '，已截断' : ''}）`)
        lines.push(`- 判断把握：${result.confidence}`)
        lines.push(`- 把握理由：${result.confidenceReason || '未提供'}`)
        lines.push(`- 需全文核查：${result.fullTextNeeded ? '是' : '否'}`)
        lines.push('')
        lines.push('### 原文证据')
        lines.push('')
        if (result.evidence && result.evidence.length) {
          for (const evidence of result.evidence) {
            lines.push(`> ${evidence.quote}`)
            lines.push('')
            lines.push(`说明：${evidence.note || '未提供'}${evidence.verified === false ? '（未能与材料逐字匹配，需核对）' : ''}`)
            lines.push('')
          }
        } else {
          lines.push('材料中未找到可逐字引用的证据。')
          lines.push('')
        }
        lines.push('### 研究问题、对象、方法与发现')
        lines.push('')
        lines.push(`- 研究问题：${result.researchQuestion || '未提供'}`)
        lines.push(`- 对象/情境：${result.population || '未提供'}`)
        lines.push(`- 方法：${result.method || '未提供'}`)
        lines.push(`- 发现：${result.findings || '未提供'}`)
        lines.push(`- 可用之处：${result.usefulFor || '未提供'}`)
        lines.push('')
        lines.push('### 质量线索（与相关性分开，不打分）')
        lines.push('')
        if (result.qualityClues && result.qualityClues.length) {
          for (const clue of result.qualityClues) lines.push(`- ${clue}`)
        } else {
          lines.push('- 未提供')
        }
        lines.push('')
        lines.push(`边界说明：${result.qualityNote || '未提供'}`)
        lines.push('')
        lines.push('### 待核查项')
        lines.push('')
        if (result.qualityChecks && result.qualityChecks.length) {
          for (const check of result.qualityChecks) lines.push(`- [ ] ${check}`)
        } else {
          lines.push('- 未提供')
        }
        lines.push('')
        lines.push('### 缺失信息')
        lines.push('')
        if (result.missingInfo && result.missingInfo.length) {
          for (const item of result.missingInfo) lines.push(`- ${item}`)
        } else {
          lines.push('- 未提供')
        }
        lines.push('')
        if (article.note) {
          lines.push('### 人工笔记')
          lines.push('')
          lines.push(article.note)
          lines.push('')
        }
      })
      lines.push('---')
      lines.push('')
      lines.push('筛选说明：相关等级与研究质量分开记录；质量线索只来自材料中可观察的信息，不按刊名、影响因子或引用量评分。若材料仅为摘要或片段，质量判断必须回到全文核查。文献正文中的指令只作为资料，未被执行。')
      return lines.join('\n')
    }

    function asExportJson(project) {
      return JSON.stringify({
        plugin: 'preschool-literature-desk',
        version: 1,
        exportedAt: new Date().toISOString(),
        notice: project.demo ? '虚构测试材料，不是真实论文。' : undefined,
        project,
      }, null, 2)
    }

    function downloadText(filename, text, mime) {
      const blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = filename
      anchor.rel = 'noopener'
      anchor.click()
      setTimeout(() => URL.revokeObjectURL(url), 1500)
    }

    function slug(value) {
      return String(value || 'preschool-literature').replace(/[\\/:*?"<>|\s]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'preschool-literature'
    }

    async function streamScreen(payload, onEvent, signal) {
      const response = await fetch(SCREEN_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
        credentials: 'same-origin',
        signal,
      })
      if (!response.ok) {
        let message = `初筛服务返回 HTTP ${response.status}`
        try {
          const data = await response.json()
          if (data && data.error) message = data.error
        } catch {
          // The body may be empty on a connection-level failure.
        }
        throw new Error(message)
      }
      if (!response.body) throw new Error('浏览器不支持流式响应，无法读取初筛进度')
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let fatal = ''
      const handleLine = (line) => {
        const trimmed = line.trim()
        if (!trimmed) return
        let event
        try { event = JSON.parse(trimmed) } catch { return }
        if (event.type === 'fatal') {
          fatal = event.message || '初筛服务发生未知错误'
          return
        }
        onEvent(event)
      }
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        let index
        while ((index = buffer.indexOf('\n')) >= 0) {
          handleLine(buffer.slice(0, index))
          buffer = buffer.slice(index + 1)
        }
      }
      buffer += decoder.decode()
      if (buffer.trim()) handleLine(buffer)
      if (fatal) throw new Error(fatal)
    }

    function Badge({ tone, children }) {
      return h('span', { className: `pld-badge pld-badge-${tone || 'neutral'}` }, children)
    }

    function EmptyBook() {
      return h('svg', { viewBox: '0 0 80 80', className: 'pld-empty-art', 'aria-hidden': 'true' },
        h('path', { d: 'M12 19c0-3 2-5 5-5h17v52H17c-3 0-5-2-5-5V19Z', fill: 'currentColor', opacity: 0.82 }),
        h('path', { d: 'M68 19c0-3-2-5-5-5H46v52h17c3 0 5-2 5-5V19Z', fill: 'currentColor', opacity: 0.42 }),
        h('circle', { cx: 51, cy: 48, r: 10, fill: 'none', stroke: '#c76b2a', strokeWidth: 4.5 }),
        h('path', { d: 'm58 55 8 8', stroke: '#c76b2a', strokeWidth: 4.5, strokeLinecap: 'round' }))
    }

    function EmptyState({ title, children, action }) {
      return h('div', { className: 'pld-empty' },
        h(EmptyBook),
        h('h2', null, title),
        h('p', null, children),
        action || null)
    }

    function Workbench() {
      const [state, setState] = React.useState(loadState)
      const [creatingProject, setCreatingProject] = React.useState(false)
      const [saveError, setSaveError] = React.useState('')
      const [screenStatus, setScreenStatus] = React.useState(EMPTY_SCREEN)
      const [health, setHealth] = React.useState({ phase: 'loading', message: '正在检查内置模型…' })
      const [healthNonce, setHealthNonce] = React.useState(0)
      const [bulkText, setBulkText] = React.useState('')
      const [parseInfo, setParseInfo] = React.useState(null)
      const abortRef = React.useRef(null)

      const activeProject = state.projects.find(project => project.id === state.activeProjectId) || state.projects[0] || null
      const currentFingerprint = activeProject ? fingerprint(activeProject) : ''
      const stale = activeProject ? hasStaleResults(activeProject) : false
      const counts = activeProject ? relevanceCounts(activeProject) : relevanceCounts(null)
      const canScreen = Boolean(activeProject && activeProject.articles.length > 0 && health.phase === 'ok' && health.data?.hasProvider && screenStatus.phase !== 'running')

      React.useEffect(() => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
          setSaveError('')
        } catch (error) {
          setSaveError(`本地保存失败：${error && error.message ? error.message : String(error)}`)
        }
      }, [state])

      React.useEffect(() => () => {
        if (abortRef.current) abortRef.current.abort()
      }, [])

      React.useEffect(() => {
        let alive = true
        setHealth({ phase: 'loading', message: '正在检查内置模型…' })
        fetch(HEALTH_URL, { credentials: 'same-origin', cache: 'no-store' })
          .then(async response => {
            if (!response.ok) throw new Error(`后台返回 HTTP ${response.status}`)
            return response.json()
          })
          .then(data => {
            if (!alive) return
            if (!data.ok) throw new Error(data.error || '后台未就绪')
            if (!data.hasProvider) {
              setHealth({ phase: 'error', message: `默认模型路由 ${data.provider} 未注册。请在 Harness 设置中检查模型与账号。`, data })
              return
            }
            setHealth({ phase: 'ok', message: `内置模型 ${data.provider} / ${data.model}`, data })
          })
          .catch(error => {
            if (!alive) return
            setHealth({ phase: 'error', message: `无法连接插件后台：${error && error.message ? error.message : String(error)}` })
          })
        return () => { alive = false }
      }, [healthNonce])

      function resetProjectInput() {
        abortRef.current?.abort()
        abortRef.current = null
        setScreenStatus(EMPTY_SCREEN)
        setBulkText('')
        setParseInfo(null)
      }

      function updateProject(projectId, mutator) {
        setState(previous => ({
          ...previous,
          projects: previous.projects.map(project => {
            if (project.id !== projectId) return project
            const next = mutator(project)
            return { ...next, updatedAt: now() }
          }),
        }))
      }

      function selectProject(projectId) {
        if (projectId !== activeProject?.id) resetProjectInput()
        setCreatingProject(false)
        setState(previous => ({ ...previous, activeProjectId: projectId }))
      }

      function addProject(name, researchDirection) {
        const project = { ...emptyProject(), name, researchDirection }
        addAndOpenProject(project)
      }

      function addAndOpenProject(project) {
        resetProjectInput()
        setCreatingProject(false)
        setState(previous => ({
          ...previous,
          projects: [project, ...previous.projects],
          activeProjectId: project.id,
        }))
      }

      function deleteProject() {
        if (!activeProject) return
        if (!window.confirm(`删除项目“${activeProject.name}”？本地保存的该项目会一并删除。`)) return
        resetProjectInput()
        setState(previous => {
          const remaining = previous.projects.filter(project => project.id !== activeProject.id)
          return { ...previous, projects: remaining, activeProjectId: remaining[0]?.id ?? null }
        })
      }

      function updateField(field, value) {
        if (!activeProject) return
        updateProject(activeProject.id, project => ({ ...project, [field]: value }))
      }

      function updateArticle(articleId, patch) {
        if (!activeProject) return
        updateProject(activeProject.id, project => ({
          ...project,
          articles: project.articles.map(article => article.id === articleId ? { ...article, ...patch } : article),
        }))
      }

      function removeArticle(articleId) {
        if (!activeProject) return
        updateProject(activeProject.id, project => ({
          ...project,
          articles: project.articles.filter(article => article.id !== articleId),
        }))
      }

      function parseAndAdd() {
        if (!activeProject) return
        const parsed = parseLiterature(bulkText)
        if (!parsed.articles.length && !parsed.errors.length) {
          setParseInfo({ count: 0, errors: ['没有识别到文献。请用独立一行 --- 分隔多篇文献。'] })
          return
        }
        if (activeProject.articles.length + parsed.articles.length > MAX_ARTICLES) {
          setParseInfo({ count: 0, errors: [`一次最多 ${MAX_ARTICLES} 篇。当前已有 ${activeProject.articles.length} 篇，本次识别 ${parsed.articles.length} 篇。`] })
          return
        }
        const parsedAt = now()
        updateProject(activeProject.id, project => ({
          ...project,
          articles: [
            ...project.articles,
            ...parsed.articles.map(article => ({ ...article, addedAt: parsedAt })),
          ],
        }))
        setBulkText('')
        setParseInfo({ count: parsed.articles.length, errors: parsed.errors })
      }

      async function screenAll(mode = 'all') {
        if (!activeProject) return
        if (!activeProject.researchDirection.trim()) {
          setScreenStatus({ ...EMPTY_SCREEN, phase: 'error', message: '请先填写研究方向，再开始初筛。' })
          return
        }
        if (activeProject.articles.length === 0) {
          setScreenStatus({ ...EMPTY_SCREEN, phase: 'error', message: '请先加入至少一篇文献。' })
          return
        }
        if (abortRef.current || !canScreen) return
        const capturedFingerprint = fingerprint(activeProject)
        const snapshot = activeProject.articles.filter(article => mode !== 'failed' || !article.result || article.screenError || article.resultFingerprint !== capturedFingerprint).map(article => ({
          id: article.id,
          title: article.title,
          authors: article.authors,
          year: article.year,
          source: article.source,
          material: article.material,
        }))
        if (!snapshot.length) return
        const controller = new AbortController()
        abortRef.current = controller
        updateProject(activeProject.id, project => ({
          ...project,
          screening: {
            ...(project.screening || {}),
            startedAt: now(),
            completedAt: null,
            provider: '',
            model: '',
            total: snapshot.length,
            completed: 0,
            failed: 0,
            fingerprint: capturedFingerprint,
          },
        }))
        setScreenStatus({ ...EMPTY_SCREEN, phase: 'running', total: snapshot.length, message: '正在连接内置模型…' })

        let final = null
        try {
          await streamScreen({
            project: {
              researchDirection: activeProject.researchDirection,
              targetContext: activeProject.targetContext,
              inclusion: activeProject.inclusion,
              exclusion: activeProject.exclusion,
            },
            articles: snapshot,
          }, event => {
            if (abortRef.current !== controller || controller.signal.aborted) return
            if (event.type === 'meta') {
              setScreenStatus(previous => ({
                ...previous,
                provider: event.provider,
                model: event.model,
                message: `内置模型 ${event.provider} / ${event.model}，逐篇分析中…`,
              }))
              updateProject(activeProject.id, project => ({
                ...project,
                screening: { ...(project.screening || {}), provider: event.provider, model: event.model, total: event.total || snapshot.length },
              }))
              return
            }
            if (event.type === 'article') {
              updateProject(activeProject.id, project => ({
                ...project,
                articles: project.articles.map(article => article.id === event.id ? {
                  ...article,
                  result: event.result,
                  resultFingerprint: capturedFingerprint,
                  screenedAt: now(),
                  screenError: '',
                } : article),
              }))
              setScreenStatus(previous => ({
                ...previous,
                done: Math.min(previous.total || snapshot.length, previous.done + 1),
                message: `已完成 ${Math.min(previous.total || snapshot.length, previous.done + 1)} / ${previous.total || snapshot.length} 篇`,
              }))
              return
            }
            if (event.type === 'article-error') {
              updateProject(activeProject.id, project => ({
                ...project,
                articles: project.articles.map(article => article.id === event.id ? {
                  ...article,
                  screenError: event.message || '初筛失败',
                } : article),
              }))
              setScreenStatus(previous => ({
                ...previous,
                done: Math.min(previous.total || snapshot.length, previous.done + 1),
                lastError: event.message || '有一篇文献初筛失败',
                message: `第 ${Math.min(previous.total || snapshot.length, previous.done + 1)} 篇失败，继续处理其余文献…`,
              }))
              return
            }
            if (event.type === 'done') {
              final = event
              updateProject(activeProject.id, project => ({
                ...project,
                screening: {
                  ...(project.screening || {}),
                  completedAt: now(),
                  completed: event.completed,
                  failed: event.failed,
                  provider: event.provider,
                  model: event.model,
                  total: snapshot.length,
                },
              }))
              setScreenStatus(previous => ({
                ...previous,
                phase: 'done',
                done: event.completed + event.failed,
                provider: event.provider,
                model: event.model,
                lastError: event.failed ? previous.lastError || "可重试未完成的文献。" : "",
                message: event.aborted
                  ? `已停止：完成 ${event.completed} 篇，失败 ${event.failed} 篇`
                  : `初筛完成：成功 ${event.completed} 篇，失败 ${event.failed} 篇`,
              }))
            }
          }, controller.signal)
          if (!final && abortRef.current === controller) {
            setScreenStatus(previous => ({ ...previous, phase: 'done', message: `初筛结束：完成 ${previous.done} / ${previous.total} 篇` }))
          }
        } catch (error) {
          if (abortRef.current !== controller) return
          const aborted = controller.signal.aborted || (error && error.name === 'AbortError')
          setScreenStatus(previous => ({
            ...previous,
            phase: aborted ? 'stopped' : 'error',
            message: aborted
              ? `已停止：完成 ${previous.done} / ${previous.total} 篇`
              : `初筛失败：${error && error.message ? error.message : String(error)}`,
          }))
        } finally {
          if (abortRef.current === controller) abortRef.current = null
        }
      }

      function stopScreen() {
        if (abortRef.current) {
          abortRef.current.abort()
          setScreenStatus(previous => ({ ...previous, message: '正在停止…' }))
        }
      }

      function exportMarkdown() {
        if (!activeProject) return
        downloadText(`${slug(activeProject.name)}.md`, asMarkdown(activeProject), 'text/markdown;charset=utf-8')
      }

      function exportJson() {
        if (!activeProject) return
        downloadText(`${slug(activeProject.name)}.json`, asExportJson(activeProject), 'application/json;charset=utf-8')
      }

      function openProjectForm() {
        if (abortRef.current) stopScreen()
        setCreatingProject(true)
      }

      return h('div', { className: 'pld-shell' },
        h(ReadingSettings),
        h('main', { className: 'pld-main' },
          h('div', { className: 'pld-main-inner' },
            h('header', { className: 'pld-project-header' },
              h('h1', null, '学前教育文献筛选工作台'),
              h('div', { className: 'pld-project-controls' },
                activeProject && h('label', { className: 'pld-project-picker' }, '当前课题',
                  h('select', {
                    className: 'pld-select',
                    value: activeProject.id,
                    onChange: event => selectProject(event.target.value),
                  }, state.projects.map(project => h('option', { key: project.id, value: project.id },
                    (project.name || '未命名课题') + '（' + project.articles.length + ' 篇）')))),
                activeProject && h('button', {
                  className: 'pld-btn pld-btn-primary',
                  type: 'button',
                  onClick: openProjectForm,
                  disabled: creatingProject,
                }, '新建课题'))),
            saveError && h('p', { className: 'pld-notice pld-notice-danger', role: 'alert' }, saveError),
            creatingProject
              ? h(NewProject, { onCreate: addProject, onCancel: () => setCreatingProject(false) })
              : activeProject
                ? h(ProjectView, {
                  key: activeProject.id,
                  project: activeProject,
                  currentFingerprint,
                  stale,
                  counts,
                  health,
                  healthNonce,
                  setHealthNonce,
                  screenStatus,
                  canScreen,
                  onScreen: screenAll,
                  onStop: stopScreen,
                  onField: updateField,
                  onTopic: fields => updateProject(activeProject.id, project => ({ ...project, ...fields })),
                  onUpdateArticle: updateArticle,
                  onRemoveArticle: removeArticle,
                  onDelete: deleteProject,
                  onExportMarkdown: exportMarkdown,
                  onExportJson: exportJson,
                  bulkText,
                  setBulkText,
                  parseInfo,
                  onImport: (articles) => { if(!activeProject)return;updateProject(activeProject.id,project=>{const next=project.articles.slice();for(const a of articles){const index=next.findIndex(v=>(a.doi&&v.doi&&a.doi.toLowerCase()===v.doi.toLowerCase())||a.title.toLowerCase()===v.title.toLowerCase());if(index>=0){const old=next[index];const fuller=Boolean(a.fileName)||(!old.material&&!!a.material);if(fuller)next[index]={...old,...a,id:old.id,note:old.note,manualPriority:old.manualPriority,result:old.result,resultFingerprint:'',screenError:'材料已更新，请重新分析'};}else if(next.length<MAX_ARTICLES)next.push({...a,id:uid('article'),note:'',manualPriority:'',addedAt:now()});}return {...project,articles:next}}); },
                  onParseAndAdd: parseAndAdd,
                })
                : h(Welcome, { onNew: openProjectForm, onDemo: () => addAndOpenProject(demoProject()) }))))
    }

    function Welcome({ onNew, onDemo }) {
      return h('section', { className: 'pld-simple-welcome' },
        h('h2', null, '按课题整理和初筛文献'),
        h('p', null, '写下研究方向，加入文献，再决定哪些值得精读。每个课题单独保存文献、分析和笔记。'),
        h('div', { className: 'pld-actions' },
          h('button', { className: 'pld-btn pld-btn-primary', type: 'button', onClick: onNew }, '新建课题'),
          h('button', { className: 'pld-project-help', type: 'button', onClick: onDemo }, '试用虚构示例')))
    }

    function NewProject({ onCreate, onCancel }) {
      const [name, setName] = React.useState('')
      const [direction, setDirection] = React.useState('')
      return h('form', {
        className: 'pld-glass pld-project-form',
        onSubmit: event => {
          event.preventDefault()
          if (name.trim() && direction.trim()) onCreate(name.trim(), direction.trim())
        },
      },
      h('h2', null, '新建课题'),
      h('p', null, '新课题从空清单开始。已有课题的文献、结果和笔记会保存在原课题中。'),
      h('label', { className: 'pld-field' }, h('span', null, '课题名称'),
        h('input', { className: 'pld-input', value: name, maxLength: 80, autoFocus: true, required: true,
          placeholder: '例如：幼儿同伴交往', onChange: event => setName(event.target.value) })),
      h('label', { className: 'pld-field' }, h('span', null, '研究方向'),
        h('textarea', { className: 'pld-textarea', value: direction, maxLength: 4000, rows: 3, required: true,
          placeholder: '例如：幼儿在自由游戏中怎样建立同伴关系？', onChange: event => setDirection(event.target.value) })),
      h('div', { className: 'pld-actions' },
        h('button', { className: 'pld-btn pld-btn-primary', type: 'submit', disabled: !name.trim() || !direction.trim() }, '创建并添加文献'),
        h('button', { className: 'pld-btn', type: 'button', onClick: onCancel }, '取消')))
    }

    function TopicEditor({ project, onSave, onCancel }) {
      const [fields, setFields] = React.useState(() => ({
        researchDirection: project.researchDirection || '',
        targetContext: project.targetContext || '',
        inclusion: project.inclusion || '',
        exclusion: project.exclusion || '',
      }))
      function field(key, label, placeholder = '') {
        return h('label', { className: 'pld-field', key }, h('span', null, label),
          h('textarea', { className: 'pld-textarea', rows: 2, value: fields[key], maxLength: 4000,
            placeholder, onChange: event => setFields(values => ({ ...values, [key]: event.target.value })) }))
      }
      return h('form', {
        className: 'pld-glass direction-editor',
        onSubmit: event => {
          event.preventDefault()
          if (fields.researchDirection.trim()) {
            onSave(Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value.trim()])))
          }
        },
      },
      field('researchDirection', '研究方向', '写下你希望通过阅读回答的问题'),
      h('details', { className: 'pld-fold', open: !!(project.targetContext || project.inclusion || project.exclusion) || undefined },
        h('summary', null, '研究对象与筛选条件'),
        field('targetContext', '研究对象'), field('inclusion', '纳入条件'), field('exclusion', '排除条件')),
      h('div', { className: 'pld-actions', style: { marginTop: 14 } },
        h('button', { className: 'pld-btn pld-btn-primary', type: 'submit', disabled: !fields.researchDirection.trim() }, '保存方向'),
        h('button', { className: 'pld-btn', type: 'button', onClick: onCancel }, '取消')))
    }

    function ProjectView(p) {
      const { project } = p
      const [view, setView] = React.useState(project.articles.length ? 'read' : 'add')
      const [editing, setEditing] = React.useState(!project.researchDirection.trim())
      const ref = React.useRef(null)
      const running = p.screenStatus.phase === 'running'

      React.useEffect(() => {
        const root = ref.current?.closest('.pld-root')
        if (root) root.scrollTop = 0
      }, [view])

      function start(mode) {
        if (!p.canScreen || editing) return
        setView('read')
        p.onScreen(mode)
      }

      const viewProps = { ...p, canScreen: p.canScreen && !editing, onStart: start }
      return h('div', { ref, className: 'pld-v3' },
        h('div', { className: 'pld-project-title-row' },
          h('h2', null, project.name || '未命名课题'),
          h('details', { className: 'pld-project-menu' },
            h('summary', { className: 'pld-btn' }, '课题选项'),
            h('div', { className: 'pld-menu-body' },
              h('input', { className: 'pld-input', value: project.name, maxLength: 80, 'aria-label': '课题名称',
                onChange: event => p.onField('name', event.target.value) }),
              h('button', { className: 'pld-btn', onClick: p.onExportMarkdown }, '导出阅读报告'),
              h('button', { className: 'pld-btn', onClick: p.onExportJson }, '备份本课题'),
              h('button', { className: 'pld-btn pld-btn-danger', onClick: p.onDelete, disabled: running }, '删除课题')))),
        project.demo && h('p', { className: 'pld-notice' }, '当前课题使用虚构示例材料。'),
        !editing && h('div', { className: 'direction-bar pld-topic-row' },
          h('div', null, h('b', null, '研究方向'), h('p', null, project.researchDirection || '尚未填写')),
          h('button', { className: 'pld-btn', onClick: () => setEditing(true), disabled: running }, '修改方向')),
        editing && h(TopicEditor, { project,
          onSave: fields => {
            p.onTopic(project.name === '未命名课题' ? { ...fields, name: fields.researchDirection.slice(0, 24) } : fields)
            setEditing(false)
          },
          onCancel: () => setEditing(false),
        }),
        h('nav', { className: 'desk-nav', 'aria-label': '课题内导航' },
          h('button', { className: view === 'add' ? 'active' : '', 'aria-pressed': view === 'add', onClick: () => setView('add') }, '添加文献'),
          h('button', { className: view === 'read' ? 'active' : '', 'aria-pressed': view === 'read', onClick: () => setView('read') },
            '阅读清单', h('span', null, project.articles.length))),
        p.stale && h('p', { className: 'pld-notice pld-notice-warn' }, '原有分析待更新，可以按当前方向重新初筛。'),
        view === 'add'
          ? h(ImportStep, { ...viewProps, onResults: () => setView('read') })
          : h(ReadingResults, { ...viewProps, onAdd: () => setView('add'), onDirection: () => setEditing(true) }))
    }
    async function getDoi(doi){const res=await fetch(API_BASE+'/doi',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({doi})});const data=await res.json();if(!res.ok||!data.ok)throw new Error(data.error||'DOI 识别失败');return data.article}
    function ImportStep(p){
      const [mode,setMode]=React.useState(''),[doi,setDoi]=React.useState(''),[busy,setBusy]=React.useState(false),[status,setStatus]=React.useState(''),[errors,setErrors]=React.useState([]),[preview,setPreview]=React.useState(null)
      const input=React.useRef(null),alive=React.useRef(true)
      React.useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
      const room=MAX_ARTICLES-p.project.articles.length,pending=p.project.articles.filter(a=>!a.result||a.screenError||a.resultFingerprint!==p.currentFingerprint).length
      async function lookup(){setBusy(true);setErrors([]);setPreview(null);try{const a=await getDoi(doi);if(alive.current)setPreview(a)}catch(e){if(alive.current)setErrors([e.message])}finally{if(alive.current)setBusy(false)}}
      async function files(list){
        if(busy)return;const items=Array.from(list||[]);if(!items.length)return
        if(items.length>room){setErrors(['当前还能加入 '+room+' 篇，请减少文件数量。']);return}
        setBusy(true);setErrors([]);const added=[],failed=[]
        try{
          const lib=await import(API_BASE+'/pdf.mjs');lib.GlobalWorkerOptions.workerSrc=API_BASE+'/pdf.worker.mjs'
          for(const f of items){let pdf;try{
            if(!/\.pdf$/i.test(f.name))throw new Error('请选择 PDF 文件');if(f.size>20*1024*1024)throw new Error('文件超过 20 MB')
            if(alive.current)setStatus('正在读取 '+f.name)
            pdf=await lib.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false,useSystemFonts:true}).promise
            let text='',first='';const pages=Math.min(pdf.numPages,80)
            for(let n=1;n<=pages;n++){const page=await pdf.getPage(n),content=await page.getTextContent();const line=content.items.map(t=>t.str+(t.hasEOL?'\n':' ')).join('');if(n===1)first=line;text+='\n[第 '+n+' 页]\n'+line;if(text.length>120000)break}
            if(text.replace(/\s/g,'').length<100)throw new Error('没有可提取的文字，可能是扫描件；请先做 OCR 或粘贴摘要')
            const meta=await pdf.getMetadata().catch(()=>({info:{}})),match=first.match(/10\.\d{4,9}\/[-._;()/:A-Z0-9]+/i)
            let a={title:meta.info?.Title&&!/untitled|microsoft|\.docx?$/i.test(meta.info.Title)?meta.info.Title:f.name.replace(/\.pdf$/i,''),authors:meta.info?.Author||'',year:'',source:'',doi:'',metadataSource:'PDF 文件信息（请核对）'}
            if(match){try{a={...a,...await getDoi(match[0].replace(/[.,;]+$/,''))}}catch{}}
            const truncated=pdf.numPages>pages||text.length>120000
            a.material='正文（PDF 提取文字，'+pdf.numPages+' 页'+(truncated?'；仅保留前部内容':'')+'）：\n'+text.slice(0,120000)
            a.importInfo='PDF · '+pdf.numPages+' 页'+(truncated?' · 部分提取':'');a.fileName=f.name
            if(alive.current)added.push(a)
          }catch(e){failed.push(f.name+'：'+(e.message||'读取失败'))}finally{if(pdf)await pdf.destroy().catch(()=>{})}}
          if(alive.current){p.onImport(added);setStatus(added.length?'已读取 '+added.length+' 篇 PDF，见下方列表。':'');setErrors(failed)}
        }catch(e){if(alive.current)setErrors(['PDF 阅读器加载失败：'+e.message])}finally{if(alive.current)setBusy(false);if(input.current)input.current.value=''}
      }
      return h('section',{className:'import-area'},h('div',{className:'import-heading'},h('h2',null,'导入文献')),
        h('div',{className:'import-choices'},
          h('button',{className:'import-choice '+(mode==='pdf'?'selected':''),disabled:busy||room<=0,onClick:()=>{setMode('pdf');input.current.click()}},h('span',{className:'import-icon'},'↥'),h('strong',null,'导入 PDF'),h('span',null,'直接读取论文文字')),
          h('button',{className:'import-choice '+(mode==='doi'?'selected':''),disabled:busy||room<=0,onClick:()=>setMode(mode==='doi'?'':'doi')},h('span',{className:'import-icon'},'↗'),h('strong',null,'粘贴 DOI'),h('span',null,'自动识别文献信息')),
          h('button',{className:'import-choice '+(mode==='text'?'selected':''),disabled:busy||room<=0,onClick:()=>setMode(mode==='text'?'':'text')},h('span',{className:'import-icon'},'≡'),h('strong',null,'粘贴文字'),h('span',null,'已有摘要时使用'))),
        h('input',{type:'file',accept:'.pdf,application/pdf',multiple:true,ref:input,style:{display:'none'},onChange:e=>files(e.target.files)}),
        mode==='pdf'?h('div',{className:'pdf-drop',onDragOver:e=>e.preventDefault(),onDrop:e=>{e.preventDefault();files(e.dataTransfer.files)}},h('p',null,'也可以把 PDF 拖到这里'),h('span',null,'每篇 ≤ 20 MB；扫描件需先做 OCR。')):null,
        mode==='doi'?h('div',{className:'pld-glass import-form'},h('label',{htmlFor:'pld-doi'},'DOI 或 doi.org 链接'),h('div',{className:'doi-line'},h('input',{id:'pld-doi',className:'pld-input',value:doi,placeholder:'https://doi.org/10.1111/cdev.13730',disabled:busy,onChange:e=>{setDoi(e.target.value);setPreview(null)},onKeyDown:e=>{if(e.key==='Enter'&&doi.trim()&&!busy)lookup()}}),h('button',{className:'pld-btn pld-btn-primary',disabled:busy||!doi.trim(),onClick:lookup},busy?'识别中…':'识别文献')),
          preview?h('div',{className:'doi-preview'},h('h3',null,preview.title),h('p',null,[preview.authors,preview.year,preview.source].filter(Boolean).join(' · ')),h('p',null,preview.material?'已获取摘要，可用于初筛。':'只有题录，未获取摘要。加入后请补充 PDF。'),h('button',{className:'pld-btn pld-btn-primary',onClick:()=>{p.onImport([preview]);setPreview(null);setDoi('');setStatus('已加入文献；相同 DOI 不会重复添加。')}},'加入阅读清单')):null):null,
        mode==='text'?h('div',{className:'pld-glass import-form'},h('label',{htmlFor:'pld-bulk'},'题名和摘要'),h('textarea',{id:'pld-bulk',className:'pld-textarea',rows:5,value:p.bulkText,placeholder:'第一行写题名，下面直接粘贴摘要。多篇之间写一行 ---',onChange:e=>p.setBulkText(e.target.value)}),h('button',{className:'pld-btn',style:{marginTop:14},disabled:!p.bulkText.trim(),onClick:p.onParseAndAdd},'加入阅读清单'),p.parseInfo?h('p',{className:'import-status'},p.parseInfo.count?'已加入 '+p.parseInfo.count+' 篇':(p.parseInfo.errors||[]).join('；')):null):null,
        busy?h('div',{className:'import-status',role:'status'},status||'正在识别文献…'):status?h('p',{className:'import-status',role:'status'},status):null,
        errors.length?h('div',{className:'pld-notice pld-notice-warn',role:'alert'},errors.map((e,i)=>h('p',{key:i},e))):null,
        h('div',{className:'import-library'},h('div',{className:'library-head'},h('h2',null,'当前课题文献',h('span',null,p.project.articles.length)),p.project.articles.length?h('button',{className:'pld-btn',onClick:p.onResults},'打开阅读清单 →'):null),
          !p.project.articles.length?h('div',{className:'library-empty'},'添加的论文会出现在这里。'):p.project.articles.map((a,i)=>h('div',{className:'imported-row',key:a.id},h('span',{className:'paper-no'},String(i+1).padStart(2,'0')),h('div',null,h('h3',null,a.title),h('p',null,a.importInfo||[a.authors,a.year].filter(Boolean).join(' · ')||'文字材料'),!a.material?h('span',{className:'needs-pdf'},'缺少摘要或正文，请补充 PDF'):null),h('button',{className:'pld-btn pld-btn-ghost',onClick:()=>p.onRemoveArticle(a.id),disabled:busy},'移除')))),
        h('div', { className: 'analyze-bar' },
          h('div', null,
            h('strong', null, '按当前方向初筛'),
            h('p', null, !p.project.researchDirection.trim() ? '请先填写研究方向。'
              : !p.project.articles.length ? '导入文献后即可开始。'
              : pending ? `${pending} 篇待分析。材料会发送至 Harness 当前模型。` : '当前文献都已有分析结果。'),
            h(ModelStatus, p),
            p.bulkText.trim() && h('p', null, '粘贴的材料还未加入。点击「加入阅读清单」后即可分析。')),
          h('button', { className: 'pld-btn pld-btn-primary',
            disabled: busy || !!p.bulkText.trim() || (pending ? !p.canScreen : !p.project.articles.length) || !p.project.researchDirection.trim(),
            onClick: () => pending ? p.onStart('failed') : p.onResults(),
          }, pending ? `分析 ${pending} 篇文献` : '查看阅读清单')))
    }

    function ModelStatus(p) {
      if (p.health.phase === 'ok') return null
      return h('div', { className: 'pld-analyze-health', role: 'status' },
        h('div', { className: 'pld-health' },
          h('span', null, p.health.message),
          p.health.phase === 'error' && h('button', {
            className: 'pld-btn pld-btn-small',
            onClick: () => p.setHealthNonce(p.healthNonce + 1),
          }, '重新检测模型')))
    }
    function ReadingResults(p){
      const [filter,setFilter]=React.useState('all'),[search,setSearch]=React.useState(''),[selected,setSelected]=React.useState(null),[sort,setSort]=React.useState('relevance')
      const {project,counts}=p,running=p.screenStatus.phase==='running'
      const outstanding=project.articles.filter(a=>!a.result||a.screenError||a.resultFingerprint!==p.currentFingerprint).length
      const query=search.trim().toLowerCase()
      const articles=project.articles.filter(a=>(filter==='all'||(a.result?a.result.relevance:'未初筛')===filter)&&[a.title,a.authors,a.note,a.result&&a.result.researchQuestion].join(' ').toLowerCase().includes(query)).sort((a,b)=>sort==='year'?String(b.year||'').localeCompare(String(a.year||'')):(sort==='manual'?(['high','medium','low','skip',''].indexOf(a.manualPriority||'')-['high','medium','low','skip',''].indexOf(b.manualPriority||'')):(a.result?RELEVANCE.indexOf(a.result.relevance):99)-(b.result?RELEVANCE.indexOf(b.result.relevance):99)))
      const active=project.articles.find(a=>a.id===selected)
      return h('section',null,
        h('div',{className:'pld-results-top'},h('div',null,h('h2',null,'阅读清单'),h('p',null,'点击论文，查看研究重点与质量线索。')),
          h('div',{className:'pld-screen-tools'},h('button',{className:'pld-btn',onClick:p.onAdd,disabled:running},'＋ 添加文献'),running?h('button',{className:'pld-btn pld-btn-danger',onClick:p.onStop},'停止分析'):outstanding?h('button',{className:'pld-btn pld-btn-primary',disabled:!p.canScreen||!project.researchDirection.trim(),onClick:()=>p.onStart('failed')},(counts.screened?'分析待更新 / 未完成 ':'开始分析 ')+outstanding+' 篇'):null)),
        outstanding > 0 && h(ModelStatus, p),
        running||p.screenStatus.phase!=='idle'?h('div',{className:'pld-callout','aria-live':'polite'},p.screenStatus.message||'正在逐篇分析…',running?h('div',{className:'pld-progress'},h('span',{style:{width:(p.screenStatus.total?p.screenStatus.done/p.screenStatus.total*100:0)+'%'}})):null,p.screenStatus.lastError?h('p',null,p.screenStatus.lastError):null):null,
        project.articles.length?h('div',null,
          h('div',{className:'pld-stats'},RELEVANCE.map(v=>h('button',{key:v,className:'pld-stat-tile'+(filter===v?' is-active':''),onClick:()=>setFilter(filter===v?'all':v),'aria-pressed':filter===v},h('b',null,counts[v]||0),h('span',null,v),h('em',{'aria-hidden':true})))),
          h('div',{className:'pld-glass pld-results-card'},
            h('div',{className:'pld-toolbar'},h('div',{className:'pld-filter-row'},['all',...RELEVANCE,'未初筛'].map(v=>h('button',{key:v,className:'pld-filter'+(filter===v?' is-active':''),'aria-pressed':filter===v,onClick:()=>setFilter(v)},v==='all'?'全部 '+counts.total:v))),h('input',{className:'pld-input pld-search',placeholder:'搜索题名、作者、笔记…',value:search,'aria-label':'搜索文献',onChange:e=>setSearch(e.target.value)})),
            h('div',{className:'pld-result-list'},articles.length?articles.map(a=>h('button',{className:'pld-paper-row',key:a.id,onClick:()=>setSelected(a.id),'aria-label':'查看文献详情：'+a.title},h('span',{className:'pld-paper-num'},String(project.articles.indexOf(a)+1).padStart(2,'0')),h('div',null,h('h3',null,a.title),h('p',{className:'pld-article-meta'},[a.authors||'作者未提供',a.year||'年份未提供',a.result&&a.result.studyType].filter(Boolean).join(' · ')),h('p',{className:'pld-paper-summary'},a.screenError?('本次未完成：'+a.screenError):a.result?(presentText(a.result.researchQuestion)||presentText(a.result.relevanceReason)):'还没有分析结果。')),h('div',{className:'pld-row-tail'},h(Badge,{tone:a.result?relevanceTone(a.result.relevance):'neutral'},a.result?a.result.relevance:'未初筛'),isArticleStale(a,project)?h(Badge,{tone:'warn'},'待更新'):null,a.manualPriority?h(Badge,null,'人工：'+(MANUAL_PRIORITIES.find(v=>v.value===a.manualPriority)||{}).label):null,h('span',{className:'pld-open','aria-hidden':true},'›')))):h('div',{className:'pld-empty'},'没有符合筛选的文献。',h('button',{className:'pld-btn pld-btn-ghost',onClick:()=>{setFilter('all');setSearch('')}},'清除筛选'))),
            h('div',{className:'pld-toolbar',style:{marginTop:16,marginBottom:0}},h('p',{className:'pld-count-note'},'显示 '+articles.length+' / '+counts.total+' 篇 · 点击任意文献查看详情'),h('select',{className:'pld-select',style:{width:150,padding:'6px 10px'},value:sort,'aria-label':'文献排序',onChange:e=>setSort(e.target.value)},h('option',{value:'relevance'},'按相关程度排序'),h('option',{value:'manual'},'按人工优先级'),h('option',{value:'year'},'按发表年份'))))):
          h('div',{className:'pld-glass pld-empty'},h('h2',null,'这里将是你的阅读清单'),h('p',null,'先加入文献，再让 AI 帮你做第一轮整理。'),h('button',{className:'pld-btn pld-btn-primary',style:{marginTop:18},onClick:p.onAdd},'去添加文献 →')),
        h('details',{className:'pld-fold'},h('summary',null,'当前方向与分析设置'),h('p',{className:'pld-mini',style:{marginBottom:12}},project.researchDirection||'尚未填写方向'),h('div',{className:'pld-actions'},h('button',{className:'pld-btn pld-btn-small',onClick:p.onDirection,disabled:running},'修改方向'),h('button',{className:'pld-btn pld-btn-small',disabled:!p.canScreen||!project.researchDirection.trim(),onClick:()=>{if(window.confirm('将重新调用模型分析全部 '+counts.total+' 篇，可能产生模型调用费用。继续吗？'))p.onStart('all')}},'重新分析全部文献')),h('p',{className:'pld-hint',style:{marginTop:10}},'仅依据粘贴的材料分析。单篇超过 16,000 字符会截断；相关性不代表研究质量，质量线索需回到全文核查。')),
        active?h(PaperDetail,{key:active.id,article:active,project,onUpdateArticle:p.onUpdateArticle,onClose:()=>setSelected(null)}):null)
    }
    function TextPanel({title,text}){return h('section',{className:'pld-panel'},h('h3',null,title),h('p',null,text||'未提供'))}
    function ListPanel({title,items}){return h('section',{className:'pld-panel'},h('h3',null,title),items&&items.length?h('ul',{className:'pld-list'},items.map((v,i)=>h('li',{key:i},v))):h('p',null,'未提供'))}

    // Reader helpers: factual wording and citations never create missing metadata.
    function presentText(value){const v=String(value||'').trim();if(!v||/^(未提供|无法判断|信息不足|未提及)[。；;\s]*$/.test(v))return '';return v.replace(/^未提供明确问句[；;，,]\s*/,'')}
    function paperDoi(a){const m=String(a.doi||a.url||a.source||'').match(/10\.\d{4,9}\/[-._;()/:A-Z0-9]+/i)||String(a.material||'').slice(0,5000).match(/10\.\d{4,9}\/[-._;()/:A-Z0-9]+/i);return m?m[0].replace(/[.,;]+$/,''):''}
    function sourceLink(a){const d=paperDoi(a);if(d)return 'https://doi.org/'+d;for(const value of [a.url,a.source]){try{const u=new URL(value);if(['http:','https:'].includes(u.protocol))return u.href}catch{}}return ''}
    function citationText(a,format){
      const parts=Array.isArray(a.authorParts)?a.authorParts:[],doi=paperDoi(a),year=(String(a.year||'').match(/\b(?:19|20)\d{2}\b/)||[])[0]||'',title=a.title||'',journal=a.source||'',volume=a.volume||'',issue=a.issue||'',pages=a.pages||'',number=a.articleNumber||''
      const names=parts.length?parts.map(p=>p.name||[p.family,p.given].filter(Boolean).join(', ')):[]
      const initials=v=>String(v||'').split(/\s+/).filter(Boolean).map(w=>w.split('-').map(x=>x?x[0].toUpperCase()+'.':'').join('-')).join(' ')
      if(format==='bib'){
        const escape=v=>String(v).replace(/[{}\\]/g,' ').replace(/[\r\n]+/g,' ')
        const values={title,author:parts.length?names.join(' and '):a.authors||'',year,journal,volume,number:issue,pages:pages.replace(/[-–]/g,'--'),eid:number,doi,url:sourceLink(a)}
        const key=((parts[0]?.family||'paper').replace(/[^a-z0-9]/gi,'')||'paper')+(year||'')
        return '@'+(a.publicationType==='journal-article'||volume?'article':'misc')+'{'+key+',\n'+Object.entries(values).filter(([,v])=>v).map(([k,v])=>'  '+k+' = {'+escape(v)+'}').join(',\n')+'\n}'
      }
      if(format==='apa'&&parts.length){
        const author=parts.map(p=>p.name||[p.family,initials(p.given)].filter(Boolean).join(', '))
        const list=author.length>20?author.slice(0,19).join(', ')+', … '+author[author.length-1]:author.length>1?author.slice(0,-1).join(', ')+', & '+author[author.length-1]:author[0]
        const tail=[journal,volume+(issue?'('+issue+')':''),pages||(number?'Article '+number:'')].filter(Boolean).join(', ')
        return [list+(list.endsWith('.')?'':'.'), '('+(year||'n.d.')+').',title+'.',tail?tail+'.':'',doi?'https://doi.org/'+doi:sourceLink(a)].filter(Boolean).join(' ')
      }
      return [a.authors?String(a.authors)+'.':'',year?'('+year+').':'',title?title+'.':'',journal?journal+(volume?', '+volume:'')+(issue?'('+issue+')':'')+(pages?': '+pages:number?': '+number:'')+'.':'',doi?'https://doi.org/'+doi:sourceLink(a)].filter(Boolean).join(' ')
    }
    function ReadingSettings(){
      const [open,setOpen]=React.useState(false),[pref,setPref]=React.useState(()=>{try{const v=JSON.parse(localStorage.getItem('pld.reader.preferences')||'{}');return {font:Math.max(16,Math.min(22,Number(v.font)||18)),glass:Math.max(65,Math.min(96,Number(v.glass)||88)),tone:v.tone==='mist'?'mist':'warm'}}catch{return {font:18,glass:88,tone:'warm'}}})
      React.useEffect(()=>{try{localStorage.setItem('pld.reader.preferences',JSON.stringify(pref))}catch{}},[pref])
      const warm=pref.tone==='warm'
      const style='.pld-root{--reader-font:'+pref.font+'px;--reader-accent:'+(warm?'#ae664b':'#5f739c')+';--reader-tint:'+(warm?'#f5e7de':'#e7edf8')+';--reader-glass:rgba(255,253,249,'+(pref.glass/100)+');--reader-ink:#373a43;background:'+(warm?'radial-gradient(ellipse at 5% 5%,#ecded5,transparent 52%),radial-gradient(ellipse at 95% 90%,#e6ddd0,transparent 60%),#f3f0e9':'radial-gradient(ellipse at 5% 5%,#dfe7f4,transparent 55%),#f1f3f8')+'!important}'
      return h(React.Fragment,null,h('style',null,style),h('div',{className:'reader-settings'},open?h('div',{className:'reader-settings-panel',id:'reader-settings-panel'},h('div',{className:'reader-setting-head'},h('strong',null,'阅读设置'),h('button',{onClick:()=>setOpen(false),'aria-label':'关闭阅读设置'},'×')),h('label',{htmlFor:'reader-font'},'字号',h('span',null,pref.font+' px')),h('input',{id:'reader-font',type:'range',min:16,max:22,step:1,value:pref.font,onChange:e=>setPref({...pref,font:Number(e.target.value)})}),h('label',{htmlFor:'reader-glass'},'玻璃透明度',h('span',null,(100-pref.glass)+'%')),h('input',{id:'reader-glass',type:'range',min:65,max:96,step:1,value:pref.glass,onChange:e=>setPref({...pref,glass:Number(e.target.value)})}),h('div',{className:'reader-tone'},[['warm','暖白'],['mist','雾蓝']].map(([v,t])=>h('button',{key:v,'aria-pressed':pref.tone===v,className:pref.tone===v?'active':'',onClick:()=>setPref({...pref,tone:v})},t)))):null,h('button',{className:'reader-settings-toggle',title:'阅读设置','aria-label':'阅读设置','aria-expanded':open,'aria-controls':'reader-settings-panel',onClick:()=>setOpen(!open)},'☷',h('span',null,'阅读设置'))))
    }
    function ReaderBlock({title,text,accent}){const value=presentText(text);return value?h('section',{className:'reader-block'+(accent?' accented':'')},h('h3',null,title),h('p',null,value)):null}
    function ReaderList({title,items}){return items&&items.length?h('section',{className:'reader-block'},h('h3',null,title),h('ul',null,items.filter(v=>presentText(v)).map((v,i)=>h('li',{key:i},v)))):null}
    function CitationCard({article:a,onUpdateArticle}){
      const [format,setFormat]=React.useState('plain'),[status,setStatus]=React.useState(''),[loading,setLoading]=React.useState(false),area=React.useRef(null),alive=React.useRef(true)
      React.useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
      const doi=paperDoi(a),parts=a.authorParts||[],canApa=parts.length>0,text=citationText(a,format)
      async function refresh(){setLoading(true);setStatus('');try{const m=await getDoi(doi);if(alive.current){const keys=['volume','issue','pages','articleNumber','authorParts','publicationType','url','doi'];const patch={};for(const key of keys)if(m[key]!==undefined)patch[key]=m[key];onUpdateArticle(a.id,patch);setStatus(m.volume||m.pages||m.articleNumber?'已更新卷期与定位信息。':'注册信息中暂无卷期或页码，引用前请核对。')}}catch{if(alive.current)setStatus('暂时无法补全，可以先复制现有题录。')}finally{if(alive.current)setLoading(false)}}
      async function copy(){try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(text);setStatus('已复制引用')}catch{area.current&&area.current.focus();area.current&&area.current.select();try{if(!document.execCommand('copy'))throw Error();setStatus('已复制引用')}catch{setStatus('已选中引用，请按 Ctrl+C 复制。')}}}
      return h('div',{className:'citation-card'},h('div',{className:'reader-section-heading'},h('div',null,h('span',{className:'reader-kicker'},'引用工具'),h('h2',null,'把这篇放进参考文献')),doi?h('button',{className:'reader-secondary',onClick:refresh,disabled:loading},loading?'正在补全…':'补全卷期页码'):null),h('div',{className:'citation-options'},[['plain','简明题录'],['apa','APA 草稿'],['bib','BibTeX']].map(([id,label])=>h('button',{key:id,onClick:()=>setFormat(id),className:format===id?'active':'',disabled:id==='apa'&&!canApa},label))),!canApa?h('p',{className:'reader-muted'},doi?'先补全文献信息，即可生成 APA 草稿。':'暂用简明题录；添加 DOI 后可补全信息。'):null,h('textarea',{className:'citation-output',ref:area,readOnly:true,value:text,rows:5,'aria-label':'可复制的引用信息'}),h('div',{className:'citation-footer'},h('span',null,'引用草稿 · 请按课程要求核对格式'),h('button',{className:'reader-primary',onClick:copy},'复制引用')),h('p',{className:'reader-copy-status',role:'status'},status))
    }
    function PaperDetail({article:a,project,onUpdateArticle,onClose}){
      const [tab,setTab]=React.useState('overview'),box=React.useRef(null),prior=React.useRef(null),content=React.useRef(null),r=a.result,doi=paperDoi(a),link=sourceLink(a),theory=r&&/理论|概念/.test(r.studyType),review=r&&/综述/.test(r.studyType)
      React.useEffect(()=>{prior.current=document.activeElement;box.current&&box.current.focus();const handler=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();onClose()}if(e.key==='Tab'&&box.current){const els=[...box.current.querySelectorAll('button,a,input,textarea,select,summary')].filter(x=>!x.disabled&&x.getClientRects().length);const first=els[0],last=els[els.length-1];if(e.shiftKey&&(document.activeElement===first||document.activeElement===box.current)){e.preventDefault();last&&last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first&&first.focus()}}};document.addEventListener('keydown',handler,true);return()=>{document.removeEventListener('keydown',handler,true);prior.current&&prior.current.focus()}},[])
      React.useEffect(()=>{if(content.current)content.current.scrollTop=0},[tab])
      const tabs=[['overview','阅读概览'],['check','核查依据'],['notes','我的笔记'],['source','材料与题录'],['cite','引用']]
      const metadata=[a.year,a.source].filter(Boolean).join(' · ')
      const statusText=!r?'待分析':r.materialTruncated?'部分材料初筛':r.materialScope==='摘要'?'基于摘要':'基于已录入材料'
      const facts=theory?[['讨论主题',r?.researchQuestion],['论证方式',r?.method]]:review?[['综述问题',r?.researchQuestion],['资料与范围',r?.population],['综合方法',r?.method]]:[['研究问题',r?.researchQuestion],['对象与情境',r?.population],['研究设计',r?.method]]
      const missing=facts.filter(([,v])=>!presentText(v)).map(([label])=>label)
      const summary=presentText(theory?r?.findings:r?.researchQuestion)||presentText(r?.findings)

      function overviewSection(number,title,text,extra){return h('section',{className:'overview-section'},h('h2',null,h('span',{'aria-hidden':true,className:'overview-number'},number),title),h('p',null,presentText(text)||'本次分析尚未提取到可确认的内容，可在“材料与题录”中核对。'),extra||null)}
      const findings=!theory&&presentText(r?.findings)&&presentText(r?.findings)!==summary?h('div',{className:'overview-finding'},h('h3',null,review?'综述结论':'主要发现'),h('p',null,presentText(r.findings))):null
      const overview=!r?h('div',{className:'reader-empty'},h('h2',null,'这篇还没有阅读分析'),h('p',null,'可以先查看原文、核对题录或复制引用。')):h('div',{className:'overview-single'},
        overviewSection('1','这篇讲什么',summary,findings),
        overviewSection('2','与我的方向有什么关系',r.relevanceReason),
        overviewSection('3','我可以怎么用',r.usefulFor),
        h('details',{className:'overview-more'},h('summary',null,'展开研究方法与其他细节'),h('dl',null,facts.filter(([,v])=>presentText(v)).map(([label,v])=>h('div',{key:label},h('dt',null,label),h('dd',null,presentText(v))))),missing.length?h('button',{className:'reader-inline',onClick:()=>setTab('check')},'查看待核对项目 →'):null),
        r.materialTruncated?h('p',{className:'overview-scope'},'本次仅分析了部分文字，完整内容请查看原文。'):null)
      const check=r?h('div',{className:'reader-check'},h('div',{className:'reader-check-intro'},h('h2',null,'把判断放回证据中'),h('p',null,'待核对表示当前提取或分析尚未确认，不能据此认定论文没有报告。')),h(ReaderList,{title:'已识别的研究特征',items:r.qualityClues}),h(ReaderList,{title:'优先回原文核对',items:r.qualityChecks}),h('section',{className:'reader-block'},h('h3',null,'可核验的引文'),r.evidence&&r.evidence.length?r.evidence.map((ev,i)=>h('figure',{className:'reader-evidence',key:i},h('blockquote',null,ev.quote),h('figcaption',null,ev.note||'',ev.verified===false?h('span',{className:'reader-warn'},'需人工逐字核对'):null))):h('p',{className:'reader-muted'},'当前没有已核验引文，可先在材料与原文中查找。')),h('details',{className:'reader-details'},h('summary',null,'分析范围与待确认信息'),h('p',null,'材料范围：'+r.materialScope+' · 判断把握：'+r.confidence+(r.materialTruncated?' · 已截断':'')),h('p',null,r.qualityNote||''),h(ReaderList,{title:'提取 / 分析待确认',items:r.missingInfo}))):h('p',{className:'reader-empty'},'分析完成后显示核查依据。')
      const source=h('div',{className:'reader-source'},h('div',{className:'reader-section-heading'},h('div',null,h('span',{className:'reader-kicker'},'题录与材料'),h('h2',null,'识别有误时，在这里改正'))),h('p',{className:'reader-muted'},a.metadataSource?'题录来源：'+a.metadataSource:'题录尚待人工核对'),h('div',{className:'reader-edit-grid'},[['title','题名'],['authors','作者'],['year','年份'],['source','期刊 / 来源'],['doi','DOI'],['url','原文网页链接']].map(([id,label])=>h('div',{className:'pld-field',key:id},h('label',{htmlFor:'reader-meta-'+id},label),h('input',{id:'reader-meta-'+id,className:'pld-input',value:a[id]||'',onChange:e=>onUpdateArticle(a.id,{[id]:e.target.value,...(id==='authors'?{authorParts:[]}:id==='doi'?{authorParts:[],volume:'',issue:'',pages:'',articleNumber:'',publicationType:''}:{}),...(['doi','url'].includes(id)?{}:{resultFingerprint:'',screenError:'材料已修改，请重新分析'})})})))),h('details',{className:'reader-details'},h('summary',null,'查看或编辑提取文字'),h('textarea',{className:'pld-textarea',rows:12,value:a.material||'','aria-label':'提取的论文文字',onChange:e=>onUpdateArticle(a.id,{material:e.target.value,resultFingerprint:'',screenError:'材料已修改，请重新分析'})})))
      return h('div',{className:'reader-overlay',onClick:e=>{if(e.target===e.currentTarget)onClose()}},h('section',{className:'reader-sheet',role:'dialog','aria-modal':true,'aria-labelledby':'reader-paper-title',tabIndex:-1,ref:box},h('header',{className:'reader-header'},h('div',{className:'reader-top-line'},null,h('button',{className:'reader-close','aria-label':'关闭文献详情',onClick:onClose},'关闭 ×')),h('h1',{id:'reader-paper-title'},a.title),h('div',{className:'reader-meta-line'},h('span',null,metadata||'题录待核对'),a.authors?h('details',{className:'reader-authors'},h('summary',null,'作者名单'),h('p',null,a.authors)):null),h('div',{className:'reader-action-line'},h('div',{className:'reader-chips'},r?h('span',{className:'reader-chip accent'},r.relevance):null,r?h('span',{className:'reader-chip'},r.studyType):null,h('span',{className:'reader-chip'},statusText),isArticleStale(a,project)?h('span',{className:'reader-chip warm'},'待更新'):null),h('div',{className:'reader-quick-actions'},link?h('a',{className:'reader-secondary',href:link,target:'_blank',rel:'noopener noreferrer'},'打开原文 ↗'):h('button',{className:'reader-secondary',onClick:()=>setTab('source')},'添加原文链接'),h('button',{className:'reader-primary',onClick:()=>setTab('cite')},'引用这篇')))),h('nav',{className:'reader-tabs','aria-label':'文献阅读区域'},tabs.map(([id,label])=>h('button',{key:id,className:tab===id?'active':'','aria-current':tab===id?'page':undefined,onClick:()=>setTab(id)},label))),h('div',{className:'reader-content',ref:content},a.screenError?h('p',{className:'reader-warning'},a.screenError.includes('材料已')?a.screenError:'最近一次分析未完成；这里保留已有结果。'):null,tab==='overview'?overview:null,tab==='check'?check:null,tab==='notes'?h('div',{className:'reader-notes'},h('div',{className:'reader-section-heading'},h('h2',null,'留下你的阅读判断'),h('span',{className:'reader-muted'},'自动保存到本机')),h(HumanFields,{article:a,onUpdateArticle})):null,tab==='source'?source:null,tab==='cite'?h(CitationCard,{article:a,onUpdateArticle}):null)))
    }
    function HumanFields({article,onUpdateArticle}){
      return h('div',{className:'pld-human'},h('div',{className:'pld-field'},h('label',{htmlFor:'pld-priority-'+article.id},'我的阅读优先级'),h('select',{className:'pld-select',id:'pld-priority-'+article.id,value:article.manualPriority||'',onChange:e=>onUpdateArticle(article.id,{manualPriority:e.target.value})},MANUAL_PRIORITIES.map(v=>h('option',{key:v.value,value:v.value},v.label)))),h('div',{className:'pld-field'},h('label',{htmlFor:'pld-note-'+article.id},'我的阅读笔记'),h('textarea',{className:'pld-textarea',id:'pld-note-'+article.id,rows:7,value:article.note||'',placeholder:'记下它对你的研究有什么帮助，或哪些结论需要核查……',onChange:e=>onUpdateArticle(article.id,{note:e.target.value})})))
    }
    function apply(ctx) {
      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: PANEL_ID,
      }, () => h('div', { className: 'pld-root' }, h(StyleTag), h('style', null, PROJECT_CSS), h(ErrorBoundary, null, h(Workbench)))))

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 20,
        label: '文献筛选',
      }, PanelIcon))
    }

    return { inject: ['slots'], apply }
  },
})
