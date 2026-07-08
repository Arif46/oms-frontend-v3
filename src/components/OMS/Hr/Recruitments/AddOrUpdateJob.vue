<template>
    <section class="wait_me_list">
        <main-layout>
            <div class="breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-primary"><router-link to="/hr/recruitments/jobs">Job Vacancy</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark"> {{ $route.params.id ? 'Edit' : 'Add New' }} Job</span>
            </div>

            <div class="nav-align-top mb-4" v-if="jobVacancyInfoLoadComplete">
                <ul class="nav nav-tabs tabs-line nav-fill" role="tablist">
                    <li class="nav-item">
                        <button class="nav-link" :class="activeTab === 1 ? 'active' : ''">
                            <i class="fa fa-user step-icon"></i> Primary Info
                        </button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link" :class="activeTab === 2 ? 'active' : ''">
                            <i class='fa fa-briefcase step-icon'></i>
                            Job Info
                        </button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link" :class="activeTab === 3 ? 'active' : ''">
                            <i class="fa fa-graduation-cap step-icon"></i>
                            Education Info
                        </button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link" :class="activeTab === 4 ? 'active' : ''">
                            <i class="fa fa-info-circle step-icon"></i>
                            Preview And Complete
                        </button>
                    </li>
                </ul>

                <div class="tab-content font-size-12" v-if="activeTab === 1">
                    <primary-info ref="primary_info" :tabId="activeTab" :list="dropdownList"
                        :jobVacancyInfo="jobVacancyInfo" @jobVacancyId="getJobVacancyId($event)"
                        @tabIndex="getTabIndex($event)" />
                </div>

                <div class="tab-content font-size-12" v-if="activeTab === 2">
                    <job-info ref="primary_info" :tabId="activeTab" :list="dropdownList"
                        :jobVacancyInfo="jobVacancyInfo" @jobVacancyId="getJobVacancyId($event)"
                        @tabIndex="getTabIndex($event)" />
                </div>

                <div class="tab-content font-size-12" v-if="activeTab === 3">
                    <education-info ref="primary_info" :tabId="activeTab" :list="dropdownList"
                        :jobVacancyInfo="jobVacancyInfo" @jobVacancyId="getJobVacancyId($event)"
                        @tabIndex="getTabIndex($event)" />
                </div>
                
                <div class="tab-content font-size-12" v-if="activeTab === 4">
                    <preview-and-complete ref="primary_info" :tabId="activeTab" :list="dropdownList"
                        :jobVacancyInfo="jobVacancyInfo" @jobVacancyId="getJobVacancyId($event)"
                        @tabIndex="getTabIndex($event)" />
                </div>

            </div>
            <div class="nav-align-top mb-4 text-center" v-else>
                <h5>Please wait.....</h5>
            </div>
        </main-layout>
    </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
import PrimaryInfo from './PrimaryInfo.vue'
import JobInfo from './JobInfo.vue'
import EducationInfo from './EducationInfo.vue'
import PreviewAndComplete from './PreviewAndComplete.vue'

export default {
    name: "AddOrUpdateJob",
    metaInfo: {
        titleTemplate: '%s | Add or Edit Job Vacancy'
    },
    components: {
        MainLayout,
        PrimaryInfo,
        JobInfo,
        EducationInfo,
        PreviewAndComplete
    },
    data() {
        return {
            activeTab: 1,
            job_vacancy_id: "",
            jobVacancyInfo: '',
            jobVacancyInfoLoadComplete: false,
        };
    },
    methods: {
        getTabIndex: async function(value) {
            if (value.tabId === 5) {
                this.$router.push({
                    name: 'JobApplicants',
                    params: { id: this.hash_id(this.job_vacancy_id) }
                });
            } else {
                
                await this.getJobVacancyById(value.id);
                this.activeTab = value.tabId;
            }
        },
        getJobVacancyId(value) {
            this.job_vacancy_id = value;
        },
        getJobVacancyById: async function (id) {
            const ref = this
            const jq = ref.jq()

            try {
                this.wait_me('.wait_me_list')
                const params = { id }
                const res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_job_vacancy_by_id"), params)
                this.jobVacancyInfo = res.data.jobVacancy

                if (!res.data.jobVacancy.edu_requirements.length) {
                    this.jobVacancyInfo.edu_requirements = [
                        {
                            course_level_id: null,
                            course_name: ''
                        }
                    ]
                }
                
                this.jobVacancyInfoLoadComplete = true
            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                this.wait_me('.wait_me_list', 'hide')
            }
        },
    },
    created: async function () {
        this.setup_urls();

        this.$store.commit('siteInfo', { key: 'jobVacancyId', val: '' });
        
        if (this.$route.params.id) {
            const job_id = this.hash_id(this.$route.params.id, false)[0]
            if (!job_id) {
                this.$router.push(`/hr/recruitments/jobs`);
            }

            this.$store.commit('siteInfo', { key: 'jobVacancyId', val: job_id });
        }

        if (this.$store.state.site.jobVacancyId) {
            this.getJobVacancyById(this.$store.state.site.jobVacancyId)
        } else {
            this.jobVacancyInfoLoadComplete = true
        }
    },
    computed: {
    },
    mounted: function () {
    }
};
</script>
<style scoped>
/* @import "../../../../static/frest/assets/vendor/libs/animate-css/animate.css";
@import "../../../../static/frest/assets/vendor/libs/bs-stepper/bs-stepper.css"; */

/* .btn-right {
    float: right;
} */
</style>
