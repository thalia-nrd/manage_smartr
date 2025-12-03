import { supabaseClient } from "./supabase"

//not working yet - review avatar upload logic

export const uploadProfileImage = async (file: File, id: string) => {
  try {
    const { data: { user } } = await supabaseClient.auth.getUser()
    if (!user) {
      throw new Error("User must be signed in to upload")
    }

    const fileExt = file.name.split(".").pop()
    const filePath = `${user.id}/${Date.now()}.${fileExt}`

    const { error: uploadError } = await supabaseClient.storage
      .from("profile-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      })

    if (uploadError) throw uploadError

    const { data: publicData } = supabaseClient.storage
      .from("profile-images")
      .getPublicUrl(filePath)

    return {
      filePath,
      publicUrl: publicData.publicUrl,
    }
  } catch (err) {
    console.error("Upload failed:", err)
    return null
  }
}