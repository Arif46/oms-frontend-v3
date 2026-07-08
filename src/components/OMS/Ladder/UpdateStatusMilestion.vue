<template>
    <div class="modal fade show d-block">
        <div class="modal-dialog modal-simple modal-enable-otp modal-dialog-centered">
            <div class="modal-content">
                <h6 class="modal-title">Status Update</h6>
                <i class="fa fa-times" @click="modalClose()"></i>
                <div class="modal-body">
                    <div class="form-group">
                        <select name="status" id="status" v-model="item.status" class="form-control">
                            <option value="" selected disabled>Choose options</option>
                            <option value="Pending">Pending</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                    <button type="button" class="rounded-10 btn btn-primary btn-xs float-right" @click="updateStatusNow(item)">Update Status</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props:['item'],
   
    data(){
        return{
            item:{
                status: 'Pending',
                id: this.item.id
            },
            
        }
    },
    methods:{
        modalClose(){
            this.$emit('modalClose', true)
        },
        updateStatusNow(item){
            this.$emit('updateStatusNow', item)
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