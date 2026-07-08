<template>
    <div>
        <form>
            <div>
                <div class="row mt-2">
                    <!-- <div class="col-md-12">
                        <h6 class="mb-0">Work Experience <span class="text-danger">*</span></h6>
                        <hr class="mt-0 mb-0">
                    </div> -->
                    <div class="col-md-12 bg-label-primary">
                        <h6 class="mb-2 mt-2">Work Experience</h6>
                    </div>
                </div>




                <div class="row" v-for="(item, index) in employments" :key="index">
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
                                                    v-model="item.organization_name"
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
                                                    placeholder="Enter Your Designation" v-model="item.designation"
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
                                                <flat-pickr class="form-control" :config="flatPickrConfigs.end_date" v-model="item.start_date"
                                                    placeholder="Enter Start Date"></flat-pickr>
                                            </div>
                                        </ValidationProvider>
                                    </div>
                                    <div class="col-md-3" style="width: 18% !important;">
                                        <div style="margin-top: 26px;margin-left: 20px;">
                                            <input class="form-check-input" :id="'still_working' + item.id"
                                                type="checkbox" @change="check_still_working($event, item, index)"
                                                v-model="item.still_working">
                                            <label style="font-size: 14px" class="form-check-label ml-1"
                                                :for="'still_working' + item.id">Still Working</label>
                                        </div>
                                    </div>
                                    <div class="col-md-5" v-if="item.still_working != 1">
                                        <ValidationProvider name="End date" vid="end_date" rules="required">
                                            <div class="form-group" slot-scope="{ valid, errors }">
                                                <label class="form-label" for="basic-default-phone">End Date</label>
                                                <flat-pickr class="form-control" v-model="item.end_date"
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
                                            placeholder="Enter Responsibility" v-model="item.responsibility"
                                            :state="errors[0] ? false : (valid ? true : null)"
                                            :class="errors[0] ? 'validation-border' : ''"></textarea>
                                    </div>
                                </ValidationProvider>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-2">
                                <div style="margin-top: 26px;margin-left: 20px;">
                                    <input class="form-check-input" :id="'Foreign' + item.id" type="checkbox"
                                        @change="check_foreign($event, item)" v-model="item.is_foreign">
                                    <label style="font-size: 14px" class="form-check-label ml-1"
                                        :for="'Foreign' + item.id">Foreign Organization</label>
                                </div>
                            </div>
                            <div class="col-md-5" v-if="item.is_foreign === 1">
                                <div class="form-group">
                                    <label class="form-label">Foreign Organization Country <span
                                            class="text-danger">*</span></label>
                                    <treeselect :options="countries" placeholder="Select Country"
                                        v-model="item.country_id" />
                                </div>
                            </div>
                            <div class="col-md-5">
                                <ValidationProvider name="Location" vid="location" rules="required">
                                    <div class="form-group" slot-scope="{ valid, errors }">
                                        <label class="form-label">Location</label>
                                        <input type="text" class="form-control phone-mask"
                                            placeholder="Enter Your Location" v-model="item.location"
                                            :state="errors[0] ? false : (valid ? true : null)"
                                            :class="errors[0] ? 'validation-border' : ''" />
                                    </div>
                                </ValidationProvider>
                            </div>
                        </div>

                    </div>

                    <div class="col-md-1 d-flex align-items-center">
                        <button v-if="employments.length > 1" @click="remove(item)" type="button" title="Remove"
                            class="btn btn-danger btn-xs remove-btn-margin"
                            :class="employments.length - 1 != index ? 'add-more-btn' : ''">
                            <i class="fa fa-times" style="line-height: 1.8;"></i>
                        </button>
                        <button v-if="employments.length - 1 === index" @click="add_more()" type="button" title="Add"
                            class="btn btn-label-secondary btn-xs add-item-btn"
                            :class="employments.length === 1 ? 'add-more-btn' : ''">
                            <i class="fa fa-plus" style="line-height: 1.8;"></i>
                        </button>
                    </div>
                    <div class="col" v-if="employments.length != index + 1">
                        <hr style="height: 2px" />
                    </div>
                </div>





            </div>
            <div class="row mt-2">
                <div class="col-md-4">
                    <button @click="previous()" type="button" class="btn btn-light btn-xs">
                        <i class="fa fa-angle-left"></i>
                        Previous
                    </button>
                </div>
                <div class="col-md-4 offset-4">
                    <button type="button" @click="add_employment('next')" class="btn btn-success btn-xs btn-right">
                        Save & Next
                    </button>
                    <button type="button" @click="add_employment('')" class="btn btn-label-secondary btn-xs btn-left">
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
    name: "Employment",
    props: ['tabId', 'jobApplicantInfo'],
    components: {
        Treeselect
    },
    data() {
        return {
            countries: [],
            employee_id: null,
            job_vacancy_id: null,
            employments: [
                {
                    employee_id: "",
                    organization_name: "",
                    designation: "",
                    is_foreign: 0,
                    country_id: 50,
                    still_working: 0,
                    start_date: null,
                    end_date: null,
                    location: "",
                    responsibility: ""
                }
            ],
            flatPickrConfigs: {
                end_date: {
                    maxDate: 'today',
                    dateFormat: 'd M Y'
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
        add_more() {
            this.employments.push({
                organization_name: "",
                designation: "",
                is_foreign: 0,
                country_id: 50,
                still_working: 0,
                start_date: null,
                end_date: null,
                location: "",
                responsibility: ""
            })
        },
        remove(item) {
            const index = this.employments.indexOf(item);
            this.employments.splice(index, 1)
        },
        get_employment_init_data: async function () {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/employment_init_data');
            let jq = ref.jq();
            try {
                let res = await jq.get(url);
                this.countries = res.data.country_list.map((item) => {
                    return {
                        id: item.id,
                        label: item.name
                    }
                })
            } catch (error) {
            }
        },
        add_employment: async function (val) {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_employment");
            let jq = ref.jq();
            try {
                let res = await jq.post(url, { employee_id: this.jobApplicantInfo.employee_id, employments: this.employments });
                this.employments = res.data.employments
                ref.alert(res.msg);
                if (val === 'next' && this.tabId < 5) {
                    this.$emit('tabIndex', { tabId: this.tabId + 1, id: this.jobApplicantInfo.id })
                    // this.$emit('tabIndex', this.tabId + 1)
                } else {
                    this.$store.commit('siteInfo', { key: 'jobApplicantId', val: '' });
                    this.$router.push({
                        name: 'JobApplicants',
                        params: { job_id: this.job_vacancy_id }
                    });
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
        get_employment_data: async function (employeeId) {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/employment_data");
            let jq = ref.jq();
            let qstr = {
                id: employeeId
            };
            try {
                let res = await jq.get(url, qstr);
                if (res.data.employments && res.data.employments.length) {
                    this.employments = res.data.employments
                }
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
        },
        previous() {
            // this.$emit('tabIndex', this.tabId - 1)
            this.$emit('tabIndex', { tabId: this.tabId - 1, id: this.jobApplicantInfo.id })
        },
    },
    created: function () {
        this.setup_urls();
        this.job_vacancy_id = this.$route.params.job_id
    },
    mounted: function () {
        this.get_employment_init_data();
        // if (this.$route.params.id != undefined && this.$route.name === 'EditApplicant') {
        //     this.get_employment_data()
        // }

        if (this.jobApplicantInfo) {
            if (this.jobApplicantInfo.employee)
                this.get_employment_data(this.jobApplicantInfo.employee.id)
        }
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