import { create } from 'zustand'

export const useStore = create((set, get) => ({
  user: { id: 1, name: 'GhostRider_X', avatar: '🎮', level: 42, rep: 4.9, credits: 2450 },
  notifications: [
    { id: 1, text: 'Your PS5 repair is ready for pickup!', time: '2m ago', read: false, type: 'repair' },
    { id: 2, text: 'New offer on your listing: $180', time: '1h ago', read: false, type: 'sale' },
    { id: 3, text: 'Design "NeonDragon" saved successfully', time: '3h ago', read: true, type: 'design' },
  ],
  cart: [
    { id: 1, name: 'PS5 DualSense — Arctic Frost', price: 89, qty: 1, img: '🎮' },
    { id: 2, name: 'Xbox Elite Controller — Obsidian', price: 145, qty: 1, img: '🕹️' },
  ],
  orders: [
    { id: 'NXG-7291', status: 'shipped', item: 'Custom PS5 Controller', date: '2025-04-20', eta: 'Apr 28' },
    { id: 'NXG-6814', status: 'repair-complete', item: 'Xbox Series X — Fan Repair', date: '2025-04-22', eta: 'Ready' },
    { id: 'NXG-5502', status: 'processing', item: 'Switch OLED Skin Pack', date: '2025-04-25', eta: 'May 2' },
  ],
  savedDesigns: [
    { id: 1, name: 'NeonDragon', device: 'PS5 Controller', colors: ['#ff2d55', '#0a0a1a'], date: '2025-04-24' },
    { id: 2, name: 'IceStorm', device: 'Xbox Controller', colors: ['#00d4ff', '#1a1a2e'], date: '2025-04-18' },
  ],
  repairRequests: [
    { id: 'REP-441', device: 'PS4 Pro', issue: 'HDMI Port', status: 'in-progress', submitted: '2025-04-21' },
  ],
  customizer: {
    device: 'ps5-controller',
    baseColor: '#1a0a2e',
    accentColor: '#ff2d55',
    buttonColor: '#00d4ff',
    ledColor: '#a855f7',
    ledEnabled: true,
    skin: 'carbon',
    grip: 'rubberized',
  },
  setCustomizer: (updates) => set(s => ({ customizer: { ...s.customizer, ...updates } })),
  addToCart: (item) => set(s => ({ cart: [...s.cart, { ...item, id: Date.now(), qty: 1 }] })),
  removeFromCart: (id) => set(s => ({ cart: s.cart.filter(i => i.id !== id) })),
  markAllRead: () => set(s => ({ notifications: s.notifications.map(n => ({ ...n, read: true })) })),
  setUser: (user) => set({ user }),
}))
