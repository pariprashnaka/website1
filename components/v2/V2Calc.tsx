"use client";
import { useState } from "react";

const inr = (n: number) => "₹" + (isFinite(n) ? n : 0).toLocaleString("en-IN", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
const num = (s: string) => parseFloat(s) || 0;

function Field({ label, value, set, suffix }: { label: string; value: string; set: (v: string) => void; suffix?: string }) {
  return (
    <label className="v2-cx-f">
      <span>{label}</span>
      <input inputMode="decimal" value={value} onChange={(e) => set(e.target.value)} />
      {suffix && <em>{suffix}</em>}
    </label>
  );
}
function Row({ k, v, b }: { k: string; v: string; b?: boolean }) {
  return <div className={"v2-cx-r" + (b ? " b" : "")}><span>{k}</span><strong>{v}</strong></div>;
}

function Gst() {
  const [amt, setAmt] = useState("10000");
  const [rate, setRate] = useState("18");
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [inter, setInter] = useState(false);
  const a = num(amt), r = num(rate);
  const base = mode === "add" ? a : (a * 100) / (100 + r);
  const gst = mode === "add" ? (a * r) / 100 : a - base;
  return (
    <div className="v2-cx">
      <div className="v2-cx-in">
        <div className="v2-cx-seg">
          <button className={mode === "add" ? "on" : ""} onClick={() => setMode("add")}>Add GST</button>
          <button className={mode === "remove" ? "on" : ""} onClick={() => setMode("remove")}>Remove GST</button>
        </div>
        <Field label={mode === "add" ? "Price (excl. GST)" : "Price (incl. GST)"} value={amt} set={setAmt} suffix="₹" />
        <label className="v2-cx-f"><span>GST rate</span>
          <select value={rate} onChange={(e) => setRate(e.target.value)}>
            {["0", "5", "12", "18", "28"].map((x) => <option key={x} value={x}>{x}%</option>)}
          </select>
        </label>
        <label className="v2-cx-chk"><input type="checkbox" checked={inter} onChange={(e) => setInter(e.target.checked)} /> Buyer is in another state (IGST)</label>
      </div>
      <div className="v2-cx-out">
        <Row k="Base price" v={inr(base)} />
        {inter ? <Row k={`IGST ${r}%`} v={inr(gst)} /> : (<><Row k={`CGST ${r / 2}%`} v={inr(gst / 2)} /><Row k={`SGST ${r / 2}%`} v={inr(gst / 2)} /></>)}
        <Row k="Invoice total" v={inr(base + gst)} b />
      </div>
    </div>
  );
}

function Reorder() {
  const [d, setD] = useState("12");
  const [lt, setLt] = useState("7");
  const [ss, setSs] = useState("3");
  const daily = num(d), lead = num(lt), safety = num(ss) * daily;
  const rop = daily * lead + safety;
  return (
    <div className="v2-cx">
      <div className="v2-cx-in">
        <Field label="Average units sold per day" value={d} set={setD} />
        <Field label="Supplier lead time" value={lt} set={setLt} suffix="days" />
        <Field label="Safety stock cover" value={ss} set={setSs} suffix="days" />
      </div>
      <div className="v2-cx-out">
        <Row k="Demand during lead time" v={`${Math.ceil(daily * lead)} units`} />
        <Row k="Safety stock" v={`${Math.ceil(safety)} units`} />
        <Row k="Reorder when stock hits" v={`${Math.ceil(rop)} units`} b />
      </div>
    </div>
  );
}

const PF_CAP = 15000, ESI_CAP = 21000;
function Payroll() {
  const [basic, setBasic] = useState("15000");
  const [gross, setGross] = useState("20000");
  const [cap, setCap] = useState(true);
  const b = num(basic), g = num(gross);
  const pfw = cap ? Math.min(b, PF_CAP) : b;
  const pfE = Math.round(pfw * 0.12), pfR = Math.round(pfw * 0.12);
  const esiOn = g > 0 && g <= ESI_CAP;
  const esiE = esiOn ? Math.ceil(g * 0.0075) : 0, esiR = esiOn ? Math.ceil(g * 0.0325) : 0;
  return (
    <div className="v2-cx">
      <div className="v2-cx-in">
        <Field label="Monthly basic + DA" value={basic} set={setBasic} suffix="₹" />
        <Field label="Monthly gross wages" value={gross} set={setGross} suffix="₹" />
        <label className="v2-cx-chk"><input type="checkbox" checked={cap} onChange={(e) => setCap(e.target.checked)} /> Limit PF wages to ₹15,000 ceiling</label>
      </div>
      <div className="v2-cx-out">
        <Row k="PF · employee 12%" v={inr(pfE)} />
        <Row k="PF · employer 12%" v={inr(pfR)} />
        <Row k={`ESI · employee 0.75%${esiOn ? "" : " (not applicable)"}`} v={inr(esiE)} />
        <Row k={`ESI · employer 3.25%${esiOn ? "" : " (not applicable)"}`} v={inr(esiR)} />
        <Row k="Take-home (gross − employee share)" v={inr(g - pfE - esiE)} b />
        <Row k="Employer cost (gross + employer share)" v={inr(g + pfR + esiR)} />
      </div>
    </div>
  );
}

export default function V2Calc({ slug }: { slug: string }) {
  if (slug === "gst-invoice-calculator") return <Gst />;
  if (slug === "reorder-point-calculator") return <Reorder />;
  return <Payroll />;
}
