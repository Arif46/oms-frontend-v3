<template>
    <div class="card">
        <div class="card-body">
            <h5 class="card-title">Job Vacancy Info</h5>

            <ul class="list-unstyled mb-4 mt-3">
                <li class="d-flex align-items-center mb-3" v-if="jobVacancyInfo.job_title">
                    <span class="fw-semibold mx-2">Job Title: </span>
                    <span v-html="jobVacancyInfo.job_title"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobVacancyInfo.skills">
                    <span class="fw-semibold mx-2">Skills: </span>
                    <span v-html="jobVacancyInfo.skills"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobVacancyInfo.min_year_experience">
                    <span class="fw-semibold mx-2">Experience: </span>
                    <span v-html="`${jobVacancyInfo.min_year_experience} - ${jobVacancyInfo.max_year_experience}`"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobVacancyInfo.job_category">
                    <span class="fw-semibold mx-2">Job Category: </span>
                    <span v-html="jobVacancyInfo.job_category.name"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobVacancyInfo.no_of_vacancies">
                    <span class="fw-semibold mx-2">No. of Vacancy: </span>
                    <span v-html="jobVacancyInfo.no_of_vacancies"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobVacancyInfo.employment_status_info">
                    <span class="fw-semibold mx-2">Employment Status: </span>
                    <span v-html="jobVacancyInfo.employment_status_info.name"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobVacancyInfo.job_level_info">
                    <span class="fw-semibold mx-2">Job Level: </span>
                    <span v-html="jobVacancyInfo.job_level_info.name"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobVacancyInfo.show_salary_range">
                    <span class="fw-semibold mx-2">Salary Range: </span>
                    <span v-html="`${jobVacancyInfo.min_salary} - ${jobVacancyInfo.max_salary}`"></span>
                </li>
                <li class="d-flex align-items-center mb-3" v-if="jobVacancyInfo.job_location_info">
                    <span class="fw-semibold mx-2">Job Location: </span>
                    <span v-html="jobVacancyInfo.job_location_info.name"></span>
                </li>
            </ul>

            <router-link v-if="jobVacancyInfo" class="btn btn-label-secondary btn-sm" :to="{name: 'JobVacancyDetails', params: { id: this.hash_id(jobVacancyInfo.job_vacancy_id) }}" target="_blank">Details</router-link>
        </div>
    </div>
</template>

<script>

export default {
    name: "JobDetailsComponent",
    props: ['applicantInfo'],
    data() {
        return {
            job_weights: null
        }
    },
    computed: {
        jobVacancyInfo: function () {
            return this.cn(this.applicantInfo, 'job_vacancy')
        }
    },
    created() {
        this.setup_urls()
    },
    mounted() {

    },
    methods: {
    }
}
</script>

<style>

</style>