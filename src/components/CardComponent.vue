<script setup lang="ts">
var time = 0;
</script>

<template>
    <div class="card-component">
        <img src="/public/favicon.ico" class="card-image">

        </img>
        <div class="card-text">
            <div class="card-title">
                НАЗВАНИЕ_МАТЕРИАЛА
            </div>
            <div class="card-theme"">
                ТЕМАТИКА_МАТЕРИАЛА
            </div>
            <div class="card-description">
                ОПИСАНИЕ_МАТЕРИАЛА
            </div>
            <div class="card-time">
                {{ time }}
            </div>
        </div>
    </div>
</template>