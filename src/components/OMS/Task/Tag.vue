<template>
  <section>
        <span class="badge mr-1" v-for="(item,index) in task.task_tags" :key="index">
            {{item.tag}}
            <i class="fa fa-times ml-1 tag-remove" @click="removeTag(index, item)"  v-tooltip="'Remove'"></i>
        </span>
        <input type="text" class="form-control mt-2" placeholder="Search Or Create New" v-model="tag" @keypress="addTag($event, null)"/>
  </section>
</template>

<script>
export default {
    props:['task'],
    data(){
        return{
            tag: ""
        }
    },
    methods:{
        addTag(e){
            if (e.code === 'Comma' || e.code === 'Enter') {
                this.task.task_tags.push({
                    tag: this.tag
                }) 
                this.$emit('addTask', 'Tag added :'+' '+this.tag) 
                this.tag = ""
            }
        },
        removeTag (index, item) {
            this.task.task_tags.splice(index,1)
            this.$emit('addTask', 'Remove tag :'+' '+item.tag)
        },
    }

}
</script>

<style scoped>
    .badge{
        background-color: none !important;
        color: #000 !important;
        border: 1px solid #ddd;
    }
    .tag-remove{
        display: none;
    }
    .badge:hover .tag-remove{
        transition: .3s;
        display: inline-block;
        cursor: pointer;
        background: #39da8a;
        padding: 2px 3px 2px 3px;
        color: #fff;
        border-radius: 20px;
        font-size: 10px;
    }
</style>