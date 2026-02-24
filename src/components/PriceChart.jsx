import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

export default function PriceChart({ data }) {
  const prices = data.map((d) => d.price).filter((p) => typeof p === "number")
  const minPrice = prices.length ? Math.min(...prices) : 0
  const maxPrice = prices.length ? Math.max(...prices) : 0
  const padding = Math.max((maxPrice - minPrice) * 0.1, 1) /*fiyatın en düşük ve en yüksek değerleri arasındaki farkın %10'u*/
  const domainMin = minPrice - padding
  const domainMax = maxPrice + padding

  return (
    <ResponsiveContainer width="100%" height="100%" minHeight={400}>
      <LineChart data={data}>
        <XAxis dataKey="time" hide />
        <YAxis domain={[domainMin, domainMax]} />
        <Tooltip formatter={(value) => [Number(value).toLocaleString(), "Fiyat"]} />
        <Line type="monotone" dataKey="price" stroke="#4ade80" dot={false} strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  )
}