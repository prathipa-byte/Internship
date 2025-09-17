import { useState, useCallback } from 'react';
import { Message } from '../types';
import { messages as initialMessages } from '../data/mockData';

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const sendMessage = useCallback((customerId: string, content: string) => {
    const newMessage: Message = {
      id: `m${Date.now()}`,
      customerId,
      content,
      timestamp: new Date().toISOString(),
      isFromCustomer: false,
      messageType: 'text',
      status: 'sent'
    };

    setMessages(prevMessages => [...prevMessages, newMessage]);

    // Simulate delivery status update
    setTimeout(() => {
      setMessages(prevMessages => 
        prevMessages.map(msg => 
          msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
        )
      );
    }, 1000);

    // Simulate read status update
    setTimeout(() => {
      setMessages(prevMessages => 
        prevMessages.map(msg => 
          msg.id === newMessage.id ? { ...msg, status: 'read' } : msg
        )
      );
    }, 3000);
  }, []);

  const getMessagesForCustomer = useCallback((customerId: string) => {
    return messages.filter(msg => msg.customerId === customerId);
  }, [messages]);

  return {
    messages,
    sendMessage,
    getMessagesForCustomer
  };
};