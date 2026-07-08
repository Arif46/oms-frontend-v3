<template>
    <section class="wait_me_list">
        <main-layout>

            <div class="breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/recruitments/jobs">Job Vacancy</router-link> <i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Details</span>
            </div>

            <div class="card">
                <div class="card-body">
                    <div class="row">
                        <div class="col border border-success m-2 p-2">
                            <div class="row g-3" style="margin-bottom:16px">
                                <h4 class="text-center">Primary Information</h4>
                                <div class="col-md-6">
                                    <table class="table table-borderless">
                                        <tr>
                                            <th>Job Title:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.job_title }}</td>
                                        </tr>
                                        <tr>
                                            <th>Job Category:</th>
                                            <td style="padding-left:2px">
                                                <span v-if="jobVacancyInfo.job_category" v-html="jobVacancyInfo.job_category.name"></span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Application Deadline:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.application_deadline }}</td>
                                        </tr>
                                        <tr>
                                            <th>Special Instruction:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.special_instruction }}</td>
                                        </tr>
                                    </table>
                                </div>
                                <div class="col-md-6">
                                    <table class="table table-borderless">
                                        <tr>
                                            <th>No. of Vacancy:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.no_of_vacancies }}</td>
                                        </tr>
                                        <tr>
                                            <th>Employment Status:</th>
                                            <td style="padding-left:2px">
                                                <span v-if="jobVacancyInfo.employment_status_info" v-html="jobVacancyInfo.employment_status_info.name"></span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Resume Receiving Option:</th>
                                            <td style="padding-left:2px">
                                                <span v-if="jobVacancyInfo.resume_receive" v-html="jobVacancyInfo.resume_receive.name"></span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Required Photo:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.required_photo ? 'Yes' : 'No' }}
                                            </td>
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
                                            <td style="padding-left:2px">
                                                <span v-if="jobVacancyInfo.job_level_info" v-html="jobVacancyInfo.job_level_info.name"></span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Job Context:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.job_context }}</td>
                                        </tr>
                                        <tr>
                                            <th>Work Place:</th>
                                            <td style="padding-left:2px">
                                                <span v-if="jobVacancyInfo.workplace_info" v-html="jobVacancyInfo.workplace_info.name"></span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Minimum Salary:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.min_salary }}</td>
                                        </tr>
                                        <tr>
                                            <th>Show Salary Range:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.show_salary_range ? 'Yes' : 'No'
                                            }}
                                            </td>
                                        </tr>
                                    </table>
                                </div>
                                <div class="col-md-6">
                                    <table class="table table-borderless">
                                        <tr>
                                            <th>Job Responsibilities:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.job_responsibilities }}</td>
                                        </tr>
                                        <tr>
                                            <th>Job Location:</th>
                                            <td style="padding-left:2px">
                                                <span v-if="jobVacancyInfo.job_location_info" v-html="jobVacancyInfo.job_location_info.name"></span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Additional Salary:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.additional_salary_info }}</td>
                                        </tr>
                                        <tr>
                                            <th>Maximum Salary:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.max_salary }}</td>
                                        </tr>

                                        <tr>
                                            <th>Salary Negotiable:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.salary_negotiable ? 'Yes' : 'No'
                                            }}
                                            </td>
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
                                            <td style="padding-left:2px">{{ jobVacancyInfo.preferred_edu_institute }}</td>
                                        </tr>
                                        <tr>
                                            <th>Other Educational Qualification:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.others_edu_qualification }}</td>
                                        </tr>
                                        <tr>
                                            <th>Professional Certifications:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.professional_certification }}</td>
                                        </tr>
                                        <tr>
                                            <th>Skills:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.skills }}</td>
                                        </tr>
                                        <tr>
                                            <th>Experience Required:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.experience_required ? 'Yes' : 'No'
                                            }}
                                            </td>
                                        </tr>

                                        <tr>
                                            <th>Minimum Year of Experience:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.min_year_experience }}</td>
                                        </tr>
                                    </table>
                                </div>
                                <div class="col">
                                    <table class="table table-borderless">
                                        <tr>
                                            <th>Training And Trade Course:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.training_and_trade_course }}</td>
                                        </tr>
                                        <tr>
                                            <th>Area of experiance:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.area_of_experience }}</td>
                                        </tr>
                                        <tr>
                                            <th>Additional Requirements:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.additional_requirement }}</td>
                                        </tr>
                                        <tr>
                                            <th>Fresher can apply:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.is_apply_fresher ? 'Yes' : 'No' }}
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Maximum Year of Experience:</th>
                                            <td style="padding-left:2px">{{ jobVacancyInfo.max_year_experience }}</td>
                                        </tr>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <div class="col border border m-1 p-2">
                            <div class="row g3" v-if="jobVacancyInfo.edu_requirements && jobVacancyInfo.edu_requirements.length">
                                <div class="col-md-12">
                                    <table class="table">
                                        <thead>
                                            <tr>
                                                <th>Degree Level</th>
                                                <th>Course Name</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="(item, index) in jobVacancyInfo.edu_requirements" :key="index">
                                                <td>
                                                    <span v-if="item.course_level" v-html="item.course_level.name"></span>
                                                </td>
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
                                    <td style="padding-left:2px">{{ jobVacancyInfo.gender }}</td>
                                    <th>Minimum Age:</th>
                                    <td style="padding-left:2px">{{ jobVacancyInfo.min_age }}</td>
                                    <th>Maximum Age:</th>
                                    <td style="padding-left:2px">{{ jobVacancyInfo.max_age }}</td>
                                </tr>
                            </table>
                        </div>
                    </div>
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
