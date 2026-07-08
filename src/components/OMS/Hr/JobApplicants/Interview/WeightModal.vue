<template>
    <section>
        <div class="modal fade show d-block" id="weight">
            <div class="modal-dialog modal-dialog-centered" role="document">
                <div class="modal-content">
                    <div class="modal-header">
                        <h6 class="modal-title" id="modalCenterTitle">
                            Job Weight
                            <span class="color-red">*</span>
                        </h6>
                        <button
                            @click="hideModal"
                            v-tooltip="'Close'"
                            type="button"
                            class="btn-close btn-xs"
                        ></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-md-12 add-more-section">
                                <div class="row g-2 mb-2 border-bottom">
                                    <div :class="weightItem === null ? 'col-7' : 'col-9'">Weight Name</div>
                                    <div class="col-3">Weight Value</div>
                                    <div v-if="weightItem === null" class="col-2 text-center">Actions</div>
                                </div>
                                <div class="row g-2" v-for="(item, index) in weights" :key="index" v-if="weightItem === null">
                                    <div class="col-md-7">
                                        <div class="form-group">
                                            <!-- <label class="form-label">Weight Name*</label> -->
                                            <input type="text" class="form-control form-control-sm" placeholder="Weight Name" v-model="item.weight_name">
                                        </div>
                                    </div>
                                    <div class="col-md-3">
                                        <div class="form-group">
                                            <input type="number" class="form-control  form-control-sm text-right" placeholder="Weight Value" v-model="item.weight_value">
                                        </div>
                                    </div>
                                    <div class="col-md-1">
                                        <div class="add-more-btn">
                                            <button type="button" class="btn btn-label-secondary btn-xs btn-block" v-tooltip="'Add More'" :id="index" v-if="weights.length-1 === index" @click="addMore(item)">
                                                <i class="fa fa-plus"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div class="col-md-1">
                                        <div class="add-more-btn">
                                            <button type="button" class="btn btn-danger btn-xs btn-block" v-tooltip="'Remove'" v-if="weights.length > 1" :id="index" @click="remove(item)">
                                                <i class="fa fa-times"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div class="row g-2" v-if="weightItem != null">
                                    <div class="col-md-9">
                                        <div class="form-group">
                                            <!-- <label class="form-label">Weight Name*</label> -->
                                            <input type="text" class="form-control form-control-sm" placeholder="Weight Name" v-model="weightItem.weight_name">
                                        </div>
                                    </div>
                                    <div class="col-md-3">
                                        <div class="form-group">
                                            <input type="number" class="form-control  form-control-sm text-right" placeholder="Weight Value" v-model="weightItem.weight_value">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button @click="hideModal" type="button" class="btn btn-label-secondary btn-xs">
                            Close
                        </button>
                        <button type="button" @click="addWeights" class="btn btn-label-secondary btn-xs">Submit</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>

export default {
    props:['jobVacancyId', 'weightItem'],
    data(){
        return{
            totalWeight: 0,
            weights: [{
                id: null,
                job_vacancy_id: this.jobVacancyId,
                weight_name: "",
                weight_value: null
            }]
        }
    },
    created(){
        this.setup_urls();
    },
    methods:{
        hideModal(){
            this.$emit('closeModal', true)
        }, 
        addMore(item){
            if (item.weight_value !== null) {
                this.weights.push({
                    id: null,
                    job_vacancy_id: this.jobVacancyId,
                    weight_name: "",
                    weight_value: null
                })
            }      
        },
        remove(item){
            const index = this.weights.indexOf(item);
            this.weights.splice(index, 1)
        },
        addWeights: async function(){
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_or_update_job_weights");
            let jq = ref.jq();
            if (this.weightItem != null) {
                this.weights = []
                this.weights.push(this.weightItem)
            }
            
            try {
                let res = await jq.post(url, {weights: this.weights});
                ref.alert(res.msg);
                this.$emit('listReload', true)
                this.$emit('closeModal', true)
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        }
    }
}
</script>

<style scoped>
    .modal-body {
        padding: 1rem 1rem 0 1rem !important;
    }
    .modal-header {
        padding: 1rem 1rem 0 1rem !important;
    }
    .modal-footer {
        padding: 0 1rem 1rem;
    }
</style>