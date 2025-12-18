<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>情侣待办 | 一起完成的小事</title>
  <!-- 引入字体图标 -->
  <link rel="stylesheet" href="https://cdn.bootcdn.net/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="todo.css">
  <!-- 网页图标 -->
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 128 128%22><circle cx=%2264%22 cy=%2264%22 r=%2256%22 fill=%22%23ed8936%22/><path d=%22M48 36h32v48H48z%22 fill=%22white%22/><path d=%22M48 72h32v12H48z%22 fill=%22white%22/></svg>" type="image/svg+xml">
</head>
<body>
  <!-- 顶部导航栏（保持统一风格） -->
  <header class="page-header">
    <div class="container">
      <h1><i class="fas fa-clipboard-list text-orange"></i> 情侣待办清单</h1>
      <div class="header-actions">
        <button onclick="goToDonePage()" class="done-btn">
          <i class="fas fa-check-circle"></i> 已完成
        </button>
        <button onclick="goBackToHome()" class="back-btn">
          <i class="fas fa-arrow-left"></i> 返回首页
        </button>
      </div>
    </div>
  </header>

  <!-- 主内容区 -->
  <main class="container">
    <!-- 统计卡片（网页特色：数据可视化） -->
    <section class="stats-card">
      <div class="stats-item">
        <div class="stats-label">总待办</div>
        <div class="stats-value" id="totalCount">0</div>
      </div>
      <div class="stats-item">
        <div class="stats-label">已完成</div>
        <div class="stats-value" id="doneCount">0</div>
      </div>
      <div class="stats-item">
        <div class="stats-label">未完成</div>
        <div class="stats-value" id="undoneCount">0</div>
      </div>
    </section>

    <!-- 添加待办表单 -->
    <section class="add-todo-form">
      <div class="form-row">
        <input 
          type="text" 
          id="todoContent" 
          class="todo-input" 
          placeholder="输入和宝贝要一起完成的小事～"
        >
        <select id="todoTag" class="todo-select">
          <option value="约会">约会</option>
          <option value="旅行">旅行</option>
          <option value="日常">日常</option>
          <option value="礼物">礼物</option>
          <option value="其他">其他</option>
        </select>
        <button onclick="addTodo()" class="add-btn">
          <i class="fas fa-plus"></i> 添加
        </button>
      </div>
    </section>

    <!-- 标签筛选栏 -->
    <section class="tag-container">
      <div class="tag-scroll">
        <div class="tag-item active" data-tag="全部" onclick="changeTag('全部')">
          <i class="fas fa-th"></i> 全部
        </div>
        <div class="tag-item" data-tag="约会" onclick="changeTag('约会')">
          <i class="fas fa-heart"></i> 约会
        </div>
        <div class="tag-item" data-tag="旅行" onclick="changeTag('旅行')">
          <i class="fas fa-plane"></i> 旅行
        </div>
        <div class="tag-item" data-tag="日常" onclick="changeTag('日常')">
          <i class="fas fa-coffee"></i> 日常
        </div>
        <div class="tag-item" data-tag="礼物" onclick="changeTag('礼物')">
          <i class="fas fa-gift"></i> 礼物
        </div>
        <div class="tag-item" data-tag="其他" onclick="changeTag('其他')">
          <i class="fas fa-star"></i> 其他
        </div>
      </div>
    </section>

    <!-- 待办列表 -->
    <section class="todo-list-container">
      <div id="todoList" class="todo-list">
        <!-- 待办将由JS渲染 -->
        <div class="empty-todo">
          <div class="empty-icon">📝</div>
          <div class="empty-text">还没有待办事项哦～</div>
          <div class="empty-subtext">添加和宝贝要一起完成的小事吧！</div>
        </div>
      </div>
    </section>
  </main>

  <!-- 编辑待办弹窗 -->
  <div class="modal" id="editModal">
    <div class="modal-overlay" onclick="closeEditModal()"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h3><i class="fas fa-edit text-orange"></i> 编辑待办</h3>
        <button class="close-btn" onclick="closeEditModal()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label for="editContent">待办内容</label>
          <input 
            type="text" 
            id="editContent" 
            class="form-input" 
            placeholder="输入待办内容～"
          >
        </div>
        <div class="form-group">
          <label for="editTag">分类标签</label>
          <select id="editTag" class="form-select">
            <option value="约会">约会</option>
            <option value="旅行">旅行</option>
            <option value="日常">日常</option>
            <option value="礼物">礼物</option>
            <option value="其他">其他</option>
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button onclick="closeEditModal()" class="btn cancel-btn">取消</button>
        <button onclick="saveEdit()" class="btn confirm-btn">保存修改</button>
      </div>
    </div>
  </div>

  <!-- 页脚（保持统一） -->
  <footer class="page-footer">
    <div class="container">
      <p>&copy; 2025 爱情时光机 | 一起完成每一件甜蜜小事</p>
      <div class="social-icons">
        <a href="javascript:;" class="social-icon"><i class="fab fa-weixin"></i></a>
        <a href="javascript:;" class="social-icon"><i class="fab fa-qq"></i></a>
        <a href="javascript:;" class="social-icon"><i class="fab fa-instagram"></i></a>
      </div>
    </div>
  </footer>

  <!-- 引入JS文件 -->
  <script>
    // 模拟 webUtil 工具（确保JS正常运行）
    const webUtil = {
      storage: {
        getSync(key) {
          return localStorage.getItem(key) ? JSON.parse(localStorage.getItem(key)) : null;
        },
        setSync(key, value) {
          localStorage.setItem(key, JSON.stringify(value));
        },
        removeSync(key) {
          localStorage.removeItem(key);
        }
      }
    };
  </script>
  <script src="todo.js"></script>
</body>
</html>