<script setup lang="ts">

import { RouterView } from 'vue-router';
import { router } from './router';
import { EROUTES } from './types';

function startSearch(){

}

function addMaterial(){
    router.push(EROUTES.ADDMATERIAL);
}

function finishAddMaterial(){

}

</script>

<template>
    <header id="header">
        <RouterLink :to="{ name: EROUTES.LIST }">
            <img id="header-icon" src="/public/favicon.ico"/>
        </RouterLink>

        <div class="search-block" v-if="router.currentRoute.value.name == EROUTES.LIST">

            <input class="header-text-field" placeholder="Введите поисковый запрос..."/>

            <button class="header-button" v-on:click="startSearch">
                <img id="search-start-button-icon" src="/public/favicon.ico"> <!--TODO search icon-->
            </button>

        </div>

        <button class="header-button" v-on:click="addMaterial">
            Добавить материал+
        </button>

        <button class="header-button" v-if="router.currentRoute.value.name == EROUTES.ADDMATERIAL" v-on:click="finishAddMaterial()">
            Завершить добавление материала
        </button>
    </header>

    <RouterView/>
    
    <footer id="footer">
        <div class="footer-div">
            Copyright 2026
        </div>
    </footer>
</template>
