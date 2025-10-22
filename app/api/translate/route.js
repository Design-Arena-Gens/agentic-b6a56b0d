export async function POST(request) {
  try {
    const { text, sourceLang, targetLang } = await request.json()

    // Using LibreTranslate API (free, open-source)
    const response = await fetch('https://libretranslate.com/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: targetLang,
        format: 'text',
      }),
    })

    const data = await response.json()

    return Response.json({
      translatedText: data.translatedText || text,
    })
  } catch (error) {
    return Response.json(
      { translatedText: 'Translation service temporarily unavailable.' },
      { status: 500 }
    )
  }
}
