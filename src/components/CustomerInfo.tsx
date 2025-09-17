import React from 'react';
import { Customer } from '../types';
import { Phone, ShoppingBag, Tag, Calendar } from 'lucide-react';

interface CustomerInfoProps {
  customer: Customer | null;
}

export const CustomerInfo: React.FC<CustomerInfoProps> = ({ customer }) => {
  if (!customer) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 p-6">
        <div className="text-center text-gray-500">
          <p>Select a customer to view details</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTagColor = (index: number) => {
    const colors = [
      'bg-purple-100 text-purple-800',
      'bg-pink-100 text-pink-800',
      'bg-indigo-100 text-indigo-800',
      'bg-cyan-100 text-cyan-800'
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200">
      {/* Customer Profile */}
      <div className="p-6 border-b border-gray-200">
        <div className="text-center">
          <img
            src={customer.avatar}
            alt={customer.name}
            className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
          />
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{customer.name}</h3>
          <div className="flex items-center justify-center space-x-1 text-gray-600 mb-2">
            <Phone className="w-4 h-4" />
            <span className="text-sm">{customer.phone}</span>
          </div>
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            customer.isOnline ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}>
            {customer.isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
      </div>

      {/* Order Information */}
      {customer.orderInfo && (
        <div className="p-6 border-b border-gray-200">
          <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
            <ShoppingBag className="w-4 h-4 mr-2" />
            Order Information
          </h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Order ID</span>
              <span className="text-sm font-medium text-gray-900">{customer.orderInfo.orderId}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Status</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(customer.orderInfo.status)}`}>
                {customer.orderInfo.status}
              </span>
            </div>
            {customer.orderInfo.amount > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Amount</span>
                <span className="text-sm font-medium text-gray-900">${customer.orderInfo.amount}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Customer Tags */}
      {customer.tags.length > 0 && (
        <div className="p-6 border-b border-gray-200">
          <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
            <Tag className="w-4 h-4 mr-2" />
            Tags
          </h4>
          <div className="flex flex-wrap gap-2">
            {customer.tags.map((tag, index) => (
              <span
                key={tag}
                className={`px-2 py-1 rounded-full text-xs font-medium ${getTagColor(index)}`}
              >
                {tag.replace('-', ' ')}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Customer Actions */}
      <div className="p-6">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h4>
        <div className="space-y-2">
          <button className="w-full px-3 py-2 text-sm font-medium text-green-600 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            Create Order
          </button>
          <button className="w-full px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            Schedule Call
          </button>
          <button className="w-full px-3 py-2 text-sm font-medium text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            Add Notes
          </button>
        </div>
      </div>
    </div>
  );
};