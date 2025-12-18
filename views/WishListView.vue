<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>愿望清单 | 爱情时光机</title>
  <link rel="stylesheet" href="https://cdn.bootcdn.net/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="wishlist.css">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 128 128%22><circle cx=%2264%22 cy=%2264%22 r=%2256%22 fill=%22%239f7aea%22/><path d=%22M48 64c0 13.2-10.8 24-24 24s-24-10.8-24-24 10.8-24 24-24 24 10.8 24 24zm96 0c0 13.2-10.8 24-24 24s-24-10.8-24-24 10.8-24 24-24 24 10.8 24 24z%22 fill=%22white%22/></svg>" type="image/svg+xml">
</head>
<body>
  <header class="page-header">
    <div class="container">
      <button onclick="goBackToHome()" class="back-btn">
        <i class="fas fa-arrow-left"></i> 返回首页
      </button>
      <h1><i class="fas fa-gift text-purple"></i> 情侣愿望清单</h1>
      <button onclick="goToFulfilled()" class="fulfilled-btn">
        <i class="fas fa-check"></i> 已实现
      </button>
    </div>
  </header>

  <main class="container">
    <!-- 添加愿望表单 -->
    <section class="add-wish-form">
      <div class="form-row">
        <input 
          type="text" 
          id="wishContent" 
          class="wish-input" 
          placeholder="输入想给对方的惊喜或礼物～"
        >
        <select id="wishFor" class="wish-select">
          <option value="给男生">给男生</option>
          <option value="给女生">给女生</option>
          <option value="一起实现">一起实现</option>
        </select>
        <button onclick="addWish()" class="add-btn">
          <i class="fas fa-plus"></i> 添加
        </button>
      </div>
    </section>

    <!-- 标签筛选栏 -->
    <section class="tag-container">
      <div class="tag-scroll">
        <div class="tag-item active" data-for="全部" onclick="changeTag('全部')">
          <i class="fas fa-th"></i> 全部
        </div>
        <div class="tag-item" data-for="给男生" onclick="changeTag('给男生')">
          <i class="fas fa-male"></i> 给男生
        </div>
        <div class="tag-item" data-for="给女生" onclick="changeTag('给女生')">
          <i class="fas fa-female"></i> 给女生
        </div>
        <div class="tag-item" data-for="一起实现" onclick="changeTag('一起实现')">
          <i class="fas fa-handshake"></i> 一起实现
        </div>
      </div>
    </section>

    <!-- 愿望清单 -->
    <section class="wish-list-container">
      <div id="wishList" class="wish-list">
        <!-- 愿望将由JS渲染 -->
        <div class="empty-wish">
          <div class="empty-icon">🎁</div>
          <div class="empty-text">还没有愿望哦～</div>
          <div class="empty-subtext">添加想给对方的惊喜，一起期待实现吧！</div>
        </div>
      </div>
    </section>
  </main>

  <!-- 编辑愿望弹窗 -->
  <div class="modal" id="editModal">
    <div class="modal-overlay" onclick="closeEditModal()"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h3><i class="fas fa-edit text-purple"></i> 编辑愿望</h3>
        <button class="close-btn" onclick="closeEditModal()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label for="editWishContent">愿望内容</label>
          <input 
            type="text" 
            id="editWishContent" 
            class="form-input" 
            placeholder="输入愿望内容～"
          >
        </div>
        <div class="form-group">
          <label for="editWishFor">为谁准备</label>
          <select id="editWishFor" class="form-select">
            <option value="给男生">给男生</option>
            <option value="给女生">给女生</option>
            <option value="一起实现">一起实现</option>
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button onclick="closeEditModal()" class="btn cancel-btn">取消</button>
        <button onclick="saveWish()" class="btn confirm-btn">保存修改</button>
      </div>
    </div>
  </div>

  <footer class="page-footer">
    <div class="container">
      <p>&copy; 2025 爱情时光机 | 愿我们的爱情细水长流 💓</p>
    </div>
  </footer>

  <script>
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
  <script src="wishlist.js"></script>
</body>
</html>