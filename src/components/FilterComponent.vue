<script setup lang="ts">
</script>

<template>
    <aside id="filter-component">
        <h1 id="filter-title">Фильтр</h1>
        <form id="filter-form">

            <div id="filter-row">
                <label id="filter-theme-label">
                    Тематика
                </label>
                <select id="filter-theme-select">
                    <option value="" selected="true">
                        Любая тематика
                    </option>
                </select>
            </div>

            <div id="filter-row">
                <label id="filter-time-label">
                    Время чтения
                </label>
                <select id="filter-time-select">
                    <option value="" selected="true">
                        Любое время
                    </option>
                </select>
            </div>

            <div id="filter-row">
                <label id="filter-test-label">
                    Наличие теста
                </label>
                <input type="checkbox" id="filter-test-checkbox" value="filter_has_test">
            </div>

            <button id="filter-submit-button">
                <label id="filter-submit-button-label">
                    Отфильтровать
                </label>
            </button>
        </form>
    </aside>
</template>