import { supabase } from "../../config/supabase";
import { PdfFile } from "./pdf.type";

export class PdfService {
  async uploadPdf(file: PdfFile) {
    if (file.mimetype !== "application/pdf") {
        throw new Error("Only PDF files are allowed");
    }

    const fileName = `${Date.now()}_${file.originalName}`;

    // Upload PDF file
    const { data: uploadData, error: uploadError } = await supabase.storage
        .from("pdfs")
        .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        cacheControl: "3600",
        });

    if (uploadError) throw uploadError;

    // Create signed URL for user access it for a short period
    const { data: urlData, error: urlError } = await supabase.storage
        .from("pdfs")
        .createSignedUrl(fileName, 60); // 60 seconds

    if (urlError) throw urlError;

    return { url: urlData.signedUrl };
}
}
