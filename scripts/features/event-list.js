import { mockEvents } from "../data/event-data.js";
import { getFavoriteIds } from "../data/storage.js";

// 渲染活动列表到页面（绑定到index.html的#event-list容器）
export function renderEventList() {
  const eventListEl = document.getElementById("event-list");
  if (!eventListEl) return; // 容器不存在则终止

  // 获取当前用户收藏的活动ID
  const favoriteIds = getFavoriteIds();

  eventListEl.innerHTML = ""; // 清空原有内容

  mockEvents.forEach((event) => {
    // 标记活动是否被收藏
    event.isFavorite = favoriteIds.includes(event.id);

    // 创建活动卡片HTML
    const cardHTML = `
      <div class="event-card bg-white rounded-lg shadow-md overflow-hidden mb-6">
        <img src="${event.coverImg}" alt="${event.title}" class="w-full h-48 object-cover">
        <div class="p-4">
          <div class="flex justify-between items-start mb-2">
            <span class="px-2 py-1 bg-${getTypeColor(event.type)} text-white text-xs rounded">${event.type}</span>
            <button class="favorite-btn text-xl ${event.isFavorite ? 'text-red-500' : 'text-gray-300'}" data-event-id="${event.id}">
              <i class="fa fa-heart"></i>
            </button>
          </div>
          <h3 class="text-lg font-semibold mb-2">${event.title}</h3>
          <div class="flex items-center text-gray-600 text-sm mb-3">
            <i class="fa fa-clock-o mr-1"></i> ${event.time}
            <span class="mx-2">|</span>
            <i class="fa fa-map-marker mr-1"></i> ${event.location}
          </div>
          <p class="text-gray-700 text-sm mb-4 line-clamp-2">${event.description}</p>
          <button class="view-detail-btn w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition" data-event-id="${event.id}">
            查看详情
          </button>
        </div>
      </div>
    `;

    eventListEl.insertAdjacentHTML("beforeend", cardHTML);
  });

  // 绑定收藏按钮点击事件
  document.querySelectorAll(".favorite-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const eventId = e.currentTarget.dataset.eventId;
      toggleFavorite(eventId);
    });
  });

  // 绑定查看详情按钮点击事件
  document.querySelectorAll(".view-detail-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const eventId = e.currentTarget.dataset.eventId;
      window.location.href = `event-detail.html?id=${eventId}`;
    });
  });
}

// 根据活动类型返回Tailwind颜色类
function getTypeColor(type) {
  const typeColors = {
    学术: "blue-500",
    体育: "red-500",
    文艺: "purple-500",
    公益: "green-500",
  };
  return typeColors[type] || "gray-500";
}

// 切换活动收藏状态
function toggleFavorite(eventId) {
  // 调用storage.js中的收藏逻辑（后续补充）
  console.log(`切换活动 ${eventId} 的收藏状态`);
  // 重新渲染列表以更新UI
  renderEventList();
}