<template>
    <div>
        
        <h4>Recruitments Job Vacancy Details</h4>
        <div class="row font-size-14">
            <div class="col-md-9">
                <h5>Primary Requirements</h5>
                <ul>
                    <li v-if="jobVacancyInfo.job_title">
                        <strong>Job Title: </strong>
                        {{ jobVacancyInfo.job_title }}
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.no_of_vacancies">
                        <strong>No. Of Vacancy: </strong>
                        {{ jobVacancyInfo.no_of_vacancies }}
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.job_category">
                        <strong>Job Category: </strong>
                        <span v-html="jobVacancyInfo.job_category.name"></span>
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.employment_status_info">
                        <strong>Employment Status: </strong>
                        <span v-html="jobVacancyInfo.employment_status_info.name"></span>
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.application_deadline">
                        <strong>
                            Application Deadline:
                        </strong>
                        {{ dDate(jobVacancyInfo.application_deadline) }}
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.resume_receive">
                        <strong>
                            Resume Receiving Option:
                        </strong>
                        <span v-html="jobVacancyInfo.resume_receive.name"></span>
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.special_instruction">
                        <strong>
                            Special Instruction:
                        </strong>
                        {{ jobVacancyInfo.special_instruction }}
                    </li>
                    <li class="mt-2">
                        <strong>Reauired Photo:</strong>
                        {{ jobVacancyInfo.required_photo ? 'Yes' : 'No' }}
                    </li>
                </ul>
            </div>
            <div class="col-md-3">
                <table class="table">
                    <thead class="thead-dark">
                        <tr>
                            <th class="text-white">Job Summary</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="table-active">
                            <td class="text-dark">
                                <div v-if="jobVacancyInfo.created_at">
                                    <strong>Published On: </strong>
                                    {{  dDate(jobVacancyInfo.created_at)  }}
                                </div>
                                <div class="mt-2" v-if="jobVacancyInfo.no_of_vacancies">
                                    <strong>No. Of Vacancy: </strong>
                                    {{ jobVacancyInfo.no_of_vacancies }}
                                </div>
                                <div class="mt-2" v-if="jobVacancyInfo.employment_status_info">
                                    <strong>Employment Status: </strong>
                                    <span v-html="jobVacancyInfo.employment_status_info.name"></span>
                                </div>
                                <div class="mt-2" v-if="jobVacancyInfo.min_year_experience">
                                    <strong>Experience Range: </strong>
                                    {{ jobVacancyInfo.min_year_experience }} - {{ jobVacancyInfo.max_year_experience }} Year(s).
                                </div>
                                <div class="mt-2" v-if="jobVacancyInfo.min_age">
                                    <strong>Age Range:</strong>
                                    {{ jobVacancyInfo.min_age }} to {{ jobVacancyInfo.max_age }} years
                                </div>
                                <div class="mt-2" v-if="jobVacancyInfo.job_location_info">
                                    <strong>Job Location: </strong>
                                    <span v-html="jobVacancyInfo.job_location_info.name"></span>
                                </div>
                                <div class="mt-2" v-if="jobVacancyInfo.min_salary">
                                    <strong>Salary:</strong>
                                    (TK). 
                                    {{ jobVacancyInfo.min_salary }} - {{ jobVacancyInfo.salary_negotiable ? 'Negotiable' : jobVacancyInfo.max_salary }}
                                </div>
                                <div class="mt-2" v-if="jobVacancyInfo.application_deadline">
                                    <strong>
                                        Application Deadline:
                                    </strong>
                                    {{ dDate(jobVacancyInfo.application_deadline) }}
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <h5>Job Requirements</h5>
        <ul class="font-size-14">
            <li v-if="jobVacancyInfo.job_level_info">
                <strong>Job Level: </strong>
                <span v-html="jobVacancyInfo.job_level_info.name"></span>
            </li>
            <li class="mt-2" v-if="jobVacancyInfo.job_responsibilities">
                <strong>Job Responsibilities: </strong>
                {{ jobVacancyInfo.job_responsibilities }}
            </li>
            <li class="mt-2" v-if="jobVacancyInfo.job_context">
                <strong>Job Context: </strong>
                {{ jobVacancyInfo.job_context }}
            </li>
            <li class="mt-2" v-if="jobVacancyInfo.job_location_info">
                <strong>Job Location: </strong>
                <span v-html="jobVacancyInfo.job_location_info.name"></span>
            </li>
            <li v-if="jobVacancyInfo.workplace_info" class="mt-2">
                <strong>Work Place: </strong>                            
                <span v-html="jobVacancyInfo.workplace_info.name"></span>
            </li>
            <li class="mt-2" v-if="jobVacancyInfo.min_salary">
                <strong>Minimum Salary: </strong>
                {{ jobVacancyInfo.min_salary }}/=
            </li>
            <li class="mt-2">
                <strong>Maximum Salary: </strong>
                {{ jobVacancyInfo.salary_negotiable ? 'Negotiable' : jobVacancyInfo.max_salary+'/=' }}
                
            </li>
            <li class="mt-2" v-if="jobVacancyInfo.additional_salary_info">
                <strong>Additional Salary: </strong>
                {{ jobVacancyInfo.additional_salary_info }}
            </li>
            <li class="mt-2">
                <strong>Salary Negotiable:</strong>                            
                {{ jobVacancyInfo.salary_negotiable ? 'Yes' : 'No' }}
            </li>
            <li class="mt-2">
                <strong>Show Salary Range: </strong>
                {{ jobVacancyInfo.show_salary_range ? 'Yes' : 'No' }}
            </li>
        </ul>

        <h5>Education Requirement</h5>
        <div class="row font-size-14">
            <div class="col-md-9">
                <ul>
                    <li v-if="jobVacancyInfo.preferred_edu_institute">
                        <strong>
                            Preferred Educational Institution:
                        </strong>
                        {{ jobVacancyInfo.preferred_edu_institute }}
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.training_and_trade_course">
                        <strong>
                            Training and Trade Course:
                        </strong>
                        {{ jobVacancyInfo.training_and_trade_course }}
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.others_edu_qualification">
                        <strong>
                            Other Educational Qualification:
                        </strong>
                        {{ jobVacancyInfo.others_edu_qualification }}
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.area_of_experience">
                        <strong>Area of experiance:</strong>
                        {{ jobVacancyInfo.area_of_experience }}
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.professional_certification">
                        <strong>Professional Certifications: </strong>
                        {{ jobVacancyInfo.professional_certification }}
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.additional_requirement">
                        <strong>Additional Requirements: </strong>
                        {{ jobVacancyInfo.additional_requirement }}
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.skills">
                        <strong>Skills: </strong>
                        {{ jobVacancyInfo.skills }}
                    </li>
                    <li class="mt-2">
                        <strong>Fresher can apply:</strong>
                        {{ jobVacancyInfo.is_apply_fresher ? 'Yes' : 'No' }}
                    </li>
                    <li class="mt-2" v-if="jobVacancyInfo.min_year_experience">
                        <strong>Experience Range: </strong>
                        {{ jobVacancyInfo.min_year_experience }} - {{ jobVacancyInfo.max_year_experience }} Year(s).
                    </li>
                    <li class="mt-2">
                        <strong>Fresher can Apply: </strong>
                        {{ jobVacancyInfo.is_apply_fresher ? 'Yes' : 'No' }}
                    </li>
                    <li class="mt-2">
                        <strong>Experience Required:</strong>
                        {{ jobVacancyInfo.experience_required ? 'Yes' : 'No'
                        }}
                    </li>
                    <!-- <li class="mt-2">
                        <strong>Required Certifications:</strong>
                        <div class="mt-1 ml-3" v-for="(item, index) in jobVacancyInfo.edu_requirements" :key="index">
                            <span v-if="item.course_level" v-html="item.course_level.name"></span> - {{ item.course_name }}
                        </div>
                    </li> -->
                </ul>
            </div>
            <div class="col-md-3" v-if="jobVacancyInfo.edu_requirements.length">
                <h6 class="mb-1">Required Certifications:</h6>
                <table class="table">
                    <thead class="thead-dark">
                        <tr>
                            <th class="text-white">Degree Level</th>
                            <th class="text-white">Course Name</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="table-active" v-for="(item, index) in jobVacancyInfo.edu_requirements" :key="index">
                            <td class="text-dark">
                                <span v-if="item.course_level" v-html="item.course_level.name"></span>
                            </td>
                            <td class="text-dark">
                                {{ item.course_name }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <h5>Others Requirements</h5>
        <ul class="font-size-14">
            <li v-if="jobVacancyInfo.gender">
                <strong>Gender:</strong>
                {{ jobVacancyInfo.gender }}
            </li>
            <li v-if="jobVacancyInfo.min_age">
                <strong>Age Range:</strong>
                {{ jobVacancyInfo.min_age }} to {{ jobVacancyInfo.max_age }} years
            </li>
        </ul>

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
export default {
    name: 'PreviewAndComplete',
    props: ['tabId', 'jobVacancyInfo', 'list'],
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
