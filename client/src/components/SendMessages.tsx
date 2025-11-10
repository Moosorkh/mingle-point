import { useMutation } from "@apollo/client";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { SEND_MESSAGE } from "../utils/mutations";
import { SendMessageProps } from "../interfaces/SendMessageProps";

function SendMessage({
  receiver,
  message,
  setMessage,
  onSendMessage,
}: SendMessageProps) {
  const { username } = useContext(UserContext);
  const [sendMessage] = useMutation(SEND_MESSAGE);

  const handleSendMessage = async () => {
    if (message.trim() === "") return;
    try {
      await sendMessage({
        variables: {
          content: message,
          sender: username,
          username: receiver,
        },
      });
      setMessage("");
      onSendMessage(message);
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex gap-2 items-center">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Type your message..."
        className="flex-1 p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
      />
      <button
        onClick={handleSendMessage}
        disabled={!message.trim()}
        className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
      >
        Send
      </button>
    </div>
  );
}

export default SendMessage;
