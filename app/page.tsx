"use client";

import { useMemo, useState } from "react";
import { Copy, Heart, Star, Sparkles, Image as ImageIcon, Check, WandSparkles, Languages, Search } from "lucide-react";

type Style = { name: string; render: (value: string) => string; group: string };
const alphabet = (chars: string) => (value: string) => {
  const from = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  return [...value].map((char) => {
    const index = from.indexOf(char);
    return index < 0 ? char : [...chars][index] ?? char;
  }).join("");
};
const styles: Style[] = [
  { name: "Gothic", group: "Classic", render: alphabet("𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷") },
  { name: "Bold serif", group: "Classic", render: alphabet("𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳") },
  { name: "Italic", group: "Classic", render: alphabet("𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧") },
  { name: "Double-struck", group: "Classic", render: alphabet("𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫") },
  { name: "Monospace", group: "Classic", render: alphabet("𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣") },
  { name: "Fullwidth", group: "Aesthetic", render: (v) => [...v].map(c => c === " " ? "　" : String.fromCharCode(c.charCodeAt(0) + 0xFEE0)).join("") },
  { name: "Spaced", group: "Aesthetic", render: (v) => [...v].join(" ") },
  { name: "Small caps feel", group: "Aesthetic", render: (v) => v.toUpperCase().replace(/A/g,"ᴀ").replace(/B/g,"ʙ").replace(/C/g,"ᴄ").replace(/D/g,"ᴅ").replace(/E/g,"ᴇ").replace(/F/g,"ғ").replace(/G/g,"ɢ").replace(/H/g,"ʜ").replace(/I/g,"ɪ").replace(/J/g,"ᴊ").replace(/K/g,"ᴋ").replace(/L/g,"ʟ").replace(/M/g,"ᴍ").replace(/N/g,"ɴ").replace(/O/g,"ᴏ").replace(/P/g,"ᴘ").replace(/Q/g,"ǫ").replace(/R/g,"ʀ").replace(/S/g,"s").replace(/T/g,"ᴛ").replace(/U/g,"ᴜ").replace(/V/g,"ᴠ").replace(/W/g,"ᴡ").replace(/X/g,"x").replace(/Y/g,"ʏ").replace(/Z/g,"ᴢ") },
  { name: "Underline", group: "Decorated", render: (v) => [...v].map(c => c === " " ? c : c + "\u0332").join("") },
  { name: "Strike through", group: "Decorated", render: (v) => [...v].map(c => c === " " ? c : c + "\u0336").join("") },
  { name: "Hearts", group: "Decorated", render: (v) => "♡ " + v + " ♡" },
  { name: "Stars", group: "Decorated", render: (v) => "✧･ﾟ: " + v + " :･ﾟ✧" },
  { name: "Flower frame", group: "Decorated", render: (v) => "❀ " + v + " ❀" },
  { name: "Royal frame", group: "Decorated", render: (v) => "꧁ " + v + " ꧂" },
  { name: "Sparkle frame", group: "Decorated", render: (v) => "✨ " + v + " ✨" },
  { name: "Arrows", group: "Decorated", render: (v) => "➳ " + v + " ➳" }
];
const symbolSets = [
  { title: "Love symbols", icon: Heart, items: ["♡", "♥", "ღ", "❥", "დ", "💕", "💗", "💖", "💘", "💝", "❣", "💞"] },
  { title: "Cool symbols", icon: Star, items: ["★", "☆", "✦", "✧", "✩", "♛", "♕", "⚡", "☯", "☮", "ツ", "シ"] },
  { title: "Aesthetic text", icon: Sparkles, items: ["꧁ ꧂", "『 』", "【 】", "୨୧", "༺ ༻", "𓆩 𓆪", "ੈ✩‧₊˚", "｡ﾟ•┈୨♡୧┈•ﾟ｡"] }
];

