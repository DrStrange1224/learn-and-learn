<script setup lang="ts">
import { type TextBlock } from '@/types';
const props = defineProps({
    textBlock: {
        type: Object as () => TextBlock,
        required: true
    }
})
</script>

<template>
    <input class="block-name" type="text" :value="textBlock.title"/>
    <hr/>
    <input class="text-name" type="text" :value="textBlock.content"/>
</template>