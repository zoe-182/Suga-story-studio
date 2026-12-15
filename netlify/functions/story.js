exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  };
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers };
  if (event.httpMethod !== "POST")
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method tidak diizinkan." }),
    };
  const key = process.env.GEMINI_API_KEY;
  if (!key)
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({
        error:
          "API belum dipasang. Tambahkan GEMINI_API_KEY di Environment variables Netlify.",
      }),
    };
  try {
    const { title, idea, genre, style, count } = JSON.parse(event.body || "{}");
    if (!title || !idea)
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Judul dan ide cerita wajib diisi." }),
      };
    const prompt = `Buat paket produksi video cerita berbahasa Indonesia. Judul: ${title}. Genre: ${genre}. Gaya visual: ${style}. Ide: ${idea}. Buat tepat ${Math.min(
      Math.max(Number(count) || 8, 5),
      12
    )} adegan. Jaga konsistensi karakter dan lokasi. Balas HANYA JSON valid dengan struktur: {"synopsis":"...","script":"...","scenes":[{"name":"...","narration":"...","visual":"Prompt visual rinci dalam bahasa Inggris, jelaskan karakter, pakaian, lokasi, pencahayaan dan gaya yang konsisten","camera":"...","duration":8}]}. Jangan gunakan markdown.`;
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.8,
          },
        }),
      }
    );
    const raw = await response.json();
    if (!response.ok)
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({
          error:
            raw?.error?.message ||
            "Layanan AI menolak permintaan. Periksa kuota/model API.",
        }),
      };
    const text =
      raw.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") ||
      "";
    const result = JSON.parse(
      text
        .replace(/^```json\\s*/i, "")
        .replace(/```$/, "")
        .trim()
    );
    if (!Array.isArray(result.scenes))
      throw new Error("Format adegan dari AI tidak sesuai.");
    return { statusCode: 200, headers, body: JSON.stringify(result) };
  } catch (e) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Gagal memproses cerita: " + e.message }),
    };
  }
};
