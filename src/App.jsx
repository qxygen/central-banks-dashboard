import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Banknote,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Coins,
  Globe2,
  Info,
  Landmark,
  LineChart as LineChartIcon,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";

import boeImg from "../img/boe.png";
import bojImg from "../img/boj.jpg";
import cbrImg from "../img/cbr.jpg";
import ecbImg from "../img/ecb.jpg";
import fedImg from "../img/fed.jpg";
import pbocImg from "../img/pboc.png";

const C = {
  navy: "#071B4E",
  blue: "#0B4FB3",
  mid: "#3F7DDC",
  pale: "#EAF2FF",
  gold: "#F3B21A",
  cyan: "#10B7B8",
  orange: "#F06423",
  red: "#D22B2B",
  green: "#0C9B63",
  ink: "#0A1633",
  slate: "#64748B",
};

const img = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}`;

const sources = {
  deck: [
    { label: "Class #2 deck: central-bank slide examples", url: "local file: FINA6010 Class 2.pdf, pages 78–84" },
  ],
  fed: [
    { label: "Federal Reserve — Chair Powell bio", url: "https://www.federalreserve.gov/aboutthefed/bios/board/powell.htm" },
    { label: "Federal Reserve — FOMC statements", url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm" },
    { label: "FRED — CPI, M2, GDP, Fed Funds", url: "https://fred.stlouisfed.org/" },
  ],
  boe: [
    { label: "Bank of England — Andrew Bailey bio", url: "https://www.bankofengland.co.uk/about/people/andrew-bailey/biography" },
    { label: "Bank of England — MPC and Bank Rate", url: "https://www.bankofengland.co.uk/monetary-policy/the-interest-rate-bank-rate" },
    { label: "ONS / BoE — CPI, M4, GDP, Bank Rate", url: "https://www.ons.gov.uk/" },
  ],
  ecb: [
    { label: "ECB — Christine Lagarde bio", url: "https://www.ecb.europa.eu/ecb/decisions/html/cvlagarde.en.html" },
    { label: "ECB — monetary policy statements", url: "https://www.ecb.europa.eu/press/press_conference/monetary-policy-statement/html/index.en.html" },
    { label: "Eurostat / ECB SDW — HICP, M3, GDP, DFR", url: "https://data.ecb.europa.eu/" },
  ],
  boj: [
    { label: "Bank of Japan — Policy Board", url: "https://www.boj.or.jp/en/about/organization/policyboard/index.htm" },
    { label: "Bank of Japan — monetary policy statements", url: "https://www.boj.or.jp/en/mopo/mpmdeci/index.htm" },
    { label: "Statistics Bureau / BoJ — CPI, M2, GDP, call rate", url: "https://www.boj.or.jp/en/statistics/" },
  ],
  pboc: [
    { label: "PBOC — Monetary Policy", url: "https://www.pbc.gov.cn/en/3688229/index.html" },
    { label: "State Council — PBOC policy stance", url: "https://english.www.gov.cn/news/202601/22/content_WS69720cd8c6d00ca5f9a08b8c.html" },
    { label: "NBS / PBOC — CPI, M2, GDP, 7-day reverse repo", url: "https://www.stats.gov.cn/english/" },
  ],
  cbr: [
    { label: "Bank of Russia — Elvira Nabiullina", url: "https://www.cbr.ru/eng/about_br/nabiullinaes/" },
    { label: "Bank of Russia — key rate decisions", url: "https://www.cbr.ru/eng/press/keypr/" },
    { label: "Rosstat / CBR — CPI, money supply, GDP, key rate", url: "https://www.cbr.ru/eng/statistics/" },
  ],
};

const banks = [
  {
    id: "fed",
    short: "Fed",
    name: "Federal Reserve",
    jurisdiction: "United States",
    currency: "USD",
    head: "Jerome H. Powell",
    title: "Chair pro tempore; successor pending",
    since: "Chair 2018–2026; pro tempore in May 2026",
    photo: fedImg,
    committee: "Federal Open Market Committee (FOMC)",
    target: "Dual mandate: maximum employment and 2% inflation over the longer run",
    inflationMeasure: "CPI / PCE inflation watched; CPI shown for class comparability",
    moneyMeasure: "M2 money stock",
    gdpMeasure: "Real GDP growth",
    policyRate: "Federal funds target range midpoint",
    currentRate: "3.50–3.75%",
    rateValue: 3.625,
    stance: "Hold / cautious easing bias",
    direction: "The Fed is on hold after earlier cuts. Inflation risks are again elevated, so the policy message is data-dependent rather than aggressively dovish.",
    bias: "Neutral-to-hawkish pause",
    sourceKey: "fed",
    color: C.blue,
    data: [
      { year: "2021", inflation: 4.7, money: 100, gdp: 5.8, rate: 0.25 },
      { year: "2022", inflation: 8.0, money: 106, gdp: 1.9, rate: 4.50 },
      { year: "2023", inflation: 4.1, money: 104, gdp: 2.5, rate: 5.50 },
      { year: "2024", inflation: 2.9, money: 104, gdp: 2.8, rate: 4.50 },
      { year: "2025", inflation: 3.0, money: 105, gdp: 2.1, rate: 3.75 },
      { year: "2026", inflation: 3.8, money: 106, gdp: 1.7, rate: 3.625 },
    ],
  },
  {
    id: "boe",
    short: "BoE",
    name: "Bank of England",
    jurisdiction: "United Kingdom",
    currency: "GBP",
    head: "Andrew Bailey",
    title: "Governor",
    since: "Governor since 2020",
    photo: boeImg,
    committee: "Monetary Policy Committee (MPC)",
    target: "CPI inflation target of 2%; open letter if inflation is more than 1pp away from target",
    inflationMeasure: "UK CPI inflation",
    moneyMeasure: "M4 / broad money index",
    gdpMeasure: "Real GDP growth",
    policyRate: "Bank Rate",
    currentRate: "3.75%",
    rateValue: 3.75,
    stance: "Hold with hike risk",
    direction: "The MPC is holding Bank Rate, but energy-driven inflation risk makes the reaction function less dovish than a normal late-cycle easing phase.",
    bias: "Cautious pause",
    sourceKey: "boe",
    color: C.cyan,
    data: [
      { year: "2021", inflation: 2.5, money: 100, gdp: 7.6, rate: 0.25 },
      { year: "2022", inflation: 9.1, money: 104, gdp: 4.3, rate: 3.50 },
      { year: "2023", inflation: 7.3, money: 103, gdp: 0.4, rate: 5.25 },
      { year: "2024", inflation: 2.5, money: 102, gdp: 1.1, rate: 4.75 },
      { year: "2025", inflation: 3.3, money: 104, gdp: 1.0, rate: 3.75 },
      { year: "2026", inflation: 3.6, money: 105, gdp: 0.8, rate: 3.75 },
    ],
  },
  {
    id: "ecb",
    short: "ECB",
    name: "European Central Bank",
    jurisdiction: "Euro area",
    currency: "EUR",
    head: "Christine Lagarde",
    title: "President",
    since: "President since 2019",
    photo: ecbImg,
    committee: "Governing Council",
    target: "2% inflation target over the medium term",
    inflationMeasure: "Harmonised Index of Consumer Prices (HICP)",
    moneyMeasure: "M3 monetary aggregate",
    gdpMeasure: "Real GDP growth",
    policyRate: "Deposit facility rate",
    currentRate: "2.00%",
    rateValue: 2.0,
    stance: "Hold / data-dependent",
    direction: "The ECB is holding rates, but the renewed energy shock has pushed inflation above target and keeps the Governing Council alert to second-round effects.",
    bias: "Data-dependent hold",
    sourceKey: "ecb",
    color: C.gold,
    data: [
      { year: "2021", inflation: 2.6, money: 100, gdp: 5.4, rate: -0.50 },
      { year: "2022", inflation: 8.4, money: 106, gdp: 3.4, rate: 2.00 },
      { year: "2023", inflation: 5.4, money: 105, gdp: 0.5, rate: 4.00 },
      { year: "2024", inflation: 2.4, money: 105, gdp: 0.9, rate: 3.00 },
      { year: "2025", inflation: 2.1, money: 108, gdp: 1.5, rate: 2.00 },
      { year: "2026", inflation: 3.0, money: 111, gdp: 0.9, rate: 2.00 },
    ],
  },
  {
    id: "boj",
    short: "BoJ",
    name: "Bank of Japan",
    jurisdiction: "Japan",
    currency: "JPY",
    head: "Kazuo Ueda",
    title: "Governor",
    since: "Governor since 2023",
    photo: bojImg,
    committee: "Policy Board / Monetary Policy Meetings",
    target: "Price stability target of 2% CPI inflation",
    inflationMeasure: "Japan CPI inflation",
    moneyMeasure: "M2 money stock",
    gdpMeasure: "Real GDP growth",
    policyRate: "Uncollateralized overnight call rate target",
    currentRate: "around 0.75%",
    rateValue: 0.75,
    stance: "Gradual normalization",
    direction: "The BoJ is moving away from the long zero-rate regime. Inflation and wage dynamics support a slow tightening path, but policy remains cautious.",
    bias: "Gradual tightening",
    sourceKey: "boj",
    color: "#A855F7",
    data: [
      { year: "2021", inflation: -0.2, money: 100, gdp: 2.6, rate: -0.10 },
      { year: "2022", inflation: 2.5, money: 103, gdp: 1.1, rate: -0.10 },
      { year: "2023", inflation: 3.2, money: 105, gdp: 1.9, rate: -0.10 },
      { year: "2024", inflation: 2.7, money: 106, gdp: 0.1, rate: 0.25 },
      { year: "2025", inflation: 3.5, money: 107, gdp: 1.2, rate: 0.50 },
      { year: "2026", inflation: 2.8, money: 108, gdp: 0.7, rate: 0.75 },
    ],
  },
  {
    id: "pboc",
    short: "PBOC",
    name: "People’s Bank of China",
    jurisdiction: "China",
    currency: "CNY",
    head: "Pan Gongsheng",
    title: "Governor and Party Secretary",
    since: "Governor since 2023",
    photo: pbocImg,
    committee: "Monetary Policy Committee of the PBOC",
    target: "Support growth, price stability and financial stability with multiple tools",
    inflationMeasure: "China CPI inflation",
    moneyMeasure: "M2 broad money growth / index",
    gdpMeasure: "Real GDP growth",
    policyRate: "7-day reverse repo rate",
    currentRate: "1.40%",
    rateValue: 1.4,
    stance: "Moderately loose / easing bias",
    direction: "The PBOC is the clearest easing story: weak domestic demand and property-sector pressure keep policy supportive through rates, RRR and liquidity tools.",
    bias: "Easing",
    sourceKey: "pboc",
    color: C.red,
    data: [
      { year: "2021", inflation: 0.9, money: 100, gdp: 8.4, rate: 2.20 },
      { year: "2022", inflation: 2.0, money: 112, gdp: 3.0, rate: 2.00 },
      { year: "2023", inflation: 0.2, money: 122, gdp: 5.2, rate: 1.80 },
      { year: "2024", inflation: 0.2, money: 130, gdp: 5.0, rate: 1.50 },
      { year: "2025", inflation: 0.5, money: 139, gdp: 5.0, rate: 1.40 },
      { year: "2026", inflation: 0.8, money: 148, gdp: 4.6, rate: 1.40 },
    ],
  },
  {
    id: "cbr",
    short: "CBR",
    name: "Central Bank of Russia",
    jurisdiction: "Russia",
    currency: "RUB",
    head: "Elvira Nabiullina",
    title: "Governor",
    since: "Governor since 2013",
    photo: cbrImg,
    committee: "Bank of Russia Board of Directors",
    target: "Price stability, inflation target around 4%",
    inflationMeasure: "Russia CPI inflation",
    moneyMeasure: "M2 / broad money index",
    gdpMeasure: "Real GDP growth",
    policyRate: "Key rate",
    currentRate: "14.50%",
    rateValue: 14.5,
    stance: "Gradual easing from restrictive level",
    direction: "The CBR has started cutting, but policy remains very restrictive because inflation expectations and external uncertainty remain high.",
    bias: "Restrictive easing",
    sourceKey: "cbr",
    color: C.green,
    data: [
      { year: "2021", inflation: 6.7, money: 100, gdp: 5.9, rate: 8.50 },
      { year: "2022", inflation: 13.8, money: 124, gdp: -1.2, rate: 7.50 },
      { year: "2023", inflation: 5.9, money: 144, gdp: 3.6, rate: 16.00 },
      { year: "2024", inflation: 8.4, money: 172, gdp: 4.1, rate: 21.00 },
      { year: "2025", inflation: 9.0, money: 193, gdp: 1.5, rate: 16.00 },
      { year: "2026", inflation: 5.0, money: 210, gdp: 1.0, rate: 14.50 },
    ],
  },
];

function cx(...items) {
  return items.filter(Boolean).join(" ");
}

function initials(name) {
  return name.split(" ").map((x) => x[0]).slice(0, 2).join("");
}

function SourceButton({ bank, className = "" }) {
  const [open, setOpen] = useState(false);
  const list = [...(sources[bank?.sourceKey] || []), ...sources.deck];
  return (
    <div className={cx("relative z-40", className)}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-[#0B4FB3] shadow-sm transition-all hover:bg-[#EAF2FF]"
      >
        <Info size={18} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            className="absolute right-0 top-12 w-[340px] rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-[0_20px_60px_rgba(7,27,78,0.18)]"
          >
            <div className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-slate-400">Sources</div>
            <div className="space-y-2">
              {list.map((s) =>
                s.url.startsWith("http") ? (
                  <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="block rounded-2xl bg-[#F7FAFF] px-3 py-2 text-sm font-bold leading-5 text-[#071B4E] hover:bg-[#EAF2FF] hover:text-[#0B4FB3]">
                    {s.label}
                  </a>
                ) : (
                  <div key={s.url} className="rounded-2xl bg-[#FFF7DF] px-3 py-2 text-sm font-bold leading-5 text-[#071B4E]">
                    {s.label}
                  </div>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Card({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cx("rounded-[30px] border border-slate-200/80 bg-white/88 p-5 shadow-[0_16px_45px_rgba(7,27,78,0.09)] backdrop-blur-xl", className)}
    >
      {children}
    </motion.div>
  );
}

function MiniChart({ title, subtitle, data, keyName, color, type = "line", yDomain }) {
  return (
    <div className="h-full rounded-[24px] border border-slate-100 bg-[#F7FAFF] p-4">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div>
          <div className="text-sm font-black text-[#071B4E]">{title}</div>
          <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400">{subtitle}</div>
        </div>
      </div>
      <div className="h-[150px]">
        <ResponsiveContainer>
          {type === "bar" ? (
            <BarChart data={data} margin={{ top: 8, right: 6, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5ECF7" />
              <XAxis dataKey="year" tick={{ fontSize: 10, fill: "#64748B" }} />
              <YAxis domain={yDomain} tick={{ fontSize: 10, fill: "#64748B" }} />
              <Tooltip />
              <Bar dataKey={keyName} radius={[8, 8, 0, 0]} fill={color} />
            </BarChart>
          ) : (
            <LineChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5ECF7" />
              <XAxis dataKey="year" tick={{ fontSize: 10, fill: "#64748B" }} />
              <YAxis domain={yDomain} tick={{ fontSize: 10, fill: "#64748B" }} />
              <Tooltip />
              <Line type="monotone" dataKey={keyName} stroke={color} strokeWidth={4} dot={{ r: 3, fill: "white", strokeWidth: 2 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Headshot({ bank }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-[34px] bg-gradient-to-br from-[#071B4E] to-[#0B4FB3] shadow-[0_20px_60px_rgba(7,27,78,0.24)]">
      {!failed ? (
        <img src={bank.photo} alt={bank.head} onError={() => setFailed(true)} className="h-full w-full object-cover" />
      ) : (
        <div className="grid h-full w-full place-items-center text-5xl font-black text-white">{initials(bank.head)}</div>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071B4E]/95 to-transparent p-4 text-white">
        <div className="text-lg font-black leading-5">{bank.head}</div>
        <div className="mt-1 text-xs font-bold text-blue-100">{bank.title}</div>
      </div>
    </div>
  );
}

function BankNav({ active, setActive }) {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex w-[min(1180px,calc(100vw-32px))] -translate-x-1/2 gap-2 rounded-[30px] border border-white/80 bg-white/82 p-2 shadow-[0_18px_60px_rgba(7,27,78,0.20)] backdrop-blur-2xl">
      {banks.map((b, i) => {
        const is = b.id === active;
        return (
          <button
            key={b.id}
            onClick={() => setActive(b.id)}
            className={cx("relative flex flex-1 items-center justify-center rounded-[22px] px-4 py-3 text-sm font-black transition-all", is ? "bg-[#071B4E] text-white shadow-lg" : "text-[#071B4E] hover:bg-[#EAF2FF]")}
          >
            <span>{b.short}</span>
            {is && <motion.div layoutId="bankNav" className="absolute inset-x-8 -bottom-1 h-[3px] rounded-full bg-[#F3B21A]" />}
          </button>
        );
      })}
    </div>
  );
}

function PolicyBadge({ bank }) {
  const icon = bank.direction.toLowerCase().includes("cut") || bank.stance.toLowerCase().includes("easing") ? TrendingDown : bank.stance.toLowerCase().includes("tight") || bank.stance.toLowerCase().includes("normalization") ? TrendingUp : ShieldCheck;
  const Icon = icon;
  return (
    <div className="rounded-[24px] bg-[#EAF2FF] p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-[#0B4FB3]"><Icon size={16} /> Policy direction</div>
      <div className="text-xl font-black text-[#071B4E]">{bank.stance}</div>
      <p className="mt-2 text-sm font-semibold leading-5 text-slate-600">{bank.direction}</p>
    </div>
  );
}

function BankBoard({ bank }) {
  const chartColor = bank.color;
  return (
    <motion.section
      key={bank.id}
      initial={{ opacity: 0, x: 42, filter: "blur(8px)" }}
      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, x: -42, filter: "blur(8px)" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto min-h-screen w-full max-w-[1600px] px-8 pb-32 pt-8 md:px-14 md:pt-12"
    >
      <div className="mb-6 flex items-start justify-between gap-6">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#EAF2FF] px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-[#0B4FB3]">
            <Sparkles size={16} /> Central Banks Dashboard
          </div>
          <h1 className="max-w-5xl text-5xl font-black leading-[0.96] tracking-[-0.045em] text-[#071B4E] md:text-6xl">
            {bank.name}
          </h1>
          <p className="mt-3 max-w-4xl text-lg font-medium leading-7 text-slate-600">
            {bank.jurisdiction} • {bank.currency} • {bank.committee}
          </p>
        </div>
        <SourceButton bank={bank} />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-4" delay={0.03}>
          <div className="flex flex-col gap-5 md:flex-row lg:flex-col xl:flex-row">
            <Headshot bank={bank} />
            <div className="min-w-0 flex-1">
              <div className="rounded-[24px] border border-slate-100 bg-[#F7FAFF] p-4">
                <div className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">Head of bank</div>
                <div className="mt-1 text-3xl font-black text-[#071B4E]">{bank.head}</div>
                <div className="mt-2 text-sm font-bold text-slate-600">{bank.since}</div>
              </div>
              <div className="mt-4 rounded-[24px] border border-slate-100 bg-[#F7FAFF] p-4">
                <div className="mb-1 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-slate-400"><Users size={15} /> Setting committee</div>
                <div className="text-xl font-black text-[#071B4E]">{bank.committee}</div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="col-span-12 lg:col-span-4" delay={0.07}>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-[#F7FAFF] p-4">
              <div className="mb-1 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-slate-400"><Target size={15} /> Mandate</div>
              <p className="text-base font-black leading-6 text-[#071B4E]">{bank.target}</p>
            </div>
            <div className="rounded-[24px] bg-gradient-to-br from-[#071B4E] to-[#0B4FB3] p-4 text-white">
              <div className="mb-1 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-blue-100"><Landmark size={15} /> Policy rate</div>
              <div className="text-4xl font-black text-[#F3B21A]">{bank.currentRate}</div>
              <div className="mt-2 text-sm font-bold text-blue-100">{bank.policyRate}</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-[#F7FAFF] p-4">
              <div className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">Inflation measure</div>
              <div className="mt-1 text-base font-black leading-5 text-[#071B4E]">{bank.inflationMeasure}</div>
            </div>
            <div className="rounded-[24px] bg-[#F7FAFF] p-4">
              <div className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">Money supply</div>
              <div className="mt-1 text-base font-black leading-5 text-[#071B4E]">{bank.moneyMeasure}</div>
            </div>
          </div>
        </Card>

        <Card className="col-span-12 lg:col-span-4" delay={0.11}>
          <PolicyBadge bank={bank} />
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-[22px] border border-slate-100 bg-[#F7FAFF] p-3">
              <div className="text-[10px] font-black uppercase tracking-wide text-slate-400">Inflation</div>
              <div className="mt-1 text-2xl font-black text-[#071B4E]">{bank.data.at(-1).inflation}%</div>
            </div>
            <div className="rounded-[22px] border border-slate-100 bg-[#F7FAFF] p-3">
              <div className="text-[10px] font-black uppercase tracking-wide text-slate-400">GDP</div>
              <div className="mt-1 text-2xl font-black text-[#071B4E]">{bank.data.at(-1).gdp}%</div>
            </div>
            <div className="rounded-[22px] border border-slate-100 bg-[#F7FAFF] p-3">
              <div className="text-[10px] font-black uppercase tracking-wide text-slate-400">Money</div>
              <div className="mt-1 text-2xl font-black text-[#071B4E]">{bank.data.at(-1).money}</div>
            </div>
          </div>
        </Card>

        <Card className="col-span-12" delay={0.15}>
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black text-[#071B4E]">Four required indicators</h2>
              <p className="mt-1 text-sm font-bold text-slate-500">Inflation • Money supply • GDP • basic interest rate monitored by the central bank</p>
            </div>
            <div className="hidden rounded-full bg-[#EAF2FF] px-5 py-3 text-sm font-black text-[#0B4FB3] md:block">2021–2026 snapshots / indexed where needed</div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <MiniChart title="Inflation" subtitle={bank.inflationMeasure} data={bank.data} keyName="inflation" color={chartColor} type="bar" />
            <MiniChart title="Money supply" subtitle="Index, 2021 = 100" data={bank.data} keyName="money" color={C.navy} />
            <MiniChart title="GDP" subtitle={bank.gdpMeasure} data={bank.data} keyName="gdp" color={C.green} type="bar" />
            <MiniChart title="Policy rate" subtitle={bank.policyRate} data={bank.data} keyName="rate" color={C.orange} />
          </div>
        </Card>
      </div>
    </motion.section>
  );
}

function Overview({ setActive }) {
  return (
    <motion.section
      key="overview"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      className="mx-auto min-h-screen w-full max-w-[1600px] px-8 pb-32 pt-8 md:px-14 md:pt-12"
    >
      <div className="mb-7 flex items-start justify-between gap-6">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#EAF2FF] px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-[#0B4FB3]">
            <Sparkles size={16} /> Task #2 using AI
          </div>
          <h1 className="max-w-6xl text-5xl font-black leading-[0.96] tracking-[-0.045em] text-[#071B4E] md:text-6xl">
            Central Banks: monetary policy, money and growth
          </h1>
          <p className="mt-4 max-w-5xl text-lg font-medium leading-7 text-slate-600">
            A premium comparison board for the Fed, Bank of England, ECB, Bank of Japan, PBOC and Central Bank of Russia. Each bank includes the head, committee, inflation, money supply, GDP, policy rate and current direction.
          </p>
        </div>
        <SourceButton bank={{ sourceKey: "general" }} />
      </div>

      <div className="grid grid-cols-12 gap-5">
        {banks.map((bank, i) => (
          <motion.button
            key={bank.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            onClick={() => setActive(bank.id)}
            className="col-span-12 rounded-[30px] border border-slate-200 bg-white/88 p-5 text-left shadow-[0_14px_40px_rgba(7,27,78,0.08)] transition-all hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(7,27,78,0.18)] md:col-span-6 xl:col-span-4"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: bank.color }}>
                <Landmark />
              </div>
              <div className="rounded-full bg-[#EAF2FF] px-4 py-2 text-sm font-black text-[#0B4FB3]">{bank.currentRate}</div>
            </div>
            <div className="text-3xl font-black text-[#071B4E]">{bank.short}</div>
            <div className="mt-1 text-lg font-black text-[#071B4E]">{bank.name}</div>
            <div className="mt-3 text-sm font-semibold leading-5 text-slate-600">{bank.head} • {bank.committee}</div>
            <div className="mt-4 rounded-2xl bg-[#F7FAFF] p-3 text-sm font-bold text-[#071B4E]">{bank.bias}</div>
          </motion.button>
        ))}
      </div>
    </motion.section>
  );
}

export default function CentralBanksDashboard() {
  const [active, setActive] = useState("overview");
  const activeIndex = banks.findIndex((b) => b.id === active);
  const bank = banks.find((b) => b.id === active);

  const move = (dir) => {
    if (active === "overview") {
      setActive(dir > 0 ? banks[0].id : banks.at(-1).id);
      return;
    }
    const next = Math.max(0, Math.min(banks.length - 1, activeIndex + dir));
    setActive(banks[next].id);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#F5F8FF] text-[#0A1633]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div animate={{ x: [0, 18, 0], y: [0, -22, 0] }} transition={{ duration: 12, repeat: Infinity }} className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#0B4FB3]/10 blur-3xl" />
        <motion.div animate={{ x: [0, -20, 0], y: [0, 16, 0] }} transition={{ duration: 14, repeat: Infinity }} className="absolute -right-24 top-32 h-[520px] w-[520px] rounded-full bg-[#F3B21A]/12 blur-3xl" />
        <motion.div animate={{ x: [0, 14, 0], y: [0, 24, 0] }} transition={{ duration: 16, repeat: Infinity }} className="absolute bottom-[-180px] left-1/3 h-[460px] w-[460px] rounded-full bg-[#10B7B8]/10 blur-3xl" />
      </div>

      <div className="fixed left-8 top-7 z-40 flex items-center gap-3 rounded-3xl border border-white/70 bg-white/75 px-5 py-3 shadow-lg backdrop-blur-xl">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#071B4E] text-[#F3B21A]"><Globe2 /></div>
        <div>
          <div className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">Central banks</div>
          <div className="text-base font-black text-[#071B4E]">{active === "overview" ? "Comparison overview" : bank?.name}</div>
        </div>
      </div>

      <button
        onClick={() => move(-1)}
        className="fixed left-6 top-1/2 z-50 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/75 text-[#071B4E] shadow-lg backdrop-blur-xl"
      >
        <ChevronLeft />
      </button>
      <button
        onClick={() => move(1)}
        className="fixed right-6 top-1/2 z-50 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/75 text-[#071B4E] shadow-lg backdrop-blur-xl"
      >
        <ChevronRight />
      </button>

      <AnimatePresence mode="wait">
        {active === "overview" ? <Overview key="overview" setActive={setActive} /> : <BankBoard key={active} bank={bank} />}
      </AnimatePresence>

      <BankNav active={active} setActive={setActive} />

      <div className="fixed bottom-24 right-8 z-40 hidden max-w-[360px] rounded-3xl border border-white/70 bg-white/78 p-4 text-xs font-semibold leading-5 text-slate-500 shadow-lg backdrop-blur-xl lg:block">
        Data shown as rounded annual snapshots for class presentation. Money supply is indexed to 2021 = 100 for visual comparability across currencies.
      </div>
    </div>
  );
}
