<script setup lang="ts">
import { NButton } from 'naive-ui';
import type { ButtonProps } from 'naive-ui';

interface Props extends /* @vue-ignore */ ButtonProps {
  customLabel?: string;
}

defineProps<Props>();
</script>

<template>
  <n-button v-bind="$props" class="my-custom-button">
    <template #icon v-if="$slots.icon">
      <slot name="icon" />
    </template>
    
    {{ customLabel ? customLabel : '' }}
    <slot v-if="!customLabel" />
  </n-button>
</template>

<style scoped>
.my-custom-button {
  font-weight: bold;
  border-radius: 8px; 
}
</style>