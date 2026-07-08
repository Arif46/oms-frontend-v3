<template>
    <div>
        <div class="row mt-3">
            <div class="col-12">
                <table class="table">
                    <thead>
                        <tr>
                            <th style="width: 51% !important;padding-left: 0px;">
                                Degree Level <span class="text-danger"> * </span>
                            </th>
                            <th style="width: 45% !important;padding-left: 0px">Course Name<span class="text-danger"> * </span></th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(item, index) in form_data.edu_requirements" :key="index">
                            <td style="padding-left:0; border:none">
                                <treeselect :options="list.edu_levels" v-model="item.course_level_id"
                                    :id="'degree_level_id_' + index" />
                            </td>
                            <td style="padding-left:0; border:none">
                                <!-- <treeselect :options="get" v-model="item.degree_name_id"
                                    :id="'degree_name_id_' + index" /> -->
                                <input type="text" class="form-control" v-model="item.course_name"
                                    id="preferred_edu_institute_id" />
                            </td>
                            <!-- <td style="border:none">
                                <button v-if="index === form_data.edu_requirements.length - 1" type="button"
                                    class="btn btn-label-secondary" @click="add_edu_requirement_row()"><i class="fa fa-plus"></i></button>
                                <button
                                    v-if="((index !== form_data.edu_requirements.length - 1) && (form_data.edu_requirements.length > 1))"
                                    type="button" class="btn btn-danger" @click="delete_edu_requirement_row(index)"><i
                                        class="fa fa-trash"></i></button>
                            </td> -->
                            <td style="border:none" class="d-flex">
                                <button class="btn btn-label-secondary btn-xs btn-xs-custom mr-2" @click="add_edu_requirement_row()">
                                    <i class="fa fa-plus"></i>
                                </button>

                                <button class="btn btn-danger btn-xs btn-xs-custom"
                                v-if="index"
                                @click="delete_edu_requirement_row(index)">

                                    <i class="fa fa-trash"></i>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <div class="row g-3">
            <div class="col-6">
                <label for="preferred_edu_institute_id">Preferred Educational Institution</label>
                <input type="text" class="form-control" v-model="form_data.preferred_edu_institute"
                    id="preferred_edu_institute_id" />
            </div>
            <!-- <div class="col-6"></div> -->
            <div class="col-6">
                <label for="others_edu_qualification_id">Other Educational Qualification</label>
                <textarea class="form-control" id="others_edu_qualification_id"
                    v-model="form_data.others_edu_qualification" />
            </div>
            <div class="col-6">
                <label for="training_and_trade_course_id">Training And Trade Course</label>
                <textarea class="form-control" id="training_and_trade_course_id"
                    v-model="form_data.training_and_trade_course" />
            </div>
            <div class="col-6">
                <label for="professional_certification_id">Professional Certifications</label>
                <textarea class="form-control" id="professional_certification_id"
                    v-model="form_data.professional_certification" />
            </div>
            <div class="col-6">
                <label for="area_of_experience_id">Area of experience</label>
                <textarea type="text" class="form-control" id="area_of_experience_id"
                    v-model="form_data.area_of_experience" />
            </div>
            <div class="col-6">
                <label for="skills_id">Skills</label>
                <textarea type="text" class="form-control" id="skills_id" v-model="form_data.skills" />
            </div>
            <div class="col-6">
                <label for="additional_requirement_id">Additional Requirements</label>
                <textarea type="text" class="form-control" id="additional_requirement_id"
                    v-model="form_data.additional_requirement" />
            </div>
            <div class="col-6">
                <div class="row">
                    <div class="col-6">
                        <label for="salary_negotiable">Fresher can apply</label> <br>
                        <label class="switch switch-success">
                            <input type="checkbox" id="is_apply_fresher_id" v-model="form_data.is_apply_fresher"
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
                        <label for="salary_negotiable">Experience Required</label> <br>
                        <label class="switch switch-success">
                            <input type="checkbox" id="experience_required_id" v-model="form_data.experience_required"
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

            <div class="col-6" v-if="form_data.experience_required">
                <div class="row">
                    <div class="col-6">
                        <label for="min_year_experience_id">Minimum Year of Experience</label>
                        <input type="number" class="form-control" id="min_year_experience_id"
                            v-model="form_data.min_year_experience" />
                    </div>
                    <div class="col-6">
                        <label for="max_year_experience_id">Maximum Year of Experience</label>
                        <input type="number" class="form-control" id="max_year_experience_id"
                            v-model="form_data.max_year_experience" />
                    </div>
                </div>
            </div>
            <div class="col-6">
                <label for="gender_id">Gender</label><span class="text-danger"> * </span>
                <treeselect :options="gender" v-model="form_data.gender" id="gender_id" />
            </div>
            <div class="col-6">
                <div class="row">
                    <div class="col-6">
                        <label for="min_age">Minimum Age</label>
                        <input type="number" class="form-control" id="min_age" v-model="form_data.min_age" />
                    </div>
                    <div class="col-6">
                        <label for="max_age">Maximum Age</label>
                        <input type="number" class="form-control" id="max_age" v-model="form_data.max_age" />
                    </div>
                </div>
            </div>
        </div>
        <div class="row mt-2">
            <div class="col-6 d-flex justify-content-between">
                <button class="btn-sm btn-label-secondary btn-prev  " @click="getPrevTab()">
                    <i class="fa fa-chevron-left"></i>
                    <span class="d-sm-inline-block d-none ms-sm-1">Previous</span>
                </button>
            </div>

            <div class="col-6 text-end">
                <button class="btn-sm btn-success btn-next mr-2" @click="saveAndBackToList(true, 'educational_info')">
                    <span class="d-sm-inline-block d-none me-sm-1">Save</span>
                </button>
                <button class="btn-sm btn-label-secondary btn-next" @click="getNextTab('educational_info')">
                    <span class="d-sm-inline-block d-none me-sm-1">Save & Next</span>
                    <!-- <i class="bx bx-chevron-right bx-sm me-sm-n2"></i> -->
                    <i class="fa fa-chevron-right"></i>
                </button>
            </div>
        </div>
    </div>
