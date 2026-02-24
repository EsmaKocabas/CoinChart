import { useState, useEffect } from 'react'
import { coins } from '../data/coins'
export const useBinanceTrades = (coins,onMessage) => {
    useEffect(() => {
    const streams = coins.map(c =>`${c}@trade`).join("/")
    const ws = new WebSocket(`wss://stream.binance.com:9443/stream?streams=${streams}`)
        ws.onmessage = (event) => {
            const json = JSON.parse(event.data) //veriye göre parse etmek
            const data = json.data 
            onMessage(data.s.toLowerCase(), Number( data.p))
        }
    return () => {ws.close()}
 },[])
}   