import { useQuery, useSubscription } from "@apollo/client";
import { useEffect, useState } from "react";
import { toZonedTime } from "date-fns-tz";
import { format } from "date-fns";
import { GET_MESSAGES } from "../utils/queries";
import { MESSAGE_ADDED_SUBSCRIPTION } from "../utils/subscription.js";

function Messages({ sender, receiver }: { sender: string; receiver: string }) {
  const { data, loading, error } = useQuery(GET_MESSAGES, {
    variables: { sender, receiver },
    fetchPolicy: "network-only",
  });

  const { data: subscriptionData, error: subscriptionError } = useSubscription(
    MESSAGE_ADDED_SUBSCRIPTION
  );

  const [messages, setMessages] = useState<
    Array<{ id: string; sender: string; content: string; timestamp: string }>
  >([]);

  useEffect(() => {
    if (data) {
      setMessages(data.messages);
    }
  }, [data]);

  useEffect(() => {
    if (subscriptionData && subscriptionData.messageAdded) {
      const msg = subscriptionData.messageAdded;
      if (
        (msg.sender === sender && msg.receiver === receiver) ||
        (msg.sender === receiver && msg.receiver === sender)
      ) {
        setMessages((prevMessages) => [...prevMessages, msg]);
      }
    }
  }, [subscriptionData, sender, receiver]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (subscriptionError) return <p>Error: {subscriptionError.message}</p>;

  const timeZone = "America/Los_Angeles";

  return (
    <div className="space-y-3">
      {messages.length === 0 && (
        <p className="text-gray-500 text-center">No messages yet. Start the conversation!</p>
      )}
      {messages.map((message) => {
        try {
          // Parse timestamp - handle both string and number formats
          let date;
          if (typeof message.timestamp === 'number') {
            date = new Date(message.timestamp);
          } else {
            // Try parsing as ISO string or convert to number if needed
            const parsed = parseInt(message.timestamp);
            date = isNaN(parsed) ? new Date(message.timestamp) : new Date(parsed);
          }

          const isSent = message.sender === sender;
          
          // Format the date
          let formattedDate = 'Just now';
          if (!isNaN(date.getTime())) {
            const zonedDate = toZonedTime(date, timeZone);
            formattedDate = format(zonedDate, 'MMM dd, HH:mm');
          }
        
          return (
            <div key={message.id} className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] rounded-lg p-3 ${
                isSent ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'
              }`}>
                <div className="font-semibold text-sm mb-1">{message.sender}</div>
                <div className="break-words">{message.content}</div>
                <div className={`text-xs mt-1 ${isSent ? 'text-blue-100' : 'text-gray-500'}`}>
                  {formattedDate}
                </div>
              </div>
            </div>
          );
        } catch (error) {
          console.error('Error rendering message:', message, error);
          return null;
        }
      })}
    </div>
  );
}
export default Messages;
