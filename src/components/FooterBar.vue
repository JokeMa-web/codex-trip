<template>
  <footer class="footer-bar">
    <div class="footer-inner">
      <span>北京旅行攻略</span>
      <p>清爽整理景点、行程、美食与实用信息。</p>
      <small>© 2026 Beijing Travel Guide</small>
    </div>
  </footer>
</template>

<style scoped>
.footer-bar {
  margin-top: 48px;
  border-top: 1px solid rgba(12, 143, 163, 0.12);
  background: rgba(255, 255, 255, 0.72);
  color: #6b7788;
}

.footer-inner {
  width: min(1200px, calc(100% - 40px));
  margin: 0 auto;
  padding: 22px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

span {
  color: #163044;
  font-weight: 800;
}

p {
  margin: 0;
  line-height: 1.7;
}

small {
  color: #8a96a6;
}

@media (max-width: 720px) {
  .footer-inner {
    width: min(100% - 24px, 1200px);
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
