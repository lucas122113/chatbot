const API_KEY ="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"

async function sendMessage() {
 const input = document.getElementById('user-input');
 const message = input.Value;
 if(!message) return;

 appendMessage('usuario', message);
 input.Value="";

 const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
 method: "POST",
 headers:{
    "Authorization":`Bearer${API_KEY}`,
    "Content-Type":"application/json"
 },

 body: JSON.stringify({
    model:"llama-3.1-8b-instant",
    messages: [{role: "user", content:message}]
  })

  });  

  const data = response.json();
  const aiResponse = data.choice[0].message.content;

  appendMessage("Groq IA", aiResponse);
}
 function appendMessage(sender,text){
    const window = document.getElementById("chat-window");
    window.innerHTML += `<p><strong> ${sender}:</strong> ${text}</p>`
    window.scrollTop = window.scrollHeight;
}