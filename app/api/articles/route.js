import { GoogleGenerativeAI } from "@google/generative-ai";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const keyword = searchParams.get("q") || "perawatan tanaman";

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
Buatkan 4 artikel edukasi singkat tentang "${keyword}" untuk aplikasi identifikasi tanaman.

Topik harus berkaitan dengan:
- identifikasi tanaman
- jenis tanaman
- perawatan tanaman
- hama tanaman
- penyakit tanaman
- solusi penanganan

Balas HANYA JSON valid tanpa markdown:

[
  {
    "title": "",
    "category": "",
    "desc": "",
    "tips": "",
    "date": "2026-06-11"
  }
]
`;

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    const cleanText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const articles = JSON.parse(cleanText);

    return Response.json({
      success: true,
      articles,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Gagal membuat artikel AI.",
      },
      { status: 500 }
    );
  }
}