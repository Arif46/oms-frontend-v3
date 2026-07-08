<template>
    <section>
        <div>
            <treeselect
                :options="ladders"
                placeholder="Select Ladder"
                @input="editTaskLadder()"
                v-model="ladder_id"
                :maxHeight="150"
            />
        </div>
    </section>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
// import the styles
//import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
    props:['task', 'ladders', 'componentName'],
    components:{
        Treeselect
    },
    data(){
        return{
            ladder_id: null
        }
    },
    methods:{

        editTaskLadder: function(){
            
            var ref=this;
            // console.log(ref.ladder_id);
            ref.$emit('ladder-updated', ref.ladder_id);

        }

    },
    mounted: function(){

        //console.log(this.ladders);

        if(this.task.task_ladder_id){

            this.ladder_id=this.task.task_ladder_id;

        }else{
            this.ladder_id=null;
        }

    },
    created: function(){
        this.setup_urls();
    }
}
</script>

<style scoped>
    .vue-treeselect__menu{
        max-height: 200px!important;
    }
    .list-group-item:last-child {
        border-bottom: none !important;
    }
    .list-group-item {
        border-top: none !important;
        border-left: none !important;
        border-right: none !important;
        font-size: 12px !important;
        padding: 5px 14px 5px 13px !important;
    }
    .profile{
        margin-right: -6% !important;
    }
    .checkbox-checked{
        font-size: 10px;
        margin-top: 3px;
    }
</style>