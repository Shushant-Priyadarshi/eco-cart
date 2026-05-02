// background/messages/add-product.ts
import type { PlasmoMessaging } from "@plasmohq/messaging"
import { supabase } from "../../lib/supabase"
import { storage } from "~src/lib/storage"

const handler: PlasmoMessaging.MessageHandler = async (req, res) => {
  const { title, category, carbon } = req.body

  console.log("📦 Incoming:", title, category, carbon)

  const userId = await storage.get("userId")
  

  if (!userId) {
    console.log("❌ No user logged in")
    return res.send({ success: false })
  }

  // 🗄️ Insert into DB
  const { error } = await supabase.from("footprint_logs").insert([
    {
      user_id:userId,
      product_name: title,
      category,
      carbon_value: carbon
    }
  ])

  if (error) {
    console.error("❌ Insert failed:", error)
    return res.send({ success: false })
  }

  console.log("✅ Inserted successfully")

  res.send({ success: true })
}

export default handler