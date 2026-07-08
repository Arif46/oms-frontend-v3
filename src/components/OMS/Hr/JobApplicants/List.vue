<template>
  <section class="wait_me_list">
    <main-layout>
        <div class="breadcrumb-wrapper mb-2 mt-3" style="margin-top:-.5rem;">
            <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-secondary text-bold-600">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-secondary text-bold-600"><router-link to="/hr/recruitments/jobs">Job Vacancy</router-link><i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-secondary text-bold-600"><router-link to="/hr/recruitments/jobs">{{ cn(jobVacancyItem, 'job_title') }}</router-link><i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-dark">Applicant List</span>
        </div>
        <!-- <div class="breadcrumb-wrapper mb-3">
            <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-primary"><router-link to="/hr/recruitments/jobs">Job Vacancy</router-link><i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-primary"><router-link to="/hr/recruitments/jobs">{{ cn(jobVacancyItem, 'job_title') }}</router-link><i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-dark">Applicant List</span>
        </div> -->

        <div class="card box-shadow-unset" style="background:#EFEFEF;padding:20px; margin-top:10px">
          
          <div class="col-md-12">

            <span class="float-right">
              <router-link :to="'/hr/add-or-update-applicant/'+$route.params.job_id" class="btn btn-label-secondary btn-sm btn-sm-custom">
                  <i class="fa fa-plus"></i>
                  Add New
              </router-link>

              <router-link v-if="activeTabInfo && activeTabInfo.code == 'screening_group_interview_applicants'" :to="'/hr/job-weight-interviewer-list/'+$route.params.job_id" class="btn btn-label-secondary btn-sm btn-sm-custom ml-3">
                Setup Weight & Interviewers
                <i class="fa fa-arrow-right"></i>
              </router-link>
          </span>
            <ul class="nav nav-tabs tabs-line" v-if="jobVacancyItem && jobVacancyItem.recruitment_steps">
              <li class="nav-item">
                <button class="nav-link" :class="activeTab == 'all' ? 'active': ''" @click="changeTab('all')">
                  All Application <!--<span class="badge bg-danger">10</span>--> 
                </button>
              </li>
              <li class="nav-item" v-for="(recruitmentStep, rsIndex) in jobVacancyItem.recruitment_steps" :key="rsIndex">
                <button class="nav-link" :class="activeTab == rsIndex + 1 ? 'active': ''" @click="changeTab(rsIndex, recruitmentStep)">
                  {{ recruitmentStep.step ? recruitmentStep.step.name : '' }} <!--<span class="badge bg-danger">3</span>-->
                </button>
              </li>
            </ul>
            

            <!-- <div class="row mt-2 mb-2 mr-15 sss-setup-btn" v-if="activeTabInfo && activeTabInfo.code == 'screening_group_interview_applicants'" >
              <div class="col-md-12 text-right">
                <router-link :to="'/hr/job-weight-interviewer-list/'+$route.params.job_id" class="btn btn-label-secondary btn-xs static-padding font-size-13">
                  Setup Weight & Interviewers
                  <i class="fa fa-arrow-right"></i>
                </router-link>
              </div>
            </div> -->
          </div>
          
          <div class="col-md-12 table-responsive mt-2 table table-striped table-sm table-hover wait-me">
              <table class="table">
                  <thead>
                      <tr>
                          <th>SL#</th>
                          <th>Name</th>
                          <th>Contact</th>
                          <!-- <th>Phone</th> -->
                          <!-- <th>Summary</th> -->
                          <!-- <th>Screening Status</th> -->
                          <th>Status</th>
                          <th style="width:100px;">Actions</th>
                      </tr>
                  </thead>
                  <tbody class="table-border-bottom-0">
                      <tr v-if="listData === null">
                        <td class="text-center text-warning" colspan="5">Loading data...</td>
                      </tr>
                      <tr v-else-if="listData && !listData.length">
                        <td class="text-center text-danger" colspan="5">Found no data</td>
                      </tr>
                      <tr v-else v-for="(item, index) in listData" :key="index">
                          <td>
                            <small>{{index + pagination.slOffset}}</small>                            
                          </td>
                          <td>

                            <div class="d-flex justify-content-start align-items-center">
                              <div class="avatar-wrapper">
                                  <div class="avatar avatar-sm me-2">
                                    <img v-if="item.avatar.exists" :src="item.avatar.url" alt="Avatar" class="rounded-circle"/>
                                    <span v-else class="avatar-initial rounded-circle bg-label-info" v-html="item.avatar.ni"></span>                                  
                                  </div>
                              </div>
                              <div class="d-flex flex-column">
                              <span class="text-body text-truncate fw-semibold">
                                <span v-if="item.first_name">
                                  {{item.first_name}} {{item.last_name}}
                                  <span v-if="item.nickname">({{ item.nickname }})</span>
                                </span>
                                <span v-else>N/A</span>
                              </span>
                              <small class="text-truncate text-muted">
                                <span class="badge rounded-pill bg-label-primary mr-1" v-tooltip="'Application'"> 40K - 50K </span>
                              </small>                     

                              </div>
                          </div>
                            <!-- <span v-if="item.first_name">
                              {{item.first_name}} {{item.last_name}}
                              <span v-if="item.nickname">({{ item.nickname }})</span>
                            </span>
                            <span v-else>N/A</span> -->
                          </td>
                          <td class="align-middle">
                            <div class="d-flex justify-content-start align-items-center">
                                <div class="d-flex flex-column">
                                <span class="text-body text-truncate"  v-if="item.email">
                                    <i class='fa fa-envelope font-size-12'></i> <span class="font-size-12">{{ item.email }}</span>
                                </span>
                                <small class="text-truncate text-muted" v-if="item.primary_phone">
                                    <i class='fa fa-phone font-size-12' ></i> <span class="font-size-12">{{ item.primary_phone }}</span>
                                </small>
                                </div>
                            </div>
                            <!-- <div class="lh-sm my-1">
                              <small v-if="item.primary_phone" class="px-1 border rounded-pill mb-1 me-1">
                                <i class="fa fa-phone" aria-hidden="true"></i>
                                {{ item.primary_phone }}
                              </small>
                              &bull;
                              <small class="border rounded-pill px-1">
                                <i class="fa fa-envelope" aria-hidden="true"></i>
                                {{ item.email }}
                              </small>
                            </div> -->
                                                         

                          </td>
                          <!-- <td>
                              <span v-if="item.applicant && item.applicant.summary">{{ limit_str(item.applicant.summary, 100) }} </span>
                          </td> -->
                          <td>
                            <div class="d-flex justify-content-start align-items-center">
                                <div class="d-flex flex-column">

                                <span class="text-body text-truncate">
                                  <span class="badge bg-label-primary" v-if="item.applicant && item.applicant.screening_group">
                                    {{ item.applicant.screening_group.name }}
                                  </span>
                                  <span v-if="cn(item, 'applicant.screening_group', null) && cn(item, 'applicant.interview_schedule_id', null)" class="text-secondary px-1">&bull;</span>
                                  <span class="badge bg-label-success" v-if="item.applicant && item.applicant.interview_schedule_id">Completed</span>
                                </span>

                                <small class="text-truncate text-muted" v-if="cn(item, 'applicant.interview_schedule.schedule_datetime', null)" v-tooltip="'Interview At'">
                                    <i class='fa fa-clock-o font-size-12'></i>
                                    <span class="font-size-12">
                                      {{ dDate(item.applicant.interview_schedule.schedule_datetime) }}
                                    </span>
                                    &bull;
                                    <span class="font-size-12">
                                      {{ dTime(item.applicant.interview_schedule.schedule_datetime) }}
                                    </span>
                                </small>

                                </div>
                            </div>
                            
                          </td>
                          <!-- <td>
                            <span class="badge bg-label-success" v-if="item.applicant && item.applicant.interview_schedule_id" v-html="'Completed'"></span>

                            <i v-if="cn(item, 'applicant.interview_schedule.schedule_datetime', null)" class="fa fa-clock text-secondary" aria-hidden="true" v-tooltip="'Scheduled At: '+ dDate(item.applicant.interview_schedule.schedule_datetime)"></i>

                          </td> -->
                          <td>
                            <div class="d-inline-block text-nowrap">
                              <button class="btn btn-sm btn-icon" v-tooltip="'Details'" @click="viewDetails(item)"><i class="fa fa-eye mr-50"></i></button>
                              
                              <span v-if="!activeTabInfo">
                                <button class="btn btn-sm btn-icon"  v-tooltip="'Mark For Shortlisted'" v-if="checkRecruitmentSetup('screening_group_shortlisted_applicants')" @click="MarkForShortListed(item)"><i class="fa fa-list-alt mr-50"></i></button>
                                <button class="btn btn-sm btn-icon"  v-tooltip="'Mark For Written Exam'" v-if="checkRecruitmentSetup('screening_group_written_exam_applicants')" @click="MarkForWrittenExam(item)"><i class='fa fa-file mr-50'></i></button>
                                <button class="btn btn-sm btn-icon"  v-tooltip="'Mark For Interview'" v-if="checkRecruitmentSetup('screening_group_interview_applicants')" @click="MarkForInterview(item)"><i class='fa fa-user mr-50'></i></button>
                              </span>

                              <span v-if="activeTabInfo && (activeTabInfo.code == 'screening_group_shortlisted_applicants' || activeTabInfo.code == 'screening_group_written_exam_applicants')">
                                <button class="btn btn-sm btn-icon"  v-tooltip="'Mark For Written Exam'" v-if="checkRecruitmentSetup('screening_group_written_exam_applicants')" @click="MarkForWrittenExam(item)"><i class='fa fa-file mr-50'></i></button>
                                <button class="btn btn-sm btn-icon"  v-tooltip="'Mark For Interview'" v-if="checkRecruitmentSetup('screening_group_interview_applicants')" @click="MarkForInterview(item)"><i class='fa fa-user mr-50'></i></button>
                              </span>

                              <span v-if="activeTabInfo && (activeTabInfo.code == 'screening_group_interview_applicants')">
                                <button class="btn btn-sm btn-icon"  v-tooltip="'Interview Schedule'" v-if="checkRecruitmentSetup('screening_group_interview_applicants')" @click="visibleScheduleModal(item)"><i class="fa fa-clock-o mr-50"></i></button>
                              </span>

                              <button class="btn btn-sm btn-icon" v-tooltip="'Edit'" @click="editData(item)"><i class="fa fa-edit"></i></button>
                              <button class="btn btn-sm btn-icon delete-record text-danger" v-tooltip="'Delete'" @click="deleteData(item)"><i class="fa fa-trash-o"></i></button>
                              
                              <!-- <a v-if="item.interview_panels_url" :href="item.interview_panels_url" target="_blank" class="btn btn-sm btn-icon" v-tooltip="'Interview Panel Link'"><i class="fa fa-external-link mr-50"></i></a> -->
                              <router-link v-if="item.interview_panels_url" :to="`/hr/recruitments/interview-panel/${hash_id(auth_user.id)}`" target="_blank" class="btn btn-sm btn-icon" v-tooltip="'Interview Panel Link'"><i class="fa fa-external-link mr-50"></i></router-link>
                            </div>
                            <!-- <b-dropdown size="sm" variant="link" class="text-dark" toggle-class="text-decoration-none" no-caret>
                                <template #button-content>
                                    <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                                </template>
                                
                                <b-dropdown-item title="Edit Holiday" href="javascript:void(0)" @click="viewDetails(item)">
                                  <i class="fa fa-eye text-primary mr-50"></i> Details
                                </b-dropdown-item>

                                <template v-if="!activeTabInfo">

                                  <b-dropdown-item v-if="checkRecruitmentSetup('screening_group_shortlisted_applicants')" href="javascript:void(0)" @click="MarkForShortListed(item)">
                                      <i class="fa fa-list-alt mr-50"></i> Mark For Shortlisted
                                  </b-dropdown-item>
                                  <b-dropdown-item v-if="checkRecruitmentSetup('screening_group_written_exam_applicants')" href="javascript:void(0)" @click="MarkForWrittenExam(item)">
                                    <i class='bx bx-file mr-50'></i> Mark For Written Exam
                                  </b-dropdown-item>
                                  <b-dropdown-item v-if="checkRecruitmentSetup('screening_group_interview_applicants')" href="javascript:void(0)" @click="MarkForInterview(item)">
                                    <i class='bx bxs-user-badge mr-50'></i> Mark For Interview
                                  </b-dropdown-item>

                                </template>

                                <template v-if="activeTabInfo && (activeTabInfo.code == 'screening_group_shortlisted_applicants' || activeTabInfo.code == 'screening_group_written_exam_applicants')">

                                  <b-dropdown-item  v-if="checkRecruitmentSetup('screening_group_written_exam_applicants')" href="javascript:void(0)" @click="MarkForWrittenExam(item)">
                                    <i class='bx bx-file mr-50'></i> Mark For Written Exam
                                  </b-dropdown-item>
                                  <b-dropdown-item v-if="checkRecruitmentSetup('screening_group_interview_applicants')" href="javascript:void(0)" @click="MarkForInterview(item)">
                                    <i class='bx bxs-user-badge mr-50'></i> Mark For Interview
                                  </b-dropdown-item>

                                </template>

                                <template v-if="activeTabInfo && (activeTabInfo.code == 'screening_group_interview_applicants')">

                                  <b-dropdown-item v-if="checkRecruitmentSetup('screening_group_interview_applicants')" v-tooltip="'Interview Schedule'" href="javascript:void(0)" @click="visibleScheduleModal(item)">
                                    <i class="fa fa-clock mr-50"></i> Interview Schedule
                                  </b-dropdown-item>

                                </template>

                                <b-dropdown-item title="Edit" href="javascript:void(0)" @click="editData(item)">
                                    <i class="fa fa-pencil mr-50"></i> Edit
                                </b-dropdown-item>
                                <b-dropdown-item title="Delete" href="javascript:void(0)" @click="deleteData(item)">
                                    <i class="fa fa-trash text-danger mr-50"></i> Delete
                                </b-dropdown-item>
                            </b-dropdown> -->
                          </td>
                      </tr>
                  </tbody>
              </table>
          </div>
          <div class="col-sm-12 mb-2">
            <div class="dataTables_info" style="margin-top: 7px;position: absolute;" v-html="pagination_str(applicantsPageData)"></div>
            <b-pagination style="float:right;" size="sm" v-model="pagination.currentPage" pills
            :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
            </b-pagination>
          </div>


          <div  class="col-sm-12" v-if="activeTabInfo && (activeTabInfo.code == 'screening_group_interview_applicants')">
            <div class="row mb-1">
              <div class="col">
                <span class="font-size-18 text-bold-600">Top Candidates</span>
              </div>
            </div>
              <table class="table table-striped">
                  <thead>
                    <!-- <tr><th colspan="7">Top Candidates</th></tr> -->
                    <tr>
                      <th>SL#</th>
                      <th>Name</th>
                      <th>Contact</th>
                      <th class="text-end">Exp. Salary</th>
                      <th>Remarks</th>
                      <th>Avg. Score</th>
                      <!-- <th class="text-left">Phone</th> -->
                      <!-- <th>Address</th> -->
                      <!-- <th class="text-center">Status</th> -->
                      <th class="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-if="list.top_candidates===null">
                      <td colspan="7" class="text-center">
                        <span class="text-warning">Leading Data...</span>
                      </td>                          
                    </tr>
                    <tr v-else-if="list.top_candidates && !list.top_candidates.length">
                      <td colspan="7" class="text-center">
                        <span class="text-danger">Found no Data</span>
                      </td>
                    </tr>
                    <tr v-else v-for="(item, index) in list.top_candidates" :key="index">
                      <td class="align-middle">{{index + paginationCustom.slOffset }}</td>
                      <td class="align-middle text-body text-truncate fw-semibold">{{item.first_name}} {{item.last_name}} {{item.nickname ? item.nickname : ''}} </td>
                      <td class="align-middle">
                        <small class="d-block">{{item.email}}</small>
                        <small>{{item.primary_phone}}</small>
                      </td>
                      <td class="text-end align-middle">
                        <strong v-if="cn(item, 'applicant.expected_salary', null)" v-html="integer(item.applicant.expected_salary)+'/='"></strong>
                      </td>
                      <td class="align-middle">
                        <template v-if="cn(item, 'applicant.applicant_interviewers.length', null)">
                          <div class="lh-1" v-for="(interviewer, i_index) in item.applicant.applicant_interviewers" :key="i_index">
                            <span class="d-block" v-html="interviewer.interview_remarks"></span>
                            <small v-if="interviewer.interview_remarks">
                              <i class="text-secondary">-- {{ cn(interviewer, 'interviewer.first_name', '')+' '+cn(interviewer, 'interviewer.last_name', '') }}</i>
                            </small>                            
                          </div>
                        </template>
                      </td>
                      <td class="align-middle text-center">
                        <small
                          class="badge rounded-pill bg-label-primary mr-1 has-tooltip hand"
                          v-on:click="toggleWeightDistribution(item.applicant)"
                        >
                          {{ cn(item, 'applicant.interview_rating', 0) }}
                          <i class="fa fa-bars" aria-hidden="true"></i>
                        </small>
                      </td>
                      <!-- <td class="text-left">{{item.primary_phone}}</td> -->
                      <!-- <td>{{item.present_address.address}}</td> -->
                      <!-- <td class="text-center">
                        <span class="badge bg-label-success" 
                        v-if="item.employee_status_info && item.employee_status_info.code === 'employee_status_employed'"
                        v-html="item.employee_status_info.name"></span>
                        <span v-else class="badge bg-label-secondary" v-html="item.employee_status_info.name"></span>
                      </td> -->

                      <td class="text-center align-middle">
                        <button 
                        class="btn btn-label-secondary btn-xs static-padding" 
                        v-if="item.employee_status_info && item.employee_status_info.code !== 'employee_status_employed'"
                        @click="convertAsEmployee(item)">Confirm Recruitment</button>
                      </td>
                    </tr>
                  </tbody>
              </table>
          </div>
          <div class="col-sm-12 mb-2 mt-3" v-if="activeTabInfo && (activeTabInfo.code == 'screening_group_interview_applicants')">

            <div class="dataTables_info" style="margin-top: 7px;position: absolute;" v-html="pagination_str(topCandidatesPageData)"></div>

            <b-pagination style="float:right;" size="sm" v-model="pagination.currentPage" pills
            :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
            </b-pagination>
          </div>
        </div>

        <interview-schedule-component v-if="interviewScheduleModal" @getListData="getListData" @getTopCandidates="getTopCandidates" @closeModal="closeModal" :applicant="applicant" />

        <b-modal ref="employeeConvertingModal" hide-footer>
            <template #modal-title>
                <span class="text-primary">Employee Confirmation Information</span>
            </template>

            <div class="row">
                <div class="col-md-6">
                  <div class="form-group">
                      <label class="form-label">Employee Monthly Salary <span class="text-danger">*</span></label>
                      <input type="text" v-model="employeeAppointment.salary" placeholder="Enter Salary (Exp: 40000)" id="salary" class="form-control"/>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                      <label class="form-label">Employee Code <span class="text-danger">*</span></label>
                      <input type="text" v-model="employeeAppointment.employee_code" placeholder="Enter Employee Code" id="salary" class="form-control"/>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                      <label class="form-label" for="basic-default-fullname">Designation <span class="text-danger">*</span></label>
                      <treeselect v-model="employeeAppointment.designation_id" :options="designationDropdownList" placeholder="Select Designation"/>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                      <label class="form-label" for="basic-default-fullname">Office <span class="text-danger">*</span></label>
                      <treeselect v-model="employeeAppointment.office_id" :options="officeDropdownList" placeholder="Select Office"/>
                  </div>
                </div>
                <div class="col-md-6" v-if="officeShiftList.length">
                  <div class="form-group">
                      <label class="form-label" for="basic-default-fullname">Office Shift <span class="text-danger">*</span></label>
                      <treeselect v-model="employeeAppointment.office_shift_id" :options="officeShiftList" placeholder="Select Office Shift"/>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group">
                      <label class="form-label">Joining Date <span class="text-danger">*</span></label>
                      <flat-pickr class="form-control" v-model="employeeAppointment.joining_date"
                          :config="flatPickrConfigs.joining_date" placeholder="Select Joining Date">
                      </flat-pickr>
                  </div>
                </div>
            </div>
            <div class="row mt-1">
                <div class="col text-right">
                    <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2" v-on:click="$refs.employeeConvertingModal.hide()">Cancel</button>
                    <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-on:click="convertAsEmployeeConfirmed()">Submit to Confirm</button>
                </div>
            </div>
        </b-modal>

        <interview-weight-distribution
          v-if="flag.weight_distribution"
          :applicant="applicant"
          v-on:closeModal="closeModal"
        />
        
      </main-layout>
  </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import { BPagination, BDropdown, BDropdownItem } from "bootstrap-vue";
