import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function CoinList({ coins }) {
  return (
    <div className="flex flex-col gap-3">
      {coins.map((coin) => (
        <Link key={coin} to={`/coin/${coin}`}>
          <Button
            variant="secondary"
            className="w-full justify-start"
          >
            {coin.toUpperCase()}
          </Button>
        </Link>
      ))}
    </div>
  )
}