<script setup lang="ts">

import { ref } from 'vue';
import { type Question, type TextBlock } from '@/types';
import InputTextBlockComponent from '@/components/InputTextBlockComponent.vue';

var section = (document.getElementById("list-input-blocks") as HTMLElement);
var hasTest = ref(false);
var textBlocks = ref(Array<TextBlock>())

function addInputBlock(){
    textBlocks.value.push(Object() as TextBlock)
}

function addTest(){
    hasTest.value = true
}

function addQuestion(){
    
}

</script>

<template>
    <div id="addmaterial">
        <section id="addmaterial-section">
            <form id="list-input-blocks" v-for="textBlock in textBlocks">
                <InputTextBlockComponent :text-block="textBlock"/>
            </form>

            <button id="add-block-button" v-on:click="addInputBlock()">
                Добавить текстовый блок
            </button>
        </section>

        <aside id="addtest-aside">
            <button id="add-test-button" v-if="!hasTest" v-on:click="addTest()">
                Добавить тест
            </button>

            <div id="input-questions-list" v-if="hasTest" v-for="value in textBlocks">
                <input class="question-name" type="text" value=""/>
                <hr>
                <input class="" type="text" value=""/>
            </div>

            <button id="add-question-button" v-if="hasTest" v-on:click="addQuestion()">
                Добавить вопрос
            </button>
        </aside>
    </div>
</template>