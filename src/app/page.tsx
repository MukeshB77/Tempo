"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const carouselNFTs = [
  "Neon Ape #234",
  "Cyber Punk #102",
  "Pixel Skull #991",
  "Meta Dragon #77",
]

const trending = [
  { name: "Neon Ape", img: "https://picsum.photos/200?1", trend: "+18%" },
  { name: "Cyber Punk", img: "https://picsum.photos/200?2", trend: "+25%" },
  { name: "Pixel Skull", img: "https://picsum.photos/200?3", trend: "+12%" },
  { name: "Meta Dragon", img: "https://picsum.photos/200?4", trend: "+9%" },
  { name: "Ghost NFT", img: "https://picsum.photos/200?5", trend: "+31%" },
]

const nftGrid = Array.from({ length: 8 }, (_, i) => ({
  name: `NFT #${i + 1}`,
  img: `https://picsum.photos/600?random=${i}`,
}))

export default function Page() {
  const [index, setIndex] = useState(0)

  // AUTO CAROUSEL
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % carouselNFTs.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white">
      {/* 🔒 STICKY SEARCH HEADER */}
      <header className="sticky top-0 z--1 ml-16 border-b border-white/10 bg-black px-6 py-4">
  <div className="flex items-center gap-4">
    <Input
      placeholder="Search NFTs, collections..."
      className="max-w-md bg-black text-white"
    />
    <Button
      variant="outline"
      className="border-white/20 text-white"
    >
      Search
    </Button>
  </div>
</header>


      {/* MAIN CONTENT */}
      <div className="px-6 py-6">
        {/* TOP SECTION */}
        <div className="grid grid-cols-12 gap-6">
          {/* BIG CAROUSEL (LEFT ALIGNED FIXED) */}
          <Card className="col-span-9 rounded-2xl bg-white text-black">
            <CardContent className="flex h-[360px] flex-col justify-center px-10">
              <p className="text-sm text-muted-foreground">
                Top Selling NFT
              </p>
              <h1 className="mt-2 text-4xl font-bold">
                {carouselNFTs[index]}
              </h1>
            </CardContent>
          </Card>

          {/* TRENDING LIST */}
          <div className="col-span-3 flex flex-col gap-4">
            {trending.map((nft) => (
              <Card
                key={nft.name}
                className="rounded-xl bg-white text-black"
              >
                <CardContent className="flex items-center gap-4 p-3">
                  <img
                    src={nft.img}
                    className="h-12 w-12 rounded-md object-cover"
                  />
                  <div>
                    <p className="font-semibold">{nft.name}</p>
                    <p className="text-sm text-green-600">
                      {nft.trend}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* NFT GRID → 4 PER ROW, 2 ROWS */}
        <div className="mt-10 grid grid-cols-4 gap-6">
          {nftGrid.map((nft) => (
            <Card
              key={nft.name}
              className="overflow-hidden rounded-xl bg-white text-black"
            >
              <CardContent className="p-0">
                <img
                  src={nft.img}
                  className="aspect-square w-full object-cover"
                />
                <div className="p-3 font-semibold">
                  {nft.name}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
