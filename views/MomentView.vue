<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>甜蜜回忆相册 | 记录每一刻美好</title>
  <!-- 引入字体图标 -->
  <link rel="stylesheet" href="https://cdn.bootcdn.net/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="moment.css">
  <!-- 网页图标 -->
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 128 128%22><circle cx=%2264%22 cy=%2264%22 r=%2256%22 fill=%22%234299e1%22/><path d=%22M88 64c0 13.2-10.8 24-24 24s-24-10.8-24-24 10.8-24 24-24 24 10.8 24 24zm0-32c-17.6 0-32 14.4-32 32s14.4 32 32 32 32-14.4 32-32-14.4-32-32-32z%22 fill=%22white%22/><path d=%22M48 36h32v12H48z%22 fill=%22white%22/></svg>" type="image/svg+xml">
</head>
<body>
  <!-- 顶部导航栏（与上一页风格统一） -->
  <header class="page-header">
    <div class="container">
      <h1><i class="fas fa-camera-retro text-blue"></i> 甜蜜回忆相册</h1>
      <button onclick="goBackToHome()" class="back-btn">
        <i class="fas fa-arrow-left"></i> 返回首页
      </button>
    </div>
  </header>

  <!-- 主内容区 -->
  <main class="container">
    <!-- 功能区：标题 + 上传按钮 -->
    <section class="album-header">
      <div class="header-text">
        <h2>珍藏你们的每一个甜蜜瞬间</h2>
        <p>按标签筛选照片，快速找到专属回忆</p>
      </div>
      <button onclick="openUploadModal()" class="upload-btn">
        <i class="fas fa-plus"></i> 上传照片
      </button>
    </section>

    <!-- 标签筛选栏（网页风格：横向滚动+选中状态） -->
    <section class="tag-container">
      <div class="tag-scroll">
        <div class="tag-item active" data-tag="all" onclick="switchTag('all')">
          <i class="fas fa-th"></i> 全部
        </div>
        <div class="tag-item" data-tag="date" onclick="switchTag('date')">
          <i class="fas fa-heart"></i> 约会时光
        </div>
        <div class="tag-item" data-tag="travel" onclick="switchTag('travel')">
          <i class="fas fa-map-marker-alt"></i> 旅行足迹
        </div>
        <div class="tag-item" data-tag="daily" onclick="switchTag('daily')">
          <i class="fas fa-coffee"></i> 日常碎片
        </div>
        <div class="tag-item" data-tag="other" onclick="switchTag('other')">
          <i class="fas fa-star"></i> 其他美好
        </div>
      </div>
    </section>

    <!-- 照片列表（网格布局，网页特色） -->
    <section class="photo-grid" id="photoList">
      <!-- 空状态将由JS渲染 -->
      <div class="empty-photo">
        <div class="empty-icon">📸</div>
        <div class="empty-text">还没有甜蜜瞬间哦～</div>
        <div class="empty-subtext">上传照片，记录你们的美好回忆吧！</div>
      </div>
    </section>
  </main>

  <!-- 上传照片弹窗（网页风格：模态框+阴影遮罩） -->
  <div class="modal" id="uploadModal">
    <div class="modal-overlay" onclick="closeUploadModal()"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h3><i class="fas fa-upload text-blue"></i> 上传甜蜜照片</h3>
        <button class="close-btn" onclick="closeUploadModal()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label for="photoTag">选择标签</label>
          <select id="photoTag" class="form-select">
            <option value="date">约会时光</option>
            <option value="travel">旅行足迹</option>
            <option value="daily">日常碎片</option>
            <option value="other">其他美好</option>
          </select>
        </div>
        <div class="form-group">
          <label for="photoDesc">照片描述（可选）</label>
          <input 
            type="text" 
            id="photoDesc" 
            class="form-input" 
            placeholder="例如：第一次约会的地方、海边旅行..."
          >
        </div>
        <div class="form-group">
          <label for="photoFile">选择照片</label>
          <input type="file" id="photoFile" class="file-input" accept="image/*">
          <div id="previewContainer" class="preview-container">
            <!-- 预览图将由JS渲染 -->
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button onclick="closeUploadModal()" class="btn cancel-btn">取消</button>
        <button onclick="uploadPhoto()" class="btn confirm-btn">确认上传</button>
      </div>
    </div>
  </div>

  <!-- 照片预览弹窗（大图+详情） -->
  <div class="preview-modal" id="photoPreviewModal">
    <div class="modal-overlay" onclick="closePhotoPreview()"></div>
    <div class="modal-content preview-content">
      <button class="close-btn preview-close" onclick="closePhotoPreview()">
        <i class="fas fa-times"></i>
      </button>
      <div class="preview-img-container">
        <img id="previewImg" src="" alt="照片预览" class="preview-large-img">
      </div>
      <div class="preview-info">
        <div class="preview-tag">
          <i class="fas fa-tag text-blue"></i>
          <span id="previewTag"></span>
        </div>
        <div class="preview-desc" id="previewDesc"></div>
        <div class="preview-date" id="previewDate"></div>
      </div>
    </div>
  </div>

  <!-- 页脚（与上一页风格统一） -->
  <footer class="page-footer">
    <div class="container">
      <p>&copy; 2025 爱情时光机 | 记录每一个甜蜜瞬间</p>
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
  <script src="moment.js"></script>
</body>
</html>