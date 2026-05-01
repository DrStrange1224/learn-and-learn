<script setup lang="ts">

</script>

<template>
    <h1 class="filter-title">Фильтр</h1>
    <form class="filter-form">

        <div id="filter-row-list">
            <div class="filter-row">

                <label class="filter-label">
                    Тематика
                </label>
                <select class="filter-select">
                    <option value="" selected="true">
                        Любая тематика
                    </option>
                </select>

            </div>

            <div class="filter-row">

                <label class="filter-label">
                    Время чтения
                </label>
                <select class="filter-select">
                    <option value="" selected="true">
                        Любое время
                    </option>
                </select>

            </div>

            <div class="filter-row">

                <label class="filter-label">
                    Наличие теста
                </label>
                <input type="checkbox" id="filter-test-checkbox" value="filter_has_test" class="filter-checkbox"/>
                
            </div>
        </div>

        <button class="filter-button">
            Отфильтровать
        </button>
    </form>
</template>