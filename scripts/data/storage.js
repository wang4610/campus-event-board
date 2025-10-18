// 保存用户信息到localStorage
export function saveUser(user) {
  localStorage.setItem("currentUser", JSON.stringify(user));
}

// 获取当前登录用户
export function getCurrentUser() {
  const userStr = localStorage.getItem("currentUser");
  return userStr ? JSON.parse(userStr) : null;
}

// 保存收藏的活动ID列表
export function saveFavoriteIds(ids) {
  localStorage.setItem("favoriteEventIds", JSON.stringify(ids));
}

// 获取收藏的活动ID列表
export function getFavoriteIds() {
  const idsStr = localStorage.getItem("favoriteEventIds");
  return idsStr ? JSON.parse(idsStr) : [];
}