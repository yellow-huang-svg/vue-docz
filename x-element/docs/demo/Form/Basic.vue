<template>
    <div>
        <Form :model="model" :rules="rules" ref="formRef">
            <FormItem label="the email" prop="email">
                <Input v-model="model.email"></Input>
            </FormItem>
            <FormItem label="the password" prop="password">
                <template #label="{ label }">
                    <Button>{{ label }}</Button>
                </template>
                <Input type="password" v-model="model.password"></Input>
            </FormItem>
            <FormItem label="test value" prop="test">
                <template #default="{ validate }">
                    <input type="text" v-model="model.test" @blur="validate"/>
                </template>
            </FormItem>
            <div>
                <Button type="primary" @click.prevent="submit">Submit</Button>
                <Button @click.prevent="reset">Reset</Button>
            </div>
        </Form>
        <p>
            form Rule
           {{ model }}
        </p>
    </div>
</template>
    
<script setup lang='ts'>
import Input from '@/components/Input/Input.vue'
import Form from '@/components/Form/Form.vue'
import FormItem from '@/components/Form/FormItem.vue'
import Button from '@/components/Button/Button.vue';
import { reactive, ref } from 'vue';
const model = reactive({
    email: '',
    password: '',
    test: ''
})

const rules = {
    email: [{ type: 'email', required: true, trigger: 'blur'}],
    password: [{ type: 'string', required: true, trigger: 'blur', min: 3, max: 5}],
    test: [{ type: 'string', required: true, trigger: 'blur'}],
}

const formRef = ref()

const submit = async () => {
    try {
        await formRef.value.validate()
        console.log('passed!');
    } catch(e) {
        console.log('error!', e);
    }
}

const reset = () => {
    formRef.value.clearValidate()
}
</script>
    
<style>
    
</style>