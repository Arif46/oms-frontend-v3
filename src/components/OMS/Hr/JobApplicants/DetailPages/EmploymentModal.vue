<template>
    <div class="wait_me">
        <form>
            <div class="row mt-2">
                <div class="col-md-12 bg-label-primary">
                    <h6 class="mb-2 mt-2">Work Experience</h6>
                </div>
            </div>

            <div class="row">
                <div class="col-md-11">
                    <div class="row">
                        <div class="col-md-7">
                            <div class="row">
                                <div class="col-md-6">
                                    <ValidationProvider name="Organization name" vid="organization_name"
                                        rules="required">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Organization Name <span class="text-danger">
                                                    <span class="text-danger">*</span></span></label>
                                            <input type="text" class="form-control phone-mask"
                                                placeholder="Enter Your Organization Name"
                                                v-model="employment.organization_name"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-6">
                                    <ValidationProvider name="Designation" vid="designation" rules="required">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Designation <span class="text-danger"> <span
                                                        class="text-danger">*</span></span></label>
                                            <input type="text" class="form-control phone-mask"
                                                placeholder="Enter Your Designation" v-model="employment.designation"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-4" style="width: 40.333333% !important;">
                                    <ValidationProvider name="Start date" vid="start_date" rules="required">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label" for="basic-default-phone">Start Date</label>
                                            <flat-pickr class="form-control" v-model="employment.start_date"
                                                placeholder="Enter Start Date"></flat-pickr>
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-3" style="width: 18% !important;">
                                    <div style="margin-top: 26px;margin-left: 20px;">
                                        <input class="form-check-input" :id="'still_working'"
                                            type="checkbox" @change="check_still_working($event, employment, index)"
                                            v-model="employment.still_working">
                                        <label style="font-size: 14px" class="form-check-label ml-1"
                                            :for="'still_working' + employment.id">Still Working</label>
                                    </div>
                                </div>
                                <div class="col-md-5" v-if="employment.still_working != 1">
                                    <ValidationProvider name="End date" vid="end_date" rules="required">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label" for="basic-default-phone">End Date</label>
                                            <flat-pickr class="form-control" v-model="employment.end_date"
                                                :config="flatPickrConfigs.end_date" placeholder="Enter End Date">
                                            </flat-pickr>
                                        </div>
                                    </ValidationProvider>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-5">
                            <ValidationProvider name="Responsibility" vid="responsibility" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Responsibility <span
                                            class="text-danger">*</span></label>
                                    <textarea style="height: 81px !important;" rows="5" class="form-control"
                                        placeholder="Enter Responsibility" v-model="employment.responsibility"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''"></textarea>
                                </div>
                            </ValidationProvider>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-2">
                            <div style="margin-top: 26px;margin-left: 20px;">
                                <input class="form-check-input" :id="'Foreign'" type="checkbox"
                                    @change="check_foreign($event, employment)" v-model="employment.is_foreign">
                                <label style="font-size: 14px" class="form-check-label ml-1"
                                    :for="'Foreign'">Foreign Organization</label>
                            </div>
                        </div>
                        <div class="col-md-5" v-if="employment.is_foreign === 1">
                            <div class="form-group">
                                <label class="form-label">Foreign Organization Country <span
                                        class="text-danger">*</span></label>
                                <treeselect :options="countryList" placeholder="Select Country"
                                    v-model="employment.country_id" />
                            </div>
                        </div>
                        <div class="col-md-5">
                            <ValidationProvider name="Location" vid="location" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Location</label>
                                    <input type="text" class="form-control phone-mask"
                                        placeholder="Enter Your Location" v-model="employment.location"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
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
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
    name: "EmploymentModal",
    props: ['jobApplicantInfo', 'employment'],
    components: {
        Treeselect
    },
    data() {
        return {
            countries: [],
            employee_id: null,
            job_vacancy_id: null,
            flatPickrConfigs: {
                end_date: {
                    maxDate: 'today'
                }
            }
        }
    },
    methods: {
        check_foreign(event, item) {
            if (event.target.checked === true) {
                item.is_foreign = 1
            } else {
                item.is_foreign = 0
            }
        },
        check_still_working(event, item, index) {
            if (event.target.checked === true) {
                item.still_working = 1
            } else {
                item.still_working = 0
            }
        },
        closeModal: function () {
            this.$emit('workExperienceModalToggle')
            this.$emit('getApplicantById')
        },
        getAttachments(e){
            this.employment.file = e.target.files[0];
        },
        updateData: async function () {
            let ref = this;
            let jq = ref.jq();
            
            
            let formData = new FormData();
            Object.entries(this.employment).map((item) => {
                console.log('item', item)
                formData.append(item[0], item[1])
            })
            formData.append('employee_id', this.jobApplicantInfo.id)

            ref.wait_me('.wait_me')
            
            jq.ajax({
                url: this.base_url + '/api/v1/client/ajax/add_or_update_employee_employment_single',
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
        //     let url = ref.apiUrl("api/v1/client/ajax/add_or_update_employee_employment");
        //     let jq = ref.jq();
        //     try {
        //         const params = Object.assign(this.employment, { employee_id: this.jobApplicantInfo.id })
        //         let res = await jq.post(url, params);
        //         ref.alert(res.msg)
        //         this.closeModal()
        //     } catch (err) {
        //         ref.alert(ref.err_msg(err), "error");
        //     }
        // },
    },
    created: function () {
        this.setup_urls()
    },
    mounted: function () {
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