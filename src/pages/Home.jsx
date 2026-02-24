import CoinList from "../components/CoinList"
import { COINS } from "../data/coins"

export default function Home() {
  return (
    <div className="min-h-screen p-4">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          CoinChart
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Binance canlı işlem verileriyle kripto para fiyatlarını ve grafiklerini takip edin.
        </p>
      </header>

      <div className="grid grid-cols-4 gap-4">
        <div className="col-span-2 flex items-center justify-center text-muted-foreground">
          Merhaba, Binance'dan gelen verileri görüntülemek için bir coin seçiniz.
        </div>

        <div className="col-span-2 max-w-xs">
          <CoinList coins={COINS} />
        </div>
      </div>
    </div>
  )
}