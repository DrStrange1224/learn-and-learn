<script setup lang="ts">
import type { Question } from '@/types';

const props = defineProps({
    question:{
        type: Object as () => Question,
        required: true,
    }
})

function doSelect(num : Number){
    props.question.rightAnswer = num
    console.log(props.question)
}

function onDeleteClick(){
    
}
</script>

<template>
    <div class="input-question-block">
        <div class="row">
            <input class="input-question-name" type="text" v-model="question.question" placeholder="Введите вопрос..."/>
            <button type="button" id="delete-question-button" v-on:click="onDeleteClick()">
                Delete
            </button>
        </div>
        <hr/>
        <div class="column">
            <div class="row">
                <input type="radio" :name="question.id.toString()" v-on:click="doSelect(1)"/>
                <input class="input-question-answer" type="text"  placeholder="Введите вариант ответа 1..." v-model="question.ans1"/>
            </div>
            <div class="row">
                <input type="radio" :name="question.id.toString()" v-on:click="doSelect(2)"/>
                <input class="input-question-answer" type="text"  placeholder="Введите вариант ответа 2..." v-model="question.ans2"/>
            </div>
            <div class="row">
                <input type="radio" :name="question.id.toString()" v-on:click="doSelect(3)"/>
                <input class="input-question-answer" type="text"  placeholder="Введите вариант ответа 3..." v-model="question.ans3"/>
            </div>
            <div class="row">
                <input type="radio" :name="question.id.toString()" v-on:click="doSelect(4)"/>
                <input class="input-question-answer" type="text"  placeholder="Введите вариант ответа 4..." v-model="question.ans4"/>
            </div>
        </div>
    </div>
</template>