<template>
    <div>
        <div class="row">
            <div class="col border border-success m-2 p-2">
                <div class="row g-3" style="margin-bottom:16px">
                    <h4 class="text-center">Primary Information</h4>
                    <div class="col-md-6">
                        <table class="table table-borderless">
                            <tr>
                                <th>Job Title:</th>
                                <td style="padding-left:2px">{{ form_data.job_title }}</td>
                            </tr>
                            <tr>
                                <th>Job Category:</th>
                                <td style="padding-left:2px">{{ getJobCategory(form_data.job_category_id) }}</td>
                            </tr>
                            <tr>
                                <th>Application Deadline:</th>
                                <td style="padding-left:2px">{{ form_data.application_deadline }}</td>
                            </tr>
                            <tr>
                                <th>Special Instruction:</th>
                                <td style="padding-left:2px">{{ form_data.special_instruction }}</td>
                            </tr>
                        </table>
                    </div>
                    <div class="col-md-6">
                        <table class="table table-borderless">
                            <tr>
                                <th>No. of Vacancy:</th>
                                <td style="padding-left:2px">{{ form_data.no_of_vacancies }}</td>
                            </tr>
                            <tr>
                                <th>Employment Status:</th>
                                <td style="padding-left:2px">{{ getEmpStatus(form_data.employment_status) }}</td>
                            </tr>
                            <tr>
                                <th>Resume Receiving Option:</th>
                                <td style="padding-left:2px">{{ getResumeReceive(form_data.resume_receiving_option) }}
                                </td>
                            </tr>
                            <tr>
                                <th>Required Photo:</th>
                                <td style="padding-left:2px">{{ form_data.required_photo ? 'Yes' : 'No' }}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </div>
            <div class="col border border-success m-2 p-2">
                <div class="row g-3" style="margin-bottom:16px">
                    <h4 class="text-center">Job Information</h4>
                    <div class="col-md-6">
                        <table class="table table-borderless">
                            <tr>
                                <th>Job Level:</th>
                                <td style="padding-left:2px">{{ getJobLevel(form_data.job_level) }}</td>
                            </tr>
                            <tr>
                                <th>Job Context:</th>
                                <td style="padding-left:2px">{{ form_data.job_context }}</td>
                            </tr>
                            <tr>
                                <th>Work Place:</th>
                                <td style="padding-left:2px">{{ getWorkPlace(form_data.workplace) }}</td>
                            </tr>
                            <tr>
                                <th>Minimum Salary:</th>
                                <td style="padding-left:2px">{{ form_data.min_salary }}</td>
                            </tr>
                            <tr>
                                <th>Show Salary Range:</th>
                                <td style="padding-left:2px">{{ form_data.show_salary_range ? 'Yes' : 'No' }}</td>
                            </tr>
                        </table>
                    </div>
                    <div class="col-md-6">
                        <table class="table table-borderless">
                            <tr>
                                <th>Job Responsibilities:</th>
                                <td style="padding-left:2px">{{ form_data.job_responsibilities }}</td>
                            </tr>
                            <tr>
                                <th>Job Location:</th>
                                <td style="padding-left:2px">{{ getJobLocation(form_data.job_location) }}</td>
                            </tr>
                            <tr>
                                <th>Additional Salary:</th>
                                <td style="padding-left:2px">{{ form_data.additional_salary_info }}</td>
                            </tr>
                            <tr>
                                <th>Maximum Salary:</th>
                                <td style="padding-left:2px">
                                    {{ form_data.show_salary_range ? 'Negotiable' : form_data.max_salary }}
                                </td>
                            </tr>

                            <tr>
                                <th>Salary Negotiable:</th>
                                <td style="padding-left:2px">{{ form_data.salary_negotiable ? 'Yes' : 'No' }}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </div>
        </div>

        <div class="row  border border-success m-15 mt-2 p-2">
            <h4 class="text-center">Education Information</h4>
            <div class="col-md-8 border border m-1 p-2">
                <div class="row" style="margin-bottom:16px">
                    <div class="col-md-6">
                        <table class="table table-borderless">
                            <tr>
                                <th>Preferred Educational Institution:</th>
                                <td style="padding-left:2px">{{ form_data.preferred_edu_institute }}</td>
                            </tr>
                            <tr>
                                <th>Other Educational Qualification:</th>
                                <td style="padding-left:2px">{{ form_data.others_edu_qualification }}</td>
                            </tr>
                            <tr>
                                <th>Professional Certifications:</th>
                                <td style="padding-left:2px">{{ form_data.professional_certification }}</td>
                            </tr>
                            <tr>
                                <th>Skills:</th>
                                <td style="padding-left:2px">{{ form_data.skills }}</td>
                            </tr>
                            <tr>
                                <th>Experience Required:</th>
                                <td style="padding-left:2px">{{ form_data.experience_required ? 'Yes' : 'No' }}</td>
                            </tr>

                            <tr>
                                <th>Minimum Year of Experience:</th>
                                <td style="padding-left:2px">{{ form_data.min_year_experience }}</td>
                            </tr>
                        </table>
                    </div>
                    <div class="col">
                        <table class="table table-borderless">
                            <tr>
                                <th>Training And Trade Course:</th>
                                <td style="padding-left:2px">{{ form_data.training_and_trade_course }}</td>
                            </tr>
                            <tr>
                                <th>Area of experiance:</th>
                                <td style="padding-left:2px">{{ form_data.area_of_experience }}</td>
                            </tr>
                            <tr>
                                <th>Additional Requirements:</th>
                                <td style="padding-left:2px">{{ form_data.additional_requirement }}</td>
                            </tr>
                            <tr>
                                <th>Fresher can apply:</th>
                                <td style="padding-left:2px">{{ form_data.is_apply_fresher ? 'Yes' : 'No' }}</td>
                            </tr>
                            <tr>
                                <th>Maximum Year of Experience:</th>
                                <td style="padding-left:2px">{{ form_data.max_year_experience }}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </div>

            <div class="col border border m-1 p-2">
                <div class="row g3" v-if="form_data.edu_requirements && form_data.edu_requirements.length">
                    <div class="col-md-12">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Degree Level</th>
                                    <th>Course Name</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in form_data.edu_requirements" :key="index">
                                    <td>{{ getEduLevel(item.course_level_id) }}</td>
                                    <td>{{ item.course_name }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>

        <div class="row border border-success m-15 mt-4 mb-3">
            <div class="col-md-6 offset-md-3">
                <table class="table table-borderless">
                    <tr>
                        <th>Gender:</th>
                        <td style="padding-left:2px">{{ form_data.gender }}</td>
                        <th>Minimum Age:</th>
                        <td style="padding-left:2px">{{ form_data.min_age }}</td>
                        <th>Maximum Age:</th>
                        <td style="padding-left:2px">{{ form_data.max_age }}</td>
                    </tr>
                    <!-- <tr>
                        <th>Minimum Age:</th>
                        <td style="padding-left:2px">{{ form_data.min_age }}</td>
                    </tr>
                    <tr>
                        <th>Maximum Age:</th>
                        <td style="padding-left:2px">{{ form_data.max_age }}</td>
                    </tr> -->
                </table>
            </div>
        </div>
        
        <div class="row g-3">
            <div class="col-6">
                <button class="btn-sm btn-label-secondary btn-prev" @click="getPrevTab()">
                    <i class="fa fa-chevron-left"></i>
                    <span class=" ms-sm-1">Previous</span>
                </button>
            </div>
            <div class="col-6 text-end">
                <button @click="completeJobVacancy()" class="btn-sm btn-success btn-next">Submit</button>
            </div>
        </div>
    </div>
</template>
<script>
import Treeselect from '@riophae/vue-treeselect'

export default {
    name: 'PreviewAndComplete',
    props: ['tabId', 'jobVacancyInfo', 'list'],
    components: {
        Treeselect,
    },
    data() {
        return {
            primary_info: true,
            job_info: false,
            educational_info: false,
            personal_info: false,
            preview_info: false,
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
        completeJobVacancy: async function () {

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/complete_job_vacancy_info");
            let jq = ref.jq();

            try {
                this.form_data.id = this.jobVacancyInfo ? this.jobVacancyInfo.id : ''
                const res = await jq.post(url, this.form_data)
                this.alert(res.msg)
                if (res.data.success) {
                    this.$store.commit('siteInfo', { key: 'jobVacancyId', val: '' });
                    this.$router.push('/hr/recruitments/jobs');
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        getPrevTab() {
            this.$emit('tabIndex', { tabId: this.tabId - 1, id: this.jobVacancyInfo.id })
        },
        getEduLevel(id) {
            if (id) {
                let label = ''
                this.list.edu_levels.forEach((item) => {
                    if (item.id === id) {
                        label = item.label
                    }
                })
                return label
            }
        },
        getJobCategory(id) {
            if (id) {
                let label = ''
                this.list.job_categories.forEach((item) => {
                    if (item.id === id) {
                        label = item.label
                    }
                })
                return label
            }
        },
        getEmpStatus(id) {
            if (id) {
                let label = ''
                this.list.emp_statuses.forEach((item) => {
                    if (item.id === id) {
                        label = item.label
                    }
                })
                return label
            }
        },
        getResumeReceive(id) {
            if (id) {
                let label = ''
                this.list.resume_receives.forEach((item) => {
                    if (item.id === id) {
                        label = item.label
                    }
                })
                return label
            }
        },
        getJobLevel(id) {
            if (id) {
                let label = ''
                this.list.job_levels.forEach((item) => {
                    if (item.id === id) {
                        label = item.label
                    }
                })
                return label
            }
        },
        getWorkPlace(id) {
            if (id) {
                let label = ''
                this.list.work_places.forEach((item) => {
                    if (item.id === id) {
                        label = item.label
                    }
                })
                return label
            }
        },
        getJobLocation(id) {
            if (id) {
                let label = ''
                this.list.job_locations.forEach((item) => {
                    if (item.id === id) {
                        label = item.label
                    }
                })
                return label
            }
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
</style>
