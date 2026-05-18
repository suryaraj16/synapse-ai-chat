import React, { useEffect, useState } from "react";
import socket from "../socket";
import axios from "axios";
import { FaPaperPlane } from "react-icons/fa";
import EmojiPicker from "emoji-picker-react";

const Chat = () => {

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [showEmoji, setShowEmoji] = useState(false);

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {

        fetchMessages();

        socket.on("receive_message", (data) => {

            setMessages((prev) => [...prev, data]);

        });

        return () => {

            socket.off("receive_message");

        };

    }, []);

    const fetchMessages = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/messages"
            );

            setMessages(res.data);

        } catch (error) {

            console.log(error);

        }
    };

    const addEmoji = (emojiData) => {

        setMessage((prev) => prev + emojiData.emoji);

    };

    const sendMessage = () => {

        if (!message.trim()) return;

        const messageData = {

            sender: user?.name || "User",
            text: message,

        };

        socket.emit("send_message", messageData);

        setMessage("");

    };

    return (

        <div
            style={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#020617",
            }}
        >

            <div
                style={{
                    width: "550px",
                    height: "760px",
                    background: "#1e293b",
                    borderRadius: "20px",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                }}
            >

                <h1
                    style={{
                        color: "white",
                        textAlign: "center",
                        padding: "20px",
                    }}
                >
                    Synapse AI Chat
                </h1>

                <div
                    style={{
                        flex: 1,
                        overflowY: "auto",
                        padding: "20px",
                    }}
                >

                    {messages.map((msg, index) => (

                        <div
                            key={index}
                            style={{
                                display: "flex",
                                justifyContent:
                                    msg.sender === user?.name
                                        ? "flex-end"
                                        : "flex-start",
                                marginBottom: "15px",
                            }}
                        >

                            <div
                                style={{
                                    background:
                                        msg.sender === user?.name
                                            ? "#3b82f6"
                                            : "#334155",
                                    color: "white",
                                    padding: "15px",
                                    borderRadius: "15px",
                                    maxWidth: "70%",
                                }}
                            >

                                <b>{msg.sender}</b>

                                <p>{msg.text}</p>

                            </div>

                        </div>

                    ))}

                </div>

                <div
                    style={{
                        display: "flex",
                        padding: "15px",
                        background: "#111827",
                        position: "relative",
                    }}
                >

                    <button
                        onClick={() =>
                            setShowEmoji(!showEmoji)
                        }
                        style={{
                            marginRight: "10px",
                            border: "none",
                            borderRadius: "10px",
                            padding: "10px",
                            cursor: "pointer",
                            fontSize: "20px",
                        }}
                    >

                        😊

                    </button>

                    {showEmoji && (

                        <div
                            style={{
                                position: "absolute",
                                bottom: "70px",
                                left: "10px",
                            }}
                        >

                            <EmojiPicker
                                onEmojiClick={addEmoji}
                            />

                        </div>

                    )}

                    <input
                        type="text"
                        placeholder="Type message..."
                        value={message}
                        onChange={(e) =>
                            setMessage(e.target.value)
                        }
                        style={{
                            flex: 1,
                            padding: "15px",
                            borderRadius: "10px",
                            border: "none",
                            outline: "none",
                        }}
                    />

                    <button
                        onClick={sendMessage}
                        style={{
                            marginLeft: "10px",
                            padding: "15px",
                            border: "none",
                            borderRadius: "10px",
                            background: "#3b82f6",
                            color: "white",
                            cursor: "pointer",
                        }}
                    >

                        <FaPaperPlane />

                    </button>

                </div>

            </div>

        </div>
    );
};

export default Chat;