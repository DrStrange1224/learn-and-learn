<script setup lang="ts">

import { ref } from 'vue'
import { type Question, type TextBlock } from '@/types'
import InputTextBlockComponent from '@/components/add-material-page/InputTextBlockComponent.vue'
import InputQuestionBlockComponent from '@/components/add-material-page/InputQuestionBlockComponent.vue'

var hasTest = ref(false)

var textBlockArray = ref(Array<TextBlock>())
var textBlockID = ref(0)
var textBlockForm = document.getElementById('input-text-blocks-form')

var questionsArray = ref(Array<Question>())
var questionID = ref(0)

function addInputBlock(){
    textBlockArray.value.push(Object() as TextBlock)
    textBlockArray.value.at(-1)!.id = textBlockID.value
    textBlockID.value++
}

function addTest(){
    hasTest.value = true
}

function onDeleteTextBlock(textBlock : TextBlock){
    for(let i in textBlockArray.value){
        if (textBlockArray.value[i]!.id == textBlock.id){
            delete textBlockArray.value[i]
        }
    }
    textBlockForm!.innerHTML = ""
}

function addQuestion(){
    questionsArray.value.push(Object() as Question)
    questionsArray.value.at(-1)!.id = questionID.value
    questionID.value++
}

</script>

<template>
    <div id="add-material">
        <section id="add-text-section">
            <form id="input-text-blocks-form" v-for="textBlock of textBlockArray">
                <InputTextBlockComponent v-on:delete-self="onDeleteTextBlock(textBlock)" :text-block="textBlock"/>
            </form>

            <button id="add-text-block-button" v-on:click="addInputBlock()">
                Добавить текстовый блок
            </button>
        </section>

        <aside id="add-test-aside">
            <p v-if="hasTest">Чтобы добавить вопрос, нажмите на кнопку "Добавить вопрос". Введите вопрос в соответствующее поле, введите варианты ответа и выберите правильный.</p>
            <button id="start-add-test-button" v-if="!hasTest" v-on:click="addTest()">
                Добавить тест
            </button>

            <form id="input-test-questions-form" v-if="hasTest" v-for="question of questionsArray">
                <InputQuestionBlockComponent :question="question"/>
            </form>

            <button id="add-question-block-button" v-if="hasTest" v-on:click="addQuestion()">
                Добавить вопрос
            </button>
        </aside>
    </div>
</template>