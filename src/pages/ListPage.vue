<script setup lang="ts">

import { onMounted } from 'vue';
import FilterComponent from '@/components/FilterComponent.vue';
import CardComponent from '@/components/CardComponent.vue';

function startSearch(){

}

function fillList(){

}

function addMaterial(){

}

onMounted(() => {
    fillList()
})

</script>

<template>
    <header id="header">

        <div class="search-block">

            <input class="header-text-field" placeholder="Введите поисковый запрос..."/>

            <button class="header-button" v-on:click="startSearch">
                <img id="search-start-button-icon" src="/public/favicon.ico"> <!--TODO search icon-->
            </button>

        </div>

        <button class="header-button" v-on:click="addMaterial">
            Добавить материал+
        </button>

    </header>
        
    <section id="list-component">
        <CardComponent/>
        <CardComponent/>
        <CardComponent/>
        <CardComponent/>
    </section>

    <aside id="filter">
        <FilterComponent/>
    </aside>
</template>