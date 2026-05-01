<script setup lang="ts">

import { type TextBlock } from '@/types'

const props = defineProps({
    textBlock: {
        type: Object as () => TextBlock,
        required: true
    },
    onDeleteSelf: {
        type: Function,
        required: true
    }
})

</script>

<template>
    <div class="input-text-block">
        <input class="input-block-title" placeholder="Введите название..." type="text" v-model="textBlock.title"/>
        <hr/>
        <div class="row">
            <textarea class="input-block-content" placeholder="Введите содержимое..." type="text" v-model="textBlock.content">
                
            </textarea>
            <button type="button" v-on:click="onDeleteSelf()" class="delete-block-button">
                Delete
            </button>
        </div>
    </div>
</template>