import { useState } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { COINS } from "./data/coins"
import { useBinanceTrades } from "./hooks/binanceTrades"
import Home from "./pages/Home"
import CoinDetail from "./pages/CoinDetail"
import Loading from "./components/Loading"

export default function App() {
  const [prices, setPrices] = useState({})
  const [loaded, setLoaded] = useState(false)

  useBinanceTrades(COINS, (symbol, price) => {
    setPrices(prev => {
      const list = prev[symbol] || []
      const newList = [
        ...list,
        {
          time: new Date().toLocaleTimeString(),
          price,
        },
      ].slice(-50)

      if (!loaded) setLoaded(true)

      return {
        ...prev,
        [symbol]: newList,
      }
    })
  })

  if (!loaded) return <Loading />

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/coin" element={<Navigate to="/" replace />} />
      <Route
        path="/coin/:symbol"
        element={<CoinDetail prices={prices} />}
      />
    </Routes>
  )
}