<template>
  <div class="page about-page">
    <h1>关于此项目</h1>
    
    <div class="about-content">
      <section class="about-section">
        <h2>🎯 项目概述</h2>
        <p>
          这是一个 Vue 2.7 服务端渲染 (SSR) 演示项目，展示了如何使用现代化工具链构建
          高性能的 Vue 2 应用。
        </p>
      </section>

      <section class="about-section">
        <h2>🛠 技术栈</h2>
        <ul class="tech-list">
          <li><strong>Vue 2.7</strong> - 支持 Composition API 的 Vue 2 最新版本</li>
          <li><strong>rspack</strong> - 基于 Rust 的高性能打包工具</li>
          <li><strong>TypeScript</strong> - 使用 SWC 进行快速编译</li>
          <li><strong>Pinia</strong> - Vue 官方推荐的状态管理方案</li>
          <li><strong>Vue Router 3</strong> - Vue 2 专用的路由管理</li>
          <li><strong>SCSS</strong> - CSS 预处理器</li>
          <li><strong>pnpm</strong> - 快速、节省磁盘空间的包管理器</li>
        </ul>
      </section>

      <section class="about-section">
        <h2>✨ SSR 优势</h2>
        <div class="benefits-grid">
          <div class="benefit-item">
            <span class="benefit-icon">🚀</span>
            <div>
              <h4>更快的首屏加载</h4>
              <p>服务端直接返回渲染好的 HTML</p>
            </div>
          </div>
          <div class="benefit-item">
            <span class="benefit-icon">🔍</span>
            <div>
              <h4>SEO 友好</h4>
              <p>搜索引擎可以直接抓取页面内容</p>
            </div>
          </div>
          <div class="benefit-item">
            <span class="benefit-icon">📱</span>
            <div>
              <h4>更好的用户体验</h4>
              <p>弱网环境下也能快速展示内容</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'AboutPage',
});
</script>

<style lang="scss" scoped>
.about-page {
  max-width: 800px;
  margin: 0 auto;

  h1 {
    text-align: center;
    font-size: 2.5rem;
    margin-bottom: 2rem;
    color: var(--text-primary);
  }
}

.about-content {
  background: var(--bg-secondary);
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid var(--border-color);
}

.about-section {
  margin-bottom: 2rem;

  &:last-child {
    margin-bottom: 0;
  }

  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: var(--primary-color);
  }

  p {
    color: var(--text-secondary);
    line-height: 1.7;
  }
}

.tech-list {
  list-style: none;
  padding: 0;

  li {
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-secondary);

    &:last-child {
      border-bottom: none;
    }

    strong {
      color: var(--text-primary);
    }
  }
}

.benefits-grid {
  display: grid;
  gap: 1rem;
}

.benefit-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-primary);
  border-radius: 12px;
  border: 1px solid var(--border-color);

  .benefit-icon {
    font-size: 1.5rem;
  }

  h4 {
    margin: 0 0 0.25rem;
    color: var(--text-primary);
  }

  p {
    margin: 0;
    font-size: 0.9rem;
  }
}
</style>
