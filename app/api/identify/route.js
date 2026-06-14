import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const image = formData.get("image");

    if (!image) {
      return Response.json(
        { error: "Gambar tidak ditemukan" },
        { status: 400 }
      );
    }

    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const genAI = new GoogleGenerativeAI(
      process.env.GEMINI_API_KEY
    );

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
Anda adalah ahli tanaman dan penyakit tanaman.

Analisis gambar tanaman secara visual.

Tentukan status tanaman berdasarkan aturan berikut:

- Gunakan "Sehat" HANYA jika tidak terlihat bercak, lubang, busuk, jamur, daun rusak, buah rusak, perubahan warna parah, atau tanda serangga.
- Gunakan "Terkena Hama/Penyakit" jika terlihat ada lubang, bercak, busuk, jamur, buah rusak, daun menguning parah, daun berlubang, atau dugaan serangan serangga.
- Gunakan "Tidak Yakin" jika gambar tidak jelas, blur, terlalu gelap, atau objek tanaman tidak terlihat jelas.

Jika field "pest" berisi hama/penyakit, maka field "status" WAJIB "Terkena Hama/Penyakit".

Balas HANYA JSON valid tanpa markdown:

{
  "name": "",
  "scientific": "",
  "type": "",
  "accuracy": "",
  "status": "",
  "condition": "",
  "care": [
    "",
    "",
    "",
    ""
  ],
  "pest": "",
  "symptoms": "",
  "solution": "",
  "note": ""
}
`;

    let result;

for (let i = 0; i < 3; i++) {
  try {
    result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: buffer.toString("base64"),
          mimeType: image.type,
        },
      },
    ]);

    break;
  } catch (error) {
    if (i === 2) throw error;

    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
}

    const text = result.response.text();

    const cleanText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(cleanText);

const pestText = (parsed.pest || "").toLowerCase();

const indikasiHama =
  pestText.includes("hama") ||
  pestText.includes("penyakit") ||
  pestText.includes("ulat") ||
  pestText.includes("kutu") ||
  pestText.includes("jamur") ||
  pestText.includes("busuk") ||
  pestText.includes("bercak") ||
  pestText.includes("penggerek") ||
  pestText.includes("rusak");

if (indikasiHama) {
  parsed.status = "Terkena Hama/Penyakit";
}

console.log(parsed);

return Response.json({
  success: true,
  result: parsed,
});


  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message:
          "AI Gemini sedang tidak tersedia atau kuota API habis. Silakan coba lagi nanti."
      },
      {
        status: 503
      }
    );
  }
}