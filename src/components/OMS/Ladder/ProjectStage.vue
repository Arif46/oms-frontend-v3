<template>
    <section>
        <div class="row card p-2" style="padding-bottom: 25px !important;">
            <draggable v-model="ladder.ladder_stages" :options="dragOptions">
            <div class="stage-input" v-for="(item, index) in ladder.ladder_stages" :key="index">
                <input v-if="item.stage != 'deletedhbddrazib'" type="text" @keypress="addMore($event)" class="form-control stage-form-control mb-1" v-model="item.stage" placeholder="Enter Project Stage">
                <div class="add-more-btn" :id="index">
                    <button class="btn btn-label-secondary btn-xs plus-btn mr-2" v-tooltip="'Add More'" v-if="ladder.ladder_stages.length-1 === index" @click="addMore($event)" :id="index" :class="ladder.ladder_stages.length === 1 ? 'plus-btn-style':''">
                        <i class="fa fa-plus"></i>
                    </button>
                    <button v-tooltip="'Remove'" v-if="ladder.ladder_stages.length > 1" :id="index" @click="remove(item)" class="btn btn-danger btn-xs minus-btn">
                        <i class="fa fa-minus"></i>
                    </button>
                </div>
            </div>
            </draggable>


        </div>
    </section>
</template>

<script>
import draggable from 'vuedraggable';
export default {
    props:['ladder'],
    data(){
        return{
            dragOptions: {
        animation: 500,
        group: 'description'
        // Other options can be added according to the requirement
      }
        }
    },
     components: {
    draggable
  },
    mounted(){
        this.ladder = this.ladder
        console.log('Stage',this.ladder.ladder_stages);
    },
    methods:{
        addMore(e){
            if (e.code === 'Enter' || e.code === undefined) {
                this.ladder.ladder_stages.push({
                    stage: "",
                    id: null
                })
            }
        },
        remove(item) {
            const index = this.ladder.ladder_stages.indexOf(item);
            this.ladder.ladder_stages.splice(index, 1)
             this.ladder.ladder_stages.push({
                    stage: "deletedhbddrazib",
                    id: item.id
                })
        }
    }
}
</script>

<style scoped>
    .stage-input{
        position: relative;
        padding: 0;
    }
    .plus-btn{
        font-size: 10px;
        padding: 2px 5px 2px 5px;
    }
    .minus-btn{
        font-size: 10px;
        padding: 2px 5px 2px 5px;
    }
    .add-more-btn{
        position: absolute;
        right: 1%;
        top: 2px;
        background: #fff;
        padding: 0 0 0 5px;
    }
    .stage-form-control {
        padding: 0 0 0 8px !important;
        font-size: 0.8rem !important;
        height: 28px !important;
    }
    .plus-btn-style{
        margin-left: 28%;
    }
</style>