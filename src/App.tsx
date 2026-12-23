import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Bike, Check, ChevronRight, Clock3, CreditCard, GraduationCap, LayoutDashboard, MapPin, Minus, PackageCheck, Plus, QrCode, RotateCcw, Search, ShoppingBag, SlidersHorizontal, TriangleAlert, Users, Utensils, X } from 'lucide-react'
import * as QR from 'qrcode'
import { type Assumptions, type Order, budgetLimit, clock, costs, defaults, filterMeals, location, logistics, meals, money, participants, poolState, slots, statuses, studentDropOptions } from './demo'
import { Hero, pane, primary, secondary, Tag, Progress, SlotMark } from './ui'
import { Dashboard } from './Dashboard'


const idle = 'No recent student activity'
const stepNames = ['Discover', 'Join Drop', 'Checkout', 'Track & Collect']
const stepIcons = [Search, Users, CreditCard, PackageCheck]
const pickupCode = '4829'
const qr = QR.create(`Campus Drop Demo Pickup ${pickupCode}`).modules
const qrPath = Array.from(qr.data).map((on, i) => on ? `M${i % qr.size + 4} ${Math.floor(i / qr.size) + 4}h1v1h-1z` : '').join('')
const fields: [keyof Assumptions, string, number, number][] = [
  ['dropFee', 'Student Campus Drop fee (₹)', 0, 200], ['soloFee', 'Student solo delivery fee (₹)', 0, 200],
  ['tax', 'Estimated food tax (%)', 0, 30], ['platformRate', 'Estimated platform fee (%)', 0, 30],
  ['minimum', 'Minimum orders per drop', 1, 20], ['kitchenCap', 'Restaurant capacity (orders)', 1, 30], ['riderCap', 'Rider carrying capacity (orders)', 1, 30],
  ['holding', 'Holding-time limit (min)', 15, 30], ['prepA', 'Kitchen A prep (min)', 1, 35], ['prepB', 'Kitchen B prep (min)', 1, 35], ['prepC', 'Kitchen C prep (min)', 1, 35],
  ['deadline', 'Demo delivery deadline (min from start)', 25, 90], ['waitCost', 'Rider waiting per drop (₹)', 0, 150], ['buffer', 'Under-filled pool buffer per drop (₹)', 0, 150], ['overhead', 'Operations overhead per drop (₹)', 0, 150],
  ['density', 'Pooled orders for cost comparison', 1, 10], ['soloCost', 'Baseline solo fulfilment (₹)', 20, 130], ['dropCost', 'Coordinated drop delivery cost (₹)', 50, 300],
]

