<template>
    <div class="row g-3">
        <div class="col-6" v-if="list.job_levels.length > 0">
            <div class="row">
                <!-- <h5 class="card-header" style="padding-left:13px; padding-bottom:5px">Job Level <span
                        class="error">*</span></h5> -->
                <label for="job_context">Job Level <span class="text-danger"> * </span></label>
                <div class="col-md-4" v-for="(item, index) in list.job_levels" :key="index">
                    <div class="form-check custom-option custom-option-basic">
                        <label class="custom-option-content" :for="['job_level_' + index]">
                            <input name="customRadioTemp" class="form-check-input" type="radio"
                                v-model="form_data.job_level" :value="item.id" :id="['job_level_' + index]">
                            <span class="custom-option-header">
                                <span class="mb-0">{{ item.label }}</span>
                            </span>

                        </label>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-3">
            <label for="workplace_id">Work Place</label><span class="text-danger"> * </span>
            <treeselect :options="list.work_places" v-model="form_data.workplace" id="workplace_id" />
        </div>
        <div class="col-3">
            <label for="job_location_id">Job Location</label><span class="text-danger"> * </span>
            <treeselect :options="list.job_locations" v-model="form_data.job_location" id="job_location_id" />
        </div>
        <div class="col-6">
            <label for="job_context">Job Context</label><span class="text-danger"> * </span>
            <textarea type="text" class="form-control" id="job_context" v-model="form_data.job_context" />
        </div>
        <div class="col-6">
            <label for="job_responsibility_id">Job Responsibilities</label><span class="text-danger"> * </span>
            <textarea type="text" class="form-control" id="job_responsibility_id"
                v-model="form_data.job_responsibilities" />
        </div>

        <div class="col-3">
            <div class="row">
                <div class="col-6">
                    <label for="show_salary_range">Show Salary Range</label> <br>
                    <label class="switch switch-success">
                        <input type="checkbox" id="show_salary_range" v-model="form_data.show_salary_range"
                            class="switch-input" />
                        <span class="switch-toggle-slider">
                            <span class="switch-on">
                                <i class="bx bx-check"></i>
                            </span>
                            <span class="switch-off">
                                <i class="bx bx-x"></i>
                            </span>
                        </span>
                    </label>
                </div>
                <div class="col-6">
                    <label for="salary_negotiable">Salary Negotiable</label> <br>
                    <label class="switch switch-success">
                        <input type="checkbox" id="salary_negotiable" v-model="form_data.salary_negotiable"
                            class="switch-input" />
                        <span class="switch-toggle-slider">
                            <span class="switch-on">
                                <i class="bx bx-check"></i>
                            </span>
                            <span class="switch-off">
                                <i class="bx bx-x"></i>
                            </span>
                        </span>
                    </label>
                </div>
            </div>
        </div>
        <div class="col-3">
            <div class="row">
                <div class="col-6 mb-6">
                    <label for="minimum_salary">Minimum Salary</label><span class="text-danger"> * </span>
                    <input type="number" class="form-control text-right" id="minimum_salary" v-model="form_data.min_salary" />
                </div>
                <div class="col-6 mb-6" v-if="!form_data.salary_negotiable">
                    <label for="maximum_salary">Maximum Salary</label><span class="text-danger"> * </span>
                    <input type="number" class="form-control text-right" id="maximum_salary" v-model="form_data.max_salary" />
                </div>
            </div>
        </div>
        <div class="col-6">
            <label for="additional_salary_info">Additional Salary Info</label>
            <textarea type="text" class="form-control" id="additional_salary_info"
                v-model="form_data.additional_salary_info" />
        </div>
        

        <div class="row mt-3">
            <div class="col-md-4">
                <button class="btn btn-light btn-sm btn-sm-custom btn-prev  " @click="getPrevTab()">
                    <i class="fa fa-chevron-left"></i>
                    <span class="d-sm-inline-block d-none ms-sm-1">Previous</span>
                </button>
            </div>

            <div class="col-md-4 offset-4">
                <button class="btn btn-primary btn-sm btn-sm-custom btn-right" @click="getNextTab('job_info')">
                    Save & Next
                    <i class="fa fa-chevron-right"></i>
                </button>
                <button class="btn btn-label-secondary btn-sm btn-sm-custom mr-3 btn-right" @click="saveAndBackToList(true, 'job_info')">
                    Save
                </button>
            </div>
        </div>
    </div>
</template>
<script>
import Treeselect from '@riophae/vue-treeselect'

export default {
    name: 'JobInfo',
    props: ['tabId', 'jobVacancyInfo', 'list'],
    components: {
        Treeselect,
    },
    data() {
        return {
            backToList: false,
            gender: [
                {
                    id: 'Male',
                    label: 'Male'
                },
                {
                    id: 'Female',
                    label: 'Female'
                }
            ],
            form_data: {
                job_level: null,
                job_context: null,
                job_responsibilities: null,
                workplace: null,
                job_location: null,
                min_salary: null,
                max_salary: null,
                show_salary_range: false,
                salary_negotiable: false,
            },
            flatPickrConfigs: {
                application_deadline: {
                    minDate: 'today'
                }
            }
        }
    },
    computed: {
    },
    methods: {
        saveAndBackToList(backListvalue, tabId) {
            this.backToList = backListvalue
            this.$store.commit('siteInfo', { key: 'jobVacancyId', val: '' });
            this.step_validation(tabId)
        },
        getNextTab(tabId) {
            this.step_validation(tabId)
        },
        step_validation: async function (step_id) {

            this.form_data.step_id = step_id

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/recruitment_step_validation");
            let jq = ref.jq();
            try {
                if (this.form_data.salary_negotiable) {
                    this.form_data.max_salary = 0.00
                }
                const res = await jq.post(url, this.form_data);
                if (res.success) {
                    this.saveJobInfo()
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        saveJobInfo: async function () {

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/store_or_update_job_vacancy_job_info");
            let jq = ref.jq();
            try {

                this.form_data.id = this.jobVacancyInfo ? this.jobVacancyInfo.id : ''
                const res = await jq.post(url, this.form_data);
                this.alert(res.msg)
                if (res.data.success) {
                    if (this.backToList) {
                        this.$router.push('/hr/recruitments/jobs');
                    } else {
                        if (res.data.data.id) {
                            this.$store.commit('siteInfo', {
                                key: 'jobVacancyId',
                                val: res.data.data.id
                            });
                            this.$emit('tabIndex', { tabId: this.tabId + 1, id: res.data.data.id })
                        }
                    }
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        getPrevTab() {
            this.$emit('tabIndex', { tabId: this.tabId - 1, id: this.jobVacancyInfo.id })
        }
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
        if (this.jobVacancyInfo) {
            this.form_data = this.jobVacancyInfo
        }
    }
}
</script>

<style scoped>
.custom-option-basic .custom-option-content {
    padding: 0.95em 0.5em 0em 0.5em!important;
    padding-left: 2.7em!important;
}
.btn-right {
    float: right;
}
</style>
