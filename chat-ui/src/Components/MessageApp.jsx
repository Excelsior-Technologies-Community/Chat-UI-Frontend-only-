import React, { useState } from "react";

const MessageApp = () => {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    const handleSend = () => {
        if (message.trim() === "") return;

        setMessages([...messages, message]);
        setMessage(""); // clear input
    };

    return (
        <div
            style={{
                maxWidth: "400px",
                margin: "40px auto",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
                fontFamily: "sans-serif",
            }}
        >
            <h3 style={{ textAlign: "center" }}>Message Sender</h3>

            {/* Message List */}
            <div
                style={{
                    minHeight: "150px",
                    border: "1px solid #ccc",
                    padding: "10px",
                    borderRadius: "8px",
                    marginBottom: "20px",
                    overflowY: "auto",
                }}
            >
                {messages.length === 0 ? (
                    <p style={{ textAlign: "center", color: "#888" }}>No messages yet</p>
                ) : (
                    messages.map((msg, index) => (
                        <div
                            key={index}
                            style={{
                                background: "#eef2ff",
                                padding: "8px",
                                borderRadius: "6px",
                                marginBottom: "8px",
                            }}
                        >
                            {msg}
                        </div>
                    ))
                )}
            </div>

            {/* Input + Button */}
            <div style={{ display: "flex", gap: "10px" }}>
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                    style={{
                        flex: 1,
                        padding: "10px",
                        borderRadius: "6px",
                        border: "1px solid #aaa",
                    }}
                />

                <button
                    onClick={handleSend}
                    style={{
                        padding: "10px 18px",
                        background: "#4f46e5",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                    }}
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default MessageApp;