export default function App() {
  const [view, setView] = useState<'student' | 'ops'>('student')
  const [stage, setStage] = useState(0)
  const [tab, setTab] = useState(0)
  const [underfilled, setUnderfilled] = useState(false)
  const [a, setA] = useState<Assumptions>(defaults)
  const [mealIndex, setMeal] = useState<number | null>(null)
  const [slot, setSlot] = useState<number>(studentDropOptions[0].slot)
  const [order, setOrder] = useState<Order | null>(null)
  const [activity, setActivity] = useState(idle)
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [vegOnly, setVegOnly] = useState(false)
  const [underBudget, setUnderBudget] = useState(false)
  const searchInput = useRef<HTMLInputElement>(null)
  const [delay, setDelay] = useState(0)
  const [fixed, setFixed] = useState(false)
  const [reviewSolo, setReviewSolo] = useState(false)
  const [drawer, openDrawer] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const drawerButton = useRef<HTMLButtonElement>(null)
  const workflow = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (drawer) dialog.current?.showModal()
    else if (dialog.current?.open) { dialog.current.close(); drawerButton.current?.focus() }
  }, [drawer])
  function change(key: keyof Assumptions, value: number) { setA(previous => ({ ...previous, [key]: value })) }
  function go(step: number) {
    if (step === 1 && mealIndex === null && !order || step === 2 && !order || step === 3 && !order?.paid) return
    setReviewSolo(false)
    setStage(step)
    requestAnimationFrame(() => { if (step !== 0) workflow.current?.focus({ preventScroll: true }); workflow.current?.scrollIntoView({ block: 'nearest' }) })
  }
  function clearFilters() { setSearch(''); setVegOnly(false); setUnderBudget(false) }
  function reset() {
    setUnderfilled(false); setA(defaults)
    clearFilters(); setMeal(null); setSlot(studentDropOptions[0].slot); setReviewSolo(false)
    setNotice(''); setFixed(false); setDelay(0); openDrawer(false)
    setStage(0); setTab(0); setView('student'); setOrder(null); setActivity(idle)
    window.scrollTo(0, 0)
  }
  function switchView(next: typeof view) { setView(next); window.scrollTo(0, 0) }
  const meal = mealIndex === null ? null : meals[mealIndex]
  const selectedSlot = slots[slot]
  const pool = mealIndex === null ? null : poolState(mealIndex, slot, underfilled, order, a)
  const waiting = !!pool && pool.count < a.minimum && (pool.closed || pool.joined)
  const candidate = mealIndex === null ? -1 : slots.findIndex((_, i) => {
    const next = poolState(mealIndex, i, underfilled, order, a)
    return i > slot && next.canJoin && next.count + Number(!next.joined) >= a.minimum
  })
  const visibleMeals = filterMeals(search, vegOnly, underBudget, a)
  const fresh = logistics(a, delay, true, fixed)
  const extraMinutes = Math.max(0, ...fresh.map(k => k.arrival - a.deadline))
  const trackingRisk = delay !== 0 && !!order?.paid && !order.solo && order.status < 3 && fresh.some(k => k.risk)
  const orderSlot = order ? slots[order.slot] : selectedSlot
  const orderMeal = order ? meals[order.meal] : null
  const arrival = trackingRisk && extraMinutes ? `${clock(orderSlot.end - 15 + extraMinutes)}–${clock(orderSlot.end + extraMinutes)}` : orderSlot.window
  const qty = order?.qty ?? 1
  const draftQty = order && !order.paid && order.meal === mealIndex ? order.qty : 1
  const quote = meal && costs(meal.price, draftQty, a)
  const receipt = orderMeal && (order?.paidQuote ?? costs(orderMeal.price, qty, a))
  const orderConfirmed = !!order && poolState(order.meal, order.slot, underfilled, order, a).confirmed
  function select(index: number) {
    setMeal(index); setReviewSolo(false); setNotice(''); setStage(1)
    requestAnimationFrame(() => { workflow.current?.focus({ preventScroll: true }); workflow.current?.scrollIntoView({ block: 'nearest' }) })
  }
  function join(target: number, solo = false) {
    if (mealIndex === null || target < 0 || order?.paid && order.status < 4) return
    const destination = poolState(mealIndex, target, underfilled, order, a)
    if (!solo && !destination.joined && !destination.canJoin) return
    if (!solo && destination.joined) { go(2); return }
    const moved = order && !order.solo && !order.paid && (order.slot !== target || order.meal !== mealIndex)
    setSlot(target); setReviewSolo(false)
    setOrder({ meal: mealIndex, slot: target, qty: draftQty, paid: false, status: 0, solo })
    setActivity(solo ? 'Student switched to regular delivery · pool updated' : moved ? `Student moved to ${slots[target].label} · both pools updated` : `You joined ${slots[target].label} Campus Drop — pool updated live`)
    setNotice(''); setStage(2); requestAnimationFrame(() => workflow.current?.focus())
  }
  function cancel() {
    const pending = order && !order.paid
    if (pending) setOrder(null)
    setMeal(null); setReviewSolo(false); setActivity(pending ? 'Pending order cancelled · pool updated' : 'Student declined the drop')
    setNotice(pending ? 'Pending order cancelled. No payment was taken.' : 'Drop cancelled. No payment was taken.'); go(0)
  }
  function pay() {
    if (!order || !receipt || order.paid || (!order.solo && !orderConfirmed)) return
    setOrder({ ...order, paid: true, paidQuote: receipt }); setActivity('Student payment simulated · order confirmed')
    setStage(3); requestAnimationFrame(() => workflow.current?.focus())
  }
  function advance() {
    if (!order?.paid || order.status >= 3) return
    setOrder({ ...order, status: order.status + 1 }); setActivity(`Student order: ${statuses[order.status + 1]}`)
  }
  function collect() {
    if (!order?.paid || order.status !== 3) return
    setOrder({ ...order, status: 4 }); setActivity('Order collected · active order count updated')
  }
  return <>
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 overflow-x-auto px-4 whitespace-nowrap sm:gap-6 sm:px-7 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:overflow-visible xl:px-10">
        <div className="flex shrink-0 items-center gap-2.5"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand text-[#391900]"><ShoppingBag size={20} strokeWidth={2.4}/></span><span className="text-base font-extrabold tracking-[-.035em]">Swiggy Campus Drop</span></div>
        <nav aria-label="App views" className="flex shrink-0 gap-1 rounded-xl bg-paper p-0.5">
          <button aria-pressed={view === 'student'} onClick={() => switchView('student')} className={`flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-bold ${view === 'student' ? 'bg-white text-rust' : 'text-muted hover:bg-white'}`}><GraduationCap size={17}/> Student App</button>
          <button aria-pressed={view === 'ops'} onClick={() => switchView('ops')} className={`flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-bold ${view === 'ops' ? 'bg-white text-rust' : 'text-muted hover:bg-white'}`}><LayoutDashboard size={16}/> Operations Dashboard</button>
        </nav>
        <div className="flex shrink-0 items-center gap-2 lg:justify-self-end">
          <button onClick={reset} className="inline-flex h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-muted hover:bg-paper"><RotateCcw size={15}/> Reset</button>
          <button ref={drawerButton} onClick={() => openDrawer(true)} className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-paper px-3 text-sm font-semibold hover:bg-[#ededef]"><SlidersHorizontal size={15}/> Assumptions</button>
        </div>
      </div>
    </header>
    <main className="mx-auto max-w-[1200px] px-4 pt-6 pb-10 sm:px-7">
      {view === 'ops' ? <Dashboard tab={tab} setTab={v => { setTab(v); window.scrollTo(0, 0) }} underfilled={underfilled} a={a} change={change} order={order} activity={activity} delay={delay} setDelay={v => { setDelay(v); setFixed(false) }} fixed={fixed} fix={() => setFixed(true)}/> : <div className="space-y-4">
        {stage === 0 && <Hero/>}
        <div ref={workflow} tabIndex={-1} className="outline-none scroll-mt-36">
          <nav aria-label="Student ordering progress" className={`${pane} grid grid-cols-2 gap-1 p-1.5 sm:grid-cols-4`}>
            {stepNames.map((step, i) => {
              const Icon = stepIcons[i]
              const enabled = i === 0 || i === 1 && (mealIndex !== null || !!order) || i === 2 && !!order || i === 3 && !!order?.paid
              return <button key={step} disabled={!enabled} aria-current={i === stage ? 'step' : undefined} onClick={() => { if (order && i === 1 && (stage >= 2 || mealIndex === null)) { setMeal(order.meal); setSlot(order.slot) } go(i) }} className={`flex min-h-11 items-center gap-2 rounded-xl px-2.5 text-left text-sm font-bold sm:px-3 ${i === stage ? 'bg-[#fff0e5] text-rust' : 'text-muted enabled:hover:bg-paper'}`}><span className={`grid size-8 shrink-0 place-items-center rounded-lg ${i === stage ? 'bg-brand text-[#391900]' : 'bg-paper text-muted'}`}>{i < stage ? <Check size={16}/> : <Icon size={16}/>}</span><span>{i + 1}. {step}</span>{i < 3 && <ChevronRight size={14} className="ml-auto hidden shrink-0 text-muted lg:block"/>}</button>
            })}
          </nav>
        </div>
        {notice && <p role="status" className="rounded-xl bg-[#e8f7ef] px-4 py-3 text-sm font-semibold text-[#176744]">{notice}</p>}
        {stage === 0 && <>
          <div className={`${pane} p-4 sm:p-5`}>
            <h2 className="text-lg font-bold tracking-tight">Find a Meal</h2>
            <div role="search" aria-label="Campus menu" className="mt-3 flex min-h-12 items-center gap-2 rounded-xl border border-line bg-paper px-3 focus-within:border-brand">
              <Search size={18} className="shrink-0 text-muted" aria-hidden="true"/>
              <input ref={searchInput} aria-label="Search dishes or restaurants" className="min-h-11 min-w-0 flex-1 bg-transparent text-sm placeholder:text-muted" placeholder="Search dishes or restaurants" value={search} onChange={e => setSearch(e.target.value)}/>
              {search && <button aria-label="Clear search" className="-mr-3 grid size-11 shrink-0 place-items-center rounded-xl text-muted hover:text-ink" onClick={() => { setSearch(''); searchInput.current?.focus() }}><X size={18}/></button>}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <div role="group" aria-label="Meal filters" className="flex flex-wrap gap-1.5">
                <FilterChip active={vegOnly} onClick={() => setVegOnly(v => !v)}>Veg</FilterChip>
                <FilterChip active={underBudget} onClick={() => setUnderBudget(v => !v)}>Under {money(budgetLimit)} incl. delivery</FilterChip>
              </div>
              <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true"/>
              <Slots current={slot} change={setSlot}/>
            </div>
          </div>
          <section>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-extrabold tracking-[-.035em]">Meals for the {selectedSlot.label} drop</h2>
              <span role="status" className="text-sm text-muted">{visibleMeals.length} {visibleMeals.length === 1 ? 'meal' : 'meals'}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visibleMeals.map(({ item, i }) => <MealCard key={i} item={item} a={a} joined={participants(i, slot, underfilled, order)} select={() => select(i)}/>)}</div>
            {!visibleMeals.length && <div className={`${pane} p-8 text-center`}><Search className="mx-auto mb-2 text-muted" aria-hidden="true"/><h3 className="font-bold">No meals found</h3><p className="mt-2 text-sm text-muted">Try another dish or restaurant, or clear your filters.</p><button className={`${secondary} mt-4`} onClick={() => { clearFilters(); searchInput.current?.focus() }}>Show all meals</button></div>}
          </section>
        </>}
        {stage === 1 && mealIndex !== null && meal && quote && pool && <section className={`${pane} mx-auto max-w-[720px] space-y-4 p-5 sm:p-6`}>
          <StageHeading icon={Users} title="Join a Campus Drop" help="Pick a time to collect your meal on campus."/>
          {(!order?.paid || order.status === 4) && <div role="group" aria-label="Try a drop" className="flex flex-wrap items-center gap-x-1.5">
            <span className="mr-1 text-sm text-muted">Try a drop</span>
            {studentDropOptions.map(option => {
              const active = slot === option.slot && underfilled === option.underfilled
              const preview = poolState(mealIndex, option.slot, option.underfilled, order, a)
              return <button key={option.slot} aria-pressed={active} onClick={() => { setUnderfilled(option.underfilled); setSlot(option.slot); setReviewSolo(false) }} className="group flex min-h-11 items-center rounded-lg text-sm font-medium"><span className={`rounded-full px-2.5 py-1 ${active ? 'bg-[#fff0e5] text-rust' : 'text-muted group-hover:bg-paper'}`}>{option.label} ({preview.count}/{a.minimum})</span></button>
            })}
          </div>}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-paper p-3"><div><h3 className="font-bold">{meal.name}{draftQty > 1 && ` × ${draftQty}`}</h3><p className="mt-1 text-sm text-muted">{meal.kitchen}</p></div><p className="text-sm text-muted"><strong className="text-ink">{money(quote.campusTotal)}</strong> est. total with delivery</p></div>
          <Slots current={slot} change={v => { setSlot(v); setReviewSolo(false) }}/>
          <dl className="grid gap-3 text-sm sm:grid-cols-2"><div><dt className="text-muted">Campus pickup</dt><dd className="font-semibold">{location}</dd></div><div><dt className="text-muted">Estimated arrival · not guaranteed</dt><dd className="font-semibold">{selectedSlot.window}</dd></div><div><dt className="text-muted">Order by</dt><dd className="font-semibold">{selectedSlot.cutoff}{pool.closed ? ' · closed' : ''}</dd></div><div><dt className="text-muted">Estimated drop fee</dt><dd className="font-semibold">{money(quote.dropFee)}</dd></div></dl>
          <div className="space-y-2 rounded-xl border border-line p-3"><div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold"><span>{pool.count} joined · min {a.minimum}</span><Tag tone={pool.confirmed ? 'green' : 'amber'}>{pool.label}</Tag></div><Progress value={pool.count} min={a.minimum} risk={!pool.confirmed}/></div>
          <p className="text-sm text-muted">Share the drop, not the bill. You order and pay separately.</p>
          {order?.paid && order.status < 4 ? <div className="rounded-xl bg-paper p-4"><p className="mb-3 text-sm">Your current demo order is already paid. Collect it before starting another.</p><button className={primary} onClick={() => { setMeal(order.meal); setSlot(order.slot); go(3) }}>Track existing order <ArrowRight size={16}/></button></div> :
            waiting || !pool.canJoin && !(pool.joined && pool.confirmed) ? <div className="space-y-3 rounded-xl border border-[#edcf96] bg-[#fff5df] p-4"><h3 className="flex items-center gap-2 font-bold text-[#74420b]"><TriangleAlert size={19}/> {waiting ? pool.closed ? 'This drop didn’t fill by cutoff' : 'This drop is still filling up' : pool.closed ? 'Ordering has closed' : 'This drop can’t accept another order'}</h3><p className="text-sm text-[#74420b]">{waiting ? `Only ${pool.count} of ${a.minimum} orders have joined.` : pool.closed ? 'Pick a later drop or switch to regular delivery.' : 'The kitchen, rider or holding-time limit was reached.'} Your drop fee won’t change automatically.</p>
              {reviewSolo ? <div className="rounded-lg bg-white p-3"><p className="mb-2 text-sm">Regular delivery fee <strong>{money(quote.soloFee)}</strong> · New total <strong>{money(quote.regularTotal)}</strong></p><div className="flex flex-wrap gap-2"><button className={primary} onClick={() => join(slot, true)}>Confirm Regular Delivery</button><button className={secondary} onClick={() => setReviewSolo(false)}>Back to options</button></div></div> : <div className="flex flex-wrap gap-2">{candidate >= 0 && <button className={primary} onClick={() => join(candidate)}>Join Next Available Drop</button>}<button className={secondary} onClick={() => setReviewSolo(true)}>Switch to Regular Delivery</button><button className={secondary} onClick={cancel}>Cancel Pending Order</button></div>}
            </div> : <button className={`${primary} w-full`} onClick={() => pool.joined ? go(2) : join(slot)}>{pool.joined ? 'Continue to Checkout' : 'Join This Campus Drop'} <ArrowRight size={17}/></button>}
        </section>}
        {stage === 2 && order && orderMeal && receipt && <section className={`${pane} mx-auto max-w-[650px] space-y-3 p-5 sm:p-6`}>
          <StageHeading icon={CreditCard} title="Checkout" help="Check your order total before you confirm."/>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-paper p-3"><div><h3 className="font-bold">{orderMeal.name}</h3><p className="mt-1 text-sm text-muted">{order.solo ? 'Regular delivery' : `${orderSlot.label} Campus Drop`} · {orderMeal.kitchen}</p></div>
            <div className="flex items-center gap-2"><button aria-label="Decrease quantity" className={`${secondary} w-11 px-0`} disabled={qty <= 1 || order.paid} onClick={() => setOrder(prev => prev && !prev.paid ? { ...prev, qty: Math.max(1, prev.qty - 1) } : prev)}><Minus size={16}/></button><output className="w-6 text-center font-bold" aria-label="Quantity">{qty}</output><button aria-label="Increase quantity" className={`${secondary} w-11 px-0`} disabled={qty >= 10 || order.paid} onClick={() => setOrder(prev => prev && !prev.paid ? { ...prev, qty: Math.min(10, prev.qty + 1) } : prev)}><Plus size={16}/></button></div></div>
          <dl className="space-y-2 text-sm"><ReceiptRow label="Food subtotal" value={receipt.subtotal}/><ReceiptRow label={`Estimated taxes (${receipt.taxRate}%)`} value={receipt.tax}/><ReceiptRow label={`Platform fee (${receipt.platformRate}%)`} value={receipt.platform}/><ReceiptRow label="Regular solo delivery fee" value={receipt.soloFee} crossed={!order.solo}/>{!order.solo && <ReceiptRow label="Campus Drop delivery fee" value={receipt.dropFee}/>}</dl>
          <div className="flex items-center justify-between gap-2 border-t border-line pt-3 text-xl font-extrabold"><span>{order.paid ? 'Simulated amount paid' : 'Final payable'}</span><output aria-live="polite">{money(order.solo ? receipt.regularTotal : receipt.campusTotal)}</output></div>
          {!order.solo && <div className={`rounded-xl p-3 text-sm ${receipt.savings >= 0 ? 'bg-[#e8f7ef] text-[#176744]' : 'bg-[#fff5df] text-[#74420b]'}`}><strong>{receipt.savings >= 0 ? `You save ${money(receipt.savings)} vs. solo delivery` : `${money(-receipt.savings)} more than solo delivery`}</strong></div>}
          {!order.paid && !order.solo && !orderConfirmed && <p className="rounded-xl bg-[#fff5df] p-3 text-sm text-[#74420b]">Your drop must be confirmed before you can pay. <button className="min-h-11 rounded-lg px-2 font-bold underline" onClick={() => { setMeal(order.meal); setSlot(order.slot); go(1) }}>Review drop options</button></p>}
          <button className={`${primary} w-full`} disabled={!order.paid && !order.solo && !orderConfirmed} onClick={order.paid ? () => go(3) : pay}>{order.paid ? 'Back to tracking' : 'Pay & Confirm (Simulated Payment)'} <ArrowRight size={17}/></button>
          {!order.paid && <button className={`${secondary} w-full`} onClick={cancel}>Cancel Pending Order</button>}
        </section>}
        {stage === 3 && order?.paid && orderMeal && receipt && <section className={`${pane} mx-auto max-w-[760px] space-y-4 p-5 sm:p-6`}>
          <StageHeading icon={PackageCheck} title="Track & Collect" help="Have your pickup code ready when your meal arrives."/>
          {trackingRisk && <div role="status" className="flex gap-3 rounded-xl border border-[#edcf96] bg-[#fff5df] p-3 text-[#74420b]"><TriangleAlert size={20} className="shrink-0"/><div><strong>{extraMinutes ? 'Your drop may miss its campus window' : 'One meal may wait longer than planned'}</strong><p className="mt-1 text-sm">{extraMinutes ? `New estimate: ${arrival}. Check before heading out.` : 'Your pickup time hasn’t changed.'}</p></div></div>}
          <div className="flex flex-wrap justify-between gap-2 text-sm"><span className="font-semibold">{qty} × {orderMeal.name}</span><span className="text-muted">{money(order.solo ? receipt.regularTotal : receipt.campusTotal)} paid in demo</span></div>
          <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-paper p-4"><p className="flex items-center gap-2 text-sm text-muted"><Clock3 size={16}/> Estimated — not guaranteed</p><strong className="mt-1 block">{arrival}</strong></div><div className="rounded-xl bg-paper p-4"><p className="flex items-center gap-2 text-sm text-muted"><MapPin size={16}/> {order.solo ? 'Regular delivery handoff' : 'Campus Pickup Point'}</p><strong className="mt-1 block">{location}</strong></div></div>
          <ol className="grid gap-2 sm:grid-cols-5" aria-label="Order timeline">{statuses.map((status, i) => <li key={status} aria-current={order.status === i ? 'step' : undefined} className={`flex items-center gap-2 rounded-xl p-2.5 text-sm font-semibold sm:flex-col sm:items-start ${i === order.status ? 'bg-[#fff0e5] text-rust' : i < order.status ? 'bg-[#e8f7ef] text-[#176744]' : 'bg-paper text-muted'}`}><span className="grid size-7 shrink-0 place-items-center rounded-full bg-white">{i < order.status ? <Check size={15}/> : i + 1}</span>{i === 0 && order.solo ? 'Order Confirmed' : status}</li>)}</ol>
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-line p-4"><svg viewBox={`0 0 ${qr.size + 8} ${qr.size + 8}`} className="size-24 shrink-0 bg-white" role="img" aria-label={`Demo pickup QR code for OTP ${pickupCode}`} shapeRendering="crispEdges"><path fill="#282c3f" d={qrPath}/></svg><div><p className="flex items-center gap-2 text-sm font-semibold text-muted"><QrCode size={16}/> Demo pickup OTP</p><strong className="mt-1 block text-3xl tracking-[.2em]">{pickupCode}</strong><p className="mt-1 text-sm text-muted">{order.status === 4 ? 'Pickup confirmed. Enjoy your meal!' : 'Show the QR or tell the pickup attendant this code.'}</p></div></div>
          <div className="flex flex-wrap gap-2"><button className={secondary} onClick={advance} disabled={order.status >= 3}><Bike size={17}/> Advance Status (Demo)</button><button className={primary} onClick={collect} disabled={order.status !== 3}><Check size={18}/> {order.status === 4 ? 'Collected' : 'Confirm Pickup'}</button>{order.status === 4 && <button className={secondary} onClick={() => go(0)}><ArrowLeft size={16}/> Back to meals</button>}</div>
        </section>}
      </div>}
    </main>
    <dialog ref={dialog} aria-labelledby="drawer-title" onCancel={e => { e.preventDefault(); openDrawer(false) }} onClick={e => { if (e.target === e.currentTarget) openDrawer(false) }} className="fixed top-0 right-0 bottom-0 left-auto m-0 h-dvh max-h-none w-full max-w-[480px] overflow-y-auto border-l border-line bg-white text-ink backdrop:bg-[#22263e]/45">
      <div className="p-5 sm:p-6"><div className="flex items-center justify-between gap-3"><h2 id="drawer-title" className="text-2xl font-extrabold tracking-tight">Assumptions &amp; Data</h2><button autoFocus aria-label="Close assumptions drawer" className={`${secondary} w-11 px-0`} onClick={() => openDrawer(false)}><X size={21}/></button></div>
        <p className="mt-3 text-sm leading-6 text-muted">This is an unofficial competition prototype. No real orders or payments are taken. Changes stay in this session and reset when you reload.</p>
        <dl className="mt-4 space-y-2.5 rounded-xl bg-paper p-3 text-sm">{[['Synthetic demo data', 'Sample menus, orders, and participant counts.'], ['Illustrative assumption', 'Example fees, costs, prep times, and limits, not benchmarks.'], ['Simulated output', 'Calculated savings, costs, and risk alerts.'], ['Campus validation pending', 'No student or campus research has been verified.']].map(([label, description]) => <div key={label}><dt className="font-semibold">{label}</dt><dd className="mt-0.5 text-muted">{description}</dd></div>)}</dl>
        <p className="mt-4 flex items-center gap-2 text-sm font-bold"><ArrowDown size={16}/> Edit illustrative values</p>
        <div className="mt-2 divide-y divide-line">{(view === 'student' ? fields.slice(0, 4) : fields).map(([key, label, min, max]) => <AssumptionField key={key} label={label} min={min} max={max} value={a[key]} update={v => change(key, v)}/>)}</div>
        <div className="mt-4 space-y-2 text-sm text-muted"><p>Search and schedules use sample data only. The prototype isn’t connected to Swiggy.</p>{view === 'ops' && <><p>The holding-time limit is not a food-safety guideline.</p><p>Baseline costs do not establish savings over Swiggy’s existing batching. No nationwide projections are made.</p></>}</div>
      </div>
    </dialog>
  </>
}

