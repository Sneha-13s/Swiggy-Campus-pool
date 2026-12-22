import { useId, type PointerEvent, type ReactNode } from 'react'
import { MapPin, Clock3 } from 'lucide-react'
import { location } from './demo'

export const pane = 'rounded-2xl border border-line bg-white'
export const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-[#311604] hover:bg-[#ff9847] disabled:cursor-not-allowed disabled:bg-[#eeeef0] disabled:text-muted'
export const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-brand disabled:cursor-not-allowed disabled:text-muted'
export function Tag({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'orange' | 'green' | 'amber' | 'red' }) {
  const tones = { neutral: 'bg-[#f0f0f3] text-[#525565]', orange: 'bg-[#ffeddf] text-rust', green: 'bg-[#e8f7ef] text-[#176744]', amber: 'bg-[#fff3d9] text-[#8a4908]', red: 'bg-[#fde9eb] text-[#9d2634]' }
  return <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs leading-4 font-semibold ${tones[tone]}`}>{children}</span>
}
export function Progress({ value, min, risk }: { value: number; min: number; risk?: boolean }) {
  return <div role="progressbar" aria-label="Orders required to confirm pool" aria-valuetext={`${value} joined, minimum ${min}`} aria-valuemin={0} aria-valuemax={min} aria-valuenow={Math.min(value, min)} className="h-2 overflow-hidden rounded-full bg-[#eeeef0]"><div className={`h-full rounded-full motion-safe:transition-[width] ${risk ? 'bg-amber-500' : value >= min ? 'bg-[#1ba672]' : 'bg-brand'}`} style={{ width: `${Math.min(value / min, 1) * 100}%` }} /></div>
}
export function Hero() {
  const id = useId()
  function moveScene(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--scene-x', `${(Math.min(1, Math.max(0, (event.clientX - left) / width)) - .5) * 12}px`)
    event.currentTarget.style.setProperty('--scene-y', `${(Math.min(1, Math.max(0, (event.clientY - top) / height)) - .5) * 8}px`)
  }
  return <section onPointerMove={moveScene} onPointerLeave={event => { event.currentTarget.style.removeProperty('--scene-x'); event.currentTarget.style.removeProperty('--scene-y') }} className="group/hero relative isolate grid min-h-[185px] items-center overflow-hidden rounded-2xl border border-line bg-white px-5 pt-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:px-8 md:py-6">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_77%_80%,#ffdfbd_0%,#fff3e8_42%,#fff_76%)] motion-safe:animate-[campus-glow_1.1s_ease-out_both] md:bg-[radial-gradient(ellipse_at_85%_70%,#ffdfbd_0%,#fff3e8_33%,#fff_66%)]"/>
    <div className="relative z-10 max-w-[570px]">
      <h1 className="text-[clamp(1.75rem,3.4vw,2.65rem)] leading-tight font-extrabold tracking-[-.045em] motion-safe:animate-[campus-copy_.55s_cubic-bezier(.22,1,.36,1)_both]">Your meal. One shared drop.</h1>
      <p className="mt-2 max-w-[410px] text-sm leading-6 text-muted motion-safe:animate-[campus-copy_.55s_cubic-bezier(.22,1,.36,1)_.12s_both] sm:text-base">Order and pay on your own. Pick up with other orders from the same kitchen.</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold motion-safe:animate-[campus-copy_.55s_cubic-bezier(.22,1,.36,1)_.24s_both]"><MapPin size={17} className="shrink-0 text-rust" /> {location}</div>
    </div>
    <div className="pointer-events-none relative mx-auto h-35 w-full max-w-[430px] md:absolute md:top-0 md:right-0 md:h-full md:w-[47%] md:max-w-none lg:right-4 lg:w-[46%]">
    <svg className="size-full overflow-visible motion-safe:transition-transform motion-safe:duration-300 motion-safe:[transform:translate(var(--scene-x,0px),var(--scene-y,0px))]" viewBox="20 12 430 195" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-light`}><stop stopColor="#fffaf4"/><stop offset=".64" stopColor="#ffd4a7" stopOpacity=".8"/><stop offset="1" stopColor="#ffbb7a" stopOpacity="0"/></radialGradient>
        <linearGradient id={`${id}-paint`} x1="225" y1="108" x2="225" y2="175" gradientUnits="userSpaceOnUse"><stop stopColor="#ffb65c"/><stop offset="1" stopColor="#f57413"/></linearGradient>
        <mask id={`${id}-route`} maskUnits="userSpaceOnUse" x="0" y="0" width="460" height="230">
          <path d="M450 154C411 139 392 188 340 187C282 188 252 174 200 181C164 187 117 192 105 153C99 134 106 117 112 104" pathLength="1" stroke="white" strokeWidth="7" className="motion-safe:animate-[campus-route_1.35s_cubic-bezier(.24,.62,.4,1)_.3s_both]"/>
        </mask>
      </defs>
      <ellipse cx="247" cy="103" rx="145" ry="91" fill={`url(#${id}-light)`} className="motion-safe:animate-[campus-glow_1.25s_ease-out_both]"/>
      <path d="M255 53c60 0 110 32 110 72" stroke="#e89a55" strokeOpacity=".24"/>
      <path d="M152 96c19-43 62-66 110-66" stroke="white" strokeOpacity=".65"/>
      <g fill="#f18a3c" className="opacity-65 motion-safe:animate-[campus-motes_2.3s_ease-in-out_.4s_2]">
        <circle cx="160" cy="87" r="2"/><circle cx="331" cy="62" r="2.5"/><circle cx="361" cy="103" r="1.5"/><circle cx="203" cy="51" r="1.5"/>
      </g>
      <path d="M450 154C411 139 392 188 340 187C282 188 252 174 200 181C164 187 117 192 105 153C99 134 106 117 112 104" stroke="#b95f28" strokeOpacity=".7" strokeWidth="2" strokeDasharray="5 8" strokeLinecap="round" mask={`url(#${id}-route)`}/>
      <g className="origin-center [transform-box:fill-box] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/hero:-translate-y-1">
        <circle cx="112" cy="104" r="6" fill="#fc8019" opacity=".22"/>
        <circle cx="112" cy="104" r="8" stroke="#fc8019" strokeWidth="2" className="origin-center opacity-0 [transform-box:fill-box] motion-safe:animate-[campus-pulse_1s_ease-out_1.65s_2]"/>
        <g className="motion-safe:animate-[campus-pin_1.6s_ease-in-out_1.45s_2]">
          <path d="M92 75a20 20 0 1 1 40 0c0 13-20 29-20 29S92 88 92 75Z" fill="#fc8019" stroke="#9c3c08" strokeWidth="2"/>
          <circle cx="112" cy="75" r="6.5" fill="#fff6eb"/>
        </g>
      </g>
      <g className="motion-safe:animate-[campus-arrive_1.7s_cubic-bezier(.2,.67,.25,1)_.1s_both]">
      <g className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover/hero:-translate-x-2">
      <ellipse cx="242" cy="195" rx="97" ry="5" fill="#a74417" opacity=".13"/>
      <g transform="translate(480 0) scale(-1 1)">
      {[172, 304].map(x => <g key={x}>
        <circle cx={x} cy="172" r="22" fill="#282c3f"/>
        <g className="origin-center [transform-box:fill-box] motion-safe:animate-[campus-wheel_1.7s_cubic-bezier(.2,.67,.25,1)_.1s_both]">
          <circle cx={x} cy="172" r="12" fill="#fff1e6"/>
          <path d={`M${x - 8} 172h16m-8-8v16m-5.6-13.6 11.2 11.2m0-11.2-11.2 11.2`} stroke="#a78b7a" strokeWidth="1.4"/>
          <circle cx={x} cy="172" r="3.4" fill="#282c3f"/>
        </g>
      </g>)}
      <g className="origin-bottom [transform-box:fill-box] motion-safe:animate-[campus-suspension_1.7s_ease-out_.1s_both,campus-idle_1.45s_ease-in-out_1.8s_2]">
      <path d="m279 96 23 74m-23-74-14-10h-17" stroke="#282c3f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M150 153c5-20 19-26 39-26h29c10 0 15 5 16 15l2 9h30l14-39 13 8 7 22c13 0 25 8 29 20h-26l-10-7h-12l-8 15h-77c-9-12-33-13-46-6Z" fill={`url(#${id}-paint)`} stroke="#282c3f" strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M199 124h34c6 0 9 4 9 9h-46Z" fill="#282c3f"/><path d="M154 146h26m30 9h14" stroke="#fff2e6" strokeWidth="3" strokeLinecap="round"/>
      <g className="origin-bottom [transform-box:fill-box] motion-safe:animate-[campus-bag_1.7s_ease-out_.1s_both]">
      <rect x="154" y="78" width="62" height="46" rx="7" fill="#fff8ef" stroke="#282c3f" strokeWidth="2.5"/>
      <path d="M174 79v-7a10 10 0 0 1 20 0v7" stroke="#282c3f" strokeWidth="2.5"/>
      <path d="M174 102h21m-18-5h15m-15 10h15" stroke="#d8570c" strokeWidth="3" strokeLinecap="round"/>
      </g>
      <path d="M287 108h10a7 7 0 0 1 0 14h-6Z" fill="#fff5e8" stroke="#282c3f" strokeWidth="2.5"/>
      </g>
      </g>
      </g>
      </g>
    </svg>
    </div>
  </section>
}
export function SlotMark() { return <Clock3 size={17} className="shrink-0" /> }
