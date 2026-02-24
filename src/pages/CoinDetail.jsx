import { useParams, Link } from "react-router-dom"
import PriceChart from "../components/PriceChart"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function CoinDetail({ prices }) {
  const { symbol } = useParams()
  const data = prices[symbol]

  if (!data) return <div className="p-4">Veri yok</div> 

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-6">
      <div className="mb-4">
        <Link to="/">
          <Button variant="secondary">← Geri</Button>
        </Link>
      </div>

      <div className="flex-1 flex justify-center w-full min-h-0">
        <Card className="p-6 w-full max-w-[800px] flex flex-col space-y-6 min-h-[calc(100vh-6rem)]">
          <h1 className="text-2xl font-bold shrink-0">
            {symbol.toUpperCase()}
          </h1>

          <div className="flex-1 min-h-[400px]">
            <PriceChart data={data} />
          </div>

          <div className="shrink-0 h-64 overflow-auto border rounded-md">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="p-2 text-left">Saat</th>
                  <th className="p-2 text-left">Fiyat</th>
                </tr>
              </thead>
              <tbody>
                {data.slice().reverse().map((d, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-2">{d.time}</td> {/*saat ve fiyatın gösterilmesi*/}
                    <td className="p-2">{d.price}</td>  
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}