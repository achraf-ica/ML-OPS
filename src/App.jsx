import { useState, useCallback } from "react";
import {
  LayoutDashboard, Brain, Rocket, Play, LogOut, ChevronRight, ChevronLeft,
  Upload, Eye, Trash2, Plus, Copy, Check, RefreshCw, AlertCircle,
  CheckCircle2, X, Zap, Server, Cpu, Key, Terminal, Info, Loader2,
  AlertTriangle, TrendingUp, TrendingDown, Activity, BarChart2,
  ArrowUpRight, Settings
} from "lucide-react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg:#000; --bg-1:#0a0a0a; --bg-2:#111; --bg-3:#1a1a1a;
    --border:#2a2a2a; --border-light:#333;
    --text:#ededed; --text-2:#a0a0a0; --text-3:#555;
    --accent:#fff; --blue:#0070f3; --green:#21c55d; --red:#f44336;
    --yellow:#f5a623; --purple:#8b5cf6; --cyan:#06b6d4;
    --sidebar-w:240px; --topbar-h:56px;
    --r:8px; --r-sm:6px;
    --font:'Geist',-apple-system,sans-serif;
    --mono:'Geist Mono','Courier New',monospace;
    --shadow-lg:0 4px 24px rgba(0,0,0,.8);
  }
  body { font-family:var(--font); background:var(--bg); color:var(--text); font-size:14px; line-height:1.5; -webkit-font-smoothing:antialiased; }
  * { scrollbar-width:thin; scrollbar-color:var(--border) transparent; }
  .app { display:flex; min-height:100vh; }
  .sidebar { width:var(--sidebar-w); background:var(--bg-1); border-right:1px solid var(--border); display:flex; flex-direction:column; position:fixed; top:0; left:0; height:100vh; z-index:100; overflow-y:auto; }
  .main { margin-left:var(--sidebar-w); flex:1; display:flex; flex-direction:column; min-height:100vh; }
  .topbar { height:var(--topbar-h); border-bottom:1px solid var(--border); display:flex; align-items:center; padding:0 28px; gap:12px; background:var(--bg-1); position:sticky; top:0; z-index:50; }
  .content { flex:1; padding:32px 36px; width:100%; }
  .sidebar-logo { padding:18px 16px 12px; display:flex; align-items:center; gap:10px; font-weight:700; font-size:15px; border-bottom:1px solid var(--border); }
  .sidebar-nav { flex:1; padding:8px; display:flex; flex-direction:column; gap:1px; overflow-y:auto; }
  .sidebar-section { font-size:11px; font-weight:600; color:var(--text-3); text-transform:uppercase; letter-spacing:.09em; padding:14px 10px 5px; }
  .nav-item { display:flex; align-items:center; gap:9px; padding:7px 10px; border-radius:var(--r-sm); cursor:pointer; color:var(--text-2); font-size:13.5px; transition:all .12s; border:none; background:none; width:100%; text-align:left; }
  .nav-item:hover { color:var(--text); background:var(--bg-3); }
  .nav-item.active { color:var(--text); background:var(--bg-3); }
  .sidebar-footer { padding:12px; border-top:1px solid var(--border); }
  .user-card { display:flex; align-items:center; gap:10px; padding:8px; border-radius:var(--r-sm); cursor:pointer; }
  .user-card:hover { background:var(--bg-3); }
  .avatar { width:28px; height:28px; border-radius:50%; background:linear-gradient(135deg,#667eea,#764ba2); display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:700; flex-shrink:0; }
  .btn { display:inline-flex; align-items:center; gap:6px; padding:6px 14px; border-radius:var(--r-sm); font-size:13px; font-weight:500; cursor:pointer; transition:all .12s; border:1px solid transparent; font-family:var(--font); white-space:nowrap; }
  .btn-primary { background:var(--accent); color:#000; }
  .btn-primary:hover { background:#ddd; }
  .btn-secondary { background:transparent; color:var(--text); border-color:var(--border-light); }
  .btn-secondary:hover { background:var(--bg-3); }
  .btn-danger { background:transparent; color:var(--red); border-color:rgba(244,67,54,.2); }
  .btn-danger:hover { background:rgba(244,67,54,.08); }
  .btn-ghost { background:transparent; color:var(--text-2); border-color:transparent; padding:5px 8px; }
  .btn-ghost:hover { color:var(--text); background:var(--bg-3); }
  .btn:disabled { opacity:.45; cursor:not-allowed; pointer-events:none; }
  .btn-sm { padding:4px 10px; font-size:12px; }
  .btn-icon { padding:6px; }
  .w-full { width:100%; justify-content:center; }
  .card { background:var(--bg-1); border:1px solid var(--border); border-radius:var(--r); }
  .card-header { padding:14px 20px; border-bottom:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; }
  .card-body { padding:20px; }
  .input-wrap { display:flex; flex-direction:column; gap:5px; }
  .input-label { font-size:13px; font-weight:500; }
  .input { width:100%; background:var(--bg-2); border:1px solid var(--border); border-radius:var(--r-sm); padding:8px 12px; color:var(--text); font-size:13.5px; font-family:var(--font); outline:none; transition:border-color .15s; }
  .input:focus { border-color:#444; }
  .input::placeholder { color:var(--text-3); }
  .input-hint { font-size:11.5px; color:var(--text-3); }
  select.input { cursor:pointer; }
  .table { width:100%; border-collapse:collapse; font-size:13.5px; }
  .table th { text-align:left; font-size:11.5px; font-weight:500; color:var(--text-3); padding:10px 16px; border-bottom:1px solid var(--border); text-transform:uppercase; letter-spacing:.04em; }
  .table td { padding:12px 16px; border-bottom:1px solid var(--border); color:var(--text-2); vertical-align:middle; }
  .table tr:last-child td { border-bottom:none; }
  .table tr:hover td { background:rgba(255,255,255,.02); }
  .table td:first-child, .table th:first-child { padding-left:20px; }
  .table-wrap { overflow-x:auto; }
  .badge { display:inline-flex; align-items:center; gap:5px; padding:2px 8px; border-radius:100px; font-size:11.5px; font-weight:500; }
  .badge-green { background:rgba(33,197,93,.12); color:#21c55d; }
  .badge-yellow { background:rgba(245,166,35,.12); color:#f5a623; }
  .badge-red { background:rgba(244,67,54,.12); color:#f44336; }
  .badge-gray { background:rgba(160,160,160,.1); color:#888; }
  .badge-blue { background:rgba(0,112,243,.12); color:#0070f3; }
  .badge-purple { background:rgba(139,92,246,.12); color:#8b5cf6; }
  .badge-cyan { background:rgba(6,182,212,.12); color:#06b6d4; }
  .badge-dot { width:5px; height:5px; border-radius:50%; background:currentColor; }
  .page-header { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:28px; gap:16px; flex-wrap:wrap; }
  .page-title { font-size:20px; font-weight:600; letter-spacing:-.01em; }
  .page-desc { font-size:13px; color:var(--text-2); margin-top:3px; }
  .breadcrumb { display:flex; align-items:center; gap:6px; font-size:12.5px; color:var(--text-3); margin-bottom:20px; }
  .bc-link { cursor:pointer; transition:color .12s; }
  .bc-link:hover { color:var(--text-2); }
  .stat-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:24px; }
  .stat-card { padding:18px 20px; position:relative; overflow:hidden; }
  .stat-icon-bg { position:absolute; right:14px; top:50%; transform:translateY(-50%); opacity:.35; }
  .stat-label { font-size:11.5px; color:var(--text-3); font-weight:500; text-transform:uppercase; letter-spacing:.06em; margin-bottom:10px; }
  .stat-val { font-size:30px; font-weight:700; letter-spacing:-.03em; line-height:1; margin-bottom:6px; }
  .stat-change { font-size:12px; color:var(--text-3); display:flex; align-items:center; gap:4px; }
  .stat-change.up { color:var(--green); }
  .stat-change.down { color:var(--red); }
  .activity-item { display:flex; align-items:flex-start; gap:12px; padding:11px 0; border-bottom:1px solid var(--border); }
  .activity-item:last-child { border-bottom:none; }
  .activity-dot { width:7px; height:7px; border-radius:50%; flex-shrink:0; margin-top:5px; }
  .activity-text { font-size:13px; color:var(--text-2); line-height:1.5; }
  .activity-time { font-size:11.5px; color:var(--text-3); margin-top:1px; }
  .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,.75); backdrop-filter:blur(6px); z-index:1000; display:flex; align-items:center; justify-content:center; padding:24px; }
  .modal { background:var(--bg-1); border:1px solid var(--border); border-radius:12px; width:100%; max-height:88vh; overflow:hidden; display:flex; flex-direction:column; box-shadow:var(--shadow-lg); }
  .modal-sm { max-width:420px; }
  .modal-md { max-width:580px; }
  .modal-header { padding:18px 24px; border-bottom:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; flex-shrink:0; }
  .modal-title { font-size:15px; font-weight:600; }
  .modal-body { padding:24px; overflow-y:auto; flex:1; }
  .modal-footer { padding:14px 24px; border-top:1px solid var(--border); display:flex; align-items:center; justify-content:flex-end; gap:8px; flex-shrink:0; }
  .drop-zone { border:2px dashed var(--border); border-radius:var(--r); padding:40px 24px; text-align:center; cursor:pointer; transition:all .15s; }
  .drop-zone:hover, .drop-zone.drag { border-color:#444; background:rgba(255,255,255,.02); }
  .dz-icon { width:42px; height:42px; border-radius:10px; background:var(--bg-3); display:flex; align-items:center; justify-content:center; margin:0 auto 12px; color:var(--text-2); }
  .dz-text { font-size:14px; color:var(--text-2); margin-bottom:4px; }
  .dz-hint { font-size:12px; color:var(--text-3); }
  .steps { display:flex; align-items:center; margin-bottom:28px; }
  .step { display:flex; align-items:center; gap:8px; font-size:13px; flex-shrink:0; }
  .step-num { width:22px; height:22px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:700; flex-shrink:0; }
  .step.done .step-num { background:var(--green); color:#000; }
  .step.active .step-num { background:var(--accent); color:#000; }
  .step.pending .step-num { background:var(--bg-3); color:var(--text-3); border:1px solid var(--border); }
  .step-label { color:var(--text-2); }
  .step.active .step-label { color:var(--text); font-weight:500; }
  .step-line { flex:1; height:1px; background:var(--border); margin:0 12px; }
  .algo-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .algo-card { border:1px solid var(--border); border-radius:var(--r-sm); padding:11px 14px; cursor:pointer; transition:all .12s; }
  .algo-card:hover { border-color:#444; }
  .algo-card.sel { border-color:var(--accent); background:rgba(255,255,255,.03); }
  .algo-name { font-size:13px; font-weight:500; margin-bottom:1px; }
  .algo-type { font-size:11.5px; color:var(--text-3); }
  .hp-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:14px; }
  .metric-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
  .metric-card { padding:16px; }
  .metric-label { font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:.06em; margin-bottom:6px; }
  .metric-val { font-size:22px; font-weight:700; letter-spacing:-.02em; font-family:var(--mono); }
  .metric-sub { font-size:11.5px; color:var(--text-3); margin-top:3px; }
  .cm-wrap { display:inline-grid; grid-template-columns:auto 1fr 1fr; gap:5px; font-family:var(--mono); }
  .cm-cell { padding:12px 20px; border-radius:5px; text-align:center; font-weight:600; font-size:16px; }
  .cm-lbl { font-size:11px; color:var(--text-3); display:flex; align-items:center; justify-content:flex-end; padding-right:8px; white-space:nowrap; }
  .cm-hdr { font-size:11px; color:var(--text-3); text-align:center; }
  .cm-tp,.cm-tn { background:rgba(33,197,93,.18); color:#21c55d; }
  .cm-fp,.cm-fn { background:rgba(244,67,54,.14); color:#f44336; }
  .toggle { position:relative; width:38px; height:21px; cursor:pointer; flex-shrink:0; }
  .toggle input { opacity:0; width:0; height:0; }
  .toggle-slider { position:absolute; inset:0; background:var(--bg-3); border:1px solid var(--border); border-radius:100px; transition:.2s; }
  .toggle-slider::before { content:''; position:absolute; width:15px; height:15px; left:2px; top:2px; background:var(--text-3); border-radius:50%; transition:.2s; }
  .toggle input:checked + .toggle-slider { background:var(--green); border-color:var(--green); }
  .toggle input:checked + .toggle-slider::before { transform:translateX(17px); background:#fff; }
  .code-block { background:var(--bg-2); border:1px solid var(--border); border-radius:var(--r-sm); padding:12px 14px; font-family:var(--mono); font-size:12px; color:var(--text-2); white-space:pre; overflow-x:auto; position:relative; }
  .endpoint-url { display:flex; align-items:center; gap:8px; background:var(--bg-2); border:1px solid var(--border); border-radius:var(--r-sm); padding:6px 10px; font-family:var(--mono); font-size:12px; color:var(--text-2); flex:1; min-width:0; overflow:hidden; }
  .endpoint-url span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .progress { height:3px; background:var(--bg-3); border-radius:2px; overflow:hidden; }
  .progress-bar { height:100%; background:var(--accent); border-radius:2px; transition:width .4s; }
  .auth-page { min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; background:var(--bg); padding:24px; }
  .auth-logo { display:flex; align-items:center; gap:9px; font-size:17px; font-weight:700; margin-bottom:28px; }
  .auth-card { width:100%; max-width:380px; }
  .auth-card .card-body { padding:28px; }
  .auth-title { font-size:19px; font-weight:600; margin-bottom:4px; }
  .auth-sub { font-size:13px; color:var(--text-2); margin-bottom:22px; }
  .auth-form { display:flex; flex-direction:column; gap:15px; }
  .auth-footer { text-align:center; margin-top:18px; font-size:13px; color:var(--text-3); }
  .auth-footer a { color:var(--text-2); cursor:pointer; }
  .auth-footer a:hover { color:var(--text); }
  .toast { position:fixed; bottom:24px; right:24px; background:var(--bg-2); border:1px solid var(--border); border-radius:var(--r); padding:11px 15px; display:flex; align-items:center; gap:10px; font-size:13px; z-index:9999; box-shadow:var(--shadow-lg); animation:slideUp .18s; }
  @keyframes slideUp { from { transform:translateY(10px); opacity:0; } }
  .section-title { font-size:12px; font-weight:500; color:var(--text-3); text-transform:uppercase; letter-spacing:.07em; margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid var(--border); }
  .sep { height:1px; background:var(--border); margin:20px 0; }
  @keyframes spin { to { transform:rotate(360deg); } }
  .spin { animation:spin 1s linear infinite; }
  .empty-state { text-align:center; padding:56px 24px; }
  .empty-icon { width:44px; height:44px; border-radius:10px; background:var(--bg-2); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; margin:0 auto 14px; color:var(--text-3); }
  .empty-title { font-size:14px; font-weight:500; margin-bottom:5px; }
  .empty-desc { font-size:13px; color:var(--text-3); margin-bottom:18px; }
  .bar-chart { display:flex; align-items:flex-end; gap:5px; height:72px; }
  .bar { border-radius:3px 3px 0 0; min-width:18px; flex:1; transition:opacity .15s; cursor:default; }
  .bar:hover { opacity:.75; }
  .tab-nav { display:flex; border-bottom:1px solid var(--border); margin-bottom:24px; }
  .tab { padding:10px 16px; font-size:13px; color:var(--text-3); cursor:pointer; border-bottom:2px solid transparent; margin-bottom:-1px; transition:all .12s; }
  .tab:hover { color:var(--text-2); }
  .tab.active { color:var(--text); border-bottom-color:var(--text); }
  .train-log { background:var(--bg-2); border:1px solid var(--border); border-radius:var(--r-sm); padding:12px 14px; font-family:var(--mono); font-size:11.5px; color:var(--text-2); height:130px; overflow-y:auto; display:flex; flex-direction:column; gap:3px; }
  .log-line { display:flex; gap:10px; }
  .log-time { color:var(--text-3); flex-shrink:0; }
  .log-green { color:var(--green); }
  .log-blue { color:#60a5fa; }
  .pred-big { font-size:30px; font-weight:700; font-family:var(--mono); letter-spacing:-.02em; }
  .pred-conf { font-size:12px; color:var(--text-3); margin-top:4px; }
`;

const MOCK_MODELS = [
  { id:"m1", name:"Iris Classifier v1", algo:"logreg", algoLabel:"Logistic Regression", task:"Classification", status:"ready", rows:150, cols:5, created:"Feb 28, 2026", accuracy:0.967 },
  { id:"m2", name:"Housing Price Predictor", algo:"linreg", algoLabel:"Linear Regression", task:"Regression", status:"ready", rows:21613, cols:21, created:"Feb 25, 2026", accuracy:0.891 },
  { id:"m3", name:"Customer Churn KNN", algo:"knn", algoLabel:"KNN Classifier", task:"Classification", status:"training", rows:7043, cols:20, created:"Mar 1, 2026", accuracy:null },
  { id:"m4", name:"KMeans Segments", algo:"kmeans", algoLabel:"KMeans", task:"Clustering", status:"ready", rows:3200, cols:8, created:"Feb 22, 2026", accuracy:null },
  { id:"m5", name:"Customer PCA Reduction", algo:"pca", algoLabel:"PCA", task:"Dimensionality Reduction", status:"ready", rows:3200, cols:8, created:"Feb 20, 2026", accuracy:null },
];

const MOCK_DEPLOYMENTS = [
  { id:"dep1", modelId:"m1", model:"Iris Classifier v1", endpoint:"https://api.mlops.dev/v1/predict/iris-v1-a3f2", active:true, key:"sk_live_a3f2...c9d1", created:"Feb 28" },
  { id:"dep2", modelId:"m2", model:"Housing Price Predictor", endpoint:"https://api.mlops.dev/v1/predict/housing-b7e1", active:true, key:"sk_live_b7e1...f2a0", created:"Feb 26" },
  { id:"dep3", modelId:"m4", model:"KMeans Segments", endpoint:"https://api.mlops.dev/v1/predict/kmeans-c4d9", active:true, key:"sk_live_c4d9...a1b2", created:"Feb 22" },
  { id:"dep4", modelId:"m5", model:"Customer PCA Reduction", endpoint:"https://api.mlops.dev/v1/predict/pca-d8e3", active:true, key:"sk_live_d8e3...b3c4", created:"Feb 20" },
];

const ALGOS = {
  supervised:[
    { id:"linreg", name:"Linear Regression", task:"Regression" },
    { id:"logreg", name:"Logistic Regression", task:"Classification" },
    { id:"knn", name:"K-Nearest Neighbors", task:"Classification" },
  ],
  unsupervised:[
    { id:"kmeans", name:"KMeans", task:"Clustering" },
    { id:"pca", name:"PCA", task:"Dimensionality Reduction" },
  ],
};

const HYPERPARAMS = {
  linreg:[{ key:"fit_intercept", label:"Fit Intercept", type:"select", opts:["true","false"], default:"true" }],
  logreg:[
    { key:"C", label:"Regularization (C)", type:"number", default:"1.0" },
    { key:"max_iter", label:"Max Iterations", type:"number", default:"100" },
    { key:"solver", label:"Solver", type:"select", opts:["lbfgs","liblinear","newton-cg"], default:"lbfgs" },
  ],
  knn:[
    { key:"n_neighbors", label:"Neighbors (k)", type:"number", default:"5" },
    { key:"weights", label:"Weight Function", type:"select", opts:["uniform","distance"], default:"uniform" },
    { key:"metric", label:"Distance Metric", type:"select", opts:["euclidean","manhattan","minkowski"], default:"euclidean" },
  ],
  kmeans:[
    { key:"n_clusters", label:"Clusters (k)", type:"number", default:"3" },
    { key:"max_iter", label:"Max Iterations", type:"number", default:"300" },
    { key:"init", label:"Init Method", type:"select", opts:["k-means++","random"], default:"k-means++" },
  ],
  pca:[
    { key:"n_components", label:"Components", type:"number", default:"2" },
    { key:"whiten", label:"Whiten", type:"select", opts:["false","true"], default:"false" },
    { key:"svd_solver", label:"SVD Solver", type:"select", opts:["auto","full","randomized"], default:"auto" },
  ],
};

function statusBadge(s) {
  const cls = { ready:"badge-green", training:"badge-yellow", failed:"badge-red", active:"badge-green", inactive:"badge-gray" };
  const dot = { ready:"#21c55d", training:"#f5a623", failed:"#f44336", active:"#21c55d", inactive:"#666" };
  return <span className={`badge ${cls[s]||"badge-gray"}`}><span className="badge-dot" style={{background:dot[s]}} />{s.charAt(0).toUpperCase()+s.slice(1)}</span>;
}

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button className="btn btn-ghost btn-sm btn-icon" onClick={() => { navigator.clipboard?.writeText(text); setCopied(true); setTimeout(()=>setCopied(false),2000); }}>
      {copied ? <Check size={13} color="var(--green)" /> : <Copy size={13} />}
    </button>
  );
}

function Toast({ msg, type="success", onClose }) {
  const icons = { success:<CheckCircle2 size={15} color="var(--green)" />, error:<AlertCircle size={15} color="var(--red)" />, info:<Info size={15} color="var(--blue)" /> };
  return <div className="toast">{icons[type]}<span>{msg}</span><button className="btn btn-ghost btn-icon" style={{marginLeft:4}} onClick={onClose}><X size={13} /></button></div>;
}

function useToast() {
  const [t, setT] = useState(null);
  const show = (msg, type="success") => { setT({msg,type}); setTimeout(()=>setT(null),3000); };
  return [t ? <Toast msg={t.msg} type={t.type} onClose={()=>setT(null)} /> : null, show];
}

function ConfirmModal({ title, body, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal modal-sm" onClick={e=>e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title" style={{display:"flex",alignItems:"center",gap:8}}><AlertTriangle size={15} color="var(--red)" />{title}</span>
          <button className="btn btn-ghost btn-icon" onClick={onCancel}><X size={15}/></button>
        </div>
        <div className="modal-body"><p style={{color:"var(--text-2)",fontSize:13.5,lineHeight:1.6}}>{body}</p></div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ page, setPage, onLogout }) {
  const n = (label, icon, p) => (
    <button key={p} className={`nav-item${page===p?" active":""}`} onClick={()=>setPage(p)}>
      {icon}{label}
    </button>
  );
  return (
    <aside className="sidebar">
      <div className="sidebar-logo"><Cpu size={18}/>MLOps Studio</div>
      <nav className="sidebar-nav">
        {n("Dashboard",<LayoutDashboard size={14}/>,"dashboard")}
        <div className="sidebar-section">Models</div>
        {n("All Models",<Brain size={14}/>,"models")}
        {n("Train New Model",<Plus size={14}/>,"models/new")}
        <div className="sidebar-section">Deploy</div>
        {n("Deployments",<Rocket size={14}/>,"deployments")}
        {n("Playground",<Terminal size={14}/>,"playground")}
      </nav>
      <div className="sidebar-footer">
        <div className="user-card" onClick={onLogout}>
          <div className="avatar">JD</div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:13,fontWeight:500}}>Jane Doe</div>
            <div style={{fontSize:11,color:"var(--text-3)"}}>Pro Plan</div>
          </div>
          <LogOut size={13} color="var(--text-3)"/>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ page, setPage, modelName }) {
  const crumbs = {
    dashboard:[{label:"Dashboard"}],
    models:[{label:"Models"}],
    "models/new":[{label:"Models",p:"models"},{label:"Train New"}],
    "models/detail":[{label:"Models",p:"models"},{label:modelName||"Detail"}],
    deployments:[{label:"Deployments"}],
    playground:[{label:"Playground"}],
  };
  const trail = crumbs[page]||[{label:page}];
  return (
    <header className="topbar">
      <div style={{flex:1,display:"flex",alignItems:"center",gap:6,fontSize:13}}>
        <span style={{color:"var(--text-3)"}}>mlops-studio</span>
        {trail.map((c,i)=>(
          <span key={i} style={{display:"flex",alignItems:"center",gap:6}}>
            <ChevronRight size={12} color="var(--text-3)"/>
            <span style={{color:c.p?"var(--text-2)":"var(--text)",cursor:c.p?"pointer":"default"}} onClick={()=>c.p&&setPage(c.p)}>{c.label}</span>
          </span>
        ))}
      </div>
      <button className="btn btn-ghost btn-sm"><Settings size={13}/>Settings</button>
    </header>
  );
}

function LoginPage({ setPage }) {
  const [loading, setLoading] = useState(false);
  const go = () => { if(loading)return; setLoading(true); setTimeout(()=>setPage("dashboard"),900); };
  return (
    <div className="auth-page">
      <div className="auth-logo"><Cpu size={20}/>MLOps Studio</div>
      <div className="auth-card card">
        <div className="card-body">
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-sub">Sign in to continue to your workspace</p>
          <div className="auth-form">
            <div className="input-wrap"><label className="input-label">Email</label><input className="input" type="email" placeholder="you@company.com"/></div>
            <div className="input-wrap">
              <div style={{display:"flex",justifyContent:"space-between"}}><label className="input-label">Password</label><span style={{fontSize:12,color:"var(--text-3)",cursor:"pointer"}}>Forgot?</span></div>
              <input className="input" type="password" placeholder="••••••••"/>
            </div>
            <button className="btn btn-primary w-full" style={{marginTop:4}} disabled={loading} onClick={go}>
              {loading?<><Loader2 size={14} className="spin"/>Signing in…</>:"Sign in"}
            </button>
          </div>
        </div>
      </div>
      <p className="auth-footer">No account? <a onClick={()=>setPage("register")}>Sign up free</a></p>
    </div>
  );
}

function RegisterPage({ setPage }) {
  const [loading, setLoading] = useState(false);
  const go = () => { if(loading)return; setLoading(true); setTimeout(()=>setPage("dashboard"),900); };
  return (
    <div className="auth-page">
      <div className="auth-logo"><Cpu size={20}/>MLOps Studio</div>
      <div className="auth-card card">
        <div className="card-body">
          <h1 className="auth-title">Create your account</h1>
          <p className="auth-sub">Deploy your first model in minutes</p>
          <div className="auth-form">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <div className="input-wrap"><label className="input-label">First name</label><input className="input" placeholder="Jane"/></div>
              <div className="input-wrap"><label className="input-label">Last name</label><input className="input" placeholder="Doe"/></div>
            </div>
            <div className="input-wrap"><label className="input-label">Email</label><input className="input" type="email" placeholder="you@company.com"/></div>
            <div className="input-wrap"><label className="input-label">Password</label><input className="input" type="password" placeholder="Min. 8 characters"/></div>
            <button className="btn btn-primary w-full" style={{marginTop:4}} disabled={loading} onClick={go}>
              {loading?<><Loader2 size={14} className="spin"/>Creating…</>:"Create account"}
            </button>
          </div>
        </div>
      </div>
      <p className="auth-footer">Have an account? <a onClick={()=>setPage("login")}>Sign in</a></p>
    </div>
  );
}

function Dashboard({ setPage }) {
  const bars = [42,58,35,71,65,88,96,73,81,94,67,100];
  return (
    <div className="content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Good morning, Jane 👋</h1>
          <p className="page-desc">Here's an overview of your ML workspace — Sunday, March 1</p>
        </div>
        <button className="btn btn-primary" onClick={()=>setPage("models/new")}><Plus size={14}/>New Model</button>
      </div>
      <div className="stat-grid">
        {[
          { label:"Models Trained", val:"4", change:"+2 this week", up:true, icon:<Brain size={52}/>, color:"#a78bfa" },
          { label:"Active Deployments", val:"1", change:"1 endpoint offline", up:false, icon:<Rocket size={52}/>, color:"#38bdf8" },
          { label:"Total Predictions", val:"12.4k", change:"+18% vs last week", up:true, icon:<Activity size={52}/>, color:"#34d399" },
          { label:"Avg Accuracy", val:"92.9%", change:"+3.1% this month", up:true, icon:<BarChart2 size={52}/>, color:"#fb923c" },
        ].map(s=>(
          <div className="card stat-card" key={s.label}>
            <div className="stat-icon-bg" style={{color:s.color}}>{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-val">{s.val}</div>
            <div className={`stat-change${s.up?" up":" down"}`}>
              {s.up?<TrendingUp size={11}/>:<TrendingDown size={11}/>}{s.change}
            </div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20}}>
        <div className="card">
          <div className="card-header">
            <span style={{fontWeight:500,fontSize:13}}>Prediction Volume</span>
            <span className="badge badge-green" style={{fontSize:11}}><span className="badge-dot"/>Live</span>
          </div>
          <div className="card-body">
            <div style={{marginBottom:14}}>
              <span style={{fontSize:24,fontWeight:700,letterSpacing:"-.02em"}}>12,431</span>
              <span style={{fontSize:12,color:"var(--green)",marginLeft:8,display:"inline-flex",alignItems:"center",gap:3}}><TrendingUp size={11}/>+18.4%</span>
            </div>
            <div style={{fontSize:12,color:"var(--text-3)",marginBottom:14}}>Requests past 12 days</div>
            <div className="bar-chart">
              {bars.map((v,i)=>(
                <div key={i} className="bar" style={{height:`${v}%`,background:i===bars.length-1?"var(--accent)":"var(--bg-3)",border:i===bars.length-1?"none":"1px solid var(--border-light)"}}/>
              ))}
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:11,color:"var(--text-3)"}}>
              <span>Feb 18</span><span>Feb 28</span><span>Mar 1</span>
            </div>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gridTemplateRows:"1fr 1fr",gap:12}}>
          {[
            { icon:<Brain size={18}/>, bg:"rgba(139,92,246,.12)", color:"var(--purple)", title:"Train a Model", desc:"Pick a dataset & algorithm to fit", p:"models/new" },
            { icon:<Rocket size={18}/>, bg:"rgba(0,112,243,.12)", color:"var(--blue)", title:"Deploy a Model", desc:"Expose any ready model as an API", p:"deployments" },
            { icon:<Terminal size={18}/>, bg:"rgba(6,182,212,.12)", color:"var(--cyan)", title:"Playground", desc:"Send live predictions to endpoints", p:"playground" },
            { icon:<Activity size={18}/>, bg:"rgba(33,197,93,.12)", color:"var(--green)", title:"All Models", desc:"Browse, compare & manage models", p:"models" },
          ].map(q=>(
            <div key={q.title} className="card" onClick={()=>setPage(q.p)}
              style={{padding:"18px",cursor:"pointer",transition:"border-color .12s,background .12s",display:"flex",flexDirection:"column",gap:12,justifyContent:"space-between"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--border-light)";e.currentTarget.style.background="rgba(255,255,255,.015)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.background="var(--bg-1)";}}>
              <div style={{width:36,height:36,borderRadius:9,background:q.bg,color:q.color,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{q.icon}</div>
              <div>
                <div style={{fontSize:13.5,fontWeight:600,marginBottom:3}}>{q.title}</div>
                <div style={{fontSize:12,color:"var(--text-3)",lineHeight:1.5}}>{q.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <div className="card">
          <div className="card-header">
            <span style={{fontWeight:500,fontSize:13}}>Accuracy Leaderboard</span>
            <button className="btn btn-ghost btn-sm" onClick={()=>setPage("models")}>All models <ChevronRight size={12}/></button>
          </div>
          <div style={{padding:"16px 20px",display:"flex",flexDirection:"column",gap:14}}>
            {[
              {name:"Iris Classifier v1", algo:"Logistic Regression", acc:0.967},
              {name:"Housing Price Predictor", algo:"Linear Regression", acc:0.891},
              {name:"Customer Churn KNN", algo:"KNN", acc:0.741},
            ].map((m,i)=>{
              const color = m.acc>0.95?"var(--green)":m.acc>0.85?"var(--yellow)":"var(--red)";
              return (
                <div key={m.name} style={{display:"flex",alignItems:"center",gap:14}}>
                  <div style={{width:24,height:24,borderRadius:"50%",background:"var(--bg-3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"var(--text-3)",flexShrink:0}}>{i+1}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:5}}>
                      <div>
                        <div style={{fontSize:13,fontWeight:500}}>{m.name}</div>
                        <div style={{fontSize:11.5,color:"var(--text-3)",marginTop:1}}>{m.algo}</div>
                      </div>
                      <span style={{fontFamily:"var(--mono)",fontSize:13,fontWeight:700,color,flexShrink:0,marginLeft:8}}>{(m.acc*100).toFixed(1)}%</span>
                    </div>
                    <div style={{height:5,background:"var(--bg-3)",borderRadius:3,overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${m.acc*100}%`,background:color,borderRadius:3}}/>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="card">
          <div className="card-header">
            <span style={{fontWeight:500,fontSize:13}}>Recent Deployments</span>
            <button className="btn btn-ghost btn-sm" onClick={()=>setPage("deployments")}>Manage <ChevronRight size={12}/></button>
          </div>
          <div>
            {MOCK_DEPLOYMENTS.map((dep,i)=>(
              <div key={dep.id} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 20px",borderBottom:i<MOCK_DEPLOYMENTS.length-1?"1px solid var(--border)":"none"}}>
                <div style={{width:36,height:36,borderRadius:9,flexShrink:0,background:dep.active?"rgba(33,197,93,.1)":"rgba(160,160,160,.08)",border:`1px solid ${dep.active?"rgba(33,197,93,.2)":"var(--border)"}`,display:"flex",alignItems:"center",justifyContent:"center",color:dep.active?"var(--green)":"var(--text-3)"}}>
                  <Server size={15}/>
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:500,marginBottom:3,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{dep.model}</div>
                  <div style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--text-3)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{dep.endpoint.replace("https://","")}</div>
                </div>
                <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5,flexShrink:0}}>
                  {statusBadge(dep.active?"active":"inactive")}
                  <span style={{fontSize:11,color:"var(--text-3)"}}>{dep.created}</span>
                </div>
              </div>
            ))}
            <div style={{padding:"12px 20px",borderTop:"1px solid var(--border)"}}>
              <button className="btn btn-secondary btn-sm w-full" onClick={()=>setPage("models")}><Rocket size={13}/> Deploy a model</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModelsPage({ setPage, setDetailModel }) {
  const [models, setModels] = useState(MOCK_MODELS);
  const [delTarget, setDelTarget] = useState(null);
  const [ToastEl, showToast] = useToast();
  return (
    <div className="content">
      {ToastEl}
      <div className="page-header">
        <div><h1 className="page-title">Models</h1><p className="page-desc">All trained models and their evaluation metrics</p></div>
        <button className="btn btn-primary" onClick={()=>setPage("models/new")}><Plus size={14}/>Train New Model</button>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Name</th><th>Algorithm</th><th>Task</th><th>Status</th><th>Rows</th><th>Accuracy</th><th>Created</th><th style={{textAlign:"right",paddingRight:20}}>Actions</th></tr></thead>
            <tbody>
              {models.map(m=>(
                <tr key={m.id}>
                  <td style={{color:"var(--text)",fontWeight:500}}>{m.name}</td>
                  <td>{m.algoLabel}</td>
                  <td><span className={`badge ${m.task==="Classification"?"badge-purple":m.task==="Regression"?"badge-blue":m.task==="Clustering"?"badge-cyan":"badge-yellow"}`}>{m.task}</span></td>
                  <td>{statusBadge(m.status)}</td>
                  <td style={{fontFamily:"var(--mono)",fontSize:12}}>{m.rows.toLocaleString()}</td>
                  <td style={{fontFamily:"var(--mono)",fontSize:13,color:m.accuracy?(m.accuracy>0.95?"var(--green)":m.accuracy>0.85?"var(--yellow)":"var(--red)"):"var(--text-3)"}}>
                    {m.accuracy?(m.accuracy*100).toFixed(1)+"%":"—"}
                  </td>
                  <td style={{color:"var(--text-3)",fontSize:12}}>{m.created}</td>
                  <td>
                    <div style={{display:"flex",justifyContent:"flex-end",gap:4}}>
                      <button className="btn btn-ghost btn-sm" disabled={m.status!=="ready"} onClick={()=>{setDetailModel(m);setPage("models/detail");}}>
                        <Eye size={13}/>View
                      </button>
                      <button className="btn btn-secondary btn-sm" disabled={m.status!=="ready"}><Rocket size={13}/>Deploy</button>
                      <button className="btn btn-ghost btn-sm btn-icon" onClick={()=>setDelTarget(m)}><Trash2 size={13} color="var(--red)"/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {delTarget && <ConfirmModal title="Delete Model" body={`Permanently delete "${delTarget.name}"? Any active deployments will also be removed.`} onConfirm={()=>{setModels(m=>m.filter(x=>x.id!==delTarget.id));showToast("Model deleted","error");setDelTarget(null);}} onCancel={()=>setDelTarget(null)}/>}
    </div>
  );
}

function NewModelPage({ setPage }) {
  const [step, setStep] = useState(0);
  const [csvData, setCsvData] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [category, setCategory] = useState("");
  const [algo, setAlgo] = useState("");
  const [hpValues, setHpValues] = useState({});
  const [targetCol, setTargetCol] = useState("");
  const [modelName, setModelName] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logLines, setLogLines] = useState([]);

  const parseCSV = (text, fileName) => {
    const lines = text.trim().split("\n").filter(Boolean);
    if (lines.length < 2) return null;
    const headers = lines[0].split(",").map(h => h.trim().replace(/^"|"$/g, ""));
    const rows = lines.slice(1, 6).map(l => l.split(",").map(c => c.trim().replace(/^"|"$/g, "")));
    return { name: fileName, headers, rows, totalRows: lines.length - 1 };
  };

  const handleFile = file => {
    if (!file || !file.name.endsWith(".csv")) return;
    const reader = new FileReader();
    reader.onload = e => { const d = parseCSV(e.target.result, file.name); if (d) setCsvData(d); };
    reader.readAsText(file);
  };

  const handleDrop = useCallback(e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer?.files[0]); }, []);

  const selAlgo = [...ALGOS.supervised, ...ALGOS.unsupervised].find(a => a.id === algo);
  const hps = HYPERPARAMS[algo] || [];

  const pickCategory = cat => { setCategory(cat); setAlgo(""); setHpValues({}); setTargetCol(""); };
  const pickAlgo = id => { setAlgo(id); setHpValues({}); };

  const ALGO_META = {
    linreg: { badge:"Regression", color:"var(--blue)", desc:"Fit a linear relationship between continuous features and a numeric target." },
    logreg: { badge:"Classification", color:"var(--purple)", desc:"Estimate class probabilities using a logistic sigmoid boundary." },
    knn: { badge:"Classification", color:"var(--purple)", desc:"Classify based on the majority vote of the k nearest neighbours." },
    kmeans: { badge:"Clustering", color:"var(--cyan)", desc:"Partition data into k clusters by minimising within-cluster variance." },
    pca: { badge:"Dimensionality Reduction", color:"var(--yellow)", desc:"Project high-dimensional data onto principal components that maximise variance." },
  };

  const startTraining = () => {
    setLoading(true); setProgress(0); setLogLines([]);
    const msgs = [
      { t:"00:00", c:"log-blue", msg:`Loading dataset: ${csvData?.name} (${csvData?.totalRows} rows)` },
      { t:"00:01", c:"", msg:`Preprocessing — normalizing ${csvData?.headers?.length} features` },
      { t:"00:02", c:"", msg:`Splitting into train/test (80/20 stratified)` },
      { t:"00:03", c:"log-blue", msg:`Fitting ${selAlgo?.name} with hyperparameters` },
      { t:"00:06", c:"", msg:`Epoch 3/10 — loss: 0.3241` },
      { t:"00:09", c:"", msg:`Epoch 7/10 — loss: 0.1082` },
      { t:"00:12", c:"", msg:`Epoch 10/10 — loss: 0.0591` },
      { t:"00:14", c:"log-green", msg:`Evaluating on test set…` },
      { t:"00:15", c:"log-green", msg:`✓ Accuracy: 96.7%  |  F1: 0.956  |  AUC: 0.991` },
      { t:"00:16", c:"log-green", msg:`✓ Model serialized and ready for deployment` },
    ];
    let p = 0, li = 0;
    const iv = setInterval(() => {
      p += Math.random() * 12; setProgress(Math.min(p, 95));
      if (li < msgs.length) { setLogLines(l => [...l, msgs[li]]); li++; }
    }, 340);
    setTimeout(() => { clearInterval(iv); setProgress(100); setTimeout(() => setPage("models"), 600); }, 3600);
  };

  const STEP_LABELS = ["Upload Dataset", "Choose Algorithm", "Review & Train"];
  const CATS = [
    { id:"supervised", label:"Supervised Learning", desc:"Train on labelled data to predict outcomes", icon:<Brain size={20}/>, color:"var(--purple)", bg:"rgba(139,92,246,.12)" },
    { id:"unsupervised", label:"Unsupervised Learning", desc:"Discover hidden structure in unlabelled data", icon:<Activity size={20}/>, color:"var(--cyan)", bg:"rgba(6,182,212,.12)" },
  ];

  return (
    <div className="content">
      <div className="breadcrumb">
        <span className="bc-link" onClick={() => setPage("models")}>Models</span>
        <ChevronRight size={12} />
        <span>Train New Model</span>
      </div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Train New Model</h1>
          <p className="page-desc">Configure a machine-learning pipeline in 3 steps</p>
        </div>
      </div>
      <div className="steps" style={{marginBottom:32}}>
        {STEP_LABELS.map((s,i)=>(
          <div key={s} style={{display:"flex",alignItems:"center",flex:i<STEP_LABELS.length-1?1:"none",gap:8}}>
            <div className={`step ${i<step?"done":i===step?"active":"pending"}`}>
              <div className="step-num">{i<step?<Check size={11}/>:i+1}</div>
              <div className="step-label">{s}</div>
            </div>
            {i<STEP_LABELS.length-1&&<div className="step-line"/>}
          </div>
        ))}
      </div>

      {step===0&&!loading&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,alignItems:"start"}}>
          <div>
            <div style={{fontSize:12,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12}}>Training Data</div>
            <div className={`drop-zone${dragging?" drag":""}`} style={{padding:"56px 32px"}}
              onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)} onDrop={handleDrop}
              onClick={()=>document.getElementById("csv-inp")?.click()}>
              <input id="csv-inp" type="file" accept=".csv" hidden onChange={e=>handleFile(e.target.files[0])}/>
              <div className="dz-icon" style={{width:52,height:52,borderRadius:14}}><Upload size={22}/></div>
              <div className="dz-text" style={{fontSize:15,marginBottom:6}}><strong>Click to upload</strong> or drag & drop</div>
              <div className="dz-hint">CSV only · Max 100 MB · UTF-8 encoded</div>
            </div>
            {csvData&&(
              <div style={{marginTop:16,background:"var(--bg-2)",border:"1px solid var(--border)",borderRadius:"var(--r-sm)",padding:"12px 16px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <CheckCircle2 size={15} color="var(--green)"/>
                  <div>
                    <div style={{fontWeight:500,fontSize:13}}>{csvData.name}</div>
                    <div style={{fontSize:12,color:"var(--text-3)",marginTop:1}}>{csvData.totalRows.toLocaleString()} rows · {csvData.headers.length} columns</div>
                  </div>
                </div>
                <button className="btn btn-ghost btn-sm" onClick={()=>setCsvData(null)}><X size={12}/>Remove</button>
              </div>
            )}
          </div>
          <div>
            <div style={{fontSize:12,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12}}>Data Preview</div>
            {csvData?(
              <div style={{border:"1px solid var(--border)",borderRadius:"var(--r-sm)",overflow:"hidden"}}>
                <div style={{padding:"8px 16px",background:"var(--bg-2)",borderBottom:"1px solid var(--border)",fontSize:11,color:"var(--text-3)",fontWeight:600,textTransform:"uppercase",letterSpacing:".07em",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <span>First 5 rows</span><span>{csvData.headers.length} columns detected</span>
                </div>
                <div style={{overflowX:"auto",maxHeight:280,overflowY:"auto"}}>
                  <table className="table" style={{fontSize:12}}>
                    <thead><tr>{csvData.headers.map(h=><th key={h} style={{fontFamily:"var(--mono)",fontSize:11,whiteSpace:"nowrap"}}>{h}</th>)}</tr></thead>
                    <tbody>{csvData.rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j} style={{fontFamily:"var(--mono)",whiteSpace:"nowrap"}}>{cell}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              </div>
            ):(
              <div style={{border:"1px dashed var(--border)",borderRadius:"var(--r-sm)",height:200,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",color:"var(--text-3)",gap:8}}>
                <BarChart2 size={28}/><div style={{fontSize:13}}>Preview appears here after upload</div>
              </div>
            )}
          </div>
        </div>
      )}

      {step===1&&!loading&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,alignItems:"start"}}>
          <div>
            <div style={{fontSize:12,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12}}>Learning Type</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24}}>
              {CATS.map(cat=>(
                <div key={cat.id} onClick={()=>pickCategory(cat.id)} style={{border:`1px solid ${category===cat.id?cat.color:"var(--border)"}`,background:category===cat.id?cat.bg:"var(--bg-1)",borderRadius:"var(--r)",padding:"16px",cursor:"pointer",transition:"all .15s"}}>
                  <div style={{color:category===cat.id?cat.color:"var(--text-3)",marginBottom:10}}>{cat.icon}</div>
                  <div style={{fontWeight:600,fontSize:13.5,marginBottom:4}}>{cat.label}</div>
                  <div style={{fontSize:12,color:"var(--text-3)",lineHeight:1.5}}>{cat.desc}</div>
                </div>
              ))}
            </div>
            {category&&(
              <>
                <div style={{fontSize:12,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12}}>{category==="supervised"?"Supervised":"Unsupervised"} Algorithms</div>
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {ALGOS[category].map(a=>{
                    const meta=ALGO_META[a.id];
                    const active=algo===a.id;
                    return (
                      <div key={a.id} onClick={()=>pickAlgo(a.id)} style={{border:`1px solid ${active?"var(--accent)":"var(--border)"}`,background:active?"rgba(255,255,255,.04)":"var(--bg-1)",borderRadius:"var(--r-sm)",padding:"13px 16px",cursor:"pointer",transition:"all .12s",display:"flex",alignItems:"center",gap:14}}>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
                            <span style={{fontWeight:600,fontSize:13.5}}>{a.name}</span>
                            <span className="badge" style={{background:`${meta.color}18`,color:meta.color,fontSize:10}}>{meta.badge}</span>
                          </div>
                          <div style={{fontSize:12,color:"var(--text-3)",lineHeight:1.5}}>{meta.desc}</div>
                        </div>
                        <div style={{width:20,height:20,borderRadius:"50%",border:`2px solid ${active?"var(--accent)":"var(--border)"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                          {active&&<div style={{width:10,height:10,borderRadius:"50%",background:"var(--accent)"}}/>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            {category==="supervised"&&(
              <div>
                <div style={{fontSize:12,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12}}>Target Variable</div>
                {!csvData?(
                  <div style={{border:"1px dashed var(--border)",borderRadius:"var(--r-sm)",padding:"20px 24px",textAlign:"center",color:"var(--text-3)"}}>
                    <div style={{fontSize:13}}>Upload a CSV first to select a target column</div>
                  </div>
                ):(
                  <div className="card">
                    <div className="card-body" style={{paddingBottom:16}}>
                      <div style={{fontSize:13,color:"var(--text-2)",marginBottom:12,lineHeight:1.5}}>Choose the column your model should learn to predict.</div>
                      <select className="input" value={targetCol} onChange={e=>setTargetCol(e.target.value)}>
                        <option value="">Select target column…</option>
                        {csvData.headers.map(h=><option key={h} value={h}>{h}</option>)}
                      </select>
                      {targetCol&&(
                        <div style={{marginTop:10,display:"flex",alignItems:"center",gap:8,fontSize:12.5,color:"var(--text-2)"}}>
                          <CheckCircle2 size={13} color="var(--green)"/>
                          <span>Target: <span style={{fontFamily:"var(--mono)",fontWeight:600,color:"var(--text)"}}>{targetCol}</span></span>
                          <span style={{color:"var(--text-3)"}}>· {csvData.headers.length-1} feature{csvData.headers.length-1!==1?"s":""} remaining</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
            <div>
              <div style={{fontSize:12,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12}}>Hyperparameters</div>
              {!algo?(
                <div style={{border:"1px dashed var(--border)",borderRadius:"var(--r-sm)",padding:"48px 24px",textAlign:"center",color:"var(--text-3)"}}>
                  <Cpu size={28} style={{display:"block",margin:"0 auto 10px"}}/>
                  <div style={{fontSize:13}}>Select an algorithm to configure its hyperparameters</div>
                </div>
              ):(
                <div className="card">
                  <div className="card-header">
                    <div>
                      <div style={{fontWeight:600,fontSize:13.5}}>{selAlgo?.name}</div>
                      <div style={{fontSize:12,color:"var(--text-3)",marginTop:2}}>{hps.length} configurable parameter{hps.length!==1?"s":""}</div>
                    </div>
                    <span className="badge" style={{background:`${ALGO_META[algo]?.color}18`,color:ALGO_META[algo]?.color,fontSize:11}}>{ALGO_META[algo]?.badge}</span>
                  </div>
                  <div className="card-body" style={{display:"flex",flexDirection:"column",gap:16}}>
                    {hps.map(h=>(
                      <div className="input-wrap" key={h.key}>
                        <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between"}}>
                          <label className="input-label" style={{fontFamily:"var(--mono)",fontSize:12.5}}>{h.key}</label>
                          <span style={{fontSize:11,color:"var(--text-3)"}}>{h.label}</span>
                        </div>
                        {h.type==="select"
                          ?<select className="input" value={hpValues[h.key]??h.default} onChange={e=>setHpValues(p=>({...p,[h.key]:e.target.value}))}>{h.opts.map(o=><option key={o}>{o}</option>)}</select>
                          :<input className="input" type="number" value={hpValues[h.key]??h.default} onChange={e=>setHpValues(p=>({...p,[h.key]:e.target.value}))}/>
                        }
                      </div>
                    ))}
                    <div style={{marginTop:4,padding:"10px 14px",background:"var(--bg-2)",borderRadius:"var(--r-sm)",fontSize:12,color:"var(--text-3)",lineHeight:1.7}}>
                      <Info size={12} style={{display:"inline",marginRight:6,verticalAlign:"middle"}}/>
                      Unmodified params will use their recommended defaults at training time.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {step===2&&!loading&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,alignItems:"start"}}>
          <div>
            <div style={{fontSize:12,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12}}>Configuration Summary</div>
            <div className="card" style={{marginBottom:20}}>
              {[
                ["Dataset", csvData?.name||"—", true],
                ["Rows × Columns", `${csvData?.totalRows?.toLocaleString()||"—"} × ${csvData?.headers?.length||"—"}`, true],
                ["Algorithm", selAlgo?.name||"—", false],
                ["Task", selAlgo?.task||"—", false],
                ...(category==="supervised"?[["Target Column",targetCol||"—",true]]:[]),
              ].map(([k,v,mono])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 20px",borderBottom:"1px solid var(--border)"}}>
                  <span style={{fontSize:12.5,color:"var(--text-3)"}}>{k}</span>
                  <span style={{fontFamily:mono?"var(--mono)":"var(--font)",fontSize:13,fontWeight:500,color:"var(--text)"}}>{v}</span>
                </div>
              ))}
              <div style={{padding:"13px 20px"}}>
                <div style={{fontSize:12.5,color:"var(--text-3)",marginBottom:6}}>Hyperparameters</div>
                <div style={{fontFamily:"var(--mono)",fontSize:12,color:"var(--blue)",lineHeight:1.8}}>
                  {Object.entries(Object.fromEntries(hps.map(h=>[h.key,hpValues[h.key]??h.default]))).map(([k,v])=>(
                    <span key={k} style={{display:"inline-block",background:"rgba(0,112,243,.08)",borderRadius:4,padding:"1px 7px",marginRight:6,marginBottom:4}}>{k}={v}</span>
                  ))}
                  {hps.length===0&&<span style={{color:"var(--text-3)"}}>defaults</span>}
                </div>
              </div>
            </div>
          </div>
          <div>
            <div style={{fontSize:12,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12}}>Model Name</div>
            <div className="card">
              <div className="card-body" style={{display:"flex",flexDirection:"column",gap:20}}>
                <div className="input-wrap">
                  <label className="input-label">Give your model a name</label>
                  <input className="input" placeholder="e.g. Iris Classifier v2" value={modelName} onChange={e=>setModelName(e.target.value)} style={{fontSize:15,padding:"10px 14px"}}/>
                  <span className="input-hint">Use a descriptive name so you can identify it in the models list</span>
                </div>
                <div style={{background:"var(--bg-2)",borderRadius:"var(--r-sm)",padding:"14px 16px"}}>
                  <div style={{fontSize:12,color:"var(--text-3)",lineHeight:1.8}}>
                    <div style={{display:"flex",gap:8,marginBottom:4}}><CheckCircle2 size={13} color="var(--green)"/><span>Dataset loaded and validated</span></div>
                    <div style={{display:"flex",gap:8,marginBottom:4}}><CheckCircle2 size={13} color="var(--green)"/><span>Algorithm and hyperparameters set</span></div>
                    <div style={{display:"flex",gap:8}}><CheckCircle2 size={13} color={modelName?"var(--green)":"var(--text-3)"}/><span style={{color:modelName?"var(--text-2)":"var(--text-3)"}}>Model name {modelName?"provided":"required"}</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,alignItems:"start"}}>
          <div>
            <div style={{fontSize:12,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12}}>Training Progress</div>
            <div className="card">
              <div className="card-body">
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <Loader2 size={16} className="spin" color="var(--blue)"/>
                    <span style={{fontWeight:500}}>Training <span style={{color:"var(--text-2)"}}>{modelName}</span></span>
                  </div>
                  <span style={{fontFamily:"var(--mono)",fontSize:13,color:progress===100?"var(--green)":"var(--text-3)"}}>{Math.round(progress)}%</span>
                </div>
                <div className="progress" style={{height:5,marginBottom:20}}><div className="progress-bar" style={{width:`${progress}%`}}/></div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  {[["Algorithm",selAlgo?.name],["Dataset",csvData?.name],["Rows",csvData?.totalRows?.toLocaleString()],["Status",progress<100?"Running…":"Complete"]].map(([k,v])=>(
                    <div key={k}>
                      <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".06em",marginBottom:3}}>{k}</div>
                      <div style={{fontSize:13,fontWeight:500}}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div>
            <div style={{fontSize:12,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12}}>Training Log</div>
            <div className="train-log" style={{height:180}}>
              {logLines.map((l,i)=>(
                <div className="log-line" key={i}><span className="log-time">[{l.t}]</span><span className={l.c}>{l.msg}</span></div>
              ))}
            </div>
          </div>
        </div>
      )}

      {!loading&&(
        <div style={{marginTop:32,paddingTop:20,borderTop:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <button className="btn btn-secondary" onClick={()=>step>0?setStep(s=>s-1):setPage("models")}>
            <ChevronLeft size={14}/>{step===0?"Cancel":"Back"}
          </button>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            {step<2
              ?<button className="btn btn-primary" disabled={(step===0&&!csvData)||(step===1&&(!algo||(category==="supervised"&&!targetCol)))} onClick={()=>setStep(s=>s+1)}>Continue <ChevronRight size={14}/></button>
              :<button className="btn btn-primary" disabled={!modelName} onClick={startTraining} style={{padding:"8px 20px"}}><Zap size={14}/> Start Training</button>
            }
          </div>
        </div>
      )}
    </div>
  );
}

const METRIC_CARDS = {
  logreg:[{l:"Accuracy",v:"96.7%",s:"test set",hi:true},{l:"Precision",v:"95.2%",s:"macro avg"},{l:"Recall",v:"96.1%",s:"macro avg"},{l:"F1 Score",v:"0.956",s:"macro avg"}],
  linreg:[{l:"R² Score",v:"0.891",s:"test set",hi:true},{l:"MSE",v:"12,430",s:"mean sq. error"},{l:"MAE",v:"87.4",s:"mean abs. error"},{l:"RMSE",v:"111.5",s:"root MSE"}],
  knn:[{l:"Accuracy",v:"84.3%",s:"test set",hi:true},{l:"Precision",v:"82.1%",s:"macro avg"},{l:"Recall",v:"83.7%",s:"macro avg"},{l:"F1 Score",v:"0.829",s:"macro avg"}],
  kmeans:[{l:"Silhouette",v:"0.621",s:"cohesion quality",hi:true},{l:"Inertia",v:"1,842",s:"within-cluster SS"},{l:"Clusters",v:"3",s:"k found"},{l:"Iterations",v:"47",s:"to converge"}],
  pca:[{l:"Var. PC1",v:"51.2%",s:"explained",hi:true},{l:"Var. PC2",v:"21.3%",s:"explained"},{l:"Cumulative",v:"72.5%",s:"2 components"},{l:"Recon. Error",v:"0.028",s:"mean sq."}],
};

const PLAYGROUND_CFG = {
  logreg:{inputs:{sepal_length:"5.1",sepal_width:"3.5",petal_length:"1.4",petal_width:"0.2"},mock:()=>({type:"classification",prediction:"setosa",confidence:0.981,probabilities:{setosa:0.981,versicolor:0.014,virginica:0.005},ms:38})},
  linreg:{inputs:{bedrooms:"3",bathrooms:"2",sqft_living:"1800",sqft_lot:"5000",floors:"1",grade:"7",yr_built:"1990"},mock:()=>({type:"regression",prediction:(320000+Math.random()*40000).toFixed(0),ci:["$298k","$354k"],importance:{sqft_living:0.42,grade:0.21,bathrooms:0.14,bedrooms:0.12,yr_built:0.11},ms:44})},
  knn:{inputs:{tenure:"24",monthly_charges:"65.4",total_charges:"1569",num_products:"2",has_contract:"0"},mock:()=>({type:"classification",prediction:"No Churn",confidence:0.843,probabilities:{"No Churn":0.843,"Churn":0.157},ms:29})},
  kmeans:{inputs:{age:"34",annual_income:"72000",spending_score:"61",num_purchases:"18",avg_order_value:"145"},mock:()=>{const c=Math.floor(Math.random()*3);const labels=["Budget Shoppers","Mid-Range Regulars","High-Value Loyalists"];return{type:"clustering",cluster:c,label:labels[c],distances:{"Cluster 0":[0.71,0.12,0.08][c],"Cluster 1":[0.19,0.75,0.14][c],"Cluster 2":[0.10,0.13,0.78][c]},size:[1204,987,1009][c],ms:31};}},
  pca:{inputs:{age:"34",annual_income:"72000",spending_score:"61",num_purchases:"18",avg_order_value:"145",loyalty_years:"3",returns_rate:"0.05"},mock:()=>({type:"pca",pc1:(Math.random()*4-2).toFixed(4),pc2:(Math.random()*4-2).toFixed(4),explained:[0.512,0.213],reconstructionError:(Math.random()*0.05+0.01).toFixed(4),ms:22})},
};

function ModelDetailPage({ model, setPage }) {
  const [tab, setTab] = useState("metrics");
  const [ToastEl, showToast] = useToast();
  if (!model) return null;
  const cfg = PLAYGROUND_CFG[model.algo]||PLAYGROUND_CFG.logreg;
  const hps = HYPERPARAMS[model.algo]||[];
  const hasDep = MOCK_DEPLOYMENTS.find(d=>d.modelId===model.id&&d.active);
  const metricCards = METRIC_CARDS[model.algo]||METRIC_CARDS.logreg;
  const [predInputs, setPredInputs] = useState(cfg.inputs);
  const [predResult, setPredResult] = useState(null);
  const [predLoading, setPredLoading] = useState(false);
  const [predError, setPredError] = useState(null);

  const runPred = () => {
    setPredError(null); setPredResult(null); setPredLoading(true);
    setTimeout(()=>{
      setPredLoading(false);
      if(!hasDep){setPredError("No active deployment. Deploy this model first.");return;}
      setPredResult(cfg.mock());
    },900);
  };

  return (
    <div className="content">
      {ToastEl}
      <div className="breadcrumb"><span className="bc-link" onClick={()=>setPage("models")}>Models</span><ChevronRight size={12}/><span>{model.name}</span></div>
      <div className="page-header">
        <div>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
            <h1 className="page-title">{model.name}</h1>{statusBadge(model.status)}
          </div>
          <p className="page-desc">{model.algoLabel} · {model.task} · {model.rows.toLocaleString()} rows · Trained {model.created}</p>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button className="btn btn-secondary" onClick={()=>showToast("Model exported","success")}><ArrowUpRight size={14}/>Export</button>
          <button className="btn btn-primary" onClick={()=>showToast("Deployment initiated","info")}><Rocket size={14}/>Deploy Model</button>
        </div>
      </div>
      <div className="tab-nav">
        {[["metrics","Metrics & Evaluation"],["hyperparams","Hyperparameters"],["playground","Playground"]].map(([id,label])=>(
          <div key={id} className={`tab${tab===id?" active":""}`} onClick={()=>setTab(id)}>{label}</div>
        ))}
      </div>

      {tab==="metrics"&&(
        <div>
          <div className="metric-grid" style={{marginBottom:24}}>
            {metricCards.map(m=>(
              <div className="card metric-card" key={m.l}>
                <div className="metric-label">{m.l}</div>
                <div className="metric-val" style={{color:m.hi?"var(--green)":"var(--text)"}}>{m.v}</div>
                <div className="metric-sub">{m.s}</div>
              </div>
            ))}
          </div>
          {(model.algo==="logreg"||model.algo==="knn")&&(
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
              <div className="card">
                <div className="card-header"><span style={{fontWeight:500,fontSize:13}}>Classification Report</span></div>
                <table className="table">
                  <thead><tr><th>Class</th><th>Precision</th><th>Recall</th><th>F1</th><th>Support</th></tr></thead>
                  <tbody>
                    {(model.algo==="logreg"
                      ?[["setosa","1.000","1.000","1.000",10],["versicolor","0.938","0.938","0.938",16],["virginica","0.938","0.938","0.938",16]]
                      :[["No Churn","0.871","0.903","0.887",892],["Churn","0.748","0.683","0.714",319]]
                    ).map(([cls,...v])=>(
                      <tr key={cls}><td style={{fontFamily:"var(--mono)",fontWeight:500}}>{cls}</td>{v.map((x,i)=><td key={i} style={{fontFamily:"var(--mono)"}}>{x}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="card">
                <div className="card-header"><span style={{fontWeight:500,fontSize:13}}>Confusion Matrix</span></div>
                <div className="card-body">
                  {model.algo==="logreg"?(
                    <div className="cm-wrap">
                      <div/><div className="cm-hdr">Pred +</div><div className="cm-hdr">Pred −</div>
                      <div className="cm-lbl">Actual +</div><div className="cm-cell cm-tp">48</div><div className="cm-cell cm-fn">2</div>
                      <div className="cm-lbl">Actual −</div><div className="cm-cell cm-fp">1</div><div className="cm-cell cm-tn">49</div>
                    </div>
                  ):(
                    <div className="cm-wrap">
                      <div/><div className="cm-hdr">Pred No</div><div className="cm-hdr">Pred Yes</div>
                      <div className="cm-lbl">Act. No</div><div className="cm-cell cm-tp">806</div><div className="cm-cell cm-fn">86</div>
                      <div className="cm-lbl">Act. Yes</div><div className="cm-cell cm-fp">101</div><div className="cm-cell cm-tn">218</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          {model.algo==="linreg"&&(
            <div className="card">
              <div className="card-header"><span style={{fontWeight:500,fontSize:13}}>Regression Summary</span></div>
              <div className="card-body">
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20,marginBottom:24}}>
                  {[["Train R²","0.903"],["Test R²","0.891"],["Train MSE","10,842"],["Test MSE","12,430"],["Intercept","13,400"],["Coef. norm","0.0042"]].map(([k,v])=>(
                    <div key={k}><div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".05em",marginBottom:3}}>{k}</div><div style={{fontFamily:"var(--mono)",fontSize:16,fontWeight:600}}>{v}</div></div>
                  ))}
                </div>
                <div style={{fontSize:11,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".06em",marginBottom:10}}>Top Feature Importances</div>
                {[["sqft_living",0.42],["grade",0.21],["bathrooms",0.14],["bedrooms",0.12],["yr_built",0.11]].map(([f,v])=>(
                  <div key={f} style={{marginBottom:8}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}><span style={{fontFamily:"var(--mono)",color:"var(--text-2)"}}>{f}</span><span style={{color:"var(--text-3)"}}>{(v*100).toFixed(0)}%</span></div>
                    <div className="progress" style={{height:5}}><div className="progress-bar" style={{width:`${v*100}%`,background:"var(--blue)"}}/></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab==="hyperparams"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,alignItems:"start"}}>
          <div className="card">
            <div className="card-header"><span style={{fontWeight:500,fontSize:13}}>Training Configuration</span></div>
            <table className="table">
              <thead><tr><th>Parameter</th><th>Value</th></tr></thead>
              <tbody>
                {[...hps,{key:"train_split",default:"0.8"},{key:"random_state",default:"42"}].map(h=>(
                  <tr key={h.key}><td style={{fontFamily:"var(--mono)",fontSize:12.5}}>{h.key}</td><td style={{fontFamily:"var(--mono)",color:"var(--blue)"}}>{h.default}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card">
            <div className="card-header"><span style={{fontWeight:500,fontSize:13}}>Dataset Info</span></div>
            <div style={{padding:"6px 0"}}>
              {[
                ["Total rows",model.rows.toLocaleString()],
                ["Total features",model.cols-(model.task==="Clustering"||model.task==="Dimensionality Reduction"?0:1)],
                ["Target column",model.task==="Clustering"||model.task==="Dimensionality Reduction"?"— (unsupervised)":"label"],
                ["Train samples",Math.round(model.rows*.8).toLocaleString()],
                ["Test samples",Math.round(model.rows*.2).toLocaleString()],
                ["Trained",model.created],
              ].map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",fontSize:13,padding:"9px 20px",borderBottom:"1px solid var(--border)"}}>
                  <span style={{color:"var(--text-3)"}}>{k}</span>
                  <span style={{fontFamily:"var(--mono)"}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab==="playground"&&(
        <div style={{display:"grid",gridTemplateColumns:"340px 1fr",gap:20,alignItems:"start"}}>
          <div className="card">
            <div className="card-header">
              <span style={{fontWeight:500,fontSize:13}}>Input Features</span>
              <span className={`badge ${hasDep?"badge-green":"badge-red"}`} style={{fontSize:10}}><span className="badge-dot"/>{hasDep?"Endpoint active":"No deployment"}</span>
            </div>
            <div style={{padding:16,display:"flex",flexDirection:"column",gap:11}}>
              {Object.keys(predInputs).map(k=>(
                <div key={k} style={{display:"grid",gridTemplateColumns:"1fr 100px",alignItems:"center",gap:10}}>
                  <label style={{fontFamily:"var(--mono)",fontSize:12,color:"var(--text-2)"}}>{k}</label>
                  <input className="input" type="number" step="0.1" value={predInputs[k]} onChange={e=>setPredInputs(p=>({...p,[k]:e.target.value}))} style={{textAlign:"right",fontFamily:"var(--mono)",padding:"6px 10px"}}/>
                </div>
              ))}
            </div>
            {predError&&(
              <div style={{margin:"0 16px 12px",background:"rgba(244,67,54,.08)",border:"1px solid rgba(244,67,54,.2)",borderRadius:"var(--r-sm)",padding:"10px 12px",fontSize:13,color:"var(--red)",display:"flex",gap:8,alignItems:"flex-start"}}>
                <AlertCircle size={14} style={{flexShrink:0,marginTop:1}}/>{predError}
              </div>
            )}
            <div style={{display:"flex",gap:8,padding:"0 16px 16px"}}>
              <button className="btn btn-primary" style={{flex:1,justifyContent:"center"}} onClick={runPred} disabled={predLoading}>
                {predLoading?<><Loader2 size={14} className="spin"/>Running…</>:<><Play size={14}/>Run Prediction</>}
              </button>
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <span style={{fontWeight:500,fontSize:13}}>Result</span>
              {predResult&&!predLoading&&<div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--green)"}}>{predResult.ms}ms</span><span className="badge badge-green" style={{fontSize:10}}><span className="badge-dot"/>200 OK</span></div>}
            </div>
            <div className="card-body">
              {!predResult&&!predLoading&&!predError&&<div style={{textAlign:"center",padding:"40px 0",color:"var(--text-3)"}}><Terminal size={22} style={{display:"block",margin:"0 auto 12px"}}/><div style={{fontSize:13}}>Fill in features and hit Run</div></div>}
              {predLoading&&<div style={{textAlign:"center",padding:"40px 0",color:"var(--text-3)"}}><Loader2 size={22} className="spin" style={{display:"block",margin:"0 auto 12px"}}/><div style={{fontSize:13}}>Sending to endpoint…</div></div>}
              {predResult&&!predLoading&&predResult.type==="classification"&&(
                <div>
                  <div style={{marginBottom:18}}>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6}}>Predicted Class</div>
                    <div className="pred-big" style={{color:"var(--green)"}}>{predResult.prediction}</div>
                    <div className="pred-conf">{(predResult.confidence*100).toFixed(1)}% confidence · {predResult.ms}ms</div>
                  </div>
                  <div style={{marginBottom:16}}>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:10}}>Class Probabilities</div>
                    {Object.entries(predResult.probabilities).map(([cls,prob])=>(
                      <div key={cls} style={{marginBottom:9}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}><span style={{fontFamily:"var(--mono)"}}>{cls}</span><span style={{color:"var(--text-3)"}}>{(prob*100).toFixed(1)}%</span></div>
                        <div className="progress" style={{height:5}}><div className="progress-bar" style={{width:`${prob*100}%`,background:cls===predResult.prediction?"var(--green)":"var(--bg-3)"}}/></div>
                      </div>
                    ))}
                  </div>
                  <div className="sep"/><div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:8}}>Raw JSON</div>
                  <div className="code-block">{JSON.stringify(predResult,null,2)}</div>
                </div>
              )}
              {predResult&&!predLoading&&predResult.type==="regression"&&(
                <div>
                  <div style={{marginBottom:18}}>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6}}>Predicted Price</div>
                    <div className="pred-big" style={{color:"var(--blue)"}}>${Number(predResult.prediction).toLocaleString()}</div>
                    <div className="pred-conf">95% CI: {predResult.ci[0]} – {predResult.ci[1]} · {predResult.ms}ms</div>
                  </div>
                  <div className="sep"/><div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:8}}>Raw JSON</div>
                  <div className="code-block">{JSON.stringify(predResult,null,2)}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DeploymentsPage() {
  const [deps, setDeps] = useState(MOCK_DEPLOYMENTS);
  const [apiKeyModal, setApiKeyModal] = useState(null);
  const [delTarget, setDelTarget] = useState(null);
  const [ToastEl, showToast] = useToast();
  const toggle = id=>setDeps(d=>d.map(x=>x.id===id?{...x,active:!x.active}:x));
  const regen = id=>{
    const key=`sk_live_${Math.random().toString(36).slice(2,10)}...${Math.random().toString(36).slice(2,6)}`;
    setDeps(d=>d.map(x=>x.id===id?{...x,key}:x));
    setApiKeyModal({key});
  };
  return (
    <div className="content">
      {ToastEl}
      <div className="page-header"><div><h1 className="page-title">Deployments</h1><p className="page-desc">Manage live model endpoints and API access</p></div></div>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {deps.map(dep=>(
          <div className="card" key={dep.id}>
            <div className="card-body">
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,marginBottom:16}}>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}><span style={{fontWeight:600,fontSize:15}}>{dep.model}</span>{statusBadge(dep.active?"active":"inactive")}</div>
                  <div style={{fontSize:12,color:"var(--text-3)"}}>Deployed {dep.created} · Model: <span style={{fontFamily:"var(--mono)"}}>{dep.modelId}</span></div>
                </div>
                <label className="toggle"><input type="checkbox" checked={dep.active} onChange={()=>toggle(dep.id)}/><span className="toggle-slider"/></label>
              </div>
              <div style={{marginBottom:12}}>
                <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6}}>Endpoint URL</div>
                <div style={{display:"flex",alignItems:"center",gap:8}}><div className="endpoint-url"><Server size={11}/><span>{dep.endpoint}</span></div><CopyBtn text={dep.endpoint}/></div>
              </div>
              <div style={{marginBottom:16}}>
                <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6}}>API Key</div>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div className="endpoint-url"><Key size={11}/><span>{dep.key}</span></div>
                  <CopyBtn text={dep.key}/>
                  <button className="btn btn-ghost btn-icon btn-sm" title="Regenerate" onClick={()=>regen(dep.id)}><RefreshCw size={12}/></button>
                </div>
              </div>
              <div style={{display:"flex",justifyContent:"flex-end",paddingTop:12,borderTop:"1px solid var(--border)"}}>
                <button className="btn btn-danger btn-sm" onClick={()=>setDelTarget(dep)}><Trash2 size={13}/>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {apiKeyModal&&(
        <div className="modal-overlay">
          <div className="modal modal-md">
            <div className="modal-header"><span className="modal-title" style={{display:"flex",alignItems:"center",gap:8}}><Key size={15} color="var(--yellow)"/>Save Your New API Key</span></div>
            <div className="modal-body">
              <div style={{background:"rgba(245,166,35,.08)",border:"1px solid rgba(245,166,35,.2)",borderRadius:"var(--r-sm)",padding:"10px 12px",marginBottom:16,fontSize:13,color:"var(--yellow)",display:"flex",gap:8}}>
                <AlertTriangle size={14} style={{flexShrink:0,marginTop:1}}/>This key is shown only once. Store it securely.
              </div>
              <div className="code-block" style={{wordBreak:"break-all",userSelect:"all",fontSize:13,padding:"14px 16px"}}>{apiKeyModal.key}</div>
            </div>
            <div className="modal-footer"><button className="btn btn-primary" onClick={()=>setApiKeyModal(null)}><Check size={14}/>I've saved it</button></div>
          </div>
        </div>
      )}
      {delTarget&&<ConfirmModal title="Delete Deployment" body={`Deleting "${delTarget.model}" will immediately revoke the API key and disable the endpoint.`} onConfirm={()=>{setDeps(d=>d.filter(x=>x.id!==delTarget.id));showToast("Deployment deleted","error");setDelTarget(null);}} onCancel={()=>setDelTarget(null)}/>}
    </div>
  );
}

const DEP_CONFIG = {
  dep1:{type:"classification",label:"Iris Classifier",fields:{sepal_length:"5.1",sepal_width:"3.5",petal_length:"1.4",petal_width:"0.2"},mockResult:()=>({type:"classification",prediction:"setosa",confidence:0.981,probabilities:{setosa:0.981,versicolor:0.014,virginica:0.005},ms:38})},
  dep2:{type:"regression",label:"Housing Price Predictor",fields:{bedrooms:"3",bathrooms:"2",sqft_living:"1800",sqft_lot:"5000",floors:"1",waterfront:"0",view:"0",condition:"3",grade:"7",yr_built:"1990"},mockResult:()=>({type:"regression",prediction:(320000+Math.random()*40000).toFixed(0),unit:"USD",confidence_interval:["$298,000","$354,000"],feature_importance:{sqft_living:0.42,grade:0.21,bathrooms:0.14,bedrooms:0.12,yr_built:0.11},ms:Math.floor(42+Math.random()*20)})},
  dep3:{type:"clustering",label:"KMeans Segments",fields:{age:"34",annual_income:"72000",spending_score:"61",num_purchases:"18",avg_order_value:"145"},mockResult:()=>{const c=Math.floor(Math.random()*3);const labels=["Budget Shoppers","Mid-Range Regulars","High-Value Loyalists"];const dists=[[0.71,0.19,0.10],[0.12,0.75,0.13],[0.08,0.14,0.78]];return{type:"clustering",cluster:c,cluster_label:labels[c],distances:{"Cluster 0":dists[c][0],"Cluster 1":dists[c][1],"Cluster 2":dists[c][2]},cluster_size:[1204,987,1009][c],cluster_pct:["37.6%","30.8%","31.5%"][c],ms:Math.floor(28+Math.random()*15)};}},
  dep4:{type:"pca",label:"Customer PCA Reduction",fields:{age:"34",annual_income:"72000",spending_score:"61",num_purchases:"18",avg_order_value:"145",loyalty_years:"3",returns_rate:"0.05"},mockResult:()=>({type:"pca",pc1:(Math.random()*4-2).toFixed(4),pc2:(Math.random()*4-2).toFixed(4),explained:[0.512,0.213],reconstructionError:(Math.random()*0.05+0.01).toFixed(4),ms:Math.floor(18+Math.random()*10)})},
};

function PlaygroundPage() {
  const [selDep, setSelDep] = useState("");
  const [inputs, setInputs] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [curlCopied, setCurlCopied] = useState(false);

  const dep = MOCK_DEPLOYMENTS.find(d=>d.id===selDep);
  const config = DEP_CONFIG[selDep];

  const changeDep = id=>{setSelDep(id);setResult(null);setError(null);setInputs(id&&DEP_CONFIG[id]?{...DEP_CONFIG[id].fields}:{});};

  const run = ()=>{
    setError(null);setResult(null);
    if(!dep?.active){setError("This deployment is offline. Enable it from Deployments.");return;}
    setLoading(true);
    setTimeout(()=>{
      const res=config.mockResult();
      setLoading(false);setResult(res);
      setHistory(h=>[{id:Date.now(),depId:selDep,inputs:{...inputs},result:res,ts:new Date().toLocaleTimeString()},...h].slice(0,8));
    },900+Math.random()*300);
  };

  const copyCurl=()=>{navigator.clipboard?.writeText(`curl -X POST ${dep?.endpoint||"<endpoint>"} \\\n  -H "Authorization: Bearer ${dep?.key||"<key>"}" \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(inputs)}'`);setCurlCopied(true);setTimeout(()=>setCurlCopied(false),2000);};

  const resultSummary=r=>{if(!r)return"—";if(r.type==="classification")return r.prediction;if(r.type==="regression")return`$${Number(r.prediction).toLocaleString()}`;if(r.type==="clustering")return`Cluster ${r.cluster}`;if(r.type==="pca")return`PC1: ${parseFloat(r.pc1)>0?"+":""}${r.pc1}`;return"—";};
  const resultColor=r=>{if(!r)return"var(--text-3)";if(r.type==="classification")return"var(--green)";if(r.type==="regression")return"var(--blue)";if(r.type==="clustering")return"var(--purple)";if(r.type==="pca")return"var(--yellow)";return"var(--text)";};

  return (
    <div className="content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Playground</h1>
          <p className="page-desc">Interactively test your deployed models — inspect inputs, outputs and latency in real time</p>
        </div>
      </div>
      <div className="card" style={{marginBottom:20,padding:"14px 20px",display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
          <Server size={14} color="var(--text-3)"/>
          <span style={{fontSize:12.5,fontWeight:500,color:"var(--text-2)"}}>Deployment</span>
        </div>
        <select className="input" style={{maxWidth:280,margin:0}} value={selDep} onChange={e=>changeDep(e.target.value)}>
          <option value="">Choose a deployment…</option>
          {MOCK_DEPLOYMENTS.map(d=><option key={d.id} value={d.id}>{d.model}{!d.active?" (offline)":""}</option>)}
        </select>
        {dep&&<>
          <div style={{width:1,height:20,background:"var(--border)",flexShrink:0}}/>
          <div style={{display:"flex",alignItems:"center",gap:7,flex:1,minWidth:0}}>
            <span style={{fontFamily:"var(--mono)",fontSize:11.5,color:"var(--text-3)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{dep.endpoint}</span>
            <CopyBtn text={dep.endpoint}/>
          </div>
          <div style={{flexShrink:0}}>{statusBadge(dep.active?"active":"inactive")}</div>
        </>}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"380px 1fr",gap:20,alignItems:"start"}}>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div className="card">
            <div className="card-header">
              <span style={{fontWeight:600,fontSize:12.5}}>Input Features</span>
              <span style={{fontSize:11,color:"var(--text-3)"}}>{Object.keys(inputs).length} fields</span>
            </div>
            <div style={{padding:16,display:"flex",flexDirection:"column",gap:11}}>
              {Object.keys(inputs).map(k=>(
                <div key={k} style={{display:"grid",gridTemplateColumns:"1fr 120px",alignItems:"center",gap:12}}>
                  <label style={{fontFamily:"var(--mono)",fontSize:12,color:"var(--text-2)"}}>{k}</label>
                  <input className="input" type="number" step="0.1" value={inputs[k]} onChange={e=>setInputs(p=>({...p,[k]:e.target.value}))} style={{textAlign:"right",fontFamily:"var(--mono)",fontSize:13,padding:"7px 10px"}}/>
                </div>
              ))}
              {Object.keys(inputs).length===0&&<div style={{textAlign:"center",padding:"20px",color:"var(--text-3)",fontSize:13}}>Select a deployment above</div>}
            </div>
            {error&&<div style={{margin:"0 16px 12px",background:"rgba(244,67,54,.08)",border:"1px solid rgba(244,67,54,.2)",borderRadius:"var(--r-sm)",padding:"9px 12px",fontSize:12.5,color:"var(--red)",display:"flex",gap:7}}><AlertCircle size={13} style={{flexShrink:0,marginTop:1}}/>{error}</div>}
            <div style={{padding:"0 16px 16px"}}>
              <button className="btn btn-primary w-full" style={{height:38,fontSize:13.5}} onClick={run} disabled={loading||!selDep}>
                {loading?<><Loader2 size={14} className="spin"/>Running…</>:<><Play size={14}/>Run Prediction</>}
              </button>
            </div>
          </div>
          <div className="card">
            <div className="card-header">
              <span style={{fontWeight:600,fontSize:12.5}}>cURL</span>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={copyCurl}>{curlCopied?<Check size={13} color="var(--green)"/>:<Copy size={13}/>}</button>
            </div>
            <pre className="code-block" style={{borderRadius:"0 0 var(--r) var(--r)",border:"none",borderTop:"1px solid var(--border)",margin:0,fontSize:11.5,lineHeight:1.9,whiteSpace:"pre-wrap",wordBreak:"break-all",padding:"14px 16px"}}>
              <span style={{color:"var(--blue)"}}>curl</span>{" "}<span style={{color:"var(--yellow)"}}>-X POST</span>{" \\\n  "}
              <span style={{color:"var(--green)"}}>{dep?dep.endpoint:"<endpoint>"}</span>{" \\\n  "}
              <span style={{color:"var(--text-3)"}}>-H</span>{" "}<span style={{color:"var(--purple)"}}>{"\"Authorization: Bearer "}{dep?dep.key:"<api-key>"}{"\" \\"}</span>{"\n  "}
              <span style={{color:"var(--text-3)"}}>-H</span>{" "}<span style={{color:"var(--purple)"}}>"Content-Type: application/json" \</span>{"\n  "}
              <span style={{color:"var(--text-3)"}}>-d</span>{" "}<span style={{color:"var(--cyan)"}}>'</span><span style={{color:"var(--text)"}}>{JSON.stringify(inputs,null,0)}</span><span style={{color:"var(--cyan)"}}>'</span>
            </pre>
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div className="card">
            <div className="card-header">
              <span style={{fontWeight:600,fontSize:12.5}}>Response</span>
              {result&&!loading&&<div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--green)"}}>{result.ms}ms</span><span className="badge badge-green" style={{fontSize:10}}><span className="badge-dot"/>200 OK</span></div>}
            </div>
            <div style={{padding:20}}>
              {!selDep&&<div style={{textAlign:"center",padding:"40px 0",color:"var(--text-3)"}}><Terminal size={22} style={{display:"block",margin:"0 auto 14px"}}/><div style={{fontSize:14,fontWeight:500,marginBottom:5,color:"var(--text-2)"}}>No deployment selected</div><div style={{fontSize:13}}>Choose a deployment above to get started</div></div>}
              {selDep&&!result&&!loading&&!error&&<div style={{textAlign:"center",padding:"40px 0",color:"var(--text-3)"}}><Play size={22} style={{display:"block",margin:"0 auto 14px"}}/><div style={{fontSize:14,fontWeight:500,marginBottom:5,color:"var(--text-2)"}}>Ready to predict</div><div style={{fontSize:13}}>Set your input values and hit Run Prediction</div></div>}
              {loading&&<div style={{textAlign:"center",padding:"40px 0",color:"var(--text-3)"}}><Loader2 size={28} className="spin" style={{display:"block",margin:"0 auto 14px",color:"var(--blue)"}}/><div style={{fontSize:14,fontWeight:500,color:"var(--text-2)",marginBottom:5}}>Sending request…</div></div>}
              {result&&!loading&&result.type==="classification"&&(
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:28}}>
                  <div>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:8}}>Predicted Class</div>
                    <div style={{fontSize:38,fontWeight:800,letterSpacing:"-.02em",fontFamily:"var(--mono)",color:"var(--green)",lineHeight:1,marginBottom:8}}>{result.prediction}</div>
                    <div style={{fontSize:12,color:"var(--text-3)",marginBottom:18}}>{(result.confidence*100).toFixed(1)}% confidence · {result.ms}ms</div>
                  </div>
                  <div>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:12}}>Class Probabilities</div>
                    {Object.entries(result.probabilities).map(([cls,prob])=>(
                      <div key={cls} style={{marginBottom:10}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:12.5,marginBottom:5}}><span style={{fontFamily:"var(--mono)",fontWeight:cls===result.prediction?600:400}}>{cls}</span><span style={{fontFamily:"var(--mono)",fontSize:11.5,color:"var(--text-3)"}}>{(prob*100).toFixed(1)}%</span></div>
                        <div style={{height:6,background:"var(--bg-3)",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${prob*100}%`,background:cls===result.prediction?"var(--green)":"var(--border-light)",borderRadius:3,transition:"width .5s"}}/></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {result&&!loading&&result.type==="regression"&&(
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:28}}>
                  <div>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:8}}>Predicted Price</div>
                    <div style={{fontSize:36,fontWeight:800,fontFamily:"var(--mono)",color:"var(--blue)",lineHeight:1,marginBottom:6}}>${Number(result.prediction).toLocaleString()}</div>
                    <div style={{fontSize:12,color:"var(--text-3)",marginBottom:18}}>{result.ms}ms · 95% CI: {result.confidence_interval[0]} – {result.confidence_interval[1]}</div>
                  </div>
                  <div>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:12}}>Feature Importance</div>
                    {Object.entries(result.feature_importance).map(([feat,imp])=>(
                      <div key={feat} style={{marginBottom:9}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span style={{fontFamily:"var(--mono)",color:"var(--text-2)"}}>{feat}</span><span style={{fontSize:11.5,color:"var(--text-3)"}}>{(imp*100).toFixed(0)}%</span></div>
                        <div style={{height:5,background:"var(--bg-3)",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${imp*100}%`,background:"var(--blue)",borderRadius:3,transition:"width .5s"}}/></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {result&&!loading&&result.type==="clustering"&&(
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:28}}>
                  <div>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:8}}>Assigned Cluster</div>
                    <div style={{fontSize:38,fontWeight:800,fontFamily:"var(--mono)",color:"var(--purple)",lineHeight:1,marginBottom:6}}>Cluster {result.cluster}</div>
                    <div style={{fontSize:13,color:"var(--text-2)",fontWeight:500,marginBottom:4}}>{result.cluster_label}</div>
                    <div style={{fontSize:12,color:"var(--text-3)",marginBottom:18}}>{result.ms}ms · {result.cluster_size.toLocaleString()} members ({result.cluster_pct})</div>
                  </div>
                  <div>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:12}}>Distance to Centroids</div>
                    {Object.entries(result.distances).map(([label,dist])=>{
                      const isNearest=label===`Cluster ${result.cluster}`;
                      return(
                        <div key={label} style={{marginBottom:10}}>
                          <div style={{display:"flex",justifyContent:"space-between",fontSize:12.5,marginBottom:5}}>
                            <span style={{fontFamily:"var(--mono)",fontWeight:isNearest?600:400,color:isNearest?"var(--text)":"var(--text-2)"}}>{label}</span>
                            <div style={{display:"flex",alignItems:"center",gap:6}}>
                              {isNearest&&<span className="badge badge-purple" style={{fontSize:9,padding:"1px 5px"}}>nearest</span>}
                              <span style={{fontSize:11.5,color:"var(--text-3)"}}>{(dist*100).toFixed(1)}%</span>
                            </div>
                          </div>
                          <div style={{height:6,background:"var(--bg-3)",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${dist*100}%`,background:isNearest?"var(--purple)":"var(--border-light)",borderRadius:3,transition:"width .5s"}}/></div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              {result&&!loading&&result.type==="pca"&&(
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:28}}>
                  <div>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:12}}>Projected Coordinates</div>
                    {[["PC1 Score",result.pc1,"var(--green)",`${(result.explained[0]*100).toFixed(1)}% var. explained`],["PC2 Score",result.pc2,"var(--blue)",`${(result.explained[1]*100).toFixed(1)}% var. explained`]].map(([label,val,color,sub])=>(
                      <div key={label} style={{marginBottom:18}}>
                        <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:4}}>{label}</div>
                        <div style={{fontSize:30,fontWeight:800,fontFamily:"var(--mono)",color,letterSpacing:"-.02em",lineHeight:1,marginBottom:2}}>{parseFloat(val)>0?"+":""}{val}</div>
                        <div style={{fontSize:11,color:"var(--text-3)"}}>{sub}</div>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{fontSize:10,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:12}}>Variance Captured</div>
                    {[["PC1",result.explained[0],"var(--green)"],["PC2",result.explained[1],"var(--blue)"],["Cumulative",(result.explained[0]+result.explained[1]),"var(--cyan)"]].map(([label,v,color])=>(
                      <div key={label} style={{marginBottom:10}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:12.5,marginBottom:4}}><span style={{fontFamily:"var(--mono)",fontWeight:600,color}}>{label}</span><span style={{fontSize:11.5,color:"var(--text-3)"}}>{(v*100).toFixed(1)}%</span></div>
                        <div style={{height:6,background:"var(--bg-3)",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${v*100}%`,background:color,borderRadius:3,transition:"width .5s"}}/></div>
                      </div>
                    ))}
                    <div style={{marginTop:14,padding:"10px 12px",background:"var(--bg-2)",border:"1px solid var(--border)",borderRadius:"var(--r-sm)",display:"flex",justifyContent:"space-between",fontSize:12.5}}>
                      <span style={{color:"var(--text-3)"}}>Reconstruction Error</span>
                      <span style={{fontFamily:"var(--mono)",color:parseFloat(result.reconstructionError)<0.03?"var(--green)":"var(--yellow)"}}>{result.reconstructionError}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <div className="card">
              <div className="card-header"><span style={{fontWeight:600,fontSize:12.5}}>JSON Response</span>{result&&<CopyBtn text={JSON.stringify(result,null,2)}/>}</div>
              <pre className="code-block" style={{borderRadius:"0 0 var(--r) var(--r)",border:"none",borderTop:"1px solid var(--border)",margin:0,fontSize:11.5,lineHeight:1.8,minHeight:120,padding:"14px 16px",overflowY:"auto",maxHeight:200}}>
                {result?JSON.stringify(result,null,2):loading?"// waiting for response…":"// response will appear here"}
              </pre>
            </div>
            <div className="card">
              <div className="card-header">
                <span style={{fontWeight:600,fontSize:12.5}}>Request History</span>
                {history.length>0&&<button className="btn btn-ghost btn-sm" style={{fontSize:11}} onClick={()=>setHistory([])}>Clear</button>}
              </div>
              {history.length===0?(
                <div style={{padding:"24px 16px",textAlign:"center",color:"var(--text-3)",fontSize:12.5,lineHeight:1.6}}>No requests yet —<br/>run a prediction to see history</div>
              ):(
                <div style={{maxHeight:240,overflowY:"auto"}}>
                  {history.map((h,i)=>(
                    <div key={h.id} onClick={()=>setResult(h.result)} style={{padding:"10px 14px",borderBottom:i<history.length-1?"1px solid var(--border)":"none",cursor:"pointer",transition:"background .1s"}}
                      onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,.02)"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:3}}>
                        <span style={{fontFamily:"var(--mono)",fontSize:13,fontWeight:600,color:resultColor(h.result)}}>{resultSummary(h.result)}</span>
                        <div style={{display:"flex",alignItems:"center",gap:5}}>
                          <span style={{fontFamily:"var(--mono)",fontSize:10.5,color:"var(--text-3)"}}>{h.result.ms}ms</span>
                          <span className="badge badge-green" style={{fontSize:10,padding:"1px 6px"}}>200</span>
                        </div>
                      </div>
                      <div style={{fontSize:10.5,color:"var(--text-3)",fontFamily:"var(--mono)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                        {Object.entries(h.inputs).slice(0,3).map(([k,v])=>`${k}=${v}`).join(" · ")}
                      </div>
                      <div style={{display:"flex",justifyContent:"space-between",marginTop:2}}>
                        <div style={{fontSize:10.5,color:"var(--text-3)"}}>{h.ts}</div>
                        <span className="badge" style={{fontSize:9,padding:"1px 6px",background:"var(--bg-3)",color:"var(--text-3)"}}>{DEP_CONFIG[h.depId]?.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("login");
  const [detailModel, setDetailModel] = useState(null);
  const authed = !["login","register"].includes(page);
  const render = () => {
    switch(page){
      case "login": return <LoginPage setPage={setPage}/>;
      case "register": return <RegisterPage setPage={setPage}/>;
      case "dashboard": return <Dashboard setPage={setPage}/>;
      case "models": return <ModelsPage setPage={setPage} setDetailModel={setDetailModel}/>;
      case "models/new": return <NewModelPage setPage={setPage}/>;
      case "models/detail": return <ModelDetailPage model={detailModel} setPage={setPage}/>;
      case "deployments": return <DeploymentsPage/>;
      case "playground": return <PlaygroundPage/>;
      default: return <Dashboard setPage={setPage}/>;
    }
  };
  if (!authed) return <><style>{css}</style>{render()}</>;
  return (
    <>
      <style>{css}</style>
      <div className="app">
        <Sidebar page={page} setPage={setPage} onLogout={()=>setPage("login")}/>
        <div className="main">
          <Topbar page={page} setPage={setPage} modelName={detailModel?.name}/>
          {render()}
        </div>
      </div>
    </>
  );
}