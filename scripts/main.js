import { renderEventList } from "./features/event-list.js";
import { getCurrentUser, showNotification } from "./features/auth.js";

// 页面加载完成后初始化
document.addEventListener("DOMContentLoaded", () => {
  // 检查用户登录状态
  const currentUser = getCurrentUser();
  if (currentUser) {
    showNotification(`欢迎回来，${currentUser.name}！`, "success");
  }

  // 渲染活动列表
  renderEventList();
});