export default function Home() {
  const [input, setInput] = useState("Anand");
  const [active, setActive] = useState("All styles");
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState("");
  const [showTools, setShowTools] = useState(true);
  const results = useMemo(() => styles.filter(s => (active === "All styles" || s.group === active) && s.name.toLowerCase().includes(query.toLowerCase())), [active, query]);
  async function copy(value: string, id: string) {
    try { await navigator.clipboard.writeText(value); setCopied(id); window.setTimeout(() => setCopied(""), 1600); }
    catch { setCopied("error"); }
  }
  return <main className="site-shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark">✳</span><span>FancyText <b>Studio</b></span></a><nav><a href="#generator">Generator</a><a href="#creative">Creative tools</a><a href="#about">About</a></nav><button className="top-cta" onClick={() => document.getElementById("text-input")?.focus()}>Start creating <WandSparkles size={16}/></button></header>
    <section className="hero"><div className="eyebrow"><span></span> YOUR WORDS, YOUR PERSONALITY</div><h1>Make every word<br/><em>a little more you.</em></h1><p>Beautiful text styles, expressive symbols and creative details — ready to copy, paste and share anywhere.</p><div className="hero-tags"><span>✦ 100% free to start</span><span>✦ Copy in one tap</span><span>✦ Multilingual-friendly</span></div></section>
    <section className="generator panel" id="generator"><div className="section-head"><div><span className="kicker">THE TEXT GENERATOR</span><h2>Start with your words</h2></div><span className="live-pill"><i/> LIVE PREVIEW</span></div><label className="input-label" htmlFor="text-input">Your text</label><textarea id="text-input" value={input} onChange={e => setInput(e.target.value)} placeholder="Type your name, a message, or anything you like…" maxLength={500}/><div className="input-foot"><span>Works with many scripts and languages. Some decorative alphabets are Latin-only.</span><span>{input.length}/500</span></div><div className="filter-row"><div className="tabs">{["All styles","Classic","Aesthetic","Decorated"].map(t => <button key={t} className={active===t?"selected":""} onClick={()=>setActive(t)}>{t}</button>)}</div><label className="search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a style"/></label></div><div className="style-grid">{results.map((s,i)=><article className="style-card" key={s.name}><div className="style-meta"><span>{s.group}</span><button aria-label={"Copy "+s.name} onClick={()=>copy(s.render(input),s.name)}>{copied===s.name?<Check size={16}/>:<Copy size={16}/>}<span>{copied===s.name?"Copied":"Copy"}</span></button></div><div className="style-name">{s.name}</div><div className="style-output" dir="auto">{input ? s.render(input) : "Your preview appears here"}</div></article>)}</div><button className="copy-all" onClick={()=>copy(results.map(s=>s.render(input)).join("\n"),"all")}><Copy size={17}/>{copied==="all"?"Copied all styles":"Copy all visible styles"}</button></section>
    <section className="creative-section" id="creative"><div className="section-head"><div><span className="kicker">MORE WAYS TO CREATE</span><h2>A little extra expression</h2><p>Small details can make a message feel special.</p></div><button className="text-button" onClick={()=>setShowTools(!showTools)}>{showTools?"Show less":"Explore tools"} ↗</button></div>{showTools&&<div className="symbol-grid">{symbolSets.map(set=><article className="symbol-panel" key={set.title}><div className="symbol-title"><set.icon size={19}/><h3>{set.title}</h3></div><div className="symbol-list">{set.items.map(item=><button key={item} onClick={()=>copy(item,"symbol-"+item)} title="Copy symbol">{item}</button>)}</div><p>Tap a symbol to copy it</p></article>)}<article className="symbol-panel image-tool"><div className="symbol-title"><ImageIcon size={19}/><h3>Text to image</h3></div><div className="image-placeholder">Aa <Sparkles size={25}/></div><p>Turn a phrase into a visual design. Coming soon.</p></article></div>}</section>
    <section className="language-note"><Languages size={22}/><div><h3>Your language belongs here.</h3><p>Type in Malayalam, Hindi, Tamil, Kannada, Arabic and more. Decorative Latin alphabets won't alter every script, so symbol frames and spacing styles preserve your original characters.</p></div></section>
    <footer id="about"><a className="brand" href="#"><span className="brand-mark">✳</span><span>FancyText <b>Studio</b></span></a><span>Create · Copy · Share · Express</span><span>Made for messages everywhere.</span></footer>
  </main>;
}