</template>
<script>
import Treeselect from '@riophae/vue-treeselect'

export default {
    name: 'EducationInfo',
    props: ['tabId', 'jobVacancyInfo', 'list'],
    components: {
        Treeselect,
    },
    data() {
        return {
            backToList: false,
            gender: [
                {
                    id: 'Female',
                    label: 'Female'
                }, {
                    id: 'Male',
                    label: 'Male'
                }, {
                    id: 'Female and Male',
                    label: 'Female and Male'
                }
            ],
            form_data: {
                additional_salary_info: null,
                edu_requirements: [
                    {
                        course_level_id: null,
                        course_name: ''
                    }
                ],
                preferred_edu_institute: null,
                others_edu_qualification: null,
                training_and_trade_course: null,
                professional_certification: null,
                area_of_experience: null,
                skills: null,
                min_year_experience: null,
                max_year_experience: null,
                is_apply_fresher: null,
                experience_required: false,
                additional_requirement: null,
                gender: null,
                min_age: null,
                max_age: null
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
            this.step_validation(tabId) //educational_info
        },
        step_validation: async function (step_id) {

            this.form_data.step_id = step_id

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/recruitment_step_validation");
            let jq = ref.jq();
            try {
                const res = await jq.post(url, this.form_data);
                if (res.success) {
                    this.saveEducationInfo()
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        saveEducationInfo: async function () {

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/store_or_update_job_vacancy_education_info");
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
        },
        add_edu_requirement_row() {
            this.form_data.edu_requirements.push({
                course_level_id: null,
                course_name: ''
            })
        },
        delete_edu_requirement_row(index) {
            this.form_data.edu_requirements.splice(index, 1)
        },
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
.btn-xs-custom {
    padding: 0.35rem 0.5rem
}
</style>
