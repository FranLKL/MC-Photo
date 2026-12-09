// 使用 DOMContentLoaded，一旦 DOM 准备好就立刻执行
document.addEventListener('DOMContentLoaded', function() {
  // 如果浏览器记忆里没有"看过"的记录
  if (!sessionStorage.getItem('introPlayed')) {
    
    // 1. 创建一个全屏的黑幕 div
    const overlay = document.createElement('div');
    overlay.id = 'intro-overlay';
    
    // 2. 把文字塞进去
    overlay.innerHTML = '<span>☄️ 曾经的那个瞬间你还记得吗？</span>';
    
    // 3. 把黑幕插到页面最顶端（身体的最前面）
    document.body.prepend(overlay);
    
    // 4. 立刻记下：看过了！
    sessionStorage.setItem('introPlayed', 'true');
    
    // 5. 3.5 秒后，让黑幕缓缓升起并消失
    setTimeout(function() {
      overlay.classList.add('fade-out');
      // 动画结束后彻底移除它，保持页面干净
      setTimeout(function() {
        overlay.remove();
      }, 1000);
    }, 3500);
  }
});
