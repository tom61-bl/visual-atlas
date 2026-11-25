/** 颜料档案室设计契约：来源如同档案卡，清晰地供读者核对与继续学习。 */
import { ArrowUpRight, BookOpenCheck, Clock3 } from "lucide-react";

type Source = { label: string; href: string };
export default function SourcePanel({ chapter, updated, sources }: { chapter: string; updated: string; sources: Source[] }) {
  return <section className="source-panel" id="sources"><div><p className="archive-code">EDITORIAL RECORD / OPEN SOURCES</p><h2>颜色值得被认真<br /><i>也值得被继续修正。</i></h2><p>本页以公开资料和可复现的观察练习为基础，不把色彩含义说成绝对结论。</p></div><div className="source-grid"><article><BookOpenCheck size={18} /><span>本章</span><b>{chapter}</b></article><article><Clock3 size={18} /><span>最后核对</span><b>{updated}</b></article><article className="source-links"><span>阅读与核对</span>{sources.map((item) => <a key={item.href} href={item.href} target="_blank" rel="noreferrer">{item.label}<ArrowUpRight size={14} /></a>)}</article></div></section>;
}
