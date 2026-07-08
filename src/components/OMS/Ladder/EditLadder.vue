<template>
    <div class="modal fade show d-block">
        <div class="modal-dialog modal-simple modal-enable-otp modal-dialog-centered">
            <div class="modal-content">
                <h6 class="modal-title">{{item.ladder_name}}</h6>
                <i class="fa fa-times" @click="modalClose()"></i>
                <div class="modal-body">
                    <input type="text" class="form-control" placeholder="Enter Project Name" v-model="item.ladder_name">
                    <project-stage class="project-stage" v-if="item.ladder_stages.length" :ladder="item"/>
                    <button type="button" class="rounded-10 btn btn-primary btn-xs float-right" @click="updateLadder(item)">Update</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import ProjectStage from '../Ladder/ProjectStage.vue'
export default {
    props:['item'],
    components:{
        ProjectStage
    },
    data(){
        return{
            stages: []
        }
    },
    methods:{
        modalClose(){
            this.$emit('modalClose', true)
        },
        updateLadder(item){
            this.item.ladder_stages.forEach(ele => {
                this.stages.push({
                    stage: ele.stage,
                    id: ele.id
                })
            })
            this.item.ladder_stages = []
            this.item.ladder_stages = this.stages
            this.$emit('addLadder', item)
        }
    }

}
</script>

<style scoped>
    .modal-simple .modal-content {
        position: relative;
        padding: 0rem !important;
    }
    .modal-body {
        padding: 1rem !important;
    }
    .project-stage{
        padding: 13px;
    }
    .fa-times{
        position: absolute;
        right: 3%;
        top: 4%;
    }
    .modal-title{
        margin-top: 8px;
        margin-left: 15px;
    }
</style>