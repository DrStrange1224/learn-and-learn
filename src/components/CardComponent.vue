<script setup lang="ts">
import {router} from '@/router'

var time = 0;

function onCardClicked(){
    router.push('/material')
    console.log(router.currentRoute.value)
}
</script>

<template>
    <RouterLink to="/material" class="card-component">
        <img src="/public/favicon.ico" class="card-image"/>
        <div class="card-text">
            <div class="card-title">
                НАЗВАНИЕ МАТЕРИАЛА
            </div>
            <div class="card-theme">
                ТЕМАТИКА МАТЕРИАЛА
            </div>
            <div class="card-description">
                ОПИСАНИЕ МАТЕРИАЛА
            </div>
            <div class="card-time">
                {{ time }}
            </div>
        </div>
    </RouterLink>
</template>