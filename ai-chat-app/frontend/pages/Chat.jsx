import React, { useEffect, useState } from "react";

import axios from "axios";

import socket from "../socket";

import { FaPaperPlane } from "react-icons/fa";

const Chat = () => {

    const [message, setMessage] = useState("");

    const [messages, setMessages] = useState([]);

    const userData = localStorage.getItem("user");

    const user = userData
        ? JSON.parse(userData)
        : null;

    useEffect(() => {

        loadMessages();

        socket.on(
            "receive_message",
            (data) => {

                setMessages((prev) => [
                    ...prev,
                    data
                ]);
            }
        );

        return () => {

            socket.off("receive_message");
        };

    }, []);

    const loadMessages = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/messages"
            );

            setMessages(res.data);

        } catch (error) {

            console.log(error);
        }
    };

    const sendMessage = () => {

        if (!message.trim()) return;

        socket.emit(
            "send_message",
            {
                sender: user.name,
                text: message,
            }
        );

        setMessage("");
    };

    if (!user) {

        return (
            <div>
                Please Login Again
            </div>
        );
    }

    return (

        <div style={{
            background: "#0f172a",
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        }}>

            <div style={{
                width: "500px",
                height: "700px",
                background: "#1e293b",
                borderRadius: "20px",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
            }}>

                <div style={{
                    padding: "20px",
                    background: "#111827",
                    color: "white",
                    textAlign: "center",
                    fontSize: "28px",
                    fontWeight: "bold",
                }}>

                    Synapse AI Chat

                </div>

                <div style={{
                    flex: 1,
                    overflowY: "auto",
                    padding: "20px",
                }}>

                    {
                        messages.map((msg, index) => (

                            <div
                                key={index}

                                style={{
                                    display: "flex",

                                    justifyContent:

                                    msg.sender === user.name
                                    ? "flex-end"
                                    : "flex-start",

                                    marginBottom: "15px",
                                }}
                            >

                                <div style={{
                                    background:

                                    msg.sender === user.name
                                    ? "#3b82f6"
                                    : "#334155",

                                    color: "white",

                                    padding: "12px",

                                    borderRadius: "15px",

                                    maxWidth: "70%",
                                }}>

                                    <strong>
                                        {msg.sender}
                                    </strong>

                                    <p>
                                        {msg.text}
                                    </p>

                                </div>

                            </div>
                        ))
                    }

                </div>

                <div style={{
                    display: "flex",
                    padding: "15px",
                    background: "#111827",
                }}>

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