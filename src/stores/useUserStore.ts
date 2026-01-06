import { create } from 'zustand';
import { secureUrl } from '../utils/formats';
// 用户信息接口
export interface User {
  id: string;
  avatar: string;
  email: string;
  username: string;
}

// Store 状态接口
interface UserState {
  user: User | null;
  
  // Actions
  setUser: (user: User) => void;
  clearUser: () => void;
  updateUser: (partialUser: Partial<User>) => void;
}

// 创建 zustand store
export const useUserStore = create<UserState>((set, get) => ({
  // 初始状态
  user: null,

  // 设置用户信息
  setUser: (user: User) => {
    set({ user: { ...user, avatar: secureUrl(user.avatar) } });
  },

  // 清除用户信息
  clearUser: () => {
    set({ user: null });
  },

  // 更新部分用户信息
  updateUser: (partialUser: Partial<User>) => {
    const currentUser = get().user;
    if (currentUser) {
      const updatedUser: User = {
        ...currentUser,
        ...partialUser,
      };
      set({ user: updatedUser });
    }
  },
}));

