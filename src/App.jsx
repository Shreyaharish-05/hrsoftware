import { useState, useEffect, useRef } from "react";

// ─── TOKENS ────────────────────────────────────────────────────────────────────
const dark = {
  bg:"#080C14", surface:"#0F1624", surface2:"#1a2540", border:"#1e2d4a",
  accent:"#4F8EF7", accentDark:"#1a3566", accentGlow:"rgba(79,142,247,0.12)",
  green:"#22D3A0", greenDark:"#052e1f", amber:"#FBBF24", amberDark:"#3d2400",
  red:"#F87171", redDark:"#3b0f0f", purple:"#A78BFA", purpleDark:"#1e1040",
  cyan:"#22D3EE", pink:"#F472B6",
  text:"#EEF2FF", textSub:"#94A3B8", textMuted:"#4B5980",
  cardShadow:"0 4px 24px rgba(0,0,0,0.4)",
};
const light = {
  bg:"#F0F4FF", surface:"#FFFFFF", surface2:"#EEF2FF", border:"#D1D9F0",
  accent:"#2563EB", accentDark:"#DBEAFE", accentGlow:"rgba(37,99,235,0.08)",
  green:"#059669", greenDark:"#D1FAE5", amber:"#D97706", amberDark:"#FEF3C7",
  red:"#DC2626", redDark:"#FEE2E2", purple:"#7C3AED", purpleDark:"#EDE9FE",
  cyan:"#0891B2", pink:"#DB2777",
  text:"#0F172A", textSub:"#475569", textMuted:"#94A3B8",
  cardShadow:"0 2px 12px rgba(15,23,42,0.08)",
};

// ─── CREDENTIALS ───────────────────────────────────────────────────────────────
const USERS = {
  "ceo@smarthire.in":     { password:"ceo123",  role:"CEO",            name:"Rajesh Mehta",  avatar:"RM" },
  "hr@smarthire.in":      { password:"hr123",   role:"HR",             name:"Priya Sharma",  avatar:"PS" },
  "manager@smarthire.in": { password:"mgr123",  role:"Senior Manager", name:"Vikram Bose",   avatar:"VB" },
};

// ─── SEED DATA ─────────────────────────────────────────────────────────────────
const DEPTS = ["Engineering","Design","Sales","Marketing","HR & Ops","Finance"];
const SEED_EMP = [
  { id:1, name:"Arjun Rao",     role:"Lead Engineer",    dept:"Engineering", salary:185000, joined:"Mar 2022", attendance:98, productivity:94, tasks:47, total:50, status:"Active",   avatar:"AR", kpi:96 },
  { id:2, name:"Sneha Verma",   role:"UX Designer",      dept:"Design",      salary:95000,  joined:"Jul 2023", attendance:95, productivity:88, tasks:31, total:36, status:"Active",   avatar:"SV", kpi:90 },
  { id:3, name:"Rohit Kumar",   role:"Sales Executive",  dept:"Sales",       salary:72000,  joined:"Jan 2021", attendance:78, productivity:62, tasks:22, total:40, status:"On Leave", avatar:"RK", kpi:64 },
  { id:4, name:"Meera Pillai",  role:"Data Analyst",     dept:"Engineering", salary:110000, joined:"Sep 2023", attendance:92, productivity:81, tasks:29, total:35, status:"Active",   avatar:"MP", kpi:83 },
  { id:5, name:"Vikram Nair",   role:"Mktg Manager",     dept:"Marketing",   salary:88000,  joined:"Nov 2020", attendance:71, productivity:41, tasks:12, total:38, status:"PIP",      avatar:"VN", kpi:42 },
  { id:6, name:"Ananya Singh",  role:"Backend Engineer", dept:"Engineering", salary:140000, joined:"Feb 2024", attendance:97, productivity:91, tasks:38, total:42, status:"Active",   avatar:"AS", kpi:93 },
  { id:7, name:"Kiran Joshi",   role:"HR Specialist",    dept:"HR & Ops",    salary:65000,  joined:"May 2022", attendance:94, productivity:85, tasks:44, total:50, status:"Active",   avatar:"KJ", kpi:86 },
  { id:8, name:"Divya Nath",    role:"Finance Analyst",  dept:"Finance",     salary:98000,  joined:"Oct 2022", attendance:96, productivity:89, tasks:35, total:40, status:"Active",   avatar:"DN", kpi:91 },
  { id:9, name:"Suresh Iyer",   role:"DevOps Engineer",  dept:"Engineering", salary:125000, joined:"Apr 2023", attendance:90, productivity:76, tasks:28, total:36, status:"Active",   avatar:"SI", kpi:78 },
  { id:10,name:"Pooja Desai",   role:"Sales Manager",    dept:"Sales",       salary:105000, joined:"Jun 2021", attendance:88, productivity:79, tasks:32, total:42, status:"Active",   avatar:"PD", kpi:81 },
];
const SEED_JOBS = [
  { id:1, title:"Senior Frontend Engineer", dept:"Engineering", applied:48, shortlisted:6, status:"Interviewing" },
  { id:2, title:"Data Scientist",           dept:"Engineering", applied:62, shortlisted:4, status:"Screening"    },
  { id:3, title:"Product Designer",         dept:"Design",      applied:31, shortlisted:3, status:"Offer Sent"   },
  { id:4, title:"Sales Manager",            dept:"Sales",       applied:19, shortlisted:2, status:"Screening"    },
  { id:5, title:"DevOps Engineer",          dept:"Engineering", applied:27, shortlisted:5, status:"Interviewing" },
];
const SEED_CANDS = [
  { id:1, name:"Aryan Reddy",   exp:"5 yrs", skills:["React","TypeScript","Node.js"], score:92, status:"Shortlisted", job:1 },
  { id:2, name:"Neha Kulkarni", exp:"4 yrs", skills:["Vue","REST APIs","CSS"],        score:87, status:"Interview",   job:1 },
  { id:3, name:"Sahil Mehta",   exp:"3 yrs", skills:["Angular","RxJS","Git"],         score:74, status:"Review",      job:1 },
  { id:4, name:"Pooja Khatri",  exp:"2 yrs", skills:["React","Figma","HTML"],         score:61, status:"Declined",    job:1 },
  { id:5, name:"Rishi Agarwal", exp:"6 yrs", skills:["Python","ML","TensorFlow"],     score:95, status:"Shortlisted", job:2 },
  { id:6, name:"Divya Rao",     exp:"3 yrs", skills:["PyTorch","SQL","R"],            score:78, status:"Interview",   job:2 },
];
const SEED_LEAVES = [
  { id:1, emp:"Rohit Kumar",  type:"Sick Leave",   from:"Apr 14", to:"Apr 16", days:3,  status:"Approved" },
  { id:2, emp:"Sneha Verma",  type:"Casual Leave", from:"Apr 22", to:"Apr 22", days:1,  status:"Pending"  },
  { id:3, emp:"Arjun Rao",    type:"Earned Leave", from:"May 5",  to:"May 9",  days:5,  status:"Pending"  },
  { id:4, emp:"Meera Pillai", type:"Maternity",    from:"Jun 1",  to:"Aug 31", days:90, status:"Approved" },
  { id:5, emp:"Kiran Joshi",  type:"Casual Leave", from:"Apr 28", to:"Apr 28", days:1,  status:"Pending"  },
];
const MONTHS    = ["Oct","Nov","Dec","Jan","Feb","Mar","Apr"];
const REV_DATA  = [38.2,41.5,36.8,44.1,47.6,52.3,55.8];
const EXP_DATA  = [28.1,30.2,27.4,31.5,34.2,36.8,38.9];
const DEPT_REV  = [
  { dept:"Engineering", revenue:22.4, growth:18 },
  { dept:"Sales",       revenue:18.6, growth:12 },
  { dept:"Design",      revenue:7.2,  growth:24 },
  { dept:"Marketing",   revenue:5.1,  growth:8  },
  { dept:"Finance",     revenue:2.5,  growth:5  },
];
const ANNOUNCEMENTS = [
  { id:1, title:"Q1 All-hands meeting",    date:"Apr 20, 2026", priority:"high",   author:"CEO"     },
  { id:2, title:"New appraisal cycle open",date:"Apr 18, 2026", priority:"medium", author:"HR"      },
  { id:3, title:"Office closure — Apr 25", date:"Apr 15, 2026", priority:"low",    author:"HR"      },
  { id:4, title:"WFH policy updated",      date:"Apr 10, 2026", priority:"medium", author:"Manager" },
];

// ─── HELPERS ───────────────────────────────────────────────────────────────────
const fmt    = n => "₹" + n.toLocaleString("en-IN");
const fmtCr  = n => "₹" + n.toFixed(1) + "Cr";
const pctCol = (p, t) => p >= 85 ? t.green : p >= 65 ? t.amber : t.red;
const AV_COL = ["#4F8EF7","#22D3A0","#FBBF24","#A78BFA","#22D3EE","#F472B6","#FB923C","#34D399"];
const avCol  = i => AV_COL[i % AV_COL.length];

// ─── BASE UI ───────────────────────────────────────────────────────────────────
function Av({ initials, color, size = 36 }) {
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:color+"22",
      border:`1.5px solid ${color}55`, display:"flex", alignItems:"center", justifyContent:"center",
      fontSize:size*0.32, fontWeight:800, color, flexShrink:0, letterSpacing:"0.06em" }}>
      {initials}
    </div>
  );
}

function Pill({ label, t }) {
  const map = {
    Active:["#22D3A0","#052e1f"],"On Leave":["#FBBF24","#3d2400"],PIP:["#F87171","#3b0f0f"],
    Shortlisted:["#22D3A0","#052e1f"],Interview:["#4F8EF7","#1a3566"],Review:["#FBBF24","#3d2400"],
    Declined:["#F87171","#3b0f0f"],Interviewing:["#4F8EF7","#1a3566"],Screening:["#FBBF24","#3d2400"],
    "Offer Sent":["#22D3A0","#052e1f"],Processed:["#22D3A0","#052e1f"],Pending:["#FBBF24","#3d2400"],
    Approved:["#22D3A0","#052e1f"],Rejected:["#F87171","#3b0f0f"],
    high:["#F87171","#3b0f0f"],medium:["#FBBF24","#3d2400"],low:["#4F8EF7","#1a3566"],
  };
  const isDark = t.bg < "#5";
  const [fg, bgD] = map[label] || [t.textMuted, t.surface2];
  return <span style={{ color:fg, background: isDark ? bgD : fg+"22", padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:700, whiteSpace:"nowrap", letterSpacing:"0.04em" }}>{label}</span>;
}

