/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ReturnStatus {
  PICKUP_PENDING = 'PICKUP_PENDING',
  RIDER_ASSIGNED = 'RIDER_ASSIGNED',
  QC_IN_PROGRESS = 'QC_IN_PROGRESS',
  QC_PASSED = 'QC_PASSED',
  QC_FAILED = 'QC_FAILED',
  CREDIT_ISSUED = 'CREDIT_ISSUED',
  EXCHANGE_SHIPPED = 'EXCHANGE_SHIPPED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export type Category = 'All' | 'Cafe' | 'Home' | 'Toys' | 'Fresh' | 'Electronics' | 'Mobiles' | 'Beauty' | 'Fashion';

export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  category: Category;
  brand: string;
  deliveryTime: string; // e.g. "5 mins"
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  pincode: string;
  address: string;
  items: {
    productId: string;
    reason: string;
    condition: 'New' | 'Damaged' | 'Used' | 'Incorrect';
    photos: string[];
  }[];
  status: ReturnStatus;
  type: 'REFUND' | 'EXCHANGE' | 'STORE_CREDIT';
  requestedAt: Date;
  scheduledPickup?: Date;
  riderId?: string;
  qcNotes?: string;
  fraudScore: number;
}
