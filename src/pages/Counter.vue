<template>
  <div class="page counter-page">
    <h1>计数器示例</h1>
    <p class="page-desc">演示 Pinia 状态管理在 SSR 环境下的使用</p>

    <div class="counter-container">
      <div class="counter-display">
        <span class="count" :class="{ positive: store.isPositive, negative: store.isNegative }">
          {{ store.count }}
        </span>
        <span class="double-count">双倍: {{ store.doubleCount }}</span>
      </div>

      <div class="counter-actions">
        <button class="btn btn-icon" @click="store.decrement">
          <span>−</span>
        </button>
        <button class="btn btn-secondary" @click="store.reset">
          重置
        </button>
        <button class="btn btn-icon" @click="store.increment">
          <span>+</span>
        </button>
      </div>

      <div class="quick-actions">
        <button class="btn btn-outline" @click="store.setCount(10)">设为 10</button>
        <button class="btn btn-outline" @click="store.setCount(50)">设为 50</button>
        <button class="btn btn-outline" @click="store.setCount(100)">设为 100</button>
      </div>

      <div class="history-section" v-if="store.history.length > 0">
        <h3>历史记录</h3>
        <div class="history-list">
          <span
            v-for="(value, index) in store.history.slice(-10)"
            :key="index"
            class="history-item"
          >
            {{ value }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { useCounterStore } from '@/stores/counter';
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'CounterPage',
  setup() {
    const store = useCounterStore();
    return { store };
  },
});
</script>

<style lang="scss" scoped>
.counter-page {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .page-desc {
    color: var(--text-secondary);
    margin-bottom: 2rem;
  }
}

.counter-container {
  background: var(--bg-secondary);
  border-radius: 20px;
  padding: 3rem 2rem;
  border: 1px solid var(--border-color);
}

.counter-display {
  margin-bottom: 2rem;

  .count {
    display: block;
    font-size: 5rem;
    font-weight: 800;
    line-height: 1;
    margin-bottom: 0.5rem;
    transition: color 0.3s ease;

    &.positive {
      color: var(--success-color);
    }

    &.negative {
      color: var(--error-color);
    }
  }

  .double-count {
    font-size: 1rem;
    color: var(--text-secondary);
  }
}

.counter-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 1.5rem;

  .btn-icon {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    font-size: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--primary-color);
    color: white;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      transform: scale(1.1);
      background: var(--primary-dark);
    }

    &:active {
      transform: scale(0.95);
    }
  }
}

.quick-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.history-section {
  border-top: 1px solid var(--border-color);
  padding-top: 1.5rem;

  h3 {
    font-size: 1rem;
    color: var(--text-secondary);
    margin-bottom: 1rem;
  }
}

.history-list {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
}

.history-item {
  background: var(--bg-primary);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.85rem;
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
}
</style>