function StatCard({ label, value, sub, color, icon, t }) {
  return (
    <div style={{ background:t.surface, border:`1px solid ${t.border}`, borderRadius:14,
      padding:"1.1rem 1.25rem", boxShadow:t.cardShadow, position:"relative", overflow:"hidden",
      borderTop:`2px solid ${color}` }}>
      <div style={{ position:"absolute", top:-8, right:-8, fontSize:50, opacity:0.06, color, pointerEvents:"none" }}>{icon}</div>
      <div style={{ fontSize:11, color:t.textMuted, marginBottom:6, textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700 }}>{label}</div>
      <div style={{ fontSize:24, fontWeight:800, color, letterSpacing:"-0.02em" }}>{value}</div>
      {sub && <div style={{ fontSize:12, color:t.textSub, marginTop:4 }}>{sub}</div>}
    </div>
  );
}

function ScoreBar({ value, color, t }) {
  const c = color || pctCol(value, t);
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
      <div style={{ flex:1, height:5, background:t.border, borderRadius:3, overflow:"hidden" }}>
        <div style={{ width:`${value}%`, height:"100%", background:c, borderRadius:3, transition:"width 0.5s" }} />
      </div>
      <span style={{ fontSize:11, color:t.textSub, width:32, textAlign:"right", fontWeight:600 }}>{value}%</span>
    </div>
  );
}

function Card({ children, t, style }) {
  return <div style={{ background:t.surface, border:`1px solid ${t.border}`, borderRadius:14, padding:"1.25rem", boxShadow:t.cardShadow, ...style }}>{children}</div>;
}

function SH({ title, t }) {
  return <div style={{ fontSize:11, fontWeight:700, color:t.textMuted, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:"1rem" }}>{title}</div>;
}

function TInput({ label, t, ...props }) {
  return (
    <div style={{ marginBottom:12 }}>
      {label && <label style={{ display:"block", fontSize:11, color:t.textMuted, marginBottom:5, textTransform:"uppercase", letterSpacing:"0.08em", fontWeight:700 }}>{label}</label>}
      <input {...props} style={{ width:"100%", background:t.bg, border:`1px solid ${t.border}`, borderRadius:9, padding:"9px 13px", fontSize:13, color:t.text, outline:"none", fontFamily:"inherit", boxSizing:"border-box", ...props.style }}
        onFocus={e=>e.target.style.borderColor=t.accent} onBlur={e=>e.target.style.borderColor=t.border} />
    </div>
  );
}

function TSel({ label, children, t, ...props }) {
  return (
    <div style={{ marginBottom:12 }}>
      {label && <label style={{ display:"block", fontSize:11, color:t.textMuted, marginBottom:5, textTransform:"uppercase", letterSpacing:"0.08em", fontWeight:700 }}>{label}</label>}
      <select {...props} style={{ width:"100%", background:t.bg, border:`1px solid ${t.border}`, borderRadius:9, padding:"9px 13px", fontSize:13, color:t.text, outline:"none", fontFamily:"inherit", boxSizing:"border-box", cursor:"pointer", ...props.style }}>{children}</select>
    </div>
  );
}

function Btn({ children, variant = "primary", t, ...props }) {
  const s = {
    primary:   { background:t.accent,      color:"#fff",      border:"none" },
    secondary: { background:"transparent", color:t.textSub,   border:`1px solid ${t.border}` },
    danger:    { background:t.redDark,     color:t.red,       border:`1px solid ${t.red}44` },
    success:   { background:t.greenDark,   color:t.green,     border:`1px solid ${t.green}44` },
    ghost:     { background:"transparent", color:t.accent,    border:`1px solid ${t.accent}44` },
    purple:    { background:t.purpleDark,  color:t.purple,    border:`1px solid ${t.purple}44` },
  };
  return (
    <button {...props} style={{ ...s[variant||"primary"], borderRadius:9, padding:"8px 16px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit", transition:"all 0.15s", ...props.style }}
      onMouseEnter={e=>{e.currentTarget.style.opacity="0.8";e.currentTarget.style.transform="translateY(-1px)"}}
      onMouseLeave={e=>{e.currentTarget.style.opacity="1";e.currentTarget.style.transform="translateY(0)"}}>
      {children}
    </button>
  );
}

