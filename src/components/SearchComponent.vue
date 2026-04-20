<script setup lang="ts">
function startSearch(){
    //TODO function of searching
}
</script>

<template>
    <div id="search-component">
        <input id="search-text-field" placeholder="Введите поисковый запрос..."/>
        <button id="search-start-button" v-on:click="startSearch">
            <img id="search-start-button-icon" src="/public/favicon.ico"> <!--TODO search icon-->
        </button>
    </div>
</template>