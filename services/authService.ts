import { User, CartItem, Order } from '../types';

// Mock database keys
const USERS_KEY = 'aura_users';
const CURRENT_USER_KEY = 'aura_current_user_email';

export const authService = {
  // Lấy danh sách users từ localStorage
  getUsers: (): User[] => {
    const usersJson = localStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  },

  // Lưu danh sách users
  saveUsers: (users: User[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  // Đăng ký
  register: (name: string, email: string, password: string): { success: boolean; message: string; user?: User } => {
    const users = authService.getUsers();
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email này đã được sử dụng.' };
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      // Trong thực tế, KHÔNG BAO GIỜ lưu password plain text. Đây là demo frontend.
      orders: [],
      cart: []
    };
    
    // Lưu mật khẩu ở một object map riêng hoặc gộp (đơn giản hóa cho demo)
    // Hack: Lưu password vào object user để check login (DANGEROUS IN REAL APP)
    (newUser as any).password = password;

    users.push(newUser);
    authService.saveUsers(users);
    authService.setCurrentUser(newUser);

    return { success: true, message: 'Đăng ký thành công!', user: newUser };
  },

  // Đăng nhập
  login: (email: string, password: string): { success: boolean; message: string; user?: User } => {
    const users = authService.getUsers();
    const user = users.find(u => u.email === email && (u as any).password === password);

    if (user) {
      authService.setCurrentUser(user);
      return { success: true, message: 'Đăng nhập thành công!', user };
    }
    return { success: false, message: 'Email hoặc mật khẩu không đúng.' };
  },

  // Đăng nhập Social (Giả lập)
  loginSocial: (provider: 'Google' | 'Facebook'): User => {
    const email = `user@${provider.toLowerCase()}.com`;
    const users = authService.getUsers();
    let user = users.find(u => u.email === email);

    if (!user) {
      user = {
        id: Date.now().toString(),
        name: `User ${provider}`,
        email: email,
        avatar: provider === 'Google' 
          ? 'https://ui-avatars.com/api/?name=Google+User&background=random' 
          : 'https://ui-avatars.com/api/?name=Facebook+User&background=1877f2&color=fff',
        orders: [],
        cart: []
      };
      // Password giả
      (user as any).password = 'social-login';
      users.push(user);
      authService.saveUsers(users);
    }

    authService.setCurrentUser(user);
    return user;
  },

  // Lưu phiên đăng nhập
  setCurrentUser: (user: User) => {
    localStorage.setItem(CURRENT_USER_KEY, user.email);
  },

  // Lấy user hiện tại (Auto login)
  getCurrentUser: (): User | null => {
    const email = localStorage.getItem(CURRENT_USER_KEY);
    if (!email) return null;
    const users = authService.getUsers();
    return users.find(u => u.email === email) || null;
  },

  // Đăng xuất
  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  // Cập nhật dữ liệu user (ví dụ: cập nhật giỏ hàng/đơn hàng)
  updateUser: (updatedUser: User) => {
    const users = authService.getUsers();
    const index = users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      users[index] = updatedUser;
      authService.saveUsers(users);
    }
  },

  // Giả lập gửi mail quên mật khẩu
  forgotPassword: async (email: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Luôn trả về true để demo UI
        resolve(true);
      }, 1500);
    });
  }
};