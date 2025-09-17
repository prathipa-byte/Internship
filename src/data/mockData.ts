import { Customer, Message, ChatData } from '../types';

export const customers: Customer[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    phone: '+1 (555) 123-4567',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    lastSeen: 'online',
    isOnline: true,
    orderInfo: {
      orderId: 'ORD-2024-001',
      status: 'pending',
      amount: 127.50
    },
    tags: ['vip', 'repeat-customer'],
    unreadCount: 3
  },
  {
    id: '2',
    name: 'Mike Rodriguez',
    phone: '+1 (555) 987-6543',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
    lastSeen: '5 minutes ago',
    isOnline: false,
    orderInfo: {
      orderId: 'ORD-2024-002',
      status: 'confirmed',
      amount: 89.99
    },
    tags: ['new-customer'],
    unreadCount: 1
  },
  {
    id: '3',
    name: 'Emily Chen',
    phone: '+1 (555) 246-8101',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
    lastSeen: '2 hours ago',
    isOnline: false,
    orderInfo: {
      orderId: 'ORD-2024-003',
      status: 'delivered',
      amount: 45.25
    },
    tags: ['satisfied'],
    unreadCount: 0
  },
  {
    id: '4',
    name: 'David Thompson',
    phone: '+1 (555) 369-2580',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400',
    lastSeen: '1 day ago',
    isOnline: false,
    tags: ['inquiry'],
    unreadCount: 2
  },
  {
    id: '5',
    name: 'Lisa Parker',
    phone: '+1 (555) 147-8520',
    avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=400',
    lastSeen: '3 days ago',
    isOnline: false,
    orderInfo: {
      orderId: 'ORD-2024-004',
      status: 'cancelled',
      amount: 0
    },
    tags: ['support'],
    unreadCount: 0
  }
];

export const messages: Message[] = [
  // Sarah Johnson (id: '1')
  {
    id: 'm1',
    customerId: '1',
    content: 'Hi! I placed an order yesterday but haven\'t received any confirmation email yet.',
    timestamp: '2024-01-15T10:30:00Z',
    isFromCustomer: true,
    messageType: 'text',
    status: 'read'
  },
  {
    id: 'm2',
    customerId: '1',
    content: 'Hello Sarah! Thank you for reaching out. Let me check your order status right away.',
    timestamp: '2024-01-15T10:32:00Z',
    isFromCustomer: false,
    messageType: 'text',
    status: 'read'
  },
  {
    id: 'm3',
    customerId: '1',
    content: 'I found your order ORD-2024-001. It\'s currently being processed and you should receive a confirmation email within the next hour.',
    timestamp: '2024-01-15T10:35:00Z',
    isFromCustomer: false,
    messageType: 'text',
    status: 'read'
  },
  {
    id: 'm4',
    customerId: '1',
    content: 'Perfect! Thank you so much for the quick response. When should I expect delivery?',
    timestamp: '2024-01-15T10:38:00Z',
    isFromCustomer: true,
    messageType: 'text',
    status: 'delivered'
  },
  {
    id: 'm5',
    customerId: '1',
    content: 'Your order will be delivered within 3-5 business days. I\'ll send you tracking information once it ships!',
    timestamp: '2024-01-15T10:40:00Z',
    isFromCustomer: false,
    messageType: 'text',
    status: 'delivered'
  },
  {
    id: 'm6',
    customerId: '1',
    content: 'Awesome! By the way, do you offer any discounts for repeat customers?',
    timestamp: '2024-01-15T11:15:00Z',
    isFromCustomer: true,
    messageType: 'text',
    status: 'sent'
  },

  // Mike Rodriguez (id: '2')
  {
    id: 'm7',
    customerId: '2',
    content: 'Hey, I saw your product on Instagram. Can you tell me more about the pricing?',
    timestamp: '2024-01-15T09:15:00Z',
    isFromCustomer: true,
    messageType: 'text',
    status: 'read'
  },
  {
    id: 'm8',
    customerId: '2',
    content: 'Hi Mike! Thanks for your interest! Our pricing starts at $89.99. What specific product were you looking at?',
    timestamp: '2024-01-15T09:18:00Z',
    isFromCustomer: false,
    messageType: 'text',
    status: 'read'
  },
  {
    id: 'm9',
    customerId: '2',
    content: 'The wireless headphones in your latest post. Do they come with a warranty?',
    timestamp: '2024-01-15T11:20:00Z',
    isFromCustomer: true,
    messageType: 'text',
    status: 'sent'
  },

  // Emily Chen (id: '3')
  {
    id: 'm10',
    customerId: '3',
    content: 'Thank you for the great service! My order arrived perfectly.',
    timestamp: '2024-01-14T15:30:00Z',
    isFromCustomer: true,
    messageType: 'text',
    status: 'read'
  },
  {
    id: 'm11',
    customerId: '3',
    content: 'That\'s wonderful to hear, Emily! We really appreciate your feedback. Hope to serve you again soon!',
    timestamp: '2024-01-14T15:45:00Z',
    isFromCustomer: false,
    messageType: 'text',
    status: 'read'
  },

  // David Thompson (id: '4')
  {
    id: 'm12',
    customerId: '4',
    content: 'Hi, I\'m interested in bulk orders. What kind of discounts do you offer?',
    timestamp: '2024-01-14T08:00:00Z',
    isFromCustomer: true,
    messageType: 'text',
    status: 'read'
  },
  {
    id: 'm13',
    customerId: '4',
    content: 'Hello David! For bulk orders over 50 units, we offer 15% discount. For over 100 units, it\'s 25% off.',
    timestamp: '2024-01-14T08:30:00Z',
    isFromCustomer: false,
    messageType: 'text',
    status: 'read'
  },
  {
    id: 'm14',
    customerId: '4',
    content: 'Great! I need about 75 units. Can you send me a formal quote?',
    timestamp: '2024-01-15T11:45:00Z',
    isFromCustomer: true,
    messageType: 'text',
    status: 'sent'
  },

  // Lisa Parker (id: '5')
  {
    id: 'm15',
    customerId: '5',
    content: 'I need to cancel my recent order due to emergency. Is that possible?',
    timestamp: '2024-01-12T14:20:00Z',
    isFromCustomer: true,
    messageType: 'text',
    status: 'read'
  },
  {
    id: 'm16',
    customerId: '5',
    content: 'Of course, Lisa. I\'ll process the cancellation right away. You\'ll receive a full refund within 5-7 business days.',
    timestamp: '2024-01-12T14:25:00Z',
    isFromCustomer: false,
    messageType: 'text',
    status: 'read'
  }
];

export const chatData: ChatData[] = customers.map(customer => {
  const customerMessages = messages.filter(msg => msg.customerId === customer.id);
  const lastMessage = customerMessages[customerMessages.length - 1];
  
  return {
    customerId: customer.id,
    lastMessage: lastMessage ? lastMessage.content : '',
    lastMessageTime: lastMessage ? lastMessage.timestamp : '',
    messages: customerMessages
  };
});