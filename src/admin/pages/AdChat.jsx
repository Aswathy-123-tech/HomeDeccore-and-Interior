import React, { useEffect, useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
// import { io } from "socket.io-client";
import { serverUrl } from "../../services/serverUrl";
import AdminSidebar from "../components/AdminSidebar";

// const socket = io(serverUrl, { transports: ["websocket"], autoConnect: true });

const AdminChat = () => {
  const [activeUsers, setActiveUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState({});
  const [newMessage, setNewMessage] = useState("");
  const [notifications, setNotifications] = useState({});
  const messagesEndRef = useRef(null);

  // useEffect(() => {
  //   // ✅ Join admin room
  //   socket.emit("joinAdmin");

  //   // ✅ Get active users list
  //   socket.on("activeUsers", (users) => setActiveUsers(users));

  //   // ✅ Listen for new incoming messages
  //   socket.on("receiveMessage", (data) => {
  //     setMessages((prev) => {
  //       const userMsgs = prev[data.roomId] || [];
  //       return { ...prev, [data.roomId]: [...userMsgs, data] };
  //     });
  //   });

  //   // ✅ Notification for admin when user sends message
  //   socket.on("newUserMessage", ({ userEmail, preview }) => {
  //     setNotifications((prev) => ({
  //       ...prev,
  //       [userEmail]: (prev[userEmail] || 0) + 1,
  //     }));
  //   });

  //   return () => {
  //     socket.off("receiveMessage");
  //     socket.off("activeUsers");
  //     socket.off("newUserMessage");
  //   };
  // }, []);

  // useEffect(() => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  // }, [messages, selectedUser]);

  // const handleSend = () => {
  //   if (!newMessage.trim() || !selectedUser) return;
  //   const msg = {
  //     roomId: selectedUser,
  //     sender: "admin",
  //     text: newMessage,
  //     timestamp: new Date().toISOString(),
  //   };
  //   socket.emit("sendMessage", msg);
  //   setMessages((prev) => ({
  //     ...prev,
  //     [selectedUser]: [...(prev[selectedUser] || []), msg],
  //   }));
  //   setNewMessage("");
  // };

  // const handleImageUpload = (e) => {
  //   const file = e.target.files[0];
  //   if (!file || !selectedUser) return;
  //   const imageUrl = URL.createObjectURL(file);
  //   const msg = {
  //     roomId: selectedUser,
  //     sender: "admin",
  //     image: imageUrl,
  //     timestamp: new Date().toISOString(),
  //   };
  //   socket.emit("sendMessage", msg);
  //   setMessages((prev) => ({
  //     ...prev,
  //     [selectedUser]: [...(prev[selectedUser] || []), msg],
  //   }));
  // };

  // const selectUser = (user) => {
  //   setSelectedUser(user);
  //   setNotifications((prev) => ({ ...prev, [user]: 0 })); // clear notifications
  // };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] min-h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex flex-col lg:flex-row">
        {/* ✅ User list */}
        <div className="w-full lg:w-64 bg-gray-200 p-4 border-r">
          <h2 className="text-lg font-bold mb-3">Clients</h2>
          {activeUsers.length === 0 ? (
            <p>No active users</p>
          ) : (
            <ul>
              {activeUsers.map((user) => (
                <li
                  key={user}
                  onClick={() => selectUser(user)}
                  className={`p-2 rounded cursor-pointer flex justify-between items-center ${
                    selectedUser === user
                      ? "bg-gray-400"
                      : "hover:bg-gray-300"
                  }`}
                >
                  <span>{user}</span>
                  {notifications[user] > 0 && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {notifications[user]}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ✅ Chat section */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 bg-gray-800 text-white font-bold">
            {selectedUser ? `Chat with ${selectedUser}` : "Select a user"}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {selectedUser &&
              (messages[selectedUser] || []).map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.sender === "admin" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`p-3 rounded-lg shadow-md max-w-[80%] ${
                      msg.sender === "admin"
                        ? "bg-gray-800 text-white"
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

          {selectedUser && (
            <div className="p-3 border-t flex gap-2 bg-white">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type message..."
                className="flex-1 border px-3 py-2 rounded focus:ring-2 focus:ring-gray-400"
              />
              <label className="bg-gray-200 p-2 rounded cursor-pointer hover:bg-gray-300">
                <FontAwesomeIcon icon={faImage} />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              <button
                onClick={handleSend}
                className="bg-gray-800 text-white px-3 py-2 rounded hover:bg-gray-700"
              >
                <FontAwesomeIcon icon={faPaperPlane} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminChat;
