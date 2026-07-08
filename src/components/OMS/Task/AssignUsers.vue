<template>
    <section>
        <div>
            <treeselect
                :options="users"
                placeholder="Select Users"
                @input="editTaskEmployee()"
                v-model="employee_ids"
                :multiple="true"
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
    props:['task', 'users', 'componentName', 'ladder_id'],
    components:{
        Treeselect
    },
    data(){
        return{
            employee_ids: [],
            flag:{
                treeselect_updated: false
            }
        }
    },
    methods:{

        editTaskEmployee: function(){
            var ref=this;
            /* if(!ref.flag.treeselect_updated){
                ref.flag.treeselect_updated=true;
                return;
            } */

            ref.$emit('users-updated', ref.employee_ids);

        }

    },
    mounted: function(){

        if(this.task.task_users.length > 0){

            this.employee_ids = this.task.task_users.map((row) => {
                return row.user_id;
            });

        }else{
            this.employee_ids = []
        }
    },
    created: function(){
        this.setup_urls();
    }
}
</script>

<style scoped>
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