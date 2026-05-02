import { sendToBackground } from "@plasmohq/messaging"
import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
  matches: ["https://www.amazon.in/*", "https://www.amazon.com/*"]
}



// 🧠 Extract product data
function scrapeProduct() {
  const title =
    document.querySelector("#productTitle")?.textContent?.trim() || ""

  // Weight / size (fallback safe)
  const sizeText =
    document
      .querySelector(
        "#inline-twister-expanded-dimension-text-size_name"
      )
      ?.textContent?.trim() || ""

  // Category (take last breadcrumb)
  const breadcrumbs = Array.from(
    document.querySelectorAll("#wayfinding-breadcrumbs_feature_div a")
  )

  const category =
    breadcrumbs[breadcrumbs.length - 1]?.textContent?.trim() || "Other"
  return { title, sizeText, category }
}

function getWeightFromDetails() {
  const rows = document.querySelectorAll(".product-facts-detail")

  for (const row of rows) {
    const text = row.textContent?.toLowerCase() || ""

    if (text.includes("item weight")) {
      const match = text.match(/(\d+(\.\d+)?)\s?(g|kg)/)

      if (match) {
        const value = parseFloat(match[1])
        const unit = match[3]

        if (unit === "g") {
          return value / 1000
        }

        if (unit === "kg") {
          return value
        }
      }
    }
  }

  return null
}

function parseSizeToKg(text: string) {
  if (!text) return null

  const t = text.toLowerCase()

  // 1L / 1 litre
  const litre = t.match(/(\d+(\.\d+)?)\s?(l|litre|liter)/)
  if (litre) return parseFloat(litre[1]) // 1L ≈ 1kg

  // ml
  const ml = t.match(/(\d+(\.\d+)?)\s?ml/)
  if (ml) return parseFloat(ml[1]) / 1000

  // g / kg
  const gkg = t.match(/(\d+(\.\d+)?)\s?(g|kg)/)
  if (gkg) {
    const v = parseFloat(gkg[1])
    return gkg[3] === "g" ? v / 1000 : v
  }

  return null
}

function getPackMultiplier(text: string) {
  const match = text.toLowerCase().match(/pack of (\d+)/)
  return match ? parseInt(match[1]) : 1
}

// 🧠 Convert size → weight (very basic parsing)
function extractWeight(sizeText: string, category: string) {
  // 1. real weight
  const detailWeight = getWeightFromDetails()
  if (detailWeight) return detailWeight

  // 2. parse size
  const baseWeight = parseSizeToKg(sizeText)
  if (baseWeight) {
    const multiplier = getPackMultiplier(sizeText)
    return baseWeight * multiplier
  }

  // 3. fallback by category
  const cat = category.toLowerCase()

  if (cat.includes("shirt") || cat.includes("clothing")) return 0.3
  if (cat.includes("shoe") || cat.includes("sneaker")) return 0.6
  if (cat.includes("phone") || cat.includes("smartphone")) return 0.2
  if (cat.includes("electronics")) return 1.5
  if (cat.includes("oil") || cat.includes("liquid")) return 1

  return 0.5
}

// 🧠 Carbon calculation
function calculateCarbon(weight: number, category: string) {
  const cat = category.toLowerCase()
  let multiplier = 2

  if (
    cat.includes("shirt") ||
    cat.includes("clothing") ||
    cat.includes("fashion") ||
    cat.includes("shoe") ||
    cat.includes("sneaker")
  ) {
    multiplier = 8
  } else if (
    cat.includes("electronics") ||
    cat.includes("phone") ||
    cat.includes("smartphone") ||
    cat.includes("laptop")
  ) {
    multiplier = 5
  }

  return weight * multiplier
}

// 🛒 Attach Add-to-Cart listener
function attachListener() {
  const btn =
    document.querySelector("#add-to-cart-button") ||
    document.querySelector("input.a-button-input")

  if (!btn) {
    console.log("❌ Add to cart button not found")
    return
  }

  btn.addEventListener("click", async () => {
    console.log("🛒 Add to cart clicked")

    const { title, sizeText, category } = scrapeProduct()

    if (!title) {
      console.log("❌ No product title")
      return
    }

    const weight = extractWeight(sizeText,category)
    const carbon = calculateCarbon(weight, category)

    console.log({ title, sizeText, category, weight, carbon })

    await sendToBackground({
      name: "add-product",
      body: {
        title,
        category,
        carbon
      }
    })
  })
}


// window.addEventListener("load" ,() => {
//     const { title, sizeText, category } = scrapeProduct()
//      const weight = extractWeight(sizeText,category)
//     const carbon = calculateCarbon(weight, category)
//     console.log({ title, sizeText, category, weight, carbon })


// })



// ⏳ Wait for DOM
setTimeout(() => {
  attachListener()
}, 2000)