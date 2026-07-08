<template>
    <div class="reference-form">
        <form>

            <div class="row mt-2 mb-2">
                <div class="col-md-12 bg-label-primary">
                    <h6 class="mb-2 mt-2">Reference</h6>
                </div>
            </div>

            <div class="row g-3">
                <div class="col-md-3 form-group">
                    <label class="form-label">Reference Name</label>
                    <input type="text" class="form-control form-control-sm"
                        placeholder="Enter Reference Name" v-model="reference.name"
                        />
                </div>
                <div class="col-md-3 form-group">
                    <label class="form-label">Organization</label>
                    <input type="text" class="form-control form-control-sm" placeholder="Enter Organization" v-model="reference.organization"/>
                </div>
                <div class="col-md-3 form-group">
                    <label class="form-label">Designation</label>
                    <input type="text" class="form-control form-control-sm" placeholder="Enter Your Designation" v-model="reference.designation"/>
                </div>
                <div class="col-md-3 form-group">
                    <label class="form-label">Relation</label>
                    <input type="text" class="form-control form-control-sm" placeholder="Enter Relation" v-model="reference.relation"/>
                </div>
            </div>

            <div class="row g-3">
                <div class="col-md-3 form-group">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control form-control-sm" placeholder="Enter Email" v-model="reference.email"/>
                </div>
                <div class="col-md-4 form-group">
                    <label class="form-label">Phone</label>
                    <div class="row g-2">
                        <div class="col-5">
                            <treeselect
                                :options="countries"
                                placeholder="Code"
                                v-model="reference.phone_country_id"
                            />
                        </div>
                        <div class="col-7">
                            <input type="text" class="form-control form-control-sm" placeholder="Phone Number" v-model="reference.phone"/>
                        </div>
                    </div>
                </div>
                <div class="col form-group">
                    <label class="form-label">Address</label>
                    <input type="text" class="form-control form-control-sm" placeholder="Enter Address" v-model="reference.address"/>
                </div>
            </div>

            <div class="row mt-2">
                <div class="col-md-12 text-right">
                    <button type="button" @click="closeModal()" class="btn btn-danger btn-xs mr-2">
                        Cancel
                    </button>
                    <button type="button" @click="updateData()" class="btn btn-success btn-xs">
                        <!-- {{ buttonStatus ? 'Save' : 'Update' }} -->
                        Save
                    </button>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";

export default {
    name: "ReferenceModal",
    props: ['jobApplicantInfo', 'reference'],
    components: {
        Treeselect
    },
    data() {
        return {
            job_vacancy_id: null,
            buttonStatus: false,
            countries:[]
        }
    },
    computed: {
    },
    methods: {
        onSelect(event, item) {
            item.country_code = event.iso2
        },
        closeModal: function () {
            this.$emit('referenceModalToggle')
            this.$emit('getApplicantById')
        },
        updateData: async function () {

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_or_update_employee_reference");
            let jq = ref.jq();

            ref.wait_me('.reference-form');

            try {
                const params = Object.assign(this.reference, { employee_id: this.jobApplicantInfo.id })
                let res = await jq.post(url, params);
                ref.alert(res.msg)
                this.closeModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }finally{
                ref.wait_me('.reference-form', 'hide');
            }

        },
        calling_codes: async function(){

            let ref=this;
            let jq=this.jq();
            let url=ref.apiUrl('api/v1/client/ajax/country_calling_codes');

            try {
                let res=await jq.get(url);
                ref.countries=res.data.countries;
            }catch(error){
                ref.alert(ref.err_msg(error), 'error');
            }

        }
    },
    created: async function () {
        this.setup_urls();
    },
    mounted: async function () {
        //console.log(this.reference);
        this.calling_codes();
    },
}
</script>

<style scoped>
.form-control {
    padding: 0 0 0 8px !important;
    font-size: 0.8rem !important;
    height: 26px !important;
    line-height: 3;
}

.row-height {
    height: 56px !important;
}

.validation-border {
    border: 2px solid red;
}

.remove-btn-margin {
    margin-right: 5px;
    height: 24px;
    margin-left: 20px;
}

.add-item-btn {
    height: 24px;
}

.add-more-btn {
    margin-left: 51px;
}

.btn-right {
    float: right;
}

.btn-left {
    float: right;
    margin-right: 5px;
}
</style>