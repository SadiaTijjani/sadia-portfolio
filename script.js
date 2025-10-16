const chatBtn = document.getElementById('chatBtn');
const chatbox = document.getElementById('chatbox');
const chatlog = document.getElementById('chatlog');
const userInput = document.getElementById('userInput');
const typing = document.getElementById('typing');

// ====== CHATBOT RESPONSES DATABASE ======
// This stores possible user inputs (keys) and Digital Sadia’s replies (values).
// If the user input matches a key, that response is shown. Otherwise, 'default' is used.

const responses = {
  "hi": "Hey there  👋! I'm Sadia's digital twin 🤖. Ask me anything about her background, projects, skills, interests, or even contact?",
  "background": "Sadia Tijjani is an international student from Ghana, who got introduced to computer science in her first year of college. It seemed so abstract to her. How does she learn all these methods, when to use what. She got scared. But the joy she had every time she got a code running got her going. Now here she is, creating me, her own chatbot!",
  "projects": "At her first ever hackathon (HackUMass), she was part of a team of 5 that built a parking lot finder for Mount Holyoke College. She had then gotten some knowledge on HTML, CSS, and Javascript. She, together with two other teammates then proceeded to build a Know My Right App at her second hackathon (HackHer). They used HTML, CSS, Javascript, and Python. They won the best DEI hack. Her first computer science award! Now she knows about github, and she now uses it to collaborate, store, and even manage her code! ",
  "skills": "If you mean hard skills, then she's fluent in Python and Java, and experienced in web design, and data structures. If you meant softskills, the Sadia is an excellent teammate. She believe in the power of multiple brains. Sadia is also really good at communication because she knows the a person's best way of relaying information they want others to know about. Sadia's creativity and problem solving, and analytical skills go hand-in-hand, because her creativity goes beyond tech. She loves to design! No matter what it is, she wants to think of a way to design it in the best way.",
  "interests": "Sadia has a variety of things that interests her. from travelling, to ice-hockey to beading. Did you know Sadia can make professional beaded bags? Oh yes she can, and she learnt it on her own. She also loves to listen to music, especially afro-beats. She really good with lyrics as well. I know what you are thinking,a multipotentialite. We are all thinking it, trust me.",
  "contact": "You can reach her at tijja24s@mtholyoke.edu or find her on LinkedIn!",
  "default": "Sorry, I didn't catch that! Try asking about 'projects', 'skills', or 'contact'."
};

chatBtn.addEventListener('click', () => chatbox.classList.toggle('show'));

// Listens for the 'Enter' key inside the input box
userInput.addEventListener('keypress', e => {
    // If the key pressed is 'Enter' and the input is not empty
    if (e.key === 'Enter' && userInput.value.trim() !== '') {
    //Get the user's message, and turn everything to lowercase
    const msg = userInput.value.toLowerCase();
    // Clear the input field after sending
    userInput.value = '';
    addMessage(`You: ${msg}`, 'user');

    typing.classList.remove('hidden');
    setTimeout(() => {
      typing.classList.add('hidden');
      const reply = responses[msg] || responses['default'];
      addMessage(`Digital Sadia: ${reply}`, 'bot');
    }, 900);
  }
});

function addMessage(text, sender) {
  const div = document.createElement('div');
  div.classList.add('message', sender);
  div.textContent = text;
  chatlog.appendChild(div);
  chatlog.scrollTop = chatlog.scrollHeight;
}
