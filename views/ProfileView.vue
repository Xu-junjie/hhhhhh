<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>情侣资料 | 爱情时光机</title>
  <link rel="stylesheet" href="https://cdn.bootcdn.net/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="profile.css">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 128 128%22><circle cx=%2264%22 cy=%2264%22 r=%2256%22 fill=%22%23ff6b8b%22/><path d=%22M48 64c0 13.2-10.8 24-24 24s-24-10.8-24-24 10.8-24 24-24 24 10.8 24 24zm96 0c0 13.2-10.8 24-24 24s-24-10.8-24-24 10.8-24 24-24 24 10.8 24 24z%22 fill=%22white%22/></svg>" type="image/svg+xml">
</head>
<body>
  <header class="page-header">
    <div class="container">
      <button onclick="goBackToHome()" class="back-btn">
        <i class="fas fa-arrow-left"></i> 返回首页
      </button>
      <h1><i class="fas fa-user-check text-pink"></i> 情侣资料</h1>
      <button onclick="editProfile()" class="edit-btn">
        <i class="fas fa-edit"></i> 编辑
      </button>
    </div>
  </header>

  <main class="container">
    <!-- 情侣头像展示 -->
    <section class="profile-avatar">
      <div class="avatar-wrapper">
        <img id="coupleAvatar" src="https://picsum.photos/300/300?random=1" alt="情侣头像" class="avatar-img">
      </div>
    </section>

    <!-- 资料卡片 -->
    <section class="profile-card">
      <div class="profile-item">
        <label class="profile-label">男生昵称</label>
        <span class="profile-value" id="boyName">未设置</span>
      </div>
      <div class="profile-item">
        <label class="profile-label">女生昵称</label>
        <span class="profile-value" id="girlName">未设置</span>
      </div>
      <div class="profile-item">
        <label class="profile-label">情侣签名</label>
        <span class="profile-value" id="coupleSignature">愿得一人心，白首不相离</span>
      </div>
      <div class="profile-item">
        <label class="profile-label">在一起日期</label>
        <span class="profile-value" id="togetherDate">未设置</span>
      </div>
      <div class="profile-item">
        <label class="profile-label">已携手时长</label>
        <span class="profile-value" id="togetherDays">0 天</span>
      </div>
    </section>

    <!-- 专属标识 -->
    <section class="profile-badge">
      <div class="badge-item">
        <i class="fas fa-heart"></i>
        <span>专属情侣档案</span>
      </div>
      <div class="badge-item">
        <i class="fas fa-lock"></i>
        <span>数据本地存储</span>
      </div>
      <div class="badge-item">
        <i class="fas fa-infinity"></i>
        <span>永久保存回忆</span>
      </div>
    </section>
  </main>

  <!-- 编辑资料弹窗 -->
  <div class="modal" id="editModal">
    <div class="modal-overlay" onclick="closeEditModal()"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h3><i class="fas fa-user-edit text-pink"></i> 编辑情侣资料</h3>
        <button class="close-btn" onclick="closeEditModal()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label for="editBoyName">男生昵称</label>
          <input type="text" id="editBoyName" class="form-input" placeholder="输入男生昵称">
        </div>
        <div class="form-group">
          <label for="editGirlName">女生昵称</label>
          <input type="text" id="editGirlName" class="form-input" placeholder="输入女生昵称">
        </div>
        <div class="form-group">
          <label for="editSignature">情侣签名</label>
          <input type="text" id="editSignature" class="form-input" placeholder="输入你们的专属签名">
        </div>
        <div class="form-group">
          <label for="editTogetherDate">在一起日期</label>
          <input type="date" id="editTogetherDate" class="form-input">
        </div>
        <div class="form-group">
          <label for="editAvatar">更换情侣头像</label>
          <input type="file" id="editAvatar" class="form-file" accept="image/*">
          <p class="file-tip">支持 JPG、PNG 格式，建议尺寸 300x300px</p>
        </div>
      </div>
      <div class="modal-footer">
        <button onclick="closeEditModal()" class="btn cancel-btn">取消</button>
        <button onclick="saveProfile()" class="btn confirm-btn">保存资料</button>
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
  <script src="profile.js"></script>
</body>
</html>