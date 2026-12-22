export const location = 'Campus Hostel Pickup Point A'
export const slots = [
  { label: '7:30 PM', window: '7:25–7:40 PM', cutoff: '7:05 PM', end: 19 * 60 + 40 },
  { label: '9:30 PM', window: '9:25–9:40 PM', cutoff: '9:05 PM', end: 21 * 60 + 40 },
  { label: '10:30 PM', window: '10:25–10:40 PM', cutoff: '10:05 PM', end: 22 * 60 + 40 },
]
export const meals = [
  { name: 'Paneer Tikka Rice Bowl', kitchen: 'Spice Courtyard Demo Kitchen', price: 119, veg: true, image: '/meal-0.webp', description: 'Chargrilled paneer, spiced rice and fresh herbs.' },
  { name: 'Chicken Tikka Rice Bowl', kitchen: 'Bowl & Roll Demo Kitchen', price: 139, veg: false, image: `${import.meta.env.BASE_URL}chicken-tikka-rice.webp`, description: 'Smoky chicken tikka over fragrant masala rice.' },
  { name: 'Dal Makhani & Paratha', kitchen: 'South Tiffin Demo Kitchen', price: 109, veg: true, image: `${import.meta.env.BASE_URL}dal-makhani-paratha.webp`, description: 'Slow-cooked black lentils with flaky paratha.' },
]
export const defaults = {
  dropFee: 19, soloFee: 49, tax: 5, platformRate: 0, minimum: 4, kitchenCap: 12, riderCap: 10,
  holding: 25, prepA: 16, prepB: 13, prepC: 8, deadline: 48,
  density: 5, soloCost: 58, dropCost: 125, waitCost: 8, buffer: 7, overhead: 10,
}
export type Assumptions = typeof defaults
export type Order = { meal: number; slot: number; qty: number; paid: boolean; solo: boolean; status: number; paidQuote?: ReturnType<typeof costs> }
export const statuses = ['Pool Confirmed', 'Preparing Food', 'Out for Delivery', 'Arrived at Campus', 'Collected']
export const studentDropOptions = [
  { label: 'Confirmed Drop', slot: 1, underfilled: false },
  { label: 'Under-Filled Pool', slot: 0, underfilled: true },
] as const
export const simulatedRiderDelay = 2
export const simulatedRiderDelayMinutes = 25
const seed = [[4, 2, 4], [5, 4, 4], [4, 3, 5]]
const atUnderfilledCutoff = (slot: number, underfilled: boolean) => underfilled && slot === studentDropOptions[1].slot
export function participants(meal: number, slot: number, underfilled: boolean, order: Order | null) {
  const baseline = atUnderfilledCutoff(slot, underfilled) ? 2 : seed[slot][meal]
  return baseline + Number(!!order && !order.solo && order.status < 4 && order.meal === meal && order.slot === slot)
}
const prepTimes = (a: Assumptions) => [a.prepA, a.prepB, a.prepC]
export function poolState(meal: number, slot: number, underfilled: boolean, order: Order | null, a: Assumptions) {
  const count = participants(meal, slot, underfilled, order)
  const joined = !!order && !order.solo && order.status < 4 && order.meal === meal && order.slot === slot
  const closed = atUnderfilledCutoff(slot, underfilled)
  const cap = Math.min(a.kitchenCap, a.riderCap)
  const capacity = count <= cap
  // The single-kitchen demo rider reaches the kitchen 28 minutes after prep starts.
  const holding = Math.max(0, 28 - prepTimes(a)[meal]) <= a.holding
  const confirmed = count >= a.minimum && capacity && holding
  return { count, joined, closed, capacity, holding, confirmed, canJoin: !closed && count + Number(!joined) <= cap && holding, label: confirmed ? 'Confirmed' : count < a.minimum ? 'Under-Filled' : 'At Risk' }
}
export function costs(price: number, qty: number, a: Assumptions) {
  const subtotal = Math.round(price * qty * 100)
  const tax = Math.round(subtotal * a.tax / 100)
  const platform = Math.round(subtotal * a.platformRate / 100)
  const common = subtotal + tax + platform
  const soloFee = Math.round(a.soloFee * 100)
  const dropFee = Math.round(a.dropFee * 100)
  return { subtotal: subtotal / 100, tax: tax / 100, platform: platform / 100, taxRate: a.tax, platformRate: a.platformRate, soloFee: soloFee / 100, dropFee: dropFee / 100, regularTotal: (common + soloFee) / 100, campusTotal: (common + dropFee) / 100, savings: (soloFee - dropFee) / 100 }
}
const roundMoney = (value: number) => Math.round(value * 100) / 100 || 0
export const money = (value: number) => `₹${roundMoney(value).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
export const dropCost = (a: Assumptions) => a.dropCost + a.waitCost + a.buffer + a.overhead
export function businessCosts(a: Assumptions) {
  const solo = a.soloCost
  const pooled = roundMoney(dropCost(a) / Math.max(1, a.density))
  const savings = costs(0, 1, a).savings
  const contribution = roundMoney(solo - pooled - savings)
  const margin = solo - savings
  const breakEven = margin > 0 ? Math.ceil(dropCost(a) / margin) : null
  return { solo, pooled, savings, contribution, breakEven }
}
export const budgetLimit = 150
export function filterMeals(search: string, vegOnly: boolean, underBudget: boolean, a: Assumptions) {
  const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return meals.map((item, i) => ({ item, i })).filter(({ item }) => {
    const name = `${item.name} ${item.kitchen}`.toLowerCase()
    return terms.every(term => name.includes(term))
      && (!vegOnly || item.veg)
      && (!underBudget || costs(item.price, 1, a).campusTotal < budgetLimit)
  })
}
export function logistics(a: Assumptions, delay: number, synchronized: boolean, fixed = false) {
  const durations = prepTimes(a)
  const pickupTargets = [22, 28, 34]
  const cooking = pickupTargets.map((t, i) => (synchronized ? Math.max(0, t - durations[i] - 2) : 0) + (delay === 1 && i === 0 ? 10 : 0) - (delay === 3 && i === 2 ? 20 : 0))
  const ready = cooking.map((t, i) => t + durations[i])
  const pickups: number[] = []
  for (let i = 0; i < 3; i++) pickups.push(Math.max(ready[i], pickupTargets[i] + (delay === simulatedRiderDelay ? simulatedRiderDelayMinutes : 0), i ? pickups[i - 1] + 6 : 0))
  return ready.map((r, i) => {
    const pickup = fixed ? r : pickups[i]
    const arrival = fixed ? pickup + 9 : pickups[2] + 10
    const hold = pickup - r
    const holdRisk = hold > a.holding
    const late = arrival > a.deadline
    return { start: cooking[i], ready: r, pickup, arrival, hold, holdRisk, late, risk: holdRisk || late }
  })
}
export function clock(minutes: number) {
  return `${Math.floor(minutes / 60) % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${Math.floor(minutes / 60) % 24 >= 12 ? 'PM' : 'AM'}`
}
