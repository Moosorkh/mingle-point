import { useState, useEffect } from 'react';
import { useQuery } from '@apollo/client';
import { useLocation } from 'react-router-dom';
import { GET_USERS } from '../utils/queries';
import Messages from '../components/Messages';
import SendMessage from '../components/SendMessages';
import { User } from '../interfaces/user';

interface ChatProps {
  user: User;
}

const Chat: React.FC<ChatProps> = ({ user }) => {
  const location = useLocation();
  const { data, loading, error } = useQuery(GET_USERS);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState<string>('');

  // Handle direct message from URL parameter
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const directMessageUser = searchParams.get('user');
    if (directMessageUser) {
      setSelectedUser(directMessageUser);
    }
  }, [location]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  // Filter out the current user from the list
  const otherUsers = data.users.filter((u: User) => u.username !== user.username);

  const handleUserSelect = (username: string) => {
    setSelectedUser(username);
  };

  const handleSendMessage = (message: string) => {
    setNewMessage('');
  };

  return (
    <div className="min-h-screen bg-signup flex justify-center items-start pt-8">
      <div className="w-full max-w-6xl mx-4 bg-gray-900 bg-opacity-90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-700 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-4 h-[calc(100vh-8rem)]">
          {/* Users List */}
          <div className="md:col-span-1 border-r border-gray-700 bg-gray-800">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-xl font-bold text-white">Contacts</h3>
            </div>
            <div className="overflow-y-auto h-full">
              {otherUsers.map((u: User) => (
                <div 
                  key={u._id}
                  onClick={() => handleUserSelect(u.username)}
                  className={`p-4 cursor-pointer hover:bg-gray-700 transition border-b border-gray-700 ${
                    selectedUser === u.username ? 'bg-gray-700' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {u.username.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="text-white font-medium">{u.username}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        
          {/* Chat Area */}
          <div className="md:col-span-3 flex flex-col bg-gray-800">
            {selectedUser ? (
              <>
                <div className="p-4 border-b border-gray-700 bg-gray-900">
                  <h3 className="text-xl font-bold text-white">Chat with {selectedUser}</h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4 bg-gray-800">
                  <Messages sender={user.username} receiver={selectedUser} />
                </div>
                <div className="p-4 border-t border-gray-700 bg-gray-900">
                  <SendMessage
                    receiver={selectedUser}
                    message={newMessage}
                    setMessage={setNewMessage}
                    onSendMessage={handleSendMessage}
                  />
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <p className="text-gray-400 text-lg">Select a contact to start chatting</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;