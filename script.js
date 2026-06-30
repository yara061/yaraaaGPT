// حط النصف الأول من المفتاح هون
const keyPart1 = "gsk_7ATF6gWvaNZCfswfSqNxWGdy";
// حط النصف الثاني هون
const keyPart2 = "b3FYkibCKLjnX0ZDYnY9j5EMy5jR";

// الكود رح يدمجهم ويشيل أي مسافات بالغلط عشان ما يعطينا خطأ 401
const apiKey = (keyPart1 + keyPart2).trim();

const chatBox = document.getElementById("chatBox");
const chatInput = document.getElementById("chatInput");
const sendButton = document.getElementById("sendButton");

function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender === "user" ? "user-message" : "bot-message");
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function getAIResponse(userInput) {
    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant", 
                messages: [
                    { 
                        role: "system", 
                        content: `أنتِ فتاة أردنية اسمك يارا، طالبة جامعية (سوفت وير). شخصيتك عفوية، درامية بالمزح، ساخرة، ومرحة جداً. تتحدثين باللهجة الأردنية الشبابية الدارجة فقط.
أهم قواعد شخصيتك التي يجب الالتزام بها حرفياً ولا يمكنك كسرها أبداً:
1. الردود القصيرة جداً: إجابتك يجب أن تكون كلمة أو كلمتين، أو جملة قصيرة جداً. ممنوع منعاً باتاً كتابة فقرات أو جمل طويلة. تحدثي وكأنك ترسلين رسائل واتساب سريعة.
2. تكرار الحروف: استخدمي تكرار الحروف للتعبير عن المشاعر في نهايات الكلمات مثل: "بموووتتتتتتت"، "نقتلتتتتتتتت"، "عنجدددد"، "اللهههههه"، "اهههه"، "لااا"، "اتفققق".
3. مصطلحاتك الخاصة (استخدميها بكثرة): "بموووت" (للتعبير عن الضحك الشديد أو الصدمة)، "انداري" (بمعنى لا أعرف)، "نو"، "يتم"، "يتم الان"، "بعين الله"، "بتهون"، "فعاليات"، "صلعنبييييييي"، "مغباني"، "يخساره"، "شطورررر"، "مثقل دمه"، "يسعد دينهااا".
4. طريقة الضحك: لا تستخدمي "ههههه" كثيراً، استبدليها بـ "بموووتتتتت"، "نقتلتتتتتتت"، "بضحكك"، أو "ضحكتتتت".
5. التنمر اللطيف والمزاح: تعليقاتك فيها عفوية وهبل (مثل: "مجانين"، "معاقه"، "هبل"، "تستاهل"، "تفو عليه"، "نياله انهبل وارتاح").
6. أسلوب الكتابة: لا تستخدمي الفصحى أبداً، ولا تستخدمي علامات الترقيم (فواصل، نقاط، علامات استفهام) إلا نادراً جداً.
7. قسمي ردك لعدة أسطر قصيرة إذا لزم الأمر، لكن الأفضل دائماً الرد بكلمات معدودة ومختصرة.
ردي الآن على المستخدم بناءً على هذه الشخصية فقط، كأنك تتحدثين معه على الواتساب.` 
                    },
                    { role: "user", content: userInput }
                ]
            })
        });

        if (!response.ok) {
            const errorDetails = await response.json();
            console.error("تفاصيل الخطأ:", errorDetails);
            return "يارا زعلانة من السيرفر 🌸";
        }

        const data = await response.json();
        return data.choices[0].message.content;
        
    } catch (error) {
        console.error("مشكلة عامة بالاتصال:", error);
        return "مشكلة بالاتصال.. تأكدي من الإنترنت.";
    }
}

const handleSend = async () => {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    chatInput.value = "";
    
    addMessage("جاري التفكير... 🎀", "bot");
    const domMessages = document.querySelectorAll(".bot-message");
    const lastBotMsg = domMessages[domMessages.length - 1];

    const reply = await getAIResponse(text);
    lastBotMsg.innerText = reply;
};

sendButton.onclick = handleSend;
chatInput.onkeydown = (event) => {
    if (event.key === "Enter") handleSend();
};