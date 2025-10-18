// 定义活动数据结构（模拟后端返回格式）
export class Event {
  constructor(id, title, type, time, location, organizer, description, coverImg) {
    this.id = id; // 活动唯一ID
    this.title = title; // 活动标题
    this.type = type; // 活动类型：学术/体育/文艺/公益
    this.time = time; // 活动时间（格式："2025-10-20 14:30"）
    this.location = location; // 活动地点
    this.organizer = organizer; // 主办方（社团/部门）
    this.description = description; // 活动详情
    this.coverImg = coverImg; // 封面图URL
    this.isFavorite = false; // 是否被收藏（前端标记，初始为false）
  }
}

// 模拟3条活动数据（实际从后端接口获取）
export const mockEvents = [
  new Event(
    "event-1",
    "人工智能学术讲座",
    "学术",
    "2025-10-25 15:00",
    "学术报告厅A",
    "计算机学院",
    "邀请AI领域专家分享大模型最新研究成果，适合计算机专业学生及爱好者。",
    "../assets/images/events/event-1.jpg"
  ),
  new Event(
    "event-2",
    "校园篮球联赛决赛",
    "体育",
    "2025-10-30 19:00",
    "体育馆主馆",
    "校体育部",
    "各学院代表队巅峰对决，现场有啦啦队表演、抽奖环节，欢迎师生观战！",
    "../assets/images/events/event-2.jpg"
  ),
  new Event(
    "event-3",
    "校园音乐节",
    "文艺",
    "2025-11-05 18:30",
    "大学生活动中心",
    "音乐社团联合会",
    "集结校园优秀乐队、歌手，涵盖流行、摇滚、民谣等多种风格，门票免费。",
    "../assets/images/events/event-3.jpg"
  ),
];