import React, { useEffect, useRef, useState } from "react";
import {
  Send,
  Image as ImageIcon,
  Bell,
} from "lucide-react";
import axios from "axios";
import { io } from "socket.io-client";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [image, setImage] = useState(null);

  const socket = useRef();

  const userId = "admin"; // replace with real auth later
  const receiverId = "user1";

  useEffect(() => {
    socket.current = io("http://localhost:5000");

    socket.current.emit("addUser", userId);

    socket.current.on("getUsers", (users) => {
      setOnlineUsers(users);
    });

    socket.current.on("getMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });
  }, []);

  // 🔥 Send message
  const sendMessage = async () => {
    if (!newMessage && !image) return;

    const message = {
      senderId: userId,
      receiverId,
      content: newMessage,
    };

    socket.current.emit("sendMessage", message);

    setMessages((prev) => [...prev, message]);
    setNewMessage("");
  };

  // 🔥 Image upload (base64 for now)
  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    if (file) reader.readAsDataURL(file);
  };

  return (
    <div className="h-screen bg-black text-white flex flex-col p-6">
      
      {/* Header */}
      <div className="flex justify-between mb-4">
        <h1>Chat</h1>
        <div className="flex items-center gap-2">
          <Bell />
          <span className="text-green-500">
            {onlineUsers.length} online
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-3 rounded ${
              m.senderId === userId
                ? "bg-green-500 text-black self-end"
                : "bg-gray-800"
            }`}
          >
            {m.content}
            {m.image && <img src={m.image} className="mt-2 w-40" />}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2 mt-4">
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-1 bg-gray-900 p-2"
        />

        <input type="file" onChange={handleImage} />

        <button onClick={sendMessage} className="bg-green-500 p-2">
          <Send />
        </button>
      </div>
    </div>
  );
}