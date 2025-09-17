import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ChatList } from './components/ChatList';
import { ChatWindow } from './components/ChatWindow';
import { CustomerInfo } from './components/CustomerInfo';
import { customers, chatData as initialChatData } from './data/mockData';
import { useChat } from './hooks/useChat';

function App() {
  const [activeTab, setActiveTab] = useState('inbox');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { messages, sendMessage, getMessagesForCustomer } = useChat();

  const selectedCustomer = useMemo(() => {
    return selectedCustomerId ? customers.find(c => c.id === selectedCustomerId) || null : null;
  }, [selectedCustomerId]);

  const customerMessages = useMemo(() => {
    return selectedCustomerId ? getMessagesForCustomer(selectedCustomerId) : [];
  }, [selectedCustomerId, getMessagesForCustomer]);

  const handleSendMessage = (content: string) => {
    if (selectedCustomerId) {
      sendMessage(selectedCustomerId, content);
    }
  };

  // Update chat data with latest messages
  const updatedChatData = useMemo(() => {
    return initialChatData.map(chat => {
      const customerMessages = getMessagesForCustomer(chat.customerId);
      const lastMessage = customerMessages[customerMessages.length - 1];
      
      return {
        ...chat,
        lastMessage: lastMessage ? lastMessage.content : chat.lastMessage,
        lastMessageTime: lastMessage ? lastMessage.timestamp : chat.lastMessageTime,
        messages: customerMessages
      };
    });
  }, [getMessagesForCustomer]);

  if (activeTab !== 'inbox') {
    return (
      <div className="h-screen bg-gray-50 flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2 capitalize">{activeTab}</h2>
            <p className="text-gray-600">This section is coming soon!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <ChatList
          customers={customers}
          chatData={updatedChatData}
          selectedCustomerId={selectedCustomerId}
          setSelectedCustomerId={setSelectedCustomerId}
          searchQuery={searchQuery}
        />
        
        <ChatWindow
          customer={selectedCustomer}
          messages={customerMessages}
          onSendMessage={handleSendMessage}
        />
        
        <CustomerInfo customer={selectedCustomer} />
      </div>
    </div>
  );
}

export default App;