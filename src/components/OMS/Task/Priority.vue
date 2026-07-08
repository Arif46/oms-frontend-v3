<template>
    <section>
        <div>
          <ul class="list-group">
            <li @click="getFlag(1)" class="list-group-item priority-item">
                <i class="fa fa-flag text-warning flag_icon button_mt_4" aria-hidden="true"></i> 
                Urgent 
            </li>
            <li @click="getFlag(2)" class="list-group-item priority-item">
                <i class="fa fa-flag text-primary flag_icon button_mt_4" aria-hidden="true"></i> 
                High 
            </li>
            <li @click="getFlag(3)" class="list-group-item priority-item">
                <i class="fa fa-flag text-info flag_icon button_mt_4" aria-hidden="true"></i> 
                Normal 
            </li>
            <li @click="getFlag(4)" class="list-group-item priority-item">
                <i class="fa fa-flag text-light flag_icon button_mt_4" aria-hidden="true"></i> 
                Low 
            </li>
            <li @click="getFlag(0)" class="list-group-item priority-item">
                <i class="fa fa-times  text-danger flag_icon button_mt_4" aria-hidden="true"></i> 
                Clear
            </li>
          </ul>
        </div>
    </section>
</template>

<script>
export default {
    props:['task', 'item', 'componentName'],
    data(){
        return{
        }
    },
    mounted(){
        if (this.componentName === 'TaskList' || this.componentName === 'TaskDetails') {
            this.$emit('getName', 'task-priority');
        }
    },
    methods:{
        getFlag(val){
            if (this.item) {
                this.item.priority = val
            }
            
            if (this.task) {
                this.task.priority = val
            }
        }
    }
}
</script>

<style scoped>
    .priority-item{
        border-left:none;
        border-right:none;
        cursor: pointer;
        border-top: none;
        padding: 2px 0px 2px 0px !important;
    }
    .priority-item:last-child{
        border-bottom: none !important;
    }
</style>