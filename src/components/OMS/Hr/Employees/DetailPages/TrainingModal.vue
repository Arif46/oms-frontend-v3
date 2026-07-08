<template>
    <div class="wait_me">
        <form>

            <!-- Start Employee Training -->
            <div class="row mb-2 mt-3">
                <div class="col-md-12 bg-label-primary">
                    <h6 class="mb-2 mt-2">Employee Training & Certificates</h6>
                </div>
            </div>

            <div class="row mb-2">
                <div class="col-md-12">
                    <div class="row">
                        <div class="col-md-7">
                            <div class="row">
                                <div class="col-md-4">
                                    <ValidationProvider name="Training Title" vid="training_title" rules="">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Training Title</label>
                                            <input type="text" :id="'training_title'"
                                                class="form-control phone-mask" placeholder="Enter Your Training Title"
                                                v-model="training.training_title"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-4">
                                    <ValidationProvider name="Institute" vid="institute" rules="">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Institute</label>
                                            <input type="text" :id="'institute'"
                                                class="form-control phone-mask" placeholder="Enter Your Institute"
                                                v-model="training.institute"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label">Country</label>
                                    <treeselect :options="countryList" placeholder="Select Country"
                                        v-model="training.country_id" :id="'training'" />
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-3">
                                    <ValidationProvider name="Training Year" vid="training_year"
                                        :rules="`numeric|max_value:${currentYear}`">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Training Year</label>
                                            <input type="number" class="form-control phone-mask"
                                                placeholder="Enter Your Training Year" v-model="training.training_year"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-3">
                                    <ValidationProvider name="Duration" vid="duration" rules="numeric">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Duration</label>
                                            <input type="number" :id="'duration'"
                                                class="form-control phone-mask" placeholder="Enter Duration"
                                                v-model="training.duration"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-6">
                                    <ValidationProvider name="Location" vid="location" rules="">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Location</label>
                                            <input type="text" :id="'location'"
                                                class="form-control phone-mask" placeholder="Enter Location"
                                                v-model="training.location"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-5">
                            <ValidationProvider name="Description" vid="description" rules="">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Description</label>
                                    <textarea style="height: 81px !important;" rows="5" class="form-control"
                                        :id="'description'" placeholder="Enter Description"
                                        v-model="training.description"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''"></textarea>
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group">
                                <label for="formFile" class="form-label">Upload Certificate</label>
                                <input type="file" @change="getAttachments($event)" id="formFile" class="form-control">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- End Employee Training -->

            <div class="row mt-2">
                <div class="col-md-12 text-right">
                    <button type="button" @click="closeModal()" class="btn btn-danger btn-xs mr-2">
                        Cancel
                    </button>
                    <button type="button" @click="updateData()" class="btn btn-success btn-xs">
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
    name: "TrainingModal",
    props: ['jobApplicantInfo', 'training'],
    components: {
        Treeselect
    },
    data() {
        return {
            checked: false,
            job_vacancy_id: "",
            currentYear: "",
        }
    },
    methods: {
        closeModal: function () {
            this.$emit('trainingModalToggle')
            this.$emit('getApplicantById')
        },
        getAttachments(e){
            this.training.file = e.target.files[0];
        },
        updateData: async function () {

            let ref = this;
            let jq = ref.jq();
            
            let formData = new FormData();
            Object.entries(this.training).map((item) => {
                console.log('item', item)
                formData.append(item[0], item[1])
            })
            formData.append('employee_id', this.jobApplicantInfo.id)

            ref.wait_me('.wait_me')
            
            jq.ajax({
                url: this.base_url + '/api/v1/client/ajax/add_or_update_employee_training_single',
                data: formData,
                cache: false,
                contentType: false,
                processData: false,
                type: 'POST',
                success: function ( res ) {
                    ref.alert(res.msg)
                    ref.closeModal()
                    ref.wait_me('.wait_me', 'hide')
                }
            })
        },
        // updateData: async function () {

        //     let ref = this;
        //     let url = ref.apiUrl("api/v1/client/ajax/add_or_update_employee_training");
        //     let jq = ref.jq();
        //     try {
        //         const params = Object.assign(this.training, { employee_id: this.jobApplicantInfo.id })
        //         let res = await jq.post(url, params);
        //         ref.alert(res.msg)
        //         this.closeModal()
        //     } catch (err) {
        //         ref.alert(ref.err_msg(err), "error");
        //     }
        // },
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
    }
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
}

.add-item-btn {
    height: 24px;
}

.add-more-btn {
    margin-left: 28px;
}

.btn-right {
    float: right;
}

.btn-left {
    float: right;
    margin-right: 5px;
}
</style>