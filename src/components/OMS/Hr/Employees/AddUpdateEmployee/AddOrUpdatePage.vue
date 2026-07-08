<template>
    <section class="wait_me_list">
        <main-layout>
           <div class="breadcrumb-wrapper mb-2">
                <span class="text-secondary text-bold-600">HR </span> <i class='bx bxs-right-arrow-alt'></i>
                <span class="text-secondary">Employees </span><i class='bx bxs-right-arrow-alt'></i>
                <span class="text-primary"><router-link to="/hr/emp/list">Employees List </router-link></span><i class='bx bxs-right-arrow-alt'></i>
                <span class="text-dark"> {{ employeeInfo ? 'Edit' : 'Add New' }} Employee</span>
            </div>

             <div class="card">
                <div class="nav-align-top mb-4" v-if="employeeInfoLoadComplete">
                    <div class="card-header">
                        <ul class="nav nav-tabs tabs-line nav-fill" role="tablist">
                        <li class="nav-item">
                            <button
                                type="button"
                                class="nav-link"
                                :class="tabPageStep === 'personal_info' ? 'active': ''"
                                role="tab"
                                data-bs-toggle="tab"
                                data-bs-target="#navs-tabs-line-justified-home"
                                aria-controls="navs-tabs-line-justified-home"
                                aria-selected="true"
                            >
                                <i class="fa fa-user step-icon"></i> Personal Information
                            </button>
                        </li>
                        <li class="nav-item">
                            <button
                                type="button"
                                class="nav-link"
                                :class="tabPageStep === 'education_training' ? 'active': ''"
                                role="tab"
                                data-bs-toggle="tab"
                                data-bs-target="#navs-tabs-line-justified-profile"
                                aria-controls="navs-tabs-line-justified-profile"
                                aria-selected="true"
                            >
                                <i class="fa fa-graduation-cap step-icon"></i>
                                        Education & Training
                                <!-- <i class="tf-icons bx bx-user"></i> Profile -->
                            </button>
                        </li>
                        <li class="nav-item">
                            <button
                                type="button"
                                class="nav-link"
                                :class="tabPageStep === 'employment' ? 'active': ''"
                                role="tab"
                                data-bs-toggle="tab"
                                data-bs-target="#navs-tabs-line-justified-messages"
                                aria-controls="navs-tabs-line-justified-messages"
                                aria-selected="false"
                            >
                                <i class="fa fa-briefcase step-icon"></i>
                                Work Experience
                                <!-- <i class="tf-icons bx bx-message-square"></i> Messages -->
                            </button>
                        </li>
                        <li class="nav-item" v-if="!employeeInfo || (employeeInfo && !employeeInfo.employee_code)">
                        <!-- <li class="nav-item"> -->
                            <button
                                type="button"
                                class="nav-link"
                                :class="tabPageStep === 'appointment_info' ? 'active': ''"
                                role="tab"
                                data-bs-toggle="tab"
                                data-bs-target="#navs-tabs-line-justified-messages"
                                aria-controls="navs-tabs-line-justified-messages"
                                aria-selected="false"
                            >
                                <i class="fa fa-clock-o step-icon"></i>
                                Appointment Info
                            </button>
                        </li>
                        <li class="nav-item">
                            <button
                                type="button"
                                class="nav-link"
                                :class="tabPageStep === 'other_info' ? 'active': ''"
                                role="tab"
                                data-bs-toggle="tab"
                                data-bs-target="#navs-tabs-line-justified-other"
                                aria-controls="navs-tabs-line-justified-other"
                                aria-selected="false"
                            >
                                <i class="fa fa-info-circle step-icon"></i>
                                    Other Information
                                <!-- <i class="tf-icons bx bx-message-square"></i> Messages -->
                            </button>
                        </li>
                    </ul>
                    </div>
                    <div class="card-body">
                          <div class="tab-content">
                        <ValidationObserver ref="personal_info" v-slot="{ handleSubmit, reset }">
                            <div class="tab-pane" v-if="tabPageStep === 'personal_info'">
                                <personal-info :employeeInfo="employeeInfo" @jobVacancyId="getJobVacancyId($event)" @employeeId="getEmployeeId($event)" :tabId="tab" @tabIndex="getTabIndex($event)"/>
                            </div>
                        </ValidationObserver>
                        <ValidationObserver ref="education_training" v-slot="{ handleSubmit, reset }">
                            <div class="tab-pane" v-if="tabPageStep === 'education_training'">
                                <education-training :employeeInfo="employeeInfo" :employeeId="employee_id" :tabId="tab" @tabIndex="getTabIndex($event)"/>
                            </div>
                        </ValidationObserver>
                        <ValidationObserver ref="employment" v-slot="{ handleSubmit, reset }">
                            <div class="tab-pane" v-if="tabPageStep === 'employment'">
                                <employment :employeeInfo="employeeInfo" :employeeId="employee_id" :tabId="tab" @tabIndex="getTabIndex($event)"/>
                            </div>
                        </ValidationObserver>
                        <ValidationObserver ref="appointmentInfo" v-slot="{ handleSubmit, reset }">
                            <div class="tab-pane" v-if="tabPageStep === 'appointment_info' && (!employeeInfo || (employeeInfo && !employeeInfo.employee_code))">
                            <!-- <div class="tab-pane" v-if="tabPageStep === 'appointment_info'"> -->
                                <appointment-info :employeeInfo="employeeInfo" :employeeId="employee_id" :tabId="tab" @tabIndex="getTabIndex($event)"/>
                            </div>
                        </ValidationObserver>
                        <ValidationObserver ref="other-info" v-slot="{ handleSubmit, reset }">
                            <div class="tab-pane" v-if="tabPageStep === 'other_info'">
                                <other-info :employeeInfo="employeeInfo" :employeeId="employee_id" :tabId="tab" @tabIndex="getTabIndex($event)"/>
                            </div>
                        </ValidationObserver>
                    </div>
                    </div>
                </div>
                <div class="nav-align-top mb-4 text-center" v-else>
                    <h5>Please wait.....</h5>
                </div>
            </div>
        </main-layout>
    </section>
