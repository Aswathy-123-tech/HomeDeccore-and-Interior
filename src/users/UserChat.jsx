import React, { useEffect, useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
// import { io } from "socket.io-client";
import { serverUrl } from "../services/serverUrl";
import UserSideBar from "./component/UserSideBar";

// ✅ Logged-in user's email
// const USER_EMAIL = localStorage.getItem("email") || "testuser@gmail.com";
// const STORAGE_KEY = `chatMessages_${USER_EMAIL}`;

// ✅ Get token from sessionStorage and pass in auth
const token = sessionStorage.getItem("token");

// const socket = io(serverUrl, {
//   transports: ["websocket"],
//   autoConnect: true,
//   auth: { token }, // 🔒 send token to backend for verification
// });

const UserChat = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  // ==========================
  // Load old messages & handle new ones
  // ==========================
  // useEffect(() => {
  //   const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  //   setMessages(stored);

  //   // const handleReceive = (data) => {
  //     // only show if message is for this user
  //     if (data.roomId === USER_EMAIL) {
  //       setMessages((prev) => {
  //         const updated = [...prev, data];
  //         localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  //         return updated;
  //       });
  //     }
  //   };

  //   socket.on("receiveMessage", handleReceive);

  //   return () => {
  //     socket.off("receiveMessage", handleReceive);
  //   };
  // }, []);

  // ==========================
  // Scroll to bottom when messages update
  // ==========================
  // useEffect(() => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  // }, [messages]);

  // ==========================
  // Send text message
  // ==========================
  // const sendText = () => {
  //   if (!newMessage.trim()) return;

  //   const msg = {
  //     roomId: USER_EMAIL,
  //     sender: "user",
  //     text: newMessage,
  //     timestamp: new Date().toISOString(),
  //   };

  //   socket.emit("sendMessage", msg);
  //   setMessages((prev) => {
  //     const updated = [...prev, msg];
  //     localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  //     return updated;
  //   });
  //   setNewMessage("");
  // };

  // ==========================
  // Send image message
  // // ==========================
  // const sendImage = (e) => {
  //   const file = e.target.files[0];
  //   if (!file) return;
  //   const img = URL.createObjectURL(file);

  //   const msg = {
  //     roomId: USER_EMAIL,
  //     sender: "user",
  //     image: img,
  //     timestamp: new Date().toISOString(),
  //   };

  //   socket.emit("sendMessage", msg);
  //   setMessages((prev) => {
  //     const updated = [...prev, msg];
  //     localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  //     return updated;
  //   });
  // };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <UserSideBar />

      {/* Chat Area */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <div className="p-4 bg-gray-600 text-white font-semibold text-center">
          Chat with Designer
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`p-3 rounded-lg shadow-md max-w-[80%] ${
                  msg.sender === "user"
                    ? "bg-gray-600 text-white"
                    : "bg-white text-gray-800"
                }`}
              >
                {msg.text && <p>{msg.text}</p>}
                {msg.image && (
                  <img
                    src={msg.image}
                    alt="uploaded"
                    className="rounded mt-2 max-h-48"
                  />
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 border-t flex gap-2 bg-white">
          <input
            type="text"
            value={newMessage}
            placeholder="Type a message..."
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendText()}
            className="flex-1 border px-3 py-2 rounded focus:ring-2 focus:ring-gray-400"
          />

          <label className="bg-gray-200 p-2 rounded cursor-pointer hover:bg-gray-300">
            <FontAwesomeIcon icon={faImage} />
            <input
              type="file"
              accept="image/*"
              onChange={sendImage}
              className="hidden"
            />
          </label>

          <button
            onClick={sendText}
            className="bg-gray-600 text-white px-3 py-2 rounded hover:bg-gray-700"
          >
            <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserChat;
