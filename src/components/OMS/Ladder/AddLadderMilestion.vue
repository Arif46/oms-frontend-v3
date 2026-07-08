<template>
    <div class="modal fade show d-block">
        <div class="modal-dialog modal-simple modal-enable-otp modal-dialog-centered">
            <div class="modal-content">
                <h6 class="modal-title">{{items.ladder_name}}</h6>
                <i class="fa fa-times cursor-pointer" @click="modalClose()"></i>
                <div class="modal-body" >
                     <div class="form-group">
                         <flat-pickr class="form-control" style="display:block !important;" v-model="item.m_date" :config="flatPickrConfigs.attendance_date" placeholder="Select Date"></flat-pickr>
                     </div>
                    <div class="form-group">
                        <input type="text" class="form-control" placeholder="Enter Title" v-model="item.title">
                    </div>
                    <div class="form-group">
                        <textarea class="form-control" name="" id="" cols="30" rows="10" v-model="item.descrption" ></textarea>
                    </div>
                    <button type="button" class="rounded-10 btn btn-primary btn-xs float-right" @click="addMilestone(item)">Add Milestone</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props:['items'],
   
    data(){
        return{
            item:{
                m_date: '',
                title: '',
                descrption: '',
                ladder_id: this.items.id
            },
             flatPickrConfigs: {
                attendance_date: {
                    // mode: "range",
                    // dateFormat: "Y-m-d",
                    min: 'today',
                    dateFormat: "d.m.Y",
                }
            },
        }
    },
    methods:{
        modalClose(){
            this.$emit('modalClose', true)
        },
        addMilestone(item){
            this.$emit('addMilestone', item)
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