import IntervieweeListComponent from './Interview/IntervieweeList.vue';
import InterviewScheduleComponent from './InterviewSchedule.vue';
import InterviewWeightDistribution from './InterviewWeightDistribution.vue';
import Swal from 'sweetalert2'
import Form from '../Recruitments/Form.vue';

export default {
  name: 'ApplicantList',
  metaInfo: {
      titleTemplate: '%s | Applicant List'
  },
  components:{
    MainLayout,
    Treeselect,
    BPagination,
    BDropdown,
    BDropdownItem,
    IntervieweeListComponent,
    InterviewScheduleComponent,
    Form,
    InterviewWeightDistribution
},
  data(){
    return{
        interviewScheduleModal: false,
        applicant: null,
        jobId: null,
        jobVacancyItem: null,
        recruitList: false,
        activeTab: 'all',
        iteration: null,
        listData: null,
        options: [],
        holidays: [],
        init_data:[],
        recruit_steps: [],
        tempArray: [],
        job: "",
        activeTabId: '',
        activeTabInfo: '',
        list:{
          top_candidates: null
        },
        employeeAppointment: {
          employee_id: '',
          salary: '',
          employee_code: '',
          designation_id: null,
          office_id: null,
          office_shift_id: null,
          joining_date: null,
        },
        flatPickrConfigs: {
            joining_date: {
                minDate: 'today'
            }
        },
        officeList: [],
        officeDropdownList: [],
        officeShiftList: [],
        topCandidatesPageData: null,
        applicantsPageData: null,
        flag:{
          weight_distribution: false
        }
    }
  },
  computed: {
  },
  watch: {
    'employeeAppointment.office_id': function (officeId) {
      if (officeId) {
        const officeObj = this.officeList.find(item => item.id === officeId)
        if (officeObj) {
          if (officeObj.has_shift) {
            this.officeShiftList = officeObj.office_shifts.map(item => {
              return {
                id: item.id,
                label: item.shift_name,
              }
            })
          } else {
            this.officeShiftList = []
            this.employeeAppointment.office_shift_id = null
          }
        }
      }
    }
  },
  methods: {
    changeTab(rsIndex, recruitmentStep = null){
      if (rsIndex == 'all') {
        this.activeTab = 'all'
      } else {
        this.activeTab = rsIndex + 1
      }
      this.setupWeIn = false
      this.activeTabInfo = recruitmentStep ? recruitmentStep.step : null
      this.activeTabId = recruitmentStep ? recruitmentStep.step_id : null
      this.getListData()
    },
    checkRecruitmentSetup(value){
      if (this.jobVacancyItem.recruitment_steps.length) {
        // console.log('this.jobVacancyItem.recruitment_steps', this.jobVacancyItem.recruitment_steps)
        const recruitmentStep = this.jobVacancyItem.recruitment_steps.find(item => item.step.code === value)
        // console.log('recruitmentStep', recruitmentStep)
        if (recruitmentStep) {
          return true
        } else {
          return false
        }
      } else {
        return false
      }
    },
    hideSection(){
      this.recruitList = false;
      this.iteration = null;
    },
    selectStep(e, item, i){
      if(e.target.checked === true){
        if (this.iteration != 1) {
          this.recruit_steps = []
        }
        this.iteration = 1
        this.recruit_steps.push(item)
      }else{
        this.recruit_steps.splice(i,1)
      }
    },
    removeAll(){
      this.iteration = null
      this.tempArray.map((item) => {
        item.checked = false
      })
      this.recruit_steps = []
      this.recruit_steps = this.tempArray
    },
    getListData: async function(){
      let ref=this;
      let jq=ref.jq();
      // let qstr = {
      //     id: this.$route.params.job_id
      // };
      try {
        ref.wait_me('.wait_me_list')
        const params = {
          page: this.pagination.currentPage, 
          per_page: this.pagination.perPage,
          job_vacancy_id: this.hash_id(this.$route.params.job_id, false)[0],
          screening_group_id: this.activeTab == 'all' ? '' : this.activeTabId,
        }

        let res=await jq.get(ref.apiUrl('api/v1/client/ajax/applicant_list'), params);
        // this.job = res.data.job
        this.listData = res.data.applicants.data
        this.recruit_steps = res.data.recruit_steps
        this.tempArray = res.data.recruit_steps
        this.paginationData(res.data.applicants);
        this.applicantsPageData=res.data.applicants;
      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      }
      finally{
        ref.wait_me('.wait_me_list', 'hide')
      }
    },
    get_hash_id(id){
      this.$router.push({
          name: 'EditApplicant',
          params: { id: this.hash_id(id) }
      });
    },
    editData(item){
      // console.log('edit id', item)
      if (item.applicant) {
        this.$router.push({
            name: 'AddOrUpdateApplicant',
            params: { job_id: this.$route.params.job_id, applicant_id: this.hash_id(item.applicant.id) }
        });
      }
    },
    get_years() {
        const d = new Date();
        let year = d.getFullYear();
        let array = [
            {id: year, label: year},
            {id: year + 1,label: year + 1},
            {id: year + 2,label: year + 2}
        ]
        this.options = array;
    },
    MarkForShortListed: async function (item) {

      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: 'btn btn-success',
          cancelButton: 'btn btn-danger'
        },
        buttonsStyling: false
      })

      swalWithBootstrapButtons.fire({
        title: 'Are you sure to mark for written exam?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
        reverseButtons: true,
        customClass: {
          confirmButton: 'btn btn-success ml-3',
          cancelButton: 'btn btn-danger'
        },
      }).then((result) => {
        if (result.isConfirmed) {
          this.MarkForShortListedConfirmed(item)
        }
      })
    },
    MarkForShortListedConfirmed: async function(item){
      let ref = this;
      let jq = ref.jq();
      try {
          let qstr = { employee_id: item.id, job_vacancy_id: this.jobId }
          let res = await jq.post(ref.apiUrl("api/v1/client/ajax/mark_for_shortlisted_applicant"), qstr);
          // ref.alert(res.msg);
          Swal.fire({ icon: 'success', title: res.msg, showConfirmButton: false, timer: 1500 })
          this.getListData();
      } catch (err) {
          ref.alert(ref.err_msg(err), "error");
      }
    },
    MarkForWrittenExam: async function (item) {

      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: 'btn btn-success',
          cancelButton: 'btn btn-danger'
        },
        buttonsStyling: false
      })

      swalWithBootstrapButtons.fire({
        title: 'Are you sure to mark for written exam?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
        reverseButtons: true,
        customClass: {
          confirmButton: 'btn btn-success ml-3',
          cancelButton: 'btn btn-danger'
        },
      }).then((result) => {
        if (result.isConfirmed) {
          this.MarkForWrittenExamConfirmed(item)
        }
      })
    },
    MarkForWrittenExamConfirmed: async function(item){
      let ref = this;
      let jq = ref.jq();
      try {
          let qstr = { employee_id: item.id, job_vacancy_id: this.jobId }
          let res = await jq.post(ref.apiUrl("api/v1/client/ajax/mark_for_written_exam_applicant"), qstr);
          // ref.alert(res.msg);
          Swal.fire({ icon: 'success', title: res.msg, showConfirmButton: false, timer: 1500 })
          this.getListData();
      } catch (err) {
          ref.alert(ref.err_msg(err), "error");
      }
    },
    MarkForInterview: async function (item) {

      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: 'btn btn-success',
          cancelButton: 'btn btn-danger'
        },
        buttonsStyling: false
      })

      swalWithBootstrapButtons.fire({
        title: 'Are you sure to mark for interview?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
        reverseButtons: true,
        customClass: {
          confirmButton: 'btn btn-success ml-3',
          cancelButton: 'btn btn-danger'
        },
      }).then((result) => {
        if (result.isConfirmed) {
          this.MarkForInterviewConfirmed(item)
        }
      })
    },
    MarkForInterviewConfirmed: async function(item){
      let ref = this;
      let jq = ref.jq();
      try {
          let qstr = { employee_id: item.id, job_vacancy_id: this.jobId }
          let res = await jq.post(ref.apiUrl("api/v1/client/ajax/mark_for_interview_applicant"), qstr);
          // ref.alert(res.msg);
          Swal.fire({ icon: 'success', title: res.msg, showConfirmButton: false, timer: 1500 })
          this.getListData();
      } catch (err) {
          ref.alert(ref.err_msg(err), "error");
      }
    },
    deleteData: async function (item) {

      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: 'btn btn-success',
          cancelButton: 'btn btn-danger'
        },
        buttonsStyling: false
      })

      swalWithBootstrapButtons.fire({
        title: 'Are you sure to delete?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
        reverseButtons: true,
        customClass: {
          confirmButton: 'btn btn-success ml-3',
          cancelButton: 'btn btn-danger'
        },
      }).then((result) => {
        if (result.isConfirmed) {
          this.deleteDataConfirmed(item)
        }
      })
    },
    deleteDataConfirmed: async function(item){
      let ref = this;
      let jq = ref.jq();
      try {
          let qstr = { id: item.id, job_vacancy_id: this.jobId }
          let res = await jq.post(ref.apiUrl("api/v1/client/ajax/delete_job_applicant_data"), qstr);
          ref.alert(res.msg);
          this.getListData();
      } catch (err) {
          ref.alert(ref.err_msg(err), "error");
      }
    },
    getJobVacancyById: async function(jobId){
      let ref = this;
      let jq = ref.jq();
      try {
          let qstr = { id: jobId }
          let res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_job_vacancy_by_id"), qstr);
          this.jobVacancyItem = res.data.jobVacancy
          if (this.jobVacancyItem.recruitment_steps && this.jobVacancyItem.recruitment_steps.length) {
            this.activeTabId = this.jobVacancyItem.recruitment_steps[0].step_id
          }

          this.getListData()
      } catch (err) {
          ref.alert(ref.err_msg(err), "error");
      }
    },
    search(){
      const objData = this.init_data.filter(item => item.year === this.year)
      this.list = [];
      this.list = objData.length > 0 ? objData : this.list;
    },
    searchData() {
      this.getListData();
    },
    viewDetails: async function (item) {

      //this.$router.push(`/hr/job-applicants/details/${this.$route.params.job_id}/${this.hash_id(item.id)}`);

      this.$router.push(`/hr/job-applicants-details/${this.hash_id(item.applicant.id)}`);

    },
    visibleScheduleModal(item){
      let obj = {
        job_vacancy_id: this.hash_id(this.$route.params.job_id, false)[0],
        job_applicant_id: item.applicant.id
      }
      this.applicant = obj
      this.interviewScheduleModal = true
    },
    closeModal(){
      this.interviewScheduleModal = false;
      this.flag.weight_distribution=false;
    },
    getTopCandidates: async function(){

      let ref=this;
      let jq=ref.jq();
      let url=ref.apiUrl('api/v1/client/ajax/top_candidate_list');

      let qstr={
          page: this.paginationCustom.currentPage, 
          per_page: this.paginationCustom.perPage,
          job_vacancy_id: this.hash_id(this.$route.params.job_id, false)[0]
      }

      ref.wait_me('.top-candidates-table');

      try{

          let res=await jq.get(url, qstr);
          ref.list.top_candidates=res.data.top_candidates.data
          ref.topCandidatesPageData=res.data.top_candidates;
          this.paginationCustomData(res.data.top_candidates)
          
      }catch(error){
          ref.alert(ref.err_msg(error), 'error');
      }finally{
          ref.wait_me('.top-candidates-table', 'hide');
      }

    },
    getInitialData: async function(){

      let ref=this;
      let jq=ref.jq();

      try{

          let res=await jq.get(ref.apiUrl('api/v1/client/ajax/get_office_list'));
          this.officeList = res.data.data
          if (res.data.data && res.data.data.length) {
            this.officeDropdownList = res.data.data.map(item => {
              return {
                id: item.id,
                label: item.name,
              }
            })
          }
          
      }catch(error){
          ref.alert(ref.err_msg(error), 'error');
      }

    },
    hideEmployeeConvertingModal() {
      this.employeeAppointment = {
          employee_id: '',
          salary: '',
          employee_code: '',
          designation_id: null,
          office_id: null,
          office_shift_id: null,
          joining_date: null,
      }
      this.$refs.employeeConvertingModal.hide()
    },
    showEmployeeConvertingModal(item) {
      this.employeeAppointment.employee_id = item.id
      this.$refs.employeeConvertingModal.show()
    },
    convertAsEmployee: async function (item) {

      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: 'btn btn-success',
          cancelButton: 'btn btn-danger'
        },
        buttonsStyling: false
      })

      swalWithBootstrapButtons.fire({
        title: 'Are you sure to convert as employee?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
        reverseButtons: true,
        customClass: {
          confirmButton: 'btn btn-success ml-3',
          cancelButton: 'btn btn-danger'
        },
      }).then((result) => {
        if (result.isConfirmed) {
          this.showEmployeeConvertingModal(item)
        }
      })
    },
    convertAsEmployeeConfirmed: async function(){
      let ref=this;
      let jq=ref.jq();
      try {
        ref.wait_me('.wait_me_list')

        let res=await jq.post(ref.apiUrl('api/v1/client/ajax/confirm_as_an_employee'), this.employeeAppointment);
        this.alert(res.msg)
        this.hideEmployeeConvertingModal()
        this.getTopCandidates()
      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      }
      finally{
        ref.wait_me('.wait_me_list', 'hide')
      }
    },
    onProgress(event) {
      console.log(`Processed: ${event} / 100`);
    },
    hasGenerated() {
      alert("PDF generated successfully!");
    },
    toggleWeightDistribution: function(applicant){
      let ref=this;
      this.applicant=applicant;
      ref.flag.weight_distribution=!ref.flag.weight_distribution;
    }
  },
  created: function(){
    this.setup_urls();
    if (!this.$route.params.job_id) {
        this.$router.push(`/hr/recruitments/job`);
    } else {
        const job_id = this.hash_id(this.$route.params.job_id, false)[0]
        if (!job_id) {
            this.$router.push(`/hr/recruitments/jobs`);
        }
    }
  },
  mounted: function(){
    this.jobId = this.hash_id(this.$route.params.job_id, false)[0]
    this.getJobVacancyById(this.jobId)
    this.getTopCandidates()
    this.getInitialData()
  }
}
</script>
<style scoped>
  .add-new-btn{
    text-align: right;
    margin-top: -3px;
  }
  /* .btn{
    padding: 6px 10px 6px 10px !important;
  } */
  /* .table-border-bottom-0 > tr > td{
    padding: 0px 0px 0px 10px !important;
    line-height: 2;
  }
  .table > thead > tr > th{
    padding: 5px 0 5px 10px !important;
  }   */
  .dropdown-item {
      padding: 3px 0 0 10px !important;
  }
  .recruit-li{
    font-size: 12px;
    text-align: left;
    padding: 5px 13px;
    cursor: pointer;
  }
  .checkbox-checked{
    font-size: 10px;
    margin-top: 3px;
    margin-left: -7px;
  }
  .recruit-step-name{
    margin-left: 10px;
  }
  .tabs-line{
    position: relative;
  }
  .recruit-list{
    position: absolute;
    right: 8px;
    top: 35px;
    z-index: 1000;
    width: 15%;
    background: #fff;
    box-shadow:  0 1px 10px #00000040;
  }
  .recruit-btn{
    position: absolute;
    right: 10px;
    top: 9px;
    font-size: 13px;
    padding: 0px 5px 0px 5px !important;
  }
  .weight-btn{
      position: absolute;
      right: 10px;
      top: 9px;
      font-size: 13px;
      padding: 0px 5px 0px 5px !important;
  }
  .static-padding {
    padding: 0px 5px 0px 5px !important;
  }
  .fa-times{
    margin-left: -5px;
  }
  .fa-arrow-right{
    font-size: 10px !important;
  }
  .fa-angle-down{
    font-size: 10px !important;
  }
  .tabs-line.nav-tabs .nav-link.active, .tabs-line.nav-tabs .nav-link.active:hover, .tabs-line.nav-tabs .nav-link.active:focus, .tabs-line > .nav-tabs .nav-link.active, .tabs-line > .nav-tabs .nav-link.active:hover, .tabs-line > .nav-tabs .nav-link.active:focus {
      box-shadow: 0 -2px 0 #5a8dee inset;
      color: #5a8dee;
  }
  .sss-setup-btn{
    position: absolute;
    right: 145px;
  }
  /* .table > :not(caption) > * > * {
      padding: 10px;
  } */
</style>