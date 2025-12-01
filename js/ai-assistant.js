// AI Assistant Logic (Gemini API)

const AIAssistant = {
    generate: async (prompt, apiKey) => {
        // --- Mock Mode for Testing ---
        if (apiKey === 'demo' || prompt.toLowerCase().startsWith('demo') || prompt.toLowerCase().startsWith('test')) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // Pick a random template
                    const randomTemplate = Templates[Math.floor(Math.random() * Templates.length)];
                    resolve({
                        templateId: randomTemplate.id,
                        color: randomTemplate.previewColor,
                        textColor: ['#ffffff', '#000000', '#1f2937'][Math.floor(Math.random() * 3)],
                        font: ['font-sans', 'font-amiri', 'font-lateef'][Math.floor(Math.random() * 3)],
                        tagline: 'ئەمە نموونەیەکی تاقیکارییە بۆ دڵنیابوونەوە لە کارکردنی سیستمەکە.'
                    });
                }, 1500); // Simulate network delay
            });
        }

        if (!apiKey) {
            throw new Error('تکایە سەرەتا کلیل (API Key) داخڵ بکە.');
        }

        // 1. Prepare Context (Available Templates)
        // We only send minimal info to save tokens
        const availableTemplates = Templates.map(t => ({
            id: t.id,
            name: t.name,
            category: t.category,
            style: t.previewColor // hint at style
        }));

        // 2. Construct System Prompt
        const systemPrompt = `
        You are a professional Business Card Designer AI.
        Your goal is to analyze the user's request and generate a JSON configuration for a business card.
        
        User Request: "${prompt}"

        Available Templates:
        ${JSON.stringify(availableTemplates)}

        Instructions:
        1. Select the most suitable 'templateId' from the list above based on the user's description (e.g., "modern", "luxury", "simple").
        2. Choose a 'color' (hex code) that matches the user's request or the industry standard.
        3. Choose a 'textColor' (hex code) that contrasts well with the background.
        4. Choose a 'font' from: ['font-sans', 'font-amiri', 'font-lateef', 'font-noto'].
        5. Write a short, catchy 'tagline' in Kurdish (Sorani) relevant to the business.

        Response Format (JSON ONLY, no markdown):
        {
            "templateId": "string",
            "color": "#hex",
            "textColor": "#hex",
            "font": "string",
            "tagline": "string"
        }
        `;

        // 3. Call Gemini API
        // Switching to standard gemini-pro for maximum compatibility
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: systemPrompt }]
                    }],
                    generationConfig: {
                        temperature: 0.7,
                        responseMimeType: "application/json"
                    }
                })
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.error?.message || 'Failed to connect to Gemini API');
            }

            const data = await response.json();
            const text = data.candidates[0].content.parts[0].text;

            // Parse JSON
            return JSON.parse(text);

        } catch (error) {
            console.error('AI Error:', error);
            throw error;
        }
    }
};