</template>

<script>
import MainLayout from "../../../Partials/MainLayout.vue";
import PersonalInfo from './PersonalInfo.vue'
import EducationTraining from './Education-Training.vue'
import Employment from './Employment.vue'
import OtherInfo from './OtherInfo.vue';
import AppointmentInfo from './AppointmentInfo.vue';
export default {
    name: "AddOrUpdateApplicant",
    metaInfo: {
        titleTemplate: '%s | Add or Edit Employee'
    },
    components: {
        MainLayout,
        PersonalInfo,
        EducationTraining,
        Employment,
        OtherInfo,
        AppointmentInfo
    },
    data() {
        return {
            tab: 1,
            employee_id: "",
            job_vacancy_id: "",
            screening_group_id : null,
            employeeInfo : "",
            employeeInfoLoadComplete: false,
            tabPageStep: 'personal_info'
        };
    },
    methods: {
        getEmployeeId(value){
            this.employee_id = value;
        },
        getTabIndex(value) {
            console.log('value ====', value)
            if (value.tabId === 6) {
                this.$router.push({ name: 'Employees' });
            }else{
                this.tab = value.tabId
                this.tabPageStep = value.tabPageStep
                this.$router.push({path: `/hr/employees/add-or-update/${this.$route.params.employee_id}`, query: { tabPageStep: this.tabPageStep }});
                this.getEmployeeById(value.id)
            }
        },
        getEmployeeById: async function (employee_id) {
            const ref = this
            const jq = ref.jq()

            try {
                this.wait_me('.wait_me_list')
                const params = { employee_id }
                const res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_employee_by_id"), params)

                this.employeeInfo = res.data.employee

                this.employeeInfoLoadComplete = true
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
        if (this.$route.query && this.$route.query.tabPageStep) {
            this.tabPageStep = this.$route.query.tabPageStep
        }

        this.$store.commit('siteInfo', { key: 'employeeId', val: '' });

        if (this.$route.params.employee_id) {
            const employee_id = this.hash_id(this.$route.params.employee_id, false)[0]
            if (!employee_id) {
                this.$router.push(`/hr/recruitments/jobs`);
            }
            this.$store.commit('siteInfo', {
                key: 'employeeId',
                val: employee_id
            });
        }
        
        if (this.$store.state.site.employeeId) {
            this.getEmployeeById(this.$store.state.site.employeeId)
        } else {
            this.employeeInfoLoadComplete = true
        }
    },
    mounted: function(){
    }
};
</script>
<style scoped>
    .btn-right {
        float: right;
    }
    .btn-left{
        float: right;
        margin-right: 5px;
    }
    .step{
        color: #5a8dee !important;
    }
    .step-icon{
        font-size: 20px !important;
        padding: 0 10px 10px 0px;
    }
    .step-hr{
        border: 2px solid #ddd;
        width: 80%;
        margin-top: 0px !important;
    }
    .step-hr-Employment{
        border: 2px solid #ddd !important;
        width: 53%;
        margin-top: 0px !important;
    }
    .step-hr-other{
        border: 2px solid #ddd !important;
        width: 71%;
        margin-top: 0px !important;
    }
    .text-area{
        height: 100px !important;
    }
    .border-bottom{
         border: 2px solid #5656 !important;
    }
    .vue-treeselect__control{
        height: 32px !important;
    }
    .text-right{
        text-align: right !important;
    }
    .fa-minus{
        cursor: pointer;
    }
    .fa-plus{
        cursor: pointer;
    }
    .choose-photo{
        border: 1px solid #ddd;
        padding: 4px;
        border-radius: 2px;
        height: 27px;
        cursor:pointer;
        position: relative;
        line-height: 1.4;
        font-size: 13px;
    }
    .fa-camera{
        cursor:pointer;
        position: absolute;
        right: 20px;
        top: 27px;
        font-size: 22px;
    }
    .validation-border{
        border: 2px solid red;
    }
    .form-control {
        padding: 0 0 0 8px !important;
        font-size: 0.8rem !important;
        height: 26px !important;
        line-height: 3;
    }
    .row-height{
        height: 56px !important;
    }
    .card-header{
        padding-bottom: 0px !important;
        padding-top: 10px !important;
        height: 35px !important;
    }
    .tab-row-height{
        height: 40px !important;
    }
    .card-body{
        padding-bottom: 10px !important;
    }
    .nav-align-top .nav-pills + .tab-content,
    .nav-align-top .tabs-line + .tab-content,
    .nav-align-right .nav-pills + .tab-content,
    .nav-align-right .tabs-line + .tab-content,
    .nav-align-bottom .nav-pills + .tab-content,
    .nav-align-bottom .tabs-line + .tab-content,
    .nav-align-left .nav-pills + .tab-content,
    .nav-align-left .tabs-line + .tab-content {
        box-shadow: 0 0 0 0 !important;
    }
</style>
