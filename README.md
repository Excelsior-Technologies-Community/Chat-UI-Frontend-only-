# React Message Sender App

This project demonstrates a simple and interactive **Message Sender Application**
built using\
**React Hooks, dynamic rendering, and clean inline UI styling**.

## 🚀 Features

- Add and display messages instantly\
- Auto-clear input after sending\
- Scrollable message area\
- Clean and minimal UI card layout\
- Fully responsive\
- Beginner-friendly logic

------------------------------------------------------------------------

## 📸 Message App Preview

### Empty Message List
![alt text](Task-10.jpg)

### Typing a Message
![alt text](Task-10-1.jpg)

### Message Added
![alt text](Task-10-2.jpg)

### Multiple Messages View
![alt text](Task-10-3.jpg)

------------------------------------------------------------------------

## 📁 File Structure

/src
└── components
└── MessageApp.jsx

markdown
Copy code

------------------------------------------------------------------------

## 📦 Installation

```bash
npm install
▶ Usage
Import the component into your React project:

jsx
Copy code
import MessageApp from "./components/MessageApp";

function App() {
  return (
    <div>
      <MessageApp />
    </div>
  );
}

export default App;

------------------------------------------------------------------------

🧠 How It Works
1️⃣ State Management
Two states are used:

jsx
Copy code
const [message, setMessage] = useState("");
const [messages, setMessages] = useState([]);
2️⃣ Sending a Message
Checks if user typed something, then adds it to the list:

jsx
Copy code
const handleSend = () => {
  if (message.trim() === "") return;

  setMessages([...messages, message]);
  setMessage(""); // clears input
};
3️⃣ Rendering Messages
Dynamically displays all messages:

jsx
Copy code
messages.map((msg, index) => (
  <div key={index} style={{ background: "#eef2ff", padding: "8px" }}>
    {msg}
  </div>
))
If no messages exist:

jsx
Copy code
<p>No messages yet</p>
4️⃣ Scrollable List Container
jsx
Copy code
style={{
  minHeight: "150px",
  border: "1px solid #ccc",
  overflowY: "auto",
}}
5️⃣ Input + Button Layout
jsx
Copy code
<div style={{ display: "flex", gap: "10px" }}>
  <input ... />
  <button onClick={handleSend}>Send</button>
</div>

------------------------------------------------------------------------

📚 Description
This component is perfect for chat UI demos, messaging widgets, form practice, or React state-handling exercises.
It is simple, clean, and easy to extend (e.g., timestamps, delete button, animations, backend integration).