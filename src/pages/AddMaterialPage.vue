<script setup lang="ts">

import { ref } from 'vue';
import { type Question, type TextBlock } from '@/types';
import InputTextBlockComponent from '@/components/InputTextBlockComponent.vue';
import QuestionBlockComponent from '@/components/QuestionBlockComponent.vue';

var section = (document.getElementById("list-input-blocks") as HTMLElement);
var hasTest = ref(false);

var textBlockArray = ref(Array<TextBlock>());
var textBlockID = ref(0);

var questionsArray = ref(Array<Question>());

function addInputBlock(){
    textBlockArray.value.push(Object() as TextBlock);
    textBlockArray.value.at(-1)!.id = textBlockID.value;
    textBlockArray.value.at(-1)!.deleted = false;
    textBlockID.value++;
}

function addTest(){
    hasTest.value = true;
}

function addQuestion(){
    
}

function onDeleteBlock(textBlock : TextBlock){
    // for (var i in textBlockArray.value){
    //     if (textBlockArray.value[i]!.id == textBlock.id){
    //         textBlockArray.value[i]!.deleted = true
    //     }
    // }
    console.log(textBlockArray.value)
}

</script>

<template>
    <div id="add-material">
        <section id="add-text-section">
            <form id="input-text-blocks-form" v-for="textBlock in textBlockArray">
                <InputTextBlockComponent :text-block="textBlock" v-on:delete-block="onDeleteBlock(textBlock)"/>
            </form>

            <button id="add-text-block-button" v-on:click="addInputBlock()">
                Добавить текстовый блок
            </button>
        </section>

        <aside id="add-test-aside">
            <button id="start-add-test-button" v-if="!hasTest" v-on:click="addTest()">
                Добавить тест
            </button>

            <form id="input-test-questions-form" v-if="hasTest" v-for="value in questionsArray">
                <QuestionBlockComponent/> <!--TODO pass Question type object-->
            </form>

            <button id="add-question-button" v-if="hasTest" v-on:click="addQuestion()">
                Добавить вопрос
            </button>
        </aside>
    </div>
</template>