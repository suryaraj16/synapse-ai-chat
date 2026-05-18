const Message = require("../models/Message");

const askGemini = require("../ai/gemini");

const socketFunction = (io) => {

    io.on("connection", (socket) => {

        console.log("User Connected:", socket.id);

        socket.on("send_message", async (data) => {

            try {

                // SAVE MESSAGE TO DB
                const savedMessage =
                await Message.create({

                    sender: data.sender,

                    text: data.text,
                });

                // SEND SAVED MESSAGE
                io.emit(
                    "receive_message",
                    savedMessage
                );

                // AI MESSAGE
                if (
                    data.text.startsWith("@ai")
                ) {

                    const prompt =
                    data.text.replace("@ai", "");

                    const aiReply =
                    await askGemini(prompt);

                    const aiSaved =
                    await Message.create({

                        sender: "Synapse AI",

                        text: aiReply,
                    });

                    io.emit(
                        "receive_message",
                        aiSaved
                    );
                }

            } catch (error) {

                console.log(error);
            }
        });

        socket.on("disconnect", () => {

            console.log("User Disconnected");
        });
    });
};

module.exports = socketFunction;