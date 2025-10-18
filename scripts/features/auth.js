import { saveUser } from "../data/storage.js";

// 登录表单提交处理
export function handleLoginFormSubmit(e) {
  e.preventDefault();
  const studentId = document.getElementById("student-id").value;
  const password = document.getElementById("password").value;

  // 模拟登录验证（实际对接后端API）
  if (studentId && password) {
    // 假设登录成功，创建用户对象
    const user = {
      id: Date.now().toString(), // 临时ID，实际由后端生成
      studentId: studentId,
      name: "学生用户", // 临时用户名，实际从后端获取
      avatar: "../assets/images/ui/user-avatar.png",
      role: "student", // 角色：student/admin/club
    };

    // 保存用户信息到本地存储
    saveUser(user);
    window.location.href = "index.html"; // 跳转到首页
    showNotification("登录成功！", "success");
  } else {
    showNotification("学号和密码不能为空！", "error");
  }
}

// 注册表单提交处理
export function handleRegisterFormSubmit(e) {
  e.preventDefault();
  const studentId = document.getElementById("register-student-id").value;
  const email = document.getElementById("register-email").value;
  const password = document.getElementById("register-password").value;
  const confirmPassword = document.getElementById("register-confirm-password").value;

  // 简单验证（实际需更严格）
  if (password !== confirmPassword) {
    showNotification("两次输入的密码不一致！", "error");
    return;
  }

  if (studentId && email && password) {
    // 假设注册成功，创建用户对象
    const user = {
      id: Date.now().toString(),
      studentId: studentId,
      email: email,
      name: "新用户",
      avatar: "../assets/images/ui/user-avatar.png",
      role: "student",
    };

    saveUser(user);
    window.location.href = "login.html"; // 跳转到登录页
    showNotification("注册成功，请登录！", "success");
  } else {
    showNotification("请填写所有必填字段！", "error");
  }
}

// 系统通知工具函数
export function showNotification(message, type = "info") {
  const notificationEl = document.createElement("div");
  notificationEl.className = `fixed top-4 right-4 px-4 py-2 rounded-lg shadow-lg z-50 ${
    type === "success"
      ? "bg-green-500 text-white"
      : type === "error"
      ? "bg-red-500 text-white"
      : "bg-gray-700 text-white"
  }`;
  notificationEl.innerHTML = message;
  document.body.appendChild(notificationEl);

  // 3秒后自动消失
  setTimeout(() => {
    notificationEl.remove();
  }, 3000);
}