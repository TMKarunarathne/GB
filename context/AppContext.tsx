
import React, { createContext, useReducer, Dispatch } from 'react';
import type { AppState, AppAction, CartItem, Product, CustomerDetails } from '../types';
import { OrderStatus } from '../types';
import { INITIAL_PRODUCTS } from '../constants';

const initialState: AppState = {
  products: INITIAL_PRODUCTS,
  cart: [],
  orders: [],
  currentView: 'store',
  lastOrder: null,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const itemInCart = state.cart.find(item => item.id === action.payload.id);
      if (itemInCart) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return { ...state, cart: [...state.cart, { ...action.payload, quantity: 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload.id),
      };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter(item => item.id !== action.payload.id)
        };
      }
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
        ),
      };
    }
    case 'PLACE_ORDER': {
      if (state.cart.length === 0) return state;

      const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const newOrder = {
        id: `ORD-${Date.now()}`,
        items: [...state.cart],
        customer: action.payload.customer,
        total,
        date: new Date().toISOString(),
        status: OrderStatus.Pending,
      };
      
      const newProducts = state.products.map(p => {
        const cartItem = state.cart.find(item => item.id === p.id);
        if (cartItem) {
          return { ...p, stock: p.stock - cartItem.quantity };
        }
        return p;
      });

      return {
        ...state,
        products: newProducts,
        orders: [...state.orders, newOrder],
        cart: [],
        currentView: 'confirmation',
        lastOrder: newOrder,
      };
    }
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    
    case 'ADD_PRODUCT': {
        const newProduct: Product = {
            ...action.payload,
            id: Date.now(),
        };
        return { ...state, products: [newProduct, ...state.products] };
    }

    case 'UPDATE_ORDER_STATUS': {
        return {
            ...state,
            orders: state.orders.map(order => 
                order.id === action.payload.orderId 
                ? { ...order, status: action.payload.status } 
                : order
            )
        };
    }

    default:
      return state;
  }
};

export const AppContext = createContext<{
  state: AppState;
  dispatch: Dispatch<AppAction>;
}>({
  state: initialState,
  dispatch: () => null,
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
};
