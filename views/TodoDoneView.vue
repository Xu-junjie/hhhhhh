<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>已完成待办 | 甜蜜成就</title>
  <!-- 引入字体图标 -->
  <link rel="stylesheet" href="https://cdn.bootcdn.net/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="tododone.css">
  <!-- 网页图标 -->
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 128 128%22><circle cx=%2264%22 cy=%2264%22 r=%2256%22 fill=%22%2348bb78%22/><path d=%22M48 64l16 16 24-24%22 stroke=%22white%22 stroke-width=%228%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 fill=%22none%22/></svg>" type="image/svg+xml">
</head>
<body>
  <!-- 顶部导航栏（保持统一风格） -->
  <header class="page-header">
    <div class="container">
      <button onclick="goBackToTodo()" class="back-btn">
        <i class="fas fa-arrow-left"></i> 返回待办
      </button>
      <h1><i class="fas fa-check-double text-green"></i> 甜蜜成就清单</h1>
      <button onclick="clearAllDone()" class="clear-btn">
        <i class="fas fa-trash-alt"></i> 清空全部
      </button>
    </div>
  </header>

  <!-- 主内容区 -->
  <main class="container">
    <!-- 成就统计卡片（突出完成感） -->
    <section class="achievement-stats">
      <div class="stat-card">
        <div class="stat-icon">🏆</div>
        <div class="stat-label">已解锁成就</div>
        <div class="stat-value" id="doneTotal">0</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⏰</div>
        <div class="stat-label">最近完成</div>
        <div class="stat-value" id="latestDone">暂无</div>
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

    <!-- 已完成待办列表 -->
    <section class="done-list-container">
      <div id="doneList" class="done-list">
        <!-- 已完成待办将由JS渲染 -->
        <div class="empty-done">
          <div class="empty-icon">🏆</div>
          <div class="empty-text">还没有完成的事项哦～</div>
          <div class="empty-subtext">快去完成待办，解锁甜蜜成就吧！</div>
        </div>
      </div>
    </section>
  </main>

  <!-- 页脚（保持统一，收尾整套网页） -->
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
  <script src="tododone.js"></script>
</body>
</html>