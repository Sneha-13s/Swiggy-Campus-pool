import { ArrowRight, Clock3, IndianRupee, MapPin, PackageCheck, Users, TriangleAlert } from 'lucide-react'
import { type Assumptions, type Order, businessCosts, dropCost, location, meals, slots, logistics, poolState, money, simulatedRiderDelay, simulatedRiderDelayMinutes, statuses } from './demo'
import { pane, primary, secondary, Tag, Progress } from './ui'

export const dashTabs = ['Smart Pooling', 'Freshness & Logistics', 'Business Impact']
type Props = {
  tab: number; setTab: (value: number) => void; underfilled: boolean; a: Assumptions; order: Order | null;
  change: (key: keyof Assumptions, value: number) => void; activity: string; delay: number;
  setDelay: (value: number) => void; fixed: boolean; fix: () => void;
}
export function Dashboard({ tab, setTab, underfilled, a, order, change, activity, delay, setDelay, fixed, fix }: Props) {
  return <section className="space-y-4">
    <div className={`${pane} px-5 py-4 sm:px-6`}>
      <h1 className="text-3xl font-extrabold tracking-[-.045em]">Operations Dashboard</h1>
      <p className="mt-2 text-sm text-muted sm:text-base">See active drops, check kitchen timing, and compare delivery costs.</p>
    </div>
    <nav aria-label="Operations views" className={`${pane} flex flex-wrap gap-1 p-1`}>
      {dashTabs.map((label, i) => <button key={label} aria-current={i === tab ? 'page' : undefined} onClick={() => setTab(i)} className={`min-h-11 rounded-xl px-4 text-left text-sm font-bold ${i === tab ? 'bg-[#ffeddf] text-rust' : 'text-muted hover:bg-paper'}`}>{label}</button>)}
    </nav>
    {tab === 0 && <Pooling a={a} underfilled={underfilled} order={order} activity={activity} />}
    {tab === 1 && <Freshness a={a} change={change} delay={delay} setDelay={setDelay} fixed={fixed} fix={fix} />}
    {tab === 2 && <Business a={a} change={change} />}
  </section>
}
function Pooling({ a, underfilled, order, activity }: Pick<Props, 'a' | 'underfilled' | 'order' | 'activity'>) {
  const pools = slots.flatMap((slot, s) => meals.map((meal, m) => ({ slot, meal, s, m, ...poolState(m, s, underfilled, order, a) })))
  const active = pools.reduce((total, p) => total + p.count, 0) + Number(!!order?.solo && order.status < 4)
  const ready = pools.filter(p => p.confirmed)
  const average = ready.length ? money(dropCost(a) * ready.length / ready.reduce((sum, p) => sum + p.count, 0)) : '—'
  const metrics = [
    { name: 'Active Student Orders', value: active, icon: Users },
    { name: 'Confirmed Campus Drops', value: ready.length, icon: PackageCheck },
    { name: 'Upcoming Delivery Slots', value: slots.filter((_, i) => pools.some(p => p.s === i && !p.closed)).length, icon: Clock3 },
    { name: 'Est. Fulfilment Cost / Order', value: average, icon: IndianRupee },
  ]
  const shown = [...pools].sort((x, y) => Number(order?.meal === y.m && order.slot === y.s) - Number(order?.meal === x.m && order.slot === x.s))
  return <>
    <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-4">{metrics.map(({ name, value, icon: Icon }) => <article key={name} className={`${pane} grid content-start gap-2 p-4`}><span className="grid size-9 place-items-center rounded-lg bg-paper text-rust"><Icon size={18}/></span><h2 className="text-sm font-semibold text-muted">{name}</h2><strong className="text-3xl tracking-tight">{value}</strong></article>)}</div>
    <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-bold tracking-tight">Active Drops</h2><p className="mt-1 text-sm text-muted">One restaurant per drop</p></div><div role="status" className="flex items-center gap-2 text-sm text-muted"><span className="size-2 shrink-0 rounded-full bg-[#1ba672]"/>{activity}</div></div>
    {order && <div className={`${pane} flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm`}><div><strong>Student order</strong><span className="text-muted"> · {meals[order.meal].name} · {order.solo ? 'Regular delivery' : `${slots[order.slot].label} Drop`}</span></div><Tag tone={order.status === 4 ? 'green' : 'neutral'}>{!order.paid ? 'Pending payment' : order.solo && order.status === 0 ? 'Order Confirmed' : statuses[order.status]}</Tag></div>}
    <div className="grid gap-3 lg:grid-cols-3">{shown.map(p => <article key={`${p.s}-${p.m}`} className={`${pane} space-y-2 p-4`}>
      <Tag tone={p.confirmed ? 'green' : 'amber'}>{p.label}</Tag>
      <h3 className="text-lg font-bold">{p.meal.kitchen}</h3>
      <p className="flex items-center gap-2 text-sm text-muted"><MapPin size={16} className="shrink-0"/>{location}</p>
      <p className="text-sm font-semibold">{p.slot.label} Drop · Est. {p.slot.window}<br/>Cutoff {p.slot.cutoff}{p.closed ? ' (reached)' : ''}</p>
      <p className="text-sm">{p.count} joined · min {a.minimum}</p><Progress value={p.count} min={a.minimum} risk={!p.confirmed}/>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted"><span>Kitchen: {p.count}/{a.kitchenCap}</span><span>Rider: {p.count}/{a.riderCap}</span><strong className="text-ink">{money(dropCost(a) / p.count)} est. per order</strong></div>
      <details className="rounded-xl bg-paper px-3"><summary className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-sm">Same restaurant &amp; same drop slot <span className="ml-auto text-lg" aria-hidden="true">+</span></summary>
        <ul className="space-y-1 pb-3 text-sm text-muted">{['Same pickup point', p.count < a.minimum ? `${a.minimum - p.count} more needed${p.closed ? ' when cutoff was reached' : ' to confirm'}` : 'Minimum orders met', p.capacity ? 'Fits the kitchen and rider limits' : 'Over the kitchen or rider limit', p.holding ? 'Food wait is within the demo limit' : 'Food wait is over the demo limit'].map(t => <li key={t}>{t}</li>)}</ul>
      </details>
    </article>)}</div>
  </>
}
const otherDelays = [{ id: 0, label: 'No delay' }, { id: 1, label: 'Kitchen A +10 min' }, { id: 3, label: 'Kitchen C 20 min early' }]
function Slider({ label, value, min, max, onChange, unit = '' }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void; unit?: string }) {
  return <label className="block min-w-0"><span className="flex items-baseline justify-between gap-2 text-sm font-semibold"><span>{label}</span><strong className="shrink-0 text-rust">{unit === '₹' ? money(value) : `${value}${unit}`}</strong></span><input className="block h-11 w-full accent-[#bc4c07]" type="range" min={min} max={max} value={value} onChange={e => onChange(+e.target.value)} /><span className="flex justify-between text-xs text-muted"><span>{min}</span><span>{max}</span></span></label>
}
function Freshness({ a, change, delay, setDelay, fixed, fix }: Pick<Props, 'a' | 'change' | 'delay' | 'setDelay' | 'fixed' | 'fix'>) {
  const conventional = logistics(a, delay, false), synchronized = logistics(a, delay, true, fixed)
  const rows = [...conventional, ...synchronized]
  const start = Math.floor(Math.min(0, ...rows.map(k => k.start)) / 10) * 10
  const end = Math.ceil(Math.max(a.deadline, ...rows.map(k => k.arrival)) / 10) * 10
  const tick = (n: number) => `${n > 0 ? '+' : ''}${n}m`
  const at = (n: number) => `${(n - start) / (end - start) * 100}%`
  const risk = synchronized.some(k => k.risk)
  const alternatives = ['Give each kitchen its own rider so meals can leave when ready.', 'Send the other meals first and give Kitchen A its own rider.', 'Use separate riders so the ready meals don’t wait for the delayed rider.', 'Give Kitchen C its own rider so its early meals can leave when ready.']
  return <>
    <div className={`${pane} space-y-3 p-4`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h2 className="text-2xl font-bold tracking-tight">Freshness &amp; Logistics</h2><p className="mt-1 text-sm text-muted">Compare how different prep times affect pickups from three kitchens.</p></div>
        <button className={primary} aria-pressed={delay === simulatedRiderDelay && !fixed} onClick={() => setDelay(simulatedRiderDelay)}><TriangleAlert size={16}/> Simulate Delay / Freshness Risk</button>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_2fr]">
        <div><Slider label="Holding-time limit" min={15} max={30} value={a.holding} unit=" min" onChange={v => change('holding', v)}/></div>
        <div><p className="mb-2 text-sm font-semibold" aria-live="polite">{delay === simulatedRiderDelay ? fixed ? 'Rider delay: split delivery applied' : `Rider delayed by ${simulatedRiderDelayMinutes} min` : 'Other timing adjustments'}</p><div className="flex flex-wrap gap-2">{otherDelays.map(({ id, label }) => <button key={id} aria-pressed={delay === id} onClick={() => setDelay(id)} className={`${secondary} ${delay === id ? 'border-[#d77d44] bg-[#fff1e6] text-rust' : ''}`}>{label}</button>)}</div></div>
      </div>
    </div>
    <div className="flex flex-wrap gap-3" aria-label="Timeline legend">{[['Cooking', 'bg-brand'], ['Holding before pickup', 'bg-[#efd3a3]'], ['With rider', 'bg-ink'], ['Holding over limit', 'bg-[#e23744]']].map(([text, bg]) => <span key={text} className="flex items-center gap-2 text-sm text-muted"><span className={`size-3 rounded-sm ${bg}`}/>{text}</span>)}</div>
    <div className="grid gap-3 lg:grid-cols-2">{[conventional, synchronized].map((timeline, j) => <article key={j} className={`${pane} p-4`}>
      <h3 className="text-lg font-bold">{j ? fixed ? 'Separate riders' : 'Cook closer to pickup' : 'Start cooking together'}</h3>
      <p className="mt-1 text-sm text-muted">{j ? fixed ? 'Meals leave as they’re ready.' : 'Pickup order: A → B → C.' : 'No planned gaps between kitchen starts.'} · Deadline {tick(a.deadline)}</p>
      <div aria-label="Shared time scale in minutes" className="mt-2 flex justify-between border-b border-line pb-1 text-xs tabular-nums text-muted">{[0, 1, 2, 3, 4].map(i => <span key={i}>{tick(start + (end - start) * i / 4)}</span>)}</div>
      {timeline.map((k, i) => <div key={i} className="space-y-1.5 border-b border-line py-2 last:border-b-0 last:pb-0">
        <div className="flex flex-wrap items-center justify-between gap-1 text-sm"><strong>Kitchen {'ABC'[i]}</strong><Tag tone={k.risk ? 'red' : 'green'}>{k.risk ? `At Risk${k.late ? ' · late' : ''}` : 'Within limit'} · {k.hold} min hold</Tag></div>
        <div className="relative h-2.5 overflow-hidden rounded-full bg-paper" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <span key={i} className="absolute inset-y-0 w-px bg-line" style={{ left: `${i * 25}%` }}/>)}
          <span className="absolute inset-y-0 bg-brand" style={{ left: at(k.start), right: `calc(100% - ${at(k.ready)})` }}/>
          <span className={`absolute inset-y-0 ${k.holdRisk ? 'bg-[#e23744]' : 'bg-[#efd3a3]'}`} style={{ left: at(k.ready), right: `calc(100% - ${at(k.pickup)})` }}/>
          <span className={`absolute inset-y-0 ${k.late ? 'bg-[#9d2634]' : 'bg-ink'}`} style={{ left: at(k.pickup), right: `calc(100% - ${at(k.arrival)})` }}/>
        </div>
        <div className="grid grid-cols-2 gap-1 text-sm text-muted sm:grid-cols-4">{([['Start', k.start], ['Food ready', k.ready], ['Rider pickup', k.pickup], ['Arrival', k.arrival]] as const).map(([label, time]) => <div key={label}>{label}<strong className="block text-ink">{tick(time)}</strong></div>)}</div>
      </div>)}
    </article>)}</div>
    {(risk || fixed) && <div className={`flex flex-wrap items-center gap-3 rounded-2xl border p-4 ${risk ? 'border-[#edcf96] bg-[#fff5df]' : 'border-[#a8ddc3] bg-[#e8f7ef]'}`} role="status"><TriangleAlert size={21}/><div className="min-w-0 flex-1 basis-56"><h3 className="font-bold">{fixed ? 'Delivery split applied' : 'Suggested Fix'}</h3><p className="mt-1 text-sm">{fixed ? risk ? 'Holding time is resolved, but the delivery deadline is still too tight. Offer a later drop or regular delivery.' : 'The new timing is within the demo limits. Student tracking is up to date.' : alternatives[delay]}</p></div>{!fixed && <button className={primary} onClick={fix}>Split the delivery <ArrowRight size={16}/></button>}</div>}
  </>
}
function Business({ a, change }: Pick<Props, 'a' | 'change'>) {
  const { solo, pooled, savings, contribution, breakEven } = businessCosts(a)
  const measures = [['Regular fulfilment cost / order', solo], ['Pooled fulfilment cost / order', pooled], ['Potential student savings / order', savings], ['Estimated incremental contribution / order', contribution]] as const
  const flow = ['Higher order density', 'Potentially lower fulfilment cost', 'More affordable checkout', 'Higher conversion & order frequency', 'Improved incremental contribution']
  return <>
    <div className={`${pane} p-5`}><h2 className="text-2xl font-bold tracking-tight">Business Impact</h2><p className="mt-1 text-sm text-muted">Explore what could happen when more students share a drop.</p><ol className="mt-4 flex flex-wrap items-stretch gap-2">{flow.map((s, i) => <li className="flex grow items-center gap-2" key={s}><span className="flex h-full flex-1 items-center rounded-xl bg-paper p-3 text-sm font-semibold">{s}</span>{i < flow.length - 1 && <ArrowRight size={16} className="shrink-0 text-muted"/>}</li>)}</ol></div>
    <div className="grid gap-4 lg:grid-cols-[1fr_1.25fr]">
      <article className={`${pane} space-y-4 p-5`}><h3 className="text-lg font-bold">Compare delivery costs</h3>
        <Slider label="Number of pooled orders" min={1} max={10} value={a.density} onChange={v => change('density', v)}/>
        <Slider label="Baseline solo fulfilment cost per order" min={20} max={130} value={a.soloCost} unit="₹" onChange={v => change('soloCost', v)}/>
        <Slider label="Coordinated drop total delivery cost" min={50} max={300} value={a.dropCost} unit="₹" onChange={v => change('dropCost', v)}/>
        <p className="rounded-xl bg-paper p-3 text-sm leading-6 text-muted"><strong className="text-ink">What students pay is separate from what delivery costs.</strong> The student fee is {money(a.dropFee)} pooled or {money(a.soloFee)} solo. Each drop’s cost includes example rider pay and adds {money(a.waitCost)} for rider wait time, {money(a.buffer)} for under-filled drops, and {money(a.overhead)} for overhead. Contribution is the cost saved minus the fee savings passed to students.</p>
      </article>
      <div className="grid content-start gap-4"><div className="grid gap-3 min-[500px]:grid-cols-2">{measures.map(([label, value]) => <article key={label} className={`${pane} p-4`}><p className="text-sm font-semibold text-muted">{label}</p><p className="mt-1 text-2xl font-bold">{money(value)}</p></article>)}</div>
      <div className={`${pane} space-y-2 p-4`}><h3 className="font-bold">Fulfilment cost per order</h3>{([['Solo', solo], ['Pooled', pooled]] as const).map(([s, v], i) => <div key={s} className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-2 text-sm"><span>{s}</span><svg width="100%" height="16" role="img" aria-label={`${s} cost: ${money(v)}`}><rect width="100%" height="16" rx="8" fill="#e9e9eb"/><rect width={`${v / Math.max(solo, pooled, 1) * 100}%`} height="16" rx="8" fill={i ? '#fc8019' : '#282c3f'}/></svg><strong>{money(v)}</strong></div>)}</div>
      <div role="status" className={`rounded-xl border p-4 text-sm leading-6 ${contribution < 0 ? 'border-[#f1bfc5] bg-[#fde9eb] text-[#8a2130]' : contribution < 5 ? 'border-[#edcf96] bg-[#fff5df] text-[#74420b]' : 'border-[#a8ddc3] bg-[#e8f7ef] text-[#176744]'}`}><strong>{contribution < 0 ? 'Loss-making at this density' : contribution === 0 ? 'Break-even' : contribution < 5 ? 'Just above break-even' : 'Potentially viable'}</strong><p>{breakEven === null || breakEven > 10 ? 'No break-even point within 1–10 orders with these settings.' : `Break-even or better from ${breakEven} ${breakEven === 1 ? 'order' : 'orders'} per drop.`}{contribution < 0 && ' Keep solo delivery or move to the next slot.'}</p></div></div>
    </div>
  </>
}
