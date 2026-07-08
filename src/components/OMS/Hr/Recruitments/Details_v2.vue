<template>
    <section class="wait_me_list">
        <main-layout>

            <div class="breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600 pl-2">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/recruitments/jobs">Job Vacancy</router-link> <i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Details</span>
            </div>

            <div class="card" style="background:#EFEFEF;padding:10px">
                <div class="card-body">
                    
                    <h4>Recruitments Job Vacancy Details</h4>
                    <div class="row">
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
                    <ul>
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
                    <div class="row">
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
                    <ul>
                        <li v-if="jobVacancyInfo.gender">
                            <strong>Gender:</strong>
                            {{ jobVacancyInfo.gender }}
                        </li>
                        <li v-if="jobVacancyInfo.min_age">
                            <strong>Age Range:</strong>
                            {{ jobVacancyInfo.min_age }} to {{ jobVacancyInfo.max_age }} years
                        </li>
                    </ul>

                </div>
            </div>

        </main-layout>
    </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
export default {
    name: 'JobVacancyDetails',
    metaInfo: {
        titleTemplate: '%s | Job Vacancy Details'
    },
    props: [],
    components: {
        MainLayout
    },
    data() {
        return {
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
            jobVacancyInfo: {},
            list: {
                job_categories: [],
                edu_levels: [],
                edu_names: [],
                edu_names_by_level: [],
                emp_statuses: [],
                resume_receives: [],
                job_levels: [],
                work_places: [],
                job_locations: []
            }
        }
    },
    computed: {
    },
    methods: {
        getJobVacancyById: async function (id) {
            const ref = this
            const jq = ref.jq()

            try {
                this.wait_me('.wait_me_list')
                const params = { id }
                const res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_job_vacancy_by_id"), params)
                if (res.data.jobVacancy) {
                    this.jobVacancyInfo = res.data.jobVacancy
                    console.log('this.jobVacancyInfo', this.jobVacancyInfo)
                }

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                this.wait_me('.wait_me_list', 'hide')
            }
        },
    },
    created: function () {
        this.setup_urls();
        
        if (!this.$route.params.id) {
            this.$router.push(`/hr/recruitments/job`);
        } else {
            const job_id = this.hash_id(this.$route.params.id, false)[0]
            if (!job_id) {
                this.$router.push(`/hr/recruitments/jobs`);
            }
        }
    },
    mounted: function () {
        if (this.$route.params.id) {
            const id = this.hash_id(this.$route.params.id, false)[0]
            this.getJobVacancyById(id)
        }
    },
}
</script>

<style scoped>
</style>