function AssumptionField({ label, min, max, value, update }: { label: string; min: number; max: number; value: number; update: (v: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null)
  return <label className="flex items-center justify-between gap-3 py-2 text-sm font-medium"><span>{label}</span><input className="min-h-11 w-24 rounded-lg border border-line bg-paper px-2 text-right" type="number" min={min} max={max} value={draft ?? value} onChange={e => {
    const next = e.target.value
    setDraft(next)
    if (next !== '' && Number.isInteger(+next) && +next >= min && +next <= max) update(+next)
  }} onBlur={() => {
    if (draft !== null && draft !== '' && Number.isFinite(+draft)) update(Math.max(min, Math.min(max, Math.round(+draft))))
    setDraft(null)
  }} onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur() }}/></label>
}

function Slots({ current, change }: { current: number; change: (i: number) => void }) {
  return <div role="group" aria-label="Delivery slot" className="flex flex-wrap gap-1.5">{slots.map((s, i) => <FilterChip key={s.label} active={current === i} onClick={() => change(i)}><SlotMark/>{s.label}</FilterChip>)}</div>
}
function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-pressed={active} onClick={onClick} className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 text-sm font-semibold hover:border-brand ${active ? 'border-[#d68049] bg-[#fff1e6] text-rust' : 'border-line bg-white text-ink'}`}>{children}{active && <Check size={14} aria-hidden="true"/>}</button>
}
function StageHeading({ icon: Icon, title, help }: { icon: typeof Users; title: string; help: string }) {
  return <div className="flex items-start gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff0e5] text-rust"><Icon size={22}/></span><div><h1 className="text-2xl font-extrabold tracking-tight">{title}</h1><p className="mt-1 text-sm leading-6 text-muted">{help}</p></div></div>
}
function ReceiptRow({ label, value, crossed }: { label: string; value: number; crossed?: boolean }) {
  return <div className="flex items-center justify-between gap-3"><dt className="text-muted">{label}</dt><dd className={crossed ? 'text-muted line-through' : 'font-semibold'}>{money(value)}</dd></div>
}
function MealCard({ item, a, joined, select }: { item: typeof meals[number]; a: Assumptions; joined: number; select: () => void }) {
  const [imageError, setImageError] = useState(false)
  const detail = costs(item.price, 1, a)
  const { savings } = detail
  return <article className={`${pane} flex min-w-0 flex-col overflow-hidden`}>
    <div className="relative h-40 bg-[#fce5d2] sm:h-44">
      {imageError ? <div className="grid h-full place-content-center justify-items-center gap-2 text-sm text-rust"><Utensils size={27}/> Meal photo unavailable</div> : <img className="h-full w-full object-cover" src={item.image} alt={item.name} onError={() => setImageError(true)}/>}
      <div className="absolute top-3 left-3 rounded-full bg-white"><Tag tone={item.veg ? 'green' : 'red'}><span className="size-2 rounded-[2px] border border-current p-px"><span className="block size-full rounded-full bg-current"/></span>{item.veg ? 'Veg' : 'Non-veg'}</Tag></div>
    </div>
    <div className="flex flex-1 flex-col p-4">
      <p className="text-sm font-medium text-muted">{item.kitchen}</p>
      <div className="mt-1 flex items-start justify-between gap-2"><h3 className="text-lg leading-snug font-bold tracking-tight">{item.name}</h3><strong className="shrink-0 text-lg">{money(item.price)}</strong></div>
      <p className="mt-1 text-sm leading-5 text-muted">{item.description}</p>
      <div className="my-2 flex flex-wrap items-center justify-between gap-2 border-y border-line py-2 text-sm"><span className="font-semibold">{money(detail.dropFee)} est. drop fee</span><span className="flex items-center gap-1.5 font-semibold text-muted"><Users size={15}/> {joined} joined</span></div>
      <p className="mb-1 text-sm text-muted"><strong className="text-ink">{money(detail.campusTotal)}</strong> est. total for one</p>
      <p className={`mb-3 text-sm font-bold ${savings >= 0 ? 'text-[#176744]' : 'text-[#9d2634]'}`}>{savings >= 0 ? `Save ${money(savings)} vs. solo` : `${money(-savings)} more than solo`}</p>
      <button className={`${secondary} mt-auto w-full justify-between border-[#f6c7a8] text-rust hover:bg-[#fff1e6]`} onClick={select}>Select Meal <ArrowRight size={17}/></button>
    </div>
  </article>
}
