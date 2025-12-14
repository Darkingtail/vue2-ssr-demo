<template>
  <div class="page home-page">
    <div class="hero">
      <h1 class="hero-title">
        <span class="gradient-text">Vue 2.7 SSR</span> Demo
      </h1>
      <p class="hero-subtitle">
        使用 rspack + TypeScript + Pinia + Vue Router 构建的服务端渲染演示项目
      </p>
      <div class="hero-actions">
        <router-link to="/counter" class="btn btn-primary">
          查看计数器示例
        </router-link>
        <router-link to="/about" class="btn btn-secondary">
          了解更多
        </router-link>
      </div>
    </div>

    <div class="features">
      <div class="feature-card">
        <div class="feature-icon">⚡</div>
        <h3>rspack 打包</h3>
        <p>基于 Rust 的高性能打包工具，使用 SWC 编译 TypeScript</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🔷</div>
        <h3>TypeScript</h3>
        <p>完整的类型支持，提供更好的开发体验</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🍍</div>
        <h3>Pinia</h3>
        <p>下一代状态管理，支持 Composition API</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🧭</div>
        <h3>Vue Router</h3>
        <p>官方路由方案，支持 SSR 模式</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'HomePage',
});
</script>

<style lang="scss" scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
}

.hero {
  text-align: center;
  padding: 4rem 2rem;

  .hero-title {
    font-size: 3.5rem;
    font-weight: 800;
    margin-bottom: 1rem;
    letter-spacing: -1px;

    .gradient-text {
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--accent-color) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }

  .hero-subtitle {
    font-size: 1.25rem;
    color: var(--text-secondary);
    max-width: 600px;
    margin: 0 auto 2rem;
    line-height: 1.6;
  }

  .hero-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  padding: 2rem;
}

.feature-card {
  background: var(--bg-secondary);
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid var(--border-color);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  }

  .feature-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  h3 {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
    color: var(--text-primary);
  }

  p {
    color: var(--text-secondary);
    font-size: 0.95rem;
    line-height: 1.5;
  }
}
</style>
