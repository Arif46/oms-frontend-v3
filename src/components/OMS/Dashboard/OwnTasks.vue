<template>
<div class="card mb-2" v-if="own_tasks && own_tasks.length">
        <div class="border rounded" style="margin: -5px;">
            <h5 class="card-title m-2">Ongoing Tasks</h5>
            <table class="table">
            <tbody v-if="own_tasks.length">
                <tr v-for="(task, task_index) in own_tasks" :key="task.id">
                    <td>
                        <div>{{ task.task_name }}</div>
                    </td>
                </tr>
            </tbody>
            <tbody v-else>
                <tr>
                    <td colspan="2" class="text-center">
                        <span class="text-danger">Found no ongoing task.</span>
                    </td>
                </tr>
            </tbody>
            </table>
        </div>
        <div class="text-center text-info mt-2">
            <router-link to="/own-tasks">
                <small class="btn btn-label-secondary btn-sm">See all task</small>
            </router-link>
        </div>
    </div>     
</template>

<script>

export default{
    name: 'OwnTasks',
    data(){
        return {
            own_tasks:[]
        }
    },
    methods:{
        fetch_own_tasks: async function(){

            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/fetch_dashboard_own_tasks');

            try{

                let res=await jq.get(url);
                ref.own_tasks=res.data.own_tasks;
                
            }catch(err){

                ref.alert(ref.err_msg(err), 'error');
                
            }

        }
    },
    created: function(){
        this.setup_urls();
    },
    mounted: function(){
        this.fetch_own_tasks();
    }
}
</script>
<style scoped>
.card{
    background: #EFEFEF;
    padding: 20px;
}
table{
    background: #ffffff;
    border-radius: 10px;
}
</style>