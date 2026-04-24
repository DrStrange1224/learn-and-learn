<script setup lang="ts">

import { onMounted } from 'vue';
import FilterComponent from './components/FilterComponent.vue';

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

        <div id="search-block">

            <input class="header-text-field" placeholder="Введите поисковый запрос..."/>

            <button class="header-button" v-on:click="startSearch">
                <img id="search-start-button-icon" src="/public/favicon.ico"> <!--TODO search icon-->
            </button>

        </div>

        <button class="header-button" v-on:click="addMaterial">
            Добавить материал+
        </button>

    </header>

    <main id="main">
        
        <div id="list-component"></div>

        <aside id="filter">
            <FilterComponent/>
        </aside>

    </main>

    <footer id="footer">

    </footer>
</template>
