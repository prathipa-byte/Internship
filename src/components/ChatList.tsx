import React from 'react';
import { Customer, ChatData } from '../types';

interface ChatListProps {
  customers: Customer[];
  chatData: ChatData[];
  selectedCustomerId: string | null;
  setSelectedCustomerId: (id: string) => void;
  searchQuery: string;
}

export const ChatList: React.FC<ChatListProps> = ({
  customers,
  chatData,
  selectedCustomerId,
  setSelectedCustomerId,
  searchQuery
}) => {
  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone.includes(searchQuery)
  );

  const formatTime = (timestamp: string) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString();
    }
  };

  const truncateMessage = (message: string, maxLength: number = 60) => {
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + '...';
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Chats</h2>
        <p className="text-sm text-gray-500">{filteredCustomers.length} conversations</p>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {filteredCustomers.map((customer) => {
          const chat = chatData.find(c => c.customerId === customer.id);
          const isSelected = selectedCustomerId === customer.id;
          
          return (
            <div
              key={customer.id}
              onClick={() => setSelectedCustomerId(customer.id)}
              className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                isSelected ? 'bg-green-50 border-green-200' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img
                    src={customer.avatar}
                    alt={customer.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {customer.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">
                      {customer.name}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {chat && formatTime(chat.lastMessageTime)}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate">
                      {chat ? truncateMessage(chat.lastMessage) : 'No messages'}
                    </p>
                    {customer.unreadCount > 0 && (
                      <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full ml-2">
                        {customer.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};