function Modal({ title, children, onClose, t }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.65)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:16, backdropFilter:"blur(4px)" }} onClick={onClose}>
      <div style={{ background:t.surface, border:`1px solid ${t.border}`, borderRadius:18, padding:"1.75rem", width:"100%", maxWidth:500, boxShadow:t.cardShadow }} onClick={e=>e.stopPropagation()}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.5rem" }}>
          <h3 style={{ fontSize:17, fontWeight:800, color:t.text, margin:0 }}>{title}</h3>
          <button onClick={onClose} style={{ background:"none", border:`1px solid ${t.border}`, color:t.textMuted, cursor:"pointer", width:30, height:30, borderRadius:8, fontSize:16 }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── CHART HELPERS ─────────────────────────────────────────────────────────────
function LineChart({ data, data2, labels, color, color2, t, height = 110, maxVal = 60 }) {
  const W = 360;
  const H = height;
  const pts = arr => arr.map((v,i) => `${(i/(arr.length-1))*W},${H-(v/maxVal)*H}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H+22}`} style={{ width:"100%", overflow:"visible" }}>
      <defs>
        <linearGradient id={`g${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={`0,${H} ${pts(data)} ${W},${H}`} fill={`url(#g${color.replace("#","")})`}/>
      <polyline points={pts(data)} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round"/>
      {data2 && <polyline points={pts(data2)} fill="none" stroke={color2} strokeWidth="2" strokeLinejoin="round" strokeDasharray="5 3"/>}
      {labels.map((m,i) => <text key={m} x={(i/(labels.length-1))*W} y={H+17} fontSize="10" fill={t.textMuted} textAnchor="middle">{m}</text>)}
      <circle cx={(data.length-1)/(data.length-1)*W} cy={H-(data[data.length-1]/maxVal)*H} r={4} fill={color}/>
    </svg>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// LOGIN
// ════════════════════════════════════════════════════════════════════════════════
function LoginPage({ onLogin, t, isDark, toggleTheme }) {
  const [email, setEmail] = useState("");
  const [pass, setPass]   = useState("");
  const [err, setErr]     = useState("");
  const [loading, setLoading] = useState(false);

  const handle = e => {
    e.preventDefault(); setLoading(true); setErr("");
    setTimeout(() => {
      const u = USERS[email.toLowerCase()];
      if (u && u.password === pass) onLogin({ email, ...u });
      else { setErr("Invalid credentials. Use a demo account below."); setLoading(false); }
    }, 600);
  };

  return (
    <div style={{ minHeight:"100vh", background:t.bg, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"inherit", position:"relative", overflow:"hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>
      <div style={{ position:"absolute", inset:0, opacity:0.05, backgroundImage:`linear-gradient(${t.border} 1px, transparent 1px),linear-gradient(90deg,${t.border} 1px,transparent 1px)`, backgroundSize:"44px 44px", pointerEvents:"none" }}/>
      <div style={{ position:"absolute", top:"15%", left:"10%", width:500, height:500, background:`radial-gradient(circle,${t.accent}20 0%,transparent 70%)`, pointerEvents:"none" }}/>
      <div style={{ position:"absolute", bottom:"15%", right:"10%", width:400, height:400, background:`radial-gradient(circle,${t.green}15 0%,transparent 70%)`, pointerEvents:"none" }}/>

      <button onClick={toggleTheme} style={{ position:"fixed", top:20, right:20, background:t.surface, border:`1px solid ${t.border}`, borderRadius:10, padding:"8px 14px", color:t.textSub, cursor:"pointer", fontSize:13, fontWeight:700 }}>
        {isDark ? "☀ Light" : "◑ Dark"}
      </button>

      <div style={{ width:"100%", maxWidth:430, padding:20 }}>
        <div style={{ textAlign:"center", marginBottom:"2.5rem" }}>
          <div style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", width:58, height:58, borderRadius:16, background:t.accent, marginBottom:14, fontSize:26, color:"#fff", fontWeight:800 }}>S</div>
          <h1 style={{ fontSize:28, fontWeight:800, color:t.text, margin:0, letterSpacing:"-0.03em" }}>SmartHire<span style={{ color:t.accent }}>AI</span></h1>
          <p style={{ color:t.textSub, fontSize:14, marginTop:6 }}>Intelligent HR Automation Platform</p>
        </div>

        <div style={{ background:t.surface, border:`1px solid ${t.border}`, borderRadius:18, padding:"2rem", boxShadow:t.cardShadow }}>
          <h2 style={{ fontSize:17, fontWeight:700, color:t.text, marginBottom:"1.5rem", marginTop:0 }}>Sign in to your workspace</h2>
          <form onSubmit={handle}>
            <TInput label="Work Email" t={t} type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@smarthire.in"/>
            <TInput label="Password" t={t} type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••"/>
            {err && <div style={{ background:t.redDark, border:`1px solid ${t.red}44`, borderRadius:8, padding:"9px 12px", fontSize:12, color:t.red, marginBottom:12 }}>{err}</div>}
            <button type="submit" style={{ width:"100%", background:t.accent, color:"#fff", border:"none", borderRadius:10, padding:"12px", fontSize:14, fontWeight:800, cursor:"pointer", fontFamily:"inherit", opacity:loading?0.7:1, letterSpacing:"0.02em" }}>
              {loading ? "Signing in…" : "Sign In →"}
            </button>
          </form>

          <div style={{ marginTop:"1.5rem", paddingTop:"1.5rem", borderTop:`1px solid ${t.border}` }}>
            <div style={{ fontSize:11, color:t.textMuted, textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700, marginBottom:10 }}>Demo accounts</div>
            {Object.entries(USERS).map(([em, u]) => {
              const col = u.role==="CEO" ? t.amber : u.role==="HR" ? t.accent : t.green;
              return (
                <button key={em} onClick={()=>{ setEmail(em); setPass(u.password); }}
                  style={{ display:"flex", justifyContent:"space-between", alignItems:"center", width:"100%",
                    background:t.surface2, border:`1px solid ${t.border}`, borderRadius:9, padding:"9px 12px",
                    cursor:"pointer", color:t.text, fontFamily:"inherit", marginBottom:7, transition:"all 0.15s" }}
                  onMouseEnter={e=>e.currentTarget.style.borderColor=col}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=t.border}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <Av initials={u.avatar} color={col} size={28}/>
                    <div style={{ textAlign:"left" }}>
                      <div style={{ fontSize:12, fontWeight:700 }}>{u.name}</div>
                      <div style={{ fontSize:11, color:t.textMuted }}>{u.role}</div>
                    </div>
                  </div>
                  <span style={{ fontSize:11, color:col, fontWeight:700 }}>Use →</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// CEO VIEWS
// ════════════════════════════════════════════════════════════════════════════════
function CEODash({ employees, t }) {
  const totalRev = REV_DATA[REV_DATA.length-1];
  const totalExp = EXP_DATA[EXP_DATA.length-1];
  const profit   = totalRev - totalExp;
  const margin   = Math.round((profit/totalRev)*100);
  const avgProd  = Math.round(employees.reduce((s,e)=>s+e.productivity,0)/employees.length);
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        <StatCard label="Monthly Revenue" value={fmtCr(totalRev)} sub="+7% vs Mar" color={t.green}  icon="₹" t={t}/>
        <StatCard label="Monthly Expense" value={fmtCr(totalExp)} sub="opex+payroll" color={t.amber} icon="↑" t={t}/>
        <StatCard label="Net Profit"      value={fmtCr(profit)}   sub={`${margin}% margin`} color={t.accent} icon="◎" t={t}/>
        <StatCard label="Team Strength"   value={employees.length} sub={`avg prod ${avgProd}%`} color={t.purple} icon="◉" t={t}/>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1.6fr 1fr", gap:16, marginBottom:16 }}>
        <Card t={t}>
          <SH title="Revenue vs Expense Trend" t={t}/>
          <LineChart data={REV_DATA} data2={EXP_DATA} labels={MONTHS} color={t.green} color2={t.amber} t={t} maxVal={60}/>
          <div style={{ display:"flex", gap:16, marginTop:8 }}>
            {[[t.green,"Revenue"],[t.amber,"Expense"]].map(([c,l])=>(
              <div key={l} style={{ display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:10, height:10, borderRadius:3, background:c }}/>
                <span style={{ fontSize:11, color:t.textMuted }}>{l}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card t={t}>
          <SH title="Revenue by Department" t={t}/>
          {DEPT_REV.map((d,i)=>(
            <div key={d.dept} style={{ marginBottom:10 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:3 }}>
                <span style={{ color:t.textSub }}>{d.dept}</span>
                <div style={{ display:"flex", gap:8 }}>
                  <span style={{ color:t.green, fontWeight:700, fontSize:11 }}>+{d.growth}%</span>
                  <span style={{ color:t.text, fontWeight:600 }}>{fmtCr(d.revenue)}</span>
                </div>
              </div>
              <ScoreBar value={Math.round((d.revenue/22.4)*100)} color={[t.accent,t.green,t.purple,t.amber,t.cyan][i]} t={t}/>
            </div>
          ))}
        </Card>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
        <Card t={t}>
          <SH title="Top Performers" t={t}/>
          {[...employees].sort((a,b)=>b.productivity-a.productivity).slice(0,5).map((e,i)=>(
            <div key={e.id} style={{ display:"flex", alignItems:"center", gap:9, marginBottom:10 }}>
              <span style={{ fontSize:11, color:t.textMuted, width:14 }}>#{i+1}</span>
              <Av initials={e.avatar} color={avCol(e.id)} size={30}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:700, color:t.text }}>{e.name}</div>
                <ScoreBar value={e.productivity} t={t}/>
              </div>
            </div>
          ))}
        </Card>
        <Card t={t}>
          <SH title="P&L Summary — Apr 2026" t={t}/>
          {[["Gross Revenue",fmtCr(totalRev),t.green],["Operating Expense","-"+fmtCr(totalExp),t.red],
            ["Payroll","-₹"+Math.round(employees.reduce((s,e)=>s+e.salary,0)/100000)+"L",t.amber],
            ["Net Profit",fmtCr(profit),t.accent],["Profit Margin",margin+"%",t.purple]].map(([k,v,c])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:`1px solid ${t.border}33`, fontSize:13 }}>
              <span style={{ color:t.textSub }}>{k}</span>
              <span style={{ fontWeight:800, color:c }}>{v}</span>
            </div>
          ))}
        </Card>
        <Card t={t}>
          <SH title="Company Announcements" t={t}/>
          {ANNOUNCEMENTS.map(a=>(
            <div key={a.id} style={{ display:"flex", gap:9, marginBottom:12, alignItems:"flex-start" }}>
              <div style={{ width:6, height:6, borderRadius:"50%", flexShrink:0, marginTop:5,
                background:a.priority==="high"?t.red:a.priority==="medium"?t.amber:t.accent }}/>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, fontWeight:700, color:t.text }}>{a.title}</div>
                <div style={{ fontSize:11, color:t.textMuted }}>{a.date} · {a.author}</div>
              </div>
              <Pill label={a.priority} t={t}/>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function RevenueAnalytics({ t }) {
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        <StatCard label="Annual Revenue" value="₹6.2Cr"  sub="FY 2025-26" color={t.green}  icon="₹" t={t}/>
        <StatCard label="YoY Growth"     value="+22.4%" sub="vs FY 24-25" color={t.accent} icon="↑" t={t}/>
        <StatCard label="EBITDA"         value="₹1.8Cr" sub="29% margin"  color={t.purple} icon="◎" t={t}/>
        <StatCard label="Burn Rate"      value="₹38.9L" sub="Apr 2026"    color={t.amber}  icon="↓" t={t}/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
        <Card t={t}>
          <SH title="Monthly Revenue Breakdown" t={t}/>
          {MONTHS.map((m,i)=>(
            <div key={m} style={{ marginBottom:10 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}>
                <span style={{ color:t.textMuted }}>{m}</span>
                <span style={{ color:t.green, fontWeight:700 }}>{fmtCr(REV_DATA[i])}</span>
              </div>
              <div style={{ position:"relative", height:8, background:t.border, borderRadius:4, overflow:"hidden" }}>
                <div style={{ position:"absolute", height:"100%", width:`${(REV_DATA[i]/60)*100}%`, background:t.green, borderRadius:4 }}/>
                <div style={{ position:"absolute", height:"100%", width:`${(EXP_DATA[i]/60)*100}%`, background:t.amber+"88", borderRadius:4 }}/>
              </div>
            </div>
          ))}
        </Card>
        <Card t={t}>
          <SH title="Dept Revenue Contribution" t={t}/>
          {DEPT_REV.map((d,i)=>(
            <div key={d.dept} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
              <div style={{ width:32, height:32, borderRadius:8, background:[t.accent,t.green,t.purple,t.amber,t.cyan][i]+"22",
                border:`1px solid ${[t.accent,t.green,t.purple,t.amber,t.cyan][i]}44`,
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700,
                color:[t.accent,t.green,t.purple,t.amber,t.cyan][i] }}>{d.dept[0]}</div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:3 }}>
                  <span style={{ color:t.text, fontWeight:600 }}>{d.dept}</span>
                  <span style={{ color:t.green, fontWeight:700 }}>{fmtCr(d.revenue)}</span>
                </div>
                <ScoreBar value={Math.round((d.revenue/22.4)*100)} color={[t.accent,t.green,t.purple,t.amber,t.cyan][i]} t={t}/>
              </div>
            </div>
          ))}
        </Card>
      </div>
      <Card t={t}>
        <SH title="Company Health KPIs" t={t}/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:10 }}>
          {[["CAC","₹12,400","-8%",true],["LTV","₹2.4L","+15%",true],["Churn","3.2%","-0.4%",true],["MRR","₹4.65Cr","+11%",true],["Runway","18 mo","stable",true]].map(([k,v,tr,good])=>(
            <div key={k} style={{ background:t.surface2, borderRadius:10, padding:"12px", border:`1px solid ${t.border}` }}>
              <div style={{ fontSize:10, color:t.textMuted, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:6, fontWeight:700 }}>{k}</div>
              <div style={{ fontSize:18, fontWeight:800, color:t.text }}>{v}</div>
              <div style={{ fontSize:11, color:good?t.green:t.red, marginTop:4, fontWeight:700 }}>{tr}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function CompanyOverview({ employees, t }) {
  const [annList, setAnnList] = useState(ANNOUNCEMENTS);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title:"", priority:"medium" });

  const deptStats = DEPTS.map(d => {
    const emps = employees.filter(e=>e.dept===d);
    return { dept:d, count:emps.length, avgProd:emps.length?Math.round(emps.reduce((s,e)=>s+e.productivity,0)/emps.length):0, totalSalary:emps.reduce((s,e)=>s+e.salary,0) };
  });

  const goals = [
    { goal:"Hire 15 engineers by Jun", progress:60, owner:"HR" },
    { goal:"Revenue target ₹65Cr",    progress:86, owner:"Sales" },
    { goal:"NPS score above 60",       progress:72, owner:"All" },
    { goal:"Reduce attrition to 8%",   progress:55, owner:"HR" },
    { goal:"Launch v3.0 product",      progress:40, owner:"Eng" },
    { goal:"Open Pune office",         progress:25, owner:"Ops" },
  ];

  return (
    <div>
      {showModal && (
        <Modal title="Post Announcement" t={t} onClose={()=>setShowModal(false)}>
          <TInput label="Title" t={t} value={form.title} onChange={e=>setForm(p=>({...p,title:e.target.value}))}/>
          <TSel label="Priority" t={t} value={form.priority} onChange={e=>setForm(p=>({...p,priority:e.target.value}))}>
            <option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option>
          </TSel>
          <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:8 }}>
            <Btn variant="secondary" t={t} onClick={()=>setShowModal(false)}>Cancel</Btn>
            <Btn t={t} onClick={()=>{ if(!form.title.trim()) return; setAnnList(p=>[{ id:Date.now(), title:form.title, priority:form.priority, date:"Apr 15, 2026", author:"CEO" },...p]); setShowModal(false); setForm({ title:"", priority:"medium" }); }}>Post</Btn>
          </div>
        </Modal>
      )}
      <div style={{ display:"grid", gridTemplateColumns:"1.5fr 1fr", gap:16, marginBottom:16 }}>
        <Card t={t}>
          <SH title="Department Overview" t={t}/>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
            <thead><tr style={{ borderBottom:`1px solid ${t.border}` }}>
              {["Department","Headcount","Avg Prod","Payroll"].map(h=><th key={h} style={{ textAlign:"left", padding:"7px 0", fontWeight:700, color:t.textMuted, paddingRight:14, fontSize:11, textTransform:"uppercase", letterSpacing:"0.07em" }}>{h}</th>)}
            </tr></thead>
            <tbody>{deptStats.map(d=>(
              <tr key={d.dept} style={{ borderBottom:`1px solid ${t.border}22` }}>
                <td style={{ padding:"9px 0", color:t.text, fontWeight:700 }}>{d.dept}</td>
                <td style={{ padding:"9px 0", paddingRight:14 }}>{d.count}</td>
                <td style={{ padding:"9px 0", paddingRight:14 }}><span style={{ color:pctCol(d.avgProd,t), fontWeight:800 }}>{d.avgProd}%</span></td>
                <td style={{ padding:"9px 0", color:t.textSub }}>{d.totalSalary ? fmt(d.totalSalary) : "—"}</td>
              </tr>
            ))}</tbody>
          </table>
        </Card>
        <Card t={t}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
            <SH title="Announcements" t={t}/>
            <Btn t={t} onClick={()=>setShowModal(true)} style={{ padding:"5px 12px", fontSize:11 }}>+ Post</Btn>
          </div>
          {annList.map(a=>(
            <div key={a.id} style={{ display:"flex", gap:9, marginBottom:12, alignItems:"flex-start" }}>
              <div style={{ width:6, height:6, borderRadius:"50%", flexShrink:0, marginTop:5, background:a.priority==="high"?t.red:a.priority==="medium"?t.amber:t.accent }}/>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, fontWeight:700, color:t.text }}>{a.title}</div>
                <div style={{ fontSize:11, color:t.textMuted }}>{a.date} · {a.author}</div>
              </div>
              <Pill label={a.priority} t={t}/>
            </div>
          ))}
        </Card>
      </div>
      <Card t={t}>
        <SH title="Strategic Goals — Q2 2026" t={t}/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
          {goals.map(g=>(
            <div key={g.goal} style={{ background:t.surface2, borderRadius:10, padding:"12px 14px", border:`1px solid ${t.border}` }}>
              <div style={{ fontSize:12, fontWeight:700, color:t.text, marginBottom:4 }}>{g.goal}</div>
              <div style={{ fontSize:11, color:t.textMuted, marginBottom:8 }}>Owner: {g.owner}</div>
              <ScoreBar value={g.progress} t={t}/>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// SHARED HR + CEO VIEWS
// ════════════════════════════════════════════════════════════════════════════════
function HRDash({ employees, jobs, candidates, t }) {
  const totalPayroll = employees.reduce((s,e)=>s+e.salary,0);
  const avgProd = Math.round(employees.reduce((s,e)=>s+e.productivity,0)/employees.length);
  const pipCount = employees.filter(e=>e.status==="PIP").length;
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        <StatCard label="Open Positions"  value={jobs.length}  sub="+3 this week"  color={t.accent}  icon="⊕" t={t}/>
        <StatCard label="Employees"       value={employees.length} sub="active staff" color={t.green}   icon="◉" t={t}/>
        <StatCard label="Monthly Payroll" value={"₹"+(totalPayroll/100000).toFixed(1)+"L"} sub="sample" color={t.amber} icon="₹" t={t}/>
        <StatCard label="Avg Productivity" value={avgProd+"%"} sub={pipCount+" on PIP"} color={pipCount>0?t.red:t.green} icon="▤" t={t}/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr", gap:16, marginBottom:16 }}>
        <Card t={t}>
          <SH title="Hiring Pipeline — Applications vs Offers" t={t}/>
          <LineChart data={[110,125,98,142,160,178,187]} data2={[18,22,15,28,31,35,42]} labels={MONTHS} color={t.accent} color2={t.green} t={t} maxVal={200}/>
          <div style={{ display:"flex", gap:16, marginTop:8 }}>
            {[[t.accent,"Applications"],[t.green,"Offers"]].map(([c,l])=>(
              <div key={l} style={{ display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:10, height:10, borderRadius:3, background:c }}/>
                <span style={{ fontSize:11, color:t.textMuted }}>{l}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card t={t}>
          <SH title="Headcount by Dept" t={t}/>
          {DEPTS.map((d,i)=>{
            const cnt = employees.filter(e=>e.dept===d).length;
            return (
              <div key={d} style={{ marginBottom:9 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:3 }}>
                  <span style={{ color:t.textSub }}>{d}</span>
                  <span style={{ color:t.text, fontWeight:700 }}>{cnt}</span>
                </div>
                <ScoreBar value={Math.round((cnt/employees.length)*100)} color={[t.accent,t.green,t.purple,t.amber,t.cyan,t.pink][i]||t.accent} t={t}/>
              </div>
            );
          })}
        </Card>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
        <Card t={t}>
          <SH title="Top Performers" t={t}/>
          {[...employees].sort((a,b)=>b.productivity-a.productivity).slice(0,5).map((e,i)=>(
            <div key={e.id} style={{ display:"flex", alignItems:"center", gap:9, marginBottom:10 }}>
              <Av initials={e.avatar} color={avCol(i)} size={30}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:700, color:t.text, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{e.name}</div>
                <ScoreBar value={e.productivity} t={t}/>
              </div>
            </div>
          ))}
        </Card>
        <Card t={t}>
          <SH title="Recent Candidates" t={t}/>
          {candidates.slice(0,5).map(c=>(
            <div key={c.id} style={{ display:"flex", alignItems:"center", gap:9, marginBottom:10 }}>
              <Av initials={c.name.split(" ").map(w=>w[0]).join("")} color={t.accent} size={30}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:700, color:t.text }}>{c.name}</div>
                <div style={{ fontSize:11, color:t.textMuted }}>{c.exp} · {c.skills[0]}</div>
              </div>
              <Pill label={c.status} t={t}/>
            </div>
          ))}
        </Card>
        <Card t={t}>
          <SH title="AI Alerts" t={t}/>
          {[
            { msg:employees.filter(e=>e.status==="PIP").length+" on PIP — low productivity", c:t.red },
            { msg:"3 payslips pending before Apr 30", c:t.amber },
            { msg:"Offer acceptance rate 68%", c:t.amber },
            { msg:employees.filter(e=>e.productivity>=90).length+" top performers Q1", c:t.green },
            { msg:"TDS Q4 filing due May 31", c:t.accent },
          ].map((a,i)=>(
            <div key={i} style={{ display:"flex", gap:8, marginBottom:9, fontSize:12, color:t.textSub, alignItems:"flex-start" }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:a.c, marginTop:4, flexShrink:0 }}/>
              {a.msg}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function Hiring({ jobs, setJobs, candidates, setCandidates, t }) {
  const [showJob, setShowJob] = useState(false);
  const [jdText, setJdText]   = useState("");
  const [results, setResults] = useState(null);
  const [screening, setScreening] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [newJob, setNewJob]   = useState({ title:"", dept:"Engineering" });
  const [selJob, setSelJob]   = useState(jobs[0]?.id||1);

  const runScreener = () => {
    if(!jdText.trim()) return; setScreening(true); setResults(null);
    setTimeout(()=>{
      setResults([
        { name:"Aryan Reddy",   exp:"5 yrs", skills:["React","TypeScript"],  score:92, match:"Strong match" },
        { name:"Neha Kulkarni", exp:"4 yrs", skills:["Vue","Node.js"],        score:84, match:"Good experience" },
        { name:"Sahil Mehta",   exp:"3 yrs", skills:["Angular","RxJS"],       score:71, match:"Moderate match" },
        { name:"Pooja Khatri",  exp:"2 yrs", skills:["React","Figma"],        score:58, match:"Junior level" },
      ]); setScreening(false);
    }, 1400);
  };
  const addJob = () => {
    if(!newJob.title.trim()) return;
    setJobs(p=>[...p,{ id:Date.now(), ...newJob, applied:0, shortlisted:0, status:"Screening" }]);
    setShowJob(false); setNewJob({ title:"", dept:"Engineering" });
  };

  return (
    <div>
      {showJob && (
        <Modal title="Post New Job" t={t} onClose={()=>setShowJob(false)}>
          <TInput label="Job Title" t={t} value={newJob.title} onChange={e=>setNewJob(p=>({...p,title:e.target.value}))} placeholder="e.g. Senior React Developer"/>
          <TSel label="Department" t={t} value={newJob.dept} onChange={e=>setNewJob(p=>({...p,dept:e.target.value}))}>
            {DEPTS.map(d=><option key={d}>{d}</option>)}
          </TSel>
          <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:8 }}>
            <Btn variant="secondary" t={t} onClick={()=>setShowJob(false)}>Cancel</Btn>
            <Btn t={t} onClick={addJob}>Post Job</Btn>
          </div>
        </Modal>
      )}
      <Card t={t} style={{ marginBottom:16 }}>
        <SH title="AI Resume Screener" t={t}/>
        <div style={{ marginBottom:10 }}>
          <label style={{ display:"block", fontSize:13, fontWeight:600, color:t.text, marginBottom:5 }}>Upload Resume PDF</label>
          <input type="file" accept=".pdf" onChange={e=>setResumeFile(e.target.files[0])} style={{ width:"100%", padding:"8px", background:t.bg, border:`1px solid ${t.border}`, borderRadius:9, color:t.text, fontSize:13, boxSizing:"border-box" }}/>
        </div>
        <textarea value={jdText} onChange={e=>setJdText(e.target.value)} placeholder="Paste job description — AI will rank and match candidates automatically…"
          style={{ width:"100%", minHeight:80, background:t.bg, border:`1px solid ${t.border}`, borderRadius:9, padding:"10px 13px", fontSize:13, color:t.text, resize:"vertical", fontFamily:"inherit", outline:"none", marginBottom:10, boxSizing:"border-box" }}/>
        <Btn t={t} onClick={runScreener} style={{ opacity:screening?0.6:1 }}>{screening?"Screening…":"Run AI Screener →"}</Btn>
        {results && (
          <div style={{ marginTop:14 }}>
            {results.map((r,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:i<results.length-1?`1px solid ${t.border}33`:"none" }}>
                <Av initials={r.name.split(" ").map(w=>w[0]).join("")} color={pctCol(r.score,t)} size={34}/>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:t.text }}>{r.name}</div>
                  <div style={{ fontSize:11, color:t.textMuted }}>{r.match}</div>
                  <div style={{ display:"flex", gap:4, marginTop:5 }}>
                    {r.skills.map(s=><span key={s} style={{ fontSize:11, background:t.accentDark, color:t.accent, padding:"2px 8px", borderRadius:10, fontWeight:700 }}>{s}</span>)}
                  </div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:20, fontWeight:800, color:pctCol(r.score,t) }}>{r.score}%</div>
                  <div style={{ fontSize:10, color:t.textMuted, textTransform:"uppercase", letterSpacing:"0.06em" }}>match</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
      <Card t={t} style={{ marginBottom:16 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
          <SH title="Active Job Openings" t={t}/>
          <Btn t={t} onClick={()=>setShowJob(true)}>+ Post Job</Btn>
        </div>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
          <thead><tr style={{ borderBottom:`1px solid ${t.border}` }}>
            {["Role","Dept","Applied","Shortlisted","Status",""].map(h=><th key={h} style={{ textAlign:"left", padding:"8px 0", fontWeight:700, color:t.textMuted, paddingRight:14, fontSize:11, textTransform:"uppercase", letterSpacing:"0.06em" }}>{h}</th>)}
          </tr></thead>
          <tbody>{jobs.map(j=>(
            <tr key={j.id} style={{ borderBottom:`1px solid ${t.border}22`, cursor:"pointer" }} onClick={()=>setSelJob(j.id)}>
              <td style={{ padding:"10px 0", color:selJob===j.id?t.accent:t.text, fontWeight:700 }}>{j.title}</td>
              <td style={{ padding:"10px 0", color:t.textMuted, paddingRight:14 }}>{j.dept}</td>
              <td style={{ padding:"10px 0", paddingRight:14 }}>{j.applied}</td>
              <td style={{ padding:"10px 0", paddingRight:14 }}>{j.shortlisted}</td>
              <td style={{ padding:"10px 0", paddingRight:14 }}><Pill label={j.status} t={t}/></td>
              <td><button onClick={e=>{e.stopPropagation();setJobs(p=>p.filter(x=>x.id!==j.id))}} style={{ background:"none", border:"none", color:t.textMuted, cursor:"pointer", fontSize:18 }}>×</button></td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
      <Card t={t}>
        <SH title={`Candidates — ${jobs.find(j=>j.id===selJob)?.title||"select a job above"}`} t={t}/>
        {candidates.filter(c=>c.job===selJob).map(c=>(
          <div key={c.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:`1px solid ${t.border}22` }}>
            <Av initials={c.name.split(" ").map(w=>w[0]).join("")} color={pctCol(c.score,t)} size={36}/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:700, color:t.text }}>{c.name}</div>
              <div style={{ fontSize:11, color:t.textMuted }}>{c.exp} · {c.skills.join(", ")}</div>
            </div>
            <div style={{ fontSize:18, fontWeight:800, color:pctCol(c.score,t), marginRight:10 }}>{c.score}%</div>
            <select value={c.status} onChange={e=>setCandidates(p=>p.map(x=>x.id===c.id?{...x,status:e.target.value}:x))}
              style={{ background:t.bg, border:`1px solid ${t.border}`, borderRadius:7, padding:"5px 9px", color:t.text, fontSize:12, cursor:"pointer" }}>
              {["Shortlisted","Interview","Review","Declined"].map(s=><option key={s}>{s}</option>)}
            </select>
          </div>
        ))}
      </Card>
    </div>
  );
}

function Employees({ employees, setEmployees, t }) {
  const [search, setSearch] = useState("");
  const [dept, setDept]     = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editEmp, setEditEmp]     = useState(null);
  const [form, setForm] = useState({ name:"", role:"", dept:"Engineering", salary:"", joined:"", status:"Active" });
  const filtered = employees.filter(e=>(dept==="All"||e.dept===dept)&&e.name.toLowerCase().includes(search.toLowerCase()));
  const openAdd  = () => { setEditEmp(null); setForm({ name:"", role:"", dept:"Engineering", salary:"", joined:new Date().toLocaleDateString("en-IN",{month:"short",year:"numeric"}), status:"Active" }); setShowModal(true); };
  const openEdit = e => { setEditEmp(e); setForm({...e}); setShowModal(true); };
  const save = () => {
    if(!form.name.trim()) return;
    const avatar = form.name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
    if(editEmp) setEmployees(p=>p.map(e=>e.id===editEmp.id?{...e,...form,salary:parseInt(form.salary)||0,avatar}:e));
    else setEmployees(p=>[...p,{ ...form, id:Date.now(), salary:parseInt(form.salary)||0, avatar, attendance:95, productivity:80, tasks:30, total:40, kpi:80 }]);
    setShowModal(false);
  };
  return (
    <div>
      {showModal && (
        <Modal title={editEmp?"Edit Employee":"Add Employee"} t={t} onClose={()=>setShowModal(false)}>
          <TInput label="Full Name" t={t} value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))}/>
          <TInput label="Role" t={t} value={form.role} onChange={e=>setForm(p=>({...p,role:e.target.value}))}/>
          <TSel label="Department" t={t} value={form.dept} onChange={e=>setForm(p=>({...p,dept:e.target.value}))}>
            {DEPTS.map(d=><option key={d}>{d}</option>)}
          </TSel>
          <TInput label="Monthly Salary (₹)" t={t} type="number" value={form.salary} onChange={e=>setForm(p=>({...p,salary:e.target.value}))}/>
          <TInput label="Joining Date" t={t} value={form.joined} onChange={e=>setForm(p=>({...p,joined:e.target.value}))} placeholder="e.g. Jan 2024"/>
          <TSel label="Status" t={t} value={form.status} onChange={e=>setForm(p=>({...p,status:e.target.value}))}>
            {["Active","On Leave","PIP"].map(s=><option key={s}>{s}</option>)}
          </TSel>
          <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:8 }}>
            <Btn variant="secondary" t={t} onClick={()=>setShowModal(false)}>Cancel</Btn>
            <Btn t={t} onClick={save}>{editEmp?"Save Changes":"Add Employee"}</Btn>
          </div>
        </Modal>
      )}
      <div style={{ display:"flex", gap:10, marginBottom:16 }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search employees…"
          style={{ flex:1, background:t.surface, border:`1px solid ${t.border}`, borderRadius:9, padding:"9px 14px", fontSize:13, color:t.text, outline:"none", fontFamily:"inherit" }}/>
        <select value={dept} onChange={e=>setDept(e.target.value)}
          style={{ background:t.surface, border:`1px solid ${t.border}`, borderRadius:9, padding:"9px 13px", fontSize:13, color:t.text, cursor:"pointer" }}>
          <option>All</option>{DEPTS.map(d=><option key={d}>{d}</option>)}
        </select>
        <Btn t={t} onClick={openAdd}>+ Add Employee</Btn>
      </div>
      <Card t={t}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
          <thead><tr style={{ borderBottom:`1px solid ${t.border}` }}>
            {["Employee","Role","Dept","Salary","Joined","Status","Actions"].map(h=><th key={h} style={{ textAlign:"left", padding:"8px 0", fontWeight:700, color:t.textMuted, paddingRight:14, fontSize:11, textTransform:"uppercase", letterSpacing:"0.06em" }}>{h}</th>)}
          </tr></thead>
          <tbody>{filtered.map((e,i)=>(
            <tr key={e.id} style={{ borderBottom:`1px solid ${t.border}22` }}>
              <td style={{ padding:"10px 0", paddingRight:14 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <Av initials={e.avatar} color={avCol(i)} size={32}/>
                  <span style={{ fontWeight:700, color:t.text }}>{e.name}</span>
                </div>
              </td>
              <td style={{ padding:"10px 0", color:t.textSub, paddingRight:14 }}>{e.role}</td>
              <td style={{ padding:"10px 0", color:t.textMuted, paddingRight:14 }}>{e.dept}</td>
              <td style={{ padding:"10px 0", paddingRight:14 }}>{fmt(e.salary)}</td>
              <td style={{ padding:"10px 0", color:t.textMuted, paddingRight:14 }}>{e.joined}</td>
              <td style={{ padding:"10px 0", paddingRight:14 }}><Pill label={e.status} t={t}/></td>
              <td>
                <div style={{ display:"flex", gap:6 }}>
                  <Btn variant="secondary" t={t} onClick={()=>openEdit(e)} style={{ padding:"4px 10px", fontSize:11 }}>Edit</Btn>
                  <Btn variant="danger" t={t} onClick={()=>setEmployees(p=>p.filter(x=>x.id!==e.id))} style={{ padding:"4px 10px", fontSize:11 }}>Remove</Btn>
                </div>
              </td>
            </tr>
          ))}</tbody>
        </table>
        {filtered.length===0 && <div style={{ textAlign:"center", color:t.textMuted, padding:"2rem", fontSize:13 }}>No employees found.</div>}
      </Card>
    </div>
  );
}

function LeaveManagement({ t }) {
  const [leaveList, setLeaveList] = useState(SEED_LEAVES);
  const upd = (id, status) => setLeaveList(p=>p.map(l=>l.id===id?{...l,status}:l));
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:20 }}>
        <StatCard label="Pending Requests" value={leaveList.filter(l=>l.status==="Pending").length}  sub="needs action" color={t.amber} icon="⏳" t={t}/>
        <StatCard label="Approved"         value={leaveList.filter(l=>l.status==="Approved").length} sub="this month"   color={t.green} icon="✓" t={t}/>
        <StatCard label="Total Requests"   value={leaveList.length}                                  sub="all statuses" color={t.accent} icon="◉" t={t}/>
      </div>
      <Card t={t}>
        <SH title="Leave Requests" t={t}/>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
          <thead><tr style={{ borderBottom:`1px solid ${t.border}` }}>
            {["Employee","Type","From","To","Days","Status","Action"].map(h=><th key={h} style={{ textAlign:"left", padding:"8px 0", fontWeight:700, color:t.textMuted, paddingRight:14, fontSize:11, textTransform:"uppercase", letterSpacing:"0.06em" }}>{h}</th>)}
          </tr></thead>
          <tbody>{leaveList.map(l=>(
            <tr key={l.id} style={{ borderBottom:`1px solid ${t.border}22` }}>
              <td style={{ padding:"10px 0", color:t.text, fontWeight:700 }}>{l.emp}</td>
              <td style={{ padding:"10px 0", color:t.textSub }}>{l.type}</td>
              <td style={{ padding:"10px 0", color:t.textMuted }}>{l.from}</td>
              <td style={{ padding:"10px 0", color:t.textMuted }}>{l.to}</td>
              <td style={{ padding:"10px 0" }}>{l.days}</td>
              <td style={{ padding:"10px 0", paddingRight:14 }}><Pill label={l.status} t={t}/></td>
              <td style={{ padding:"10px 0" }}>
                {l.status==="Pending" ? (
                  <div style={{ display:"flex", gap:6 }}>
                    <Btn variant="success" t={t} onClick={()=>upd(l.id,"Approved")} style={{ padding:"4px 10px", fontSize:11 }}>Approve</Btn>
                    <Btn variant="danger" t={t} onClick={()=>upd(l.id,"Rejected")} style={{ padding:"4px 10px", fontSize:11 }}>Reject</Btn>
                  </div>
                ) : <span style={{ fontSize:12, color:t.textMuted }}>—</span>}
              </td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
}

function Performance({ employees, setEmployees, t }) {
  const avgProd = Math.round(employees.reduce((s,e)=>s+e.productivity,0)/employees.length);
  const avgAtt  = Math.round(employees.reduce((s,e)=>s+e.attendance,0)/employees.length);
  const pip     = employees.filter(e=>e.productivity<60);
  const aiFlag  = e => e.productivity>=85?{l:"Top performer",c:t.green}:e.productivity>=70?{l:"Good",c:t.accent}:e.productivity>=55?{l:"Watch",c:t.amber}:{l:"PIP recommended",c:t.red};
  const upd     = (id,field,val) => setEmployees(p=>p.map(e=>e.id===id?{...e,[field]:Math.min(100,Math.max(0,val))}:e));
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:20 }}>
        <StatCard label="Avg Productivity" value={avgProd+"%"} sub="+4% vs Q4" color={t.green}  icon="▤" t={t}/>
        <StatCard label="Avg Attendance"   value={avgAtt+"%"}  sub="all depts"  color={t.accent} icon="◎" t={t}/>
        <StatCard label="On PIP"           value={pip.length}  sub={pip.length>0?"review needed":"all clear"} color={pip.length>0?t.red:t.green} icon="!" t={t}/>
      </div>
      {pip.length>0 && (
        <div style={{ background:t.redDark, border:`1px solid ${t.red}44`, borderRadius:10, padding:"12px 16px", marginBottom:16, fontSize:13, color:"#FCA5A5" }}>
          <strong>AI advisory (non-binding):</strong> {pip.map(e=>e.name).join(", ")} show low productivity. Recommend manager review. Final decision rests with HR.
        </div>
      )}
      <Card t={t}>
        <SH title="Employee Performance — Q1 2026" t={t}/>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
          <thead><tr style={{ borderBottom:`1px solid ${t.border}` }}>
            {["Employee","Productivity","Attendance","Tasks","KPI","AI Flag","Edit"].map(h=><th key={h} style={{ textAlign:"left", padding:"8px 0", fontWeight:700, color:t.textMuted, paddingRight:14, fontSize:11, textTransform:"uppercase", letterSpacing:"0.06em" }}>{h}</th>)}
          </tr></thead>
          <tbody>{employees.map((e,i)=>{
            const flag = aiFlag(e);
            return (
              <tr key={e.id} style={{ borderBottom:`1px solid ${t.border}22` }}>
                <td style={{ padding:"10px 0", paddingRight:14 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                    <Av initials={e.avatar} color={avCol(i)} size={30}/>
                    <div>
                      <div style={{ fontWeight:700, color:t.text, fontSize:13 }}>{e.name}</div>
                      <div style={{ fontSize:11, color:t.textMuted }}>{e.role}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding:"10px 0", paddingRight:14, minWidth:110 }}><ScoreBar value={e.productivity} t={t}/></td>
                <td style={{ padding:"10px 0", paddingRight:14, minWidth:110 }}><ScoreBar value={e.attendance} t={t} color={pctCol(e.attendance,t)}/></td>
                <td style={{ padding:"10px 0", paddingRight:14, color:t.textSub }}>{e.tasks}/{e.total}</td>
                <td style={{ padding:"10px 0", paddingRight:14 }}><span style={{ fontWeight:800, color:pctCol(e.kpi,t) }}>{e.kpi}%</span></td>
                <td style={{ padding:"10px 0", paddingRight:14 }}><span style={{ color:flag.c, background:flag.c+"22", padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:700 }}>{flag.l}</span></td>
                <td style={{ padding:"10px 0" }}>
                  <div style={{ display:"flex", gap:6 }}>
                    {[["P","productivity"],["A","attendance"]].map(([lbl,field])=>(
                      <div key={field}>
                        <div style={{ fontSize:9, color:t.textMuted, marginBottom:2 }}>{lbl}</div>
                        <input type="number" min="0" max="100" value={e[field]}
                          onChange={ev=>upd(e.id,field,parseInt(ev.target.value)||0)}
                          style={{ width:48, background:t.bg, border:`1px solid ${t.border}`, borderRadius:6, padding:"4px 7px", color:t.text, fontSize:11 }}/>
                      </div>
                    ))}
                  </div>
                </td>
              </tr>
            );
          })}</tbody>
        </table>
      </Card>
    </div>
  );
}

function Payroll({ employees, t }) {
  const [month, setMonth] = useState("April 2026");
  const [processed, setProcessed] = useState({});
  const [viewSlip, setViewSlip]   = useState(null);
  const calc = e => {
    const base=e.salary, bonus=e.productivity>=85?Math.round(base*0.1):0;
    const tds=Math.round(base*0.10), pf=Math.round(base*0.12);
    const net=base+bonus-tds-pf;
    return { base, bonus, tds, pf, net, gst:Math.round(net*0.18) };
  };
  const totGross  = employees.reduce((s,e)=>s+e.salary,0);
  const totDeduct = employees.reduce((s,e)=>{ const p=calc(e); return s+p.tds+p.pf; },0);
  const totNet    = employees.reduce((s,e)=>s+calc(e).net,0);
  return (
    <div>
      {viewSlip && (
        <Modal title={`Payslip — ${viewSlip.name} — ${month}`} t={t} onClose={()=>setViewSlip(null)}>
          {(()=>{ const p=calc(viewSlip); return (
            <div style={{ fontSize:13 }}>
              <div style={{ background:t.bg, borderRadius:9, padding:14, marginBottom:12 }}>
                {[["Base salary",fmt(p.base),t.text],["Performance bonus","+ "+fmt(p.bonus),t.green],
                  ["TDS (10%)","− "+fmt(p.tds),t.red],["PF (12%)","− "+fmt(p.pf),t.red]].map(([k,v,c])=>(
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                    <span style={{ color:t.textMuted }}>{k}</span>
                    <span style={{ fontWeight:700, color:c }}>{v}</span>
                  </div>
                ))}
                <div style={{ borderTop:`1px solid ${t.border}`, paddingTop:8, display:"flex", justifyContent:"space-between" }}>
                  <span style={{ fontWeight:800, color:t.text }}>Net payable</span>
                  <span style={{ fontWeight:800, fontSize:16, color:t.green }}>{fmt(p.net)}</span>
                </div>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", fontSize:12, color:t.textMuted }}>
                <span>GST on invoice (18%)</span><span>{fmt(p.gst)}</span>
              </div>
              <div style={{ fontSize:11, color:t.textMuted, marginTop:8 }}>Bonus triggered: productivity {viewSlip.productivity}% ≥ 85% threshold</div>
            </div>
          ); })()}
        </Modal>
      )}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        <StatCard label="Gross Payroll" value={"₹"+(totGross/100000).toFixed(1)+"L"} sub={month} color={t.accent} icon="₹" t={t}/>
        <StatCard label="Deductions"    value={"₹"+(totDeduct/100000).toFixed(1)+"L"} sub="TDS+PF" color={t.amber} icon="↓" t={t}/>
        <StatCard label="Net Payable"   value={"₹"+(totNet/100000).toFixed(1)+"L"} sub={employees.length+" employees"} color={t.green} icon="◎" t={t}/>
        <StatCard label="GST (18%)"     value={"₹"+Math.round(totNet*0.18/100000).toFixed(1)+"L"} sub="on invoices" color={t.purple} icon="G" t={t}/>
      </div>
      <Card t={t}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
          <SH title={`Payroll — ${month}`} t={t}/>
          <div style={{ display:"flex", gap:8 }}>
            <select value={month} onChange={e=>setMonth(e.target.value)} style={{ background:t.bg, border:`1px solid ${t.border}`, borderRadius:7, padding:"6px 10px", color:t.text, fontSize:12, cursor:"pointer" }}>
              {["January 2026","February 2026","March 2026","April 2026"].map(m=><option key={m}>{m}</option>)}
            </select>
            <Btn variant="success" t={t} onClick={()=>{ const m={}; employees.forEach(e=>{m[e.id]="Processed";}); setProcessed(m); }}>Process All</Btn>
          </div>
        </div>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
          <thead><tr style={{ borderBottom:`1px solid ${t.border}` }}>
            {["Employee","Base","Bonus","TDS","PF","Net","Status",""].map(h=><th key={h} style={{ textAlign:"left", padding:"8px 0", fontWeight:700, color:t.textMuted, paddingRight:12, fontSize:11, textTransform:"uppercase", letterSpacing:"0.06em" }}>{h}</th>)}
          </tr></thead>
          <tbody>{employees.map((e,i)=>{ const p=calc(e); const stat=processed[e.id]||"Pending"; return (
            <tr key={e.id} style={{ borderBottom:`1px solid ${t.border}22` }}>
              <td style={{ padding:"10px 0", paddingRight:12 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <Av initials={e.avatar} color={avCol(i)} size={28}/>
                  <div>
                    <div style={{ fontWeight:700, color:t.text, fontSize:12 }}>{e.name}</div>
                    <div style={{ fontSize:11, color:t.textMuted }}>{e.role}</div>
                  </div>
                </div>
              </td>
              <td style={{ padding:"10px 0", paddingRight:12, fontSize:12 }}>{fmt(p.base)}</td>
              <td style={{ padding:"10px 0", paddingRight:12, color:t.green, fontSize:12 }}>+{fmt(p.bonus)}</td>
              <td style={{ padding:"10px 0", paddingRight:12, color:t.red, fontSize:12 }}>-{fmt(p.tds)}</td>
              <td style={{ padding:"10px 0", paddingRight:12, color:t.red, fontSize:12 }}>-{fmt(p.pf)}</td>
              <td style={{ padding:"10px 0", paddingRight:12, fontWeight:800, color:t.green }}>{fmt(p.net)}</td>
              <td style={{ padding:"10px 0", paddingRight:12 }}><Pill label={stat} t={t}/></td>
              <td><Btn variant="ghost" t={t} onClick={()=>setViewSlip(e)} style={{ padding:"4px 10px", fontSize:11 }}>Slip</Btn></td>
            </tr>
          ); })}</tbody>
        </table>
      </Card>
    </div>
  );
}

function Alerts({ employees, jobs, t }) {
  const pip   = employees.filter(e=>e.productivity<60);
  const watch = employees.filter(e=>e.productivity>=60&&e.productivity<70);
  const top   = employees.filter(e=>e.productivity>=90);
  const pending = jobs.filter(j=>j.status==="Screening");
  const all = [
    ...pip.map(e=>({ type:"danger", title:"PIP recommended — "+e.name, msg:`Productivity ${e.productivity}%, Attendance ${e.attendance}%. Schedule HR review. Advisory only — final decision with HR.` })),
    ...watch.map(e=>({ type:"warning", title:"Watch — "+e.name, msg:`Productivity ${e.productivity}% — schedule check-in.` })),
    ...top.map(e=>({ type:"success", title:"Top performer — "+e.name, msg:`${e.productivity}% productivity. Consider recognition or promotion review.` })),
    ...pending.map(j=>({ type:"info", title:"Screening — "+j.title, msg:`${j.applied} applications. ${j.shortlisted} shortlisted. Interview slots pending.` })),
    { type:"warning", title:"Payroll deadline", msg:"3 payslips pending before April 30, 2026." },
    { type:"info",    title:"TDS compliance",   msg:"Form 16s for Q4 FY2025-26 due May 31." },
  ];
  const colors = { danger:t.red, warning:t.amber, success:t.green, info:t.accent };
  const bgs    = { danger:t.redDark, warning:t.amberDark, success:t.greenDark, info:t.accentDark };
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        <StatCard label="Critical" value={all.filter(a=>a.type==="danger").length}  color={t.red}    icon="!" t={t}/>
        <StatCard label="Warnings" value={all.filter(a=>a.type==="warning").length} color={t.amber}  icon="⚠" t={t}/>
        <StatCard label="Info"     value={all.filter(a=>a.type==="info").length}    color={t.accent} icon="i" t={t}/>
        <StatCard label="Positive" value={all.filter(a=>a.type==="success").length} color={t.green}  icon="✓" t={t}/>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:12 }}>
        {all.map((a,i)=>(
          <div key={i} style={{ background:bgs[a.type], border:`1px solid ${colors[a.type]}44`, borderRadius:10, padding:"14px 16px", display:"flex", gap:14 }}>
            <div style={{ width:8, height:8, borderRadius:"50%", background:colors[a.type], flexShrink:0, marginTop:4 }}/>
            <div>
              <div style={{ fontWeight:700, fontSize:13, color:t.text, marginBottom:4 }}>{a.title}</div>
              <div style={{ fontSize:12, color:t.textSub, lineHeight:1.6 }}>{a.msg}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ background:t.accentDark, border:`1px solid ${t.accent}44`, borderRadius:10, padding:"12px 16px", fontSize:12, color:t.textSub }}>
        All AI recommendations are advisory only. Final decisions rest with HR and management per Indian labour law.
      </div>
    </div>
  );
}

function Chatbot({ employees, jobs, candidates, t, role }) {
  const isManager = role === "Senior Manager";
  const myTeam = isManager ? employees.filter(e=>e.dept==="Engineering"||e.dept==="Design") : employees;
  const [messages, setMessages] = useState([
    { role:"assistant", text: isManager
        ? "Hi! I'm your Manager AI. Ask about your team's performance, workload, or get management advice."
        : "Hi! I'm your SmartHire AI assistant. Ask me anything about employees, hiring, payroll, or HR policies." }
  ]);
  const [input, setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  useEffect(()=>{ bottomRef.current?.scrollIntoView({ behavior:"smooth" }); },[messages]);

  const color = isManager ? t.purple : t.accent;
  const ctx = isManager
    ? `You are a Senior Manager AI assistant. My team:\n${myTeam.map(e=>`- ${e.name} (${e.role}): productivity ${e.productivity}%, attendance ${e.attendance}%, tasks ${e.tasks}/${e.total}, status: ${e.status}`).join("\n")}\nGive practical, direct management advice.`
    : `You are SmartHire AI — HR assistant. Data:\nEmployees (${employees.length}):\n${employees.map(e=>`- ${e.name} (${e.role}, ${e.dept}): productivity ${e.productivity}%, salary ₹${e.salary}, status: ${e.status}`).join("\n")}\nJobs: ${jobs.map(j=>`${j.title} (${j.applied} applied)`).join(", ")}\nAnswer concisely. PIP suggestions must say advisory only.`;

  const send = async () => {
    const q = input.trim(); if(!q||loading) return;
    setInput(""); setMessages(p=>[...p,{ role:"user", text:q }]); setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, system:ctx, messages:[{ role:"user", content:q }] })
      });
      const data = await res.json();
      setMessages(p=>[...p,{ role:"assistant", text:data.content?.[0]?.text||"Sorry, couldn't process that." }]);
    } catch { setMessages(p=>[...p,{ role:"assistant", text:"Connection error. Please try again." }]); }
    setLoading(false);
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"calc(100vh - 200px)" }}>
      <div style={{ flex:1, overflowY:"auto", paddingBottom:16 }}>
        {messages.map((m,i)=>(
          <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start", marginBottom:12 }}>
            {m.role==="assistant" && <Av initials={isManager?"M":"AI"} color={color} size={32}/>}
            <div style={{ maxWidth:"75%", margin:m.role==="user"?"0 0 0 auto":"0 0 0 10px",
              background:m.role==="user"?color:t.surface, border:m.role==="user"?"none":`1px solid ${t.border}`,
              borderRadius:m.role==="user"?"14px 14px 3px 14px":"3px 14px 14px 14px",
              padding:"11px 15px", fontSize:13, color:m.role==="user"?"#fff":t.text, lineHeight:1.65, whiteSpace:"pre-wrap" }}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display:"flex", gap:10, marginBottom:12 }}>
            <Av initials={isManager?"M":"AI"} color={color} size={32}/>
            <div style={{ background:t.surface, border:`1px solid ${t.border}`, borderRadius:"3px 14px 14px 14px", padding:"11px 15px" }}>
              <div style={{ display:"flex", gap:5 }}>
                {[0,1,2].map(i=><div key={i} style={{ width:6, height:6, borderRadius:"50%", background:color, animation:`blink 1.2s ${i*0.2}s infinite` }}/>)}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>
      <div style={{ display:"flex", gap:10 }}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()}
          placeholder={isManager?"Ask about your team, workload, performance…":"Ask anything — payroll, hiring status, top performer…"}
          style={{ flex:1, background:t.surface, border:`1px solid ${t.border}`, borderRadius:10, padding:"12px 16px", fontSize:13, color:t.text, outline:"none", fontFamily:"inherit" }}/>
        <Btn t={t} onClick={send} style={{ padding:"0 20px", background:color, color:"#fff", border:"none" }}>Send →</Btn>
      </div>
      <style>{`@keyframes blink{0%,80%,100%{opacity:.25;transform:scale(.8)}40%{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

// ─── MANAGER DASH ─────────────────────────────────────────────────────────────
function ManagerDash({ employees, t }) {
  const myTeam = employees.filter(e=>e.dept==="Engineering"||e.dept==="Design");
  const avgProd = Math.round(myTeam.reduce((s,e)=>s+e.productivity,0)/Math.max(myTeam.length,1));
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:20 }}>
        <StatCard label="My Team Size"  value={myTeam.length} sub="Eng + Design" color={t.accent}  icon="◉" t={t}/>
        <StatCard label="Avg Prod"      value={avgProd+"%"}    sub="Q1 2026"      color={t.green}   icon="▤" t={t}/>
        <StatCard label="On Leave"      value={myTeam.filter(e=>e.status==="On Leave").length} sub="this week" color={t.amber} icon="⏳" t={t}/>
        <StatCard label="PIP Watch"     value={myTeam.filter(e=>e.productivity<60).length} sub="needs attention" color={t.red} icon="!" t={t}/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
        <Card t={t}>
          <SH title="Team Performance" t={t}/>
          {myTeam.map((e,i)=>(
            <div key={e.id} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
              <Av initials={e.avatar} color={avCol(i)} size={32}/>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                  <span style={{ fontSize:13, fontWeight:700, color:t.text }}>{e.name}</span>
                  <span style={{ fontSize:11, color:t.textMuted }}>{e.role}</span>
                </div>
                <ScoreBar value={e.productivity} t={t}/>
              </div>
            </div>
          ))}
        </Card>
        <Card t={t}>
          <SH title="Sprint / Task Overview" t={t}/>
          {myTeam.map(e=>(
            <div key={e.id} style={{ display:"flex", justifyContent:"space-between", padding:"9px 0", borderBottom:`1px solid ${t.border}22`, fontSize:13 }}>
              <span style={{ color:t.textSub }}>{e.name}</span>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ color:t.text, fontWeight:700 }}>{e.tasks}/{e.total}</span>
                <ScoreBar value={Math.round((e.tasks/e.total)*100)} t={t} color={pctCol(Math.round((e.tasks/e.total)*100),t)}/>
              </div>
            </div>
          ))}
        </Card>
      </div>
      <Card t={t}>
        <SH title="Attendance Snapshot — Apr 2026" t={t}/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:10 }}>
          {myTeam.map((e,i)=>(
            <div key={e.id} style={{ background:t.surface2, borderRadius:10, padding:"12px", textAlign:"center", border:`1px solid ${t.border}` }}>
              <Av initials={e.avatar} color={avCol(i)} size={32}/>
              <div style={{ fontSize:11, fontWeight:700, color:t.text, marginTop:6, marginBottom:3 }}>{e.name.split(" ")[0]}</div>
              <div style={{ fontSize:18, fontWeight:800, color:pctCol(e.attendance,t) }}>{e.attendance}%</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ManagerPerformance({ employees, setEmployees, t }) {
  const myTeam = employees.filter(e=>e.dept==="Engineering"||e.dept==="Design");
  const upd = (id,field,val) => setEmployees(p=>p.map(e=>e.id===id?{...e,[field]:Math.min(100,Math.max(0,val))}:e));
  return (
    <div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:20 }}>
        <StatCard label="Team Avg Prod" value={Math.round(myTeam.reduce((s,e)=>s+e.productivity,0)/Math.max(myTeam.length,1))+"%"} color={t.green} icon="▤" t={t}/>
        <StatCard label="Team Avg Att"  value={Math.round(myTeam.reduce((s,e)=>s+e.attendance,0)/Math.max(myTeam.length,1))+"%"} color={t.accent} icon="◎" t={t}/>
        <StatCard label="Team KPI Avg"  value={Math.round(myTeam.reduce((s,e)=>s+e.kpi,0)/Math.max(myTeam.length,1))+"%"} color={t.purple} icon="★" t={t}/>
      </div>
      <Card t={t}>
        <SH title="Team Scores (editable)" t={t}/>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
          <thead><tr style={{ borderBottom:`1px solid ${t.border}` }}>
            {["Member","Productivity","Attendance","KPI","Tasks","Update"].map(h=><th key={h} style={{ textAlign:"left", padding:"8px 0", fontWeight:700, color:t.textMuted, paddingRight:14, fontSize:11, textTransform:"uppercase", letterSpacing:"0.06em" }}>{h}</th>)}
          </tr></thead>
          <tbody>{myTeam.map((e,i)=>(
            <tr key={e.id} style={{ borderBottom:`1px solid ${t.border}22` }}>
              <td style={{ padding:"10px 0", paddingRight:14 }}>
                <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                  <Av initials={e.avatar} color={avCol(i)} size={30}/>
                  <div>
                    <div style={{ fontWeight:700, color:t.text }}>{e.name}</div>
                    <div style={{ fontSize:11, color:t.textMuted }}>{e.role}</div>
                  </div>
                </div>
              </td>
              <td style={{ padding:"10px 0", paddingRight:14, minWidth:110 }}><ScoreBar value={e.productivity} t={t}/></td>
              <td style={{ padding:"10px 0", paddingRight:14, minWidth:110 }}><ScoreBar value={e.attendance} t={t} color={pctCol(e.attendance,t)}/></td>
              <td style={{ padding:"10px 0", paddingRight:14 }}><span style={{ fontWeight:800, color:pctCol(e.kpi,t) }}>{e.kpi}%</span></td>
              <td style={{ padding:"10px 0", paddingRight:14, color:t.textSub }}>{e.tasks}/{e.total}</td>
              <td style={{ padding:"10px 0" }}>
                <div style={{ display:"flex", gap:6 }}>
                  {[["P","productivity"],["A","attendance"],["K","kpi"]].map(([lbl,field])=>(
                    <div key={field}>
                      <div style={{ fontSize:9, color:t.textMuted, marginBottom:2 }}>{lbl}</div>
                      <input type="number" min="0" max="100" value={e[field]}
                        onChange={ev=>upd(e.id,field,parseInt(ev.target.value)||0)}
                        style={{ width:46, background:t.bg, border:`1px solid ${t.border}`, borderRadius:6, padding:"4px 6px", color:t.text, fontSize:11 }}/>
                    </div>
                  ))}
                </div>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// APP SHELL
// ════════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [user, setUser]     = useState(null);
  const [tab, setTab]       = useState("dashboard");
  const [employees, setEmployees] = useState(SEED_EMP);
  const [jobs, setJobs]           = useState(SEED_JOBS);
  const [candidates, setCandidates] = useState(SEED_CANDS);

  const t = isDark ? dark : light;

  const NAV = {
    CEO: [
      { id:"dashboard", label:"Dashboard",         icon:"◈" },
      { id:"revenue",   label:"Revenue Analytics", icon:"₹" },
      { id:"overview",  label:"Company Overview",  icon:"⊞" },
      { id:"employees", label:"All Employees",     icon:"◉" },
      { id:"perf",      label:"Performance",        icon:"▤" },
      { id:"alerts",    label:"Alerts",            icon:"◬" },
    ],
    HR: [
      { id:"dashboard", label:"Dashboard",          icon:"◈" },
      { id:"hiring",    label:"Hiring",             icon:"⊕" },
      { id:"employees", label:"Employees",          icon:"◉" },
      { id:"leaves",    label:"Leave Management",   icon:"⏳" },
      { id:"perf",      label:"Performance",         icon:"▤" },
      { id:"payroll",   label:"Payroll",            icon:"₹" },
      { id:"alerts",    label:"AI Alerts",          icon:"◬" },
      { id:"chat",      label:"HR Chatbot",         icon:"◌" },
    ],
    "Senior Manager": [
      { id:"dashboard", label:"My Dashboard",       icon:"◈" },
      { id:"perf",      label:"Team Performance",   icon:"▤" },
      { id:"leaves",    label:"Leave Management",   icon:"⏳" },
      { id:"alerts",    label:"Team Alerts",        icon:"◬" },
      { id:"chat",      label:"Manager AI",         icon:"◌" },
    ],
  };

  if (!user) return <LoginPage onLogin={u=>{ setUser(u); setTab("dashboard"); }} t={t} isDark={isDark} toggleTheme={()=>setIsDark(p=>!p)}/>;

  const role     = user.role;
  const nav      = NAV[role] || [];
  const pipCount = employees.filter(e=>e.productivity<60).length;
  const roleCol  = role==="CEO"?t.amber:role==="HR"?t.accent:t.green;

  const renderPage = () => {
    if (role==="CEO") {
      if (tab==="dashboard") return <CEODash employees={employees} t={t}/>;
      if (tab==="revenue")   return <RevenueAnalytics t={t}/>;
      if (tab==="overview")  return <CompanyOverview employees={employees} t={t}/>;
      if (tab==="employees") return <Employees employees={employees} setEmployees={setEmployees} t={t}/>;
      if (tab==="perf")      return <Performance employees={employees} setEmployees={setEmployees} t={t}/>;
      if (tab==="alerts")    return <Alerts employees={employees} jobs={jobs} t={t}/>;
    }
    if (role==="HR") {
      if (tab==="dashboard") return <HRDash employees={employees} jobs={jobs} candidates={candidates} t={t}/>;
      if (tab==="hiring")    return <Hiring jobs={jobs} setJobs={setJobs} candidates={candidates} setCandidates={setCandidates} t={t}/>;
      if (tab==="employees") return <Employees employees={employees} setEmployees={setEmployees} t={t}/>;
      if (tab==="leaves")    return <LeaveManagement t={t}/>;
      if (tab==="perf")      return <Performance employees={employees} setEmployees={setEmployees} t={t}/>;
      if (tab==="payroll")   return <Payroll employees={employees} t={t}/>;
      if (tab==="alerts")    return <Alerts employees={employees} jobs={jobs} t={t}/>;
      if (tab==="chat")      return <Chatbot employees={employees} jobs={jobs} candidates={candidates} t={t} role={role}/>;
    }
    if (role==="Senior Manager") {
      if (tab==="dashboard") return <ManagerDash employees={employees} t={t}/>;
      if (tab==="perf")      return <ManagerPerformance employees={employees} setEmployees={setEmployees} t={t}/>;
      if (tab==="leaves")    return <LeaveManagement t={t}/>;
      if (tab==="alerts")    return <Alerts employees={employees} jobs={jobs} t={t}/>;
      if (tab==="chat")      return <Chatbot employees={employees} jobs={jobs} candidates={candidates} t={t} role={role}/>;
    }
    return null;
  };

  return (
    <div style={{ display:"flex", height:"100vh", background:t.bg, color:t.text, fontFamily:"'Syne', sans-serif", overflow:"hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>

      {/* SIDEBAR */}
      <div style={{ width:224, background:t.surface, borderRight:`1px solid ${t.border}`, display:"flex", flexDirection:"column", flexShrink:0 }}>
        {/* Logo */}
        <div style={{ padding:"1.5rem 1.25rem 1rem", borderBottom:`1px solid ${t.border}` }}>
          <div style={{ fontSize:17, fontWeight:800, color:t.text, letterSpacing:"-0.03em" }}>SmartHire<span style={{ color:t.accent }}>AI</span></div>
          <div style={{ fontSize:10, color:t.textMuted, marginTop:2, textTransform:"uppercase", letterSpacing:"0.12em", fontWeight:700 }}>HR Automation</div>
        </div>
        {/* Role badge */}
        <div style={{ padding:"10px 1.25rem", borderBottom:`1px solid ${t.border}` }}>
          <span style={{ fontSize:11, background:roleCol+"22", color:roleCol, padding:"4px 10px", borderRadius:20, fontWeight:800, letterSpacing:"0.04em" }}>{role}</span>
        </div>
        {/* Nav */}
        <nav style={{ flex:1, padding:"0.5rem 0", overflowY:"auto" }}>
          {nav.map(n=>(
            <button key={n.id} onClick={()=>setTab(n.id)} style={{ display:"flex", alignItems:"center", gap:10, width:"100%",
              padding:"10px 1.25rem", background:tab===n.id?roleCol+"18":"none",
              border:"none", borderLeft:`2.5px solid ${tab===n.id?roleCol:"transparent"}`,
              color:tab===n.id?t.text:t.textMuted, fontSize:13, fontWeight:tab===n.id?800:400,
              cursor:"pointer", fontFamily:"'Syne', sans-serif", textAlign:"left", transition:"all 0.15s" }}>
              <span style={{ fontSize:13, width:18, textAlign:"center" }}>{n.icon}</span>
              {n.label}
              {n.id==="alerts" && pipCount>0 && (
                <span style={{ marginLeft:"auto", background:t.red, color:"#fff", borderRadius:10, fontSize:10, padding:"1px 7px", fontWeight:800 }}>{pipCount}</span>
              )}
            </button>
          ))}
        </nav>
        {/* Bottom */}
        <div style={{ padding:"1rem 1.25rem", borderTop:`1px solid ${t.border}` }}>
          <button onClick={()=>setIsDark(p=>!p)} style={{ width:"100%", display:"flex", alignItems:"center", gap:8, background:t.surface2, border:`1px solid ${t.border}`, borderRadius:9, padding:"8px 12px", color:t.textSub, cursor:"pointer", fontSize:12, fontWeight:700, marginBottom:10, fontFamily:"'Syne', sans-serif", transition:"all 0.2s" }}
            onMouseEnter={e=>e.currentTarget.style.borderColor=t.accent} onMouseLeave={e=>e.currentTarget.style.borderColor=t.border}>
            <span>{isDark?"☀":"◑"}</span> {isDark?"Light Mode":"Dark Mode"}
          </button>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <Av initials={user.avatar} color={roleCol} size={32}/>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:12, fontWeight:700, color:t.text, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{user.name}</div>
              <div style={{ fontSize:11, color:t.textMuted }}>{role}</div>
            </div>
            <button onClick={()=>{ setUser(null); setTab("dashboard"); }} style={{ background:"none", border:`1px solid ${t.border}`, borderRadius:7, color:t.textMuted, cursor:"pointer", fontSize:11, padding:"4px 8px", fontFamily:"inherit" }}>Out</button>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex:1, overflow:"auto", padding:"1.75rem" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.75rem" }}>
          <h1 style={{ fontSize:20, fontWeight:800, color:t.text, letterSpacing:"-0.03em", margin:0 }}>
            {nav.find(n=>n.id===tab)?.label||"Dashboard"}
          </h1>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <span style={{ background:t.surface, border:`1px solid ${t.border}`, color:t.textSub, fontSize:12, padding:"6px 13px", borderRadius:20, fontWeight:600 }}>Apr 2026</span>
            <span style={{ background:roleCol+"18", color:roleCol, fontSize:12, padding:"6px 13px", borderRadius:20, fontWeight:800, letterSpacing:"0.04em" }}>{role}</span>
          </div>
        </div>
        {renderPage()}
      </div>
    </div>
  );
}
