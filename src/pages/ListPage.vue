<script setup lang="ts">

import CardComponent from '@/components/list-page/CardComponent.vue'
import FilterComponent from '@/components/list-page/FilterComponent.vue'
import { fillCardList } from '@/api'
import { onMounted } from 'vue'

onMounted(() => {
    //fillCardList("list-component")
})

</script>

<template>
    <section id="list">
        
    </section>

    <aside id="filter">
        <FilterComponent/>
    </aside>
</template>