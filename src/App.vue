<template>
  <div id="app">
    <nav class="navbar">
      <div class="navbar-brand">
        <router-link to="/" class="logo">Vue2 SSR Demo</router-link>
      </div>
      <div class="navbar-menu">
        <router-link to="/" class="nav-link">首页</router-link>
        <router-link to="/about" class="nav-link">关于</router-link>
        <router-link to="/counter" class="nav-link">计数器</router-link>
      </div>
    </nav>
    <main class="main-content">
      <router-view />
    </main>
    <footer class="footer">
      <p>Vue 2.7 SSR Demo &copy; {{ currentYear }}</p>
    </footer>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';

export default defineComponent({
  name: 'App',
  setup() {
    const currentYear = computed(() => new Date().getFullYear());
    return { currentYear };
  },
});
</script>

<style lang="scss">
@import './styles/global.scss';

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  .navbar-brand {
    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      color: white;
      text-decoration: none;
      letter-spacing: -0.5px;
    }
  }

  .navbar-menu {
    display: flex;
    gap: 1.5rem;

    .nav-link {
      color: rgba(255, 255, 255, 0.9);
      text-decoration: none;
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      transition: all 0.3s ease;

      &:hover {
        background: rgba(255, 255, 255, 0.15);
        color: white;
      }

      &.router-link-exact-active {
        background: rgba(255, 255, 255, 0.2);
        color: white;
      }
    }
  }
}

.main-content {
  min-height: calc(100vh - 160px);
  padding: 2rem;
}

.footer {
  text-align: center;
  padding: 1.5rem;
  background: var(--bg-secondary);
  color: var(--text-secondary);
  font-size: 0.9rem;
}
</style>
