<script setup lang="ts">

import CardComponent from '@/components/CardComponent.vue';
import FilterComponent from '@/components/FilterComponent.vue';
import { fillCardList } from '@/api';
import { onMounted } from 'vue';

onMounted(() => {
    //fillCardList("list-component")
})

</script>

<template>
    <section id="list-component">
        
    </section>

    <aside id="filter">
        <FilterComponent/>
    </aside>
</template>