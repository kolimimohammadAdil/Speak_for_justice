import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages, language } = await req.json();

    let responseText = "";

    // MOCK NLP State Machine Logic evaluating context missing information
    if (messages.length <= 2) {
      // First reply: Ask for location/time if missing
      const responses: Record<string, string> = {
        en: "I've noted that. Could you please provide the exact location and time of the incident?",
        hi: "मैंने इसे नोट कर लिया है। क्या आप कृपया घटना का सटीक स्थान और समय बता सकते हैं?",
        te: "నేను దీన్ని గమనించాను. దయచేసి సంఘటన జరిగిన ఖచ్చితమైన ప్రదేశం మరియు సమయం అందించగలరా?"
      };
      // @ts-ignore
      responseText = responses[language] || responses["en"];
    } else if (messages.length <= 4) {
      // Second reply: Ask for suspect details
      const responses: Record<string, string> = {
        en: "Thank you. Did you see any suspects or have any identifying details (like a license plate or appearance)?",
        hi: "धन्यवाद। क्या आपने किसी संदिग्ध को देखा या कोई पहचान विवरण (जैसे लाइसेंस प्लेट या रूप-रंग) है?",
        te: "ధన్యవాదాలు. మీరు ఏమైనా అనుమానితులను చూశారా లేదా ఏవైనా గుర్తింపు వివరాలు ఉన్నాయా?"
      };
      // @ts-ignore
      responseText = responses[language] || responses["en"];
    } else {
      // Final confirmation
      const responses: Record<string, string> = {
        en: "Thank you. I have enough information. I am officially filing your complaint now. Your reference ID will be generated shortly.",
        hi: "धन्यवाद। मेरे पास पर्याप्त जानकारी है। मैं अब आधिकारिक तौर पर आपकी शिकायत दर्ज कर रहा हूँ। आपकी संदर्भ आईडी जल्द ही जनरेट की जाएगी।",
        te: "ధన్యవాదాలు. నా దగ్గర తగినంత సమాచారం ఉంది. నేను ఇప్పుడు అధికారికంగా మీ ఫిర్యాదును నమోదు చేస్తున్నాను."
      };
      // @ts-ignore
      responseText = responses[language] || responses["en"];
    }

    // Simulate API delay imitating LLM inference
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({ 
      role: 'assistant', 
      content: responseText 
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process chat' }, { status: 500 });
  }
}
