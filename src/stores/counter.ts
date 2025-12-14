import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export const useCounterStore = defineStore('counter', () => {
  // State
  const count = ref(0);
  const history = ref<number[]>([]);

  // Getters
  const doubleCount = computed(() => count.value * 2);
  const isPositive = computed(() => count.value > 0);
  const isNegative = computed(() => count.value < 0);

  // Actions
  function increment() {
    count.value++;
    history.value.push(count.value);
  }

  function decrement() {
    count.value--;
    history.value.push(count.value);
  }

  function reset() {
    count.value = 0;
    history.value = [];
  }

  function setCount(value: number) {
    count.value = value;
    history.value.push(value);
  }

  return {
    count,
    history,
    doubleCount,
    isPositive,
    isNegative,
    increment,
    decrement,
    reset,
    setCount,
  };
});
