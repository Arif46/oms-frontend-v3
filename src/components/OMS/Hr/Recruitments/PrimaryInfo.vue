<template>
    <div class="row g-3">
        <div class="col-3">
            <label for="job_title">Job Title</label><span class="text-danger"> * </span>
            <input type="text" class="form-control" id="job_title" name="role-name" v-model="form_data.job_title"
                placeholder="Enter Job Title" />
        </div>
        <div class="col-3">
            <label for="no_of_vacancy">No. of Vacancy</label><span class="text-danger"> * </span>
            <input type="number" class="form-control" id="no_of_vacancy" name="role-name"
                v-model="form_data.no_of_vacancies" placeholder="Enter No. of Vacancy" />
        </div>
        <div class="col-3">
            <label for="job_category_id">Job Category</label><span class="text-danger"> * </span>
            <treeselect :options="list.job_categories" v-model="form_data.job_category_id" id="job_category_id" />
        </div>
        <div class="col-3">
            <label for="job_category">Employment Status</label><span class="text-danger"> * </span>
            <treeselect :options="list.emp_statuses" v-model="form_data.employment_status" id="job_category" />
        </div>
        <div class="col-3">
            <label for="no_of_vacancy">Application Deadline</label><span class="text-danger"> * </span>
            <div class="input-group">
                <flat-pickr class="form-control" v-model="form_data.application_deadline"
                    :config="flatPickrConfigs.application_deadline" placeholder="Enter Application Deadline">
                </flat-pickr>
            </div>
        </div>

        <div class="col-3">
            <label for="job_category">Resume Receiving Option</label>
            <treeselect :options="list.resume_receives" v-model="form_data.resume_receiving_option"
                id="resume_receiving_option" />
        </div>
        <div class="col-3">
            <label for="required_photo">Required Photo</label> <br>
            <label class="switch switch-success">
                <input type="checkbox" id="required_photo" v-model="form_data.required_photo" class="switch-input"
                    checked />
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
        <div class="col-12">
            <label for="special_instruction">Special Instruction</label>
            <textarea type="text" class="form-control" id="special_instruction" name="role-name"
                v-model="form_data.special_instruction" />
        </div>



        <div class="col-12 text-end">
            <!-- <button class="btn-sm btn-label-secondary btn-prev" @click="getPrevTab()">
                <i class="bx bx-chevron-left bx-sm ms-sm-n2"></i>
                <span class="d-sm-inline-block d-none">Previous</span>
            </button> -->
            <button class="btn btn-label-secondary btn-sm btn-sm-custom btn-next mr-3" @click="saveAndBackToList(true, 'primary_info')">
                Save
            </button>
            <button class="btn btn-primary btn-sm btn-sm-custom btn-next" @click="getNextTab('primary_info')">
                Save & Next
                <!-- <i class="bx bx-chevron-right bx-sm me-sm-n2"></i> -->
                <i class="fa fa-chevron-right"></i>
            </button>
        </div>
    </div>
</template>
<script>
import Treeselect from '@riophae/vue-treeselect'

//import flatPickr from 'vue-flatpickr-component';
//import 'flatpickr/dist/flatpickr.css';
// import the styles
//import '@riophae/vue-treeselect/dist/vue-treeselect.css'

export default {
    name: 'PrimaryInfo',
    props: ['tabId', 'jobVacancyInfo', 'list'],
    components: {
        Treeselect,
        //flatPickr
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
                id: null,
                job_title: null,
                no_of_vacancies: null,
                job_category_id: null,
                employment_status: null,
                application_deadline: null,
                resume_receiving_option: null,
                special_instruction: null,
                required_photo: null,
                // job_level: null,
                // job_context: null,
                // job_responsibilities: null,
                // workplace: null,
                // job_location: null,
                // min_salary: null,
                // max_salary: null,
                // show_salary_range: false,
                // salary_negotiable: false,
                // additional_salary_info: null,
                // edu_qualifications: [
                //     {
                //         degree_level_id: null,
                //         degree_name_id: null
                //     }
                // ],
                // preferred_edu_institute: null,
                // others_edu_qualification: null,
                // training_and_trade_course: null,
                // professional_certification: null,
                // area_of_experience: null,
                // skills: null,
                // min_year_experience: null,
                // max_year_experience: null,
                // is_apply_fresher: null,
                // experience_required: false,
                // additional_requirement: null,
                // gender: null,
                // min_age: null,
                // max_age: null
            },
            flatPickrConfigs: {
                application_deadline: {
                    dateFormat: "d M Y",
                    minDate: 'today'
                }
            }
        }
    },
    computed: {
        // treeselectEduNameList: function () {
        //     this.list.edu_names_by_level = []
        //     this.list.edu_names_by_level = this.list.edu_names.filter(item => item.parent_id === this.form_data.edu_qualifications[index].degree_level_id).map((item) => {
        //         return {
        //             id: item.id,
        //             label: item.label
        //         }
        //     })
        // },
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
                const res = await jq.post(url, this.form_data);
                if (res.success) {
                    this.savePrimaryInfo()
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        savePrimaryInfo: async function () {

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/store_or_update_job_vacancy_primary_info");
            let jq = ref.jq();

            try {
                this.form_data.id = this.jobVacancyInfo ? this.jobVacancyInfo.id : ''
                const res = await jq.post(url, this.form_data)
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

        if (this.jobVacancyInfo) {
            //console.log(this.jobVacancyInfo);
            this.form_data = this.jobVacancyInfo
            this.form_data.application_deadline=this.dDate(this.form_data.application_deadline);
        }

    },
    mounted: function () {

    }
}
</script>

<style scoped>

</style>
