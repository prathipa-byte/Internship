export interface Customer {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  lastSeen: string;
  isOnline: boolean;
  orderInfo?: {
    orderId: string;
    status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
    amount: number;
  };
  tags: string[];
  unreadCount: number;
}

export interface Message {
  id: string;
  customerId: string;
  content: string;
  timestamp: string;
  isFromCustomer: boolean;
  messageType: 'text' | 'image' | 'file';
  status: 'sent' | 'delivered' | 'read';
}

export interface ChatData {
  customerId: string;
  lastMessage: string;
  lastMessageTime: string;
  messages: Message[];
}