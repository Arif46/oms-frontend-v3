<template>
  <section class="">
    <main-layout>
      <div class="breadcrumb-wrapper mb-2">
          <span class="text-secondary text-bold-600 pl-2">HR<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-secondary text-bold-600">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">Job Vacancy</span>
      </div>

      <div class="card box-shadow-unset" style="background:#EFEFEF;padding:10px">
        <div class="card-body p-0">
            <div class="form-row">
                <div class="col-md-9">
                    <h5 class="card-header text-gradient text-bold-800" style="margin-left: -8px;">Job Vacancy</h5>
                </div>
                <div class="col-md-3 text-right">
                    <router-link to="/hr/recruitments/add-or-update-job" style="margin-right: 13px;" class="btn btn-label-secondary btn-sm btn-sm-custom mt-3">
                        <i class="fa fa-plus"></i> Add New 
                    </router-link>
                </div>
            </div>
        </div>

        <div class="col-sm-12 wait_me_list_data">
          <table class="table table-striped table-sm table-hover wait-me" style="font-size: 20px">
            <thead>
              <tr>
                <th style="width:60px">SL.</th>
                <th>Job</th>
                <th>Job Summary</th>
                <th>Application Stat </th>
                <th style="width:150px;">Actions</th>
              </tr>
            </thead>
            <tbody class="table-border-bottom-0 d-font-size" v-if="listData && listData.length > 0">
              <tr v-for="(item, index) in listData" :key="index">
                <td>{{ index + pagination.slOffset }}</td>
                <td>
                  <div class="d-flex justify-content-start align-items-center">
                      <div class="d-flex flex-column">
                      <span class="text-body text-truncate fw-semibold"><span v-html="item.job_title"></span></span>
                      <small class="text-truncate text-muted">
                          <span class="badge rounded-pill bg-label-secondary mr-1" v-tooltip="'Job Level'">MId Level</span>
                          <span class="badge rounded-pill bg-label-warning mr-1" v-tooltip="'Employment Status'" v-if="item.employment_status_info" v-html="item.employment_status_info.name"></span>
                      </small>
                      </div>
                  </div>
                </td>
                <td>
                  <div class="d-flex justify-content-start align-items-center">
                      <div class="d-flex flex-column">
                      <span class="text-body text-truncate fw-semibold" ><span> 16 Jan to 16 Feb 2023</span></span>
                      <small class="text-truncate text-muted">
                          <span class="badge rounded-pill bg-label-dark mr-1" v-tooltip="'Job Location'"> Inside Dhaka </span>
                          <span class="badge rounded-pill bg-label-primary mr-1" v-tooltip="'Application'"> 40K - 50K </span>
                      </small>
                      </div>
                  </div>
                </td>
                <td>
                  <div class="d-flex justify-content-start align-items-center">
                      <div class="d-flex flex-column">
                        <small class="text-truncate text-muted">
                          <span class="badge rounded-pill bg-label-dark mr-1" v-tooltip="'No. Of Vacancy'"> 10 </span> 
                          <span class="badge rounded-pill bg-label-primary mr-1" v-tooltip="'Application'"> {{ item.job_applicants_count }} </span>
                          <span class="badge rounded-pill bg-label-info mr-1" v-tooltip="'Shortlisted'"> 2 </span>
                          <i class='bx bx-user-plus font-size-13 mr-1' v-tooltip="'Add Application'" style="margin-top: 10px;"></i>
                      </small>
                      </div>
                  </div>
                </td>
                <td class="align-middle">
                  <div class="d-flex justify-content-start align-items-center">
                    <div class="d-flex">
                      <button class="btn btn-sm btn-icon" v-tooltip="'Details'" @click="viewDetails(item)"><i class="fa fa-eye mr-50"></i></button>
                      <button class="btn btn-sm btn-icon" v-tooltip="'Edit'" @click="edit_recruitment(item)"><i class="fa fa-edit"></i></button>
                      <button class="btn btn-sm btn-icon delete-record text-danger" v-tooltip="'Delete'" @click="deleteData(item)"><i class="fa fa-trash-o"></i></button>
                      <button class="btn btn-sm btn-icon"  v-tooltip="'Recruitment Setup'" @click="showRecruitmentStepSetup(item)"><i class="fa fa-cog"></i></button>
                      <button class="btn btn-sm btn-icon"  v-tooltip="'Applicant List'" @click="goToApplicantList(item)"><i class="fa fa-list"></i></button>
                    </div>
                  </div>

                </td>
              </tr>
            </tbody>
            <tbody v-else class="table-border-bottom-0">
                <tr>
                  <th colspan="5" class="text-center">
                    <span v-if="listData === null">Processing...</span>
                    <span v-else class="text-danger">
                      <i class="fa fa-exclamation-triangle"></i>
                      Found no job vacancy.
                    </span>
                  </th>
                </tr>
            </tbody>
          </table>
        </div>
        <div class="col-sm-12 mb-2 mt-2">
            <div class="dataTables_info" style="margin-top: 7px;position: absolute;">Showing 1 to 7 of 100 entries</div>
            <b-pagination style="float:right;" size="sm" v-model="pagination.currentPage" pills
            :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
            </b-pagination>
        </div>
      </div>


      <b-modal ref="recruitmentStepSetupModal" hide-footer>
            <template #modal-title>
                <span class="text-primary">Setup Recruitment Steps</span>
            </template>

            <div class="assign_account_manager">
                <div class="row">
                    <div class="col">
                        Select your recruitment steps for further process to this job vacancy
                    </div>
                </div>
                <div class="row mt-3">
                    <div class="col">
                        <b-form-checkbox-group
                          id="step_ids"
                          v-model="recruitmentSetup.step_ids"
                          :options="screeningGroupList"
                          name="step_ids"
                          stacked
                        >
                        </b-form-checkbox-group>
                    </div>
                </div>
                <div class="row mt-1">
                    <div class="col text-right">
                        <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2" v-on:click="$refs.recruitmentStepSetupModal.hide()">Cancel</button>
                        <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-on:click="updateRecruitmentSetupForJob()">Save</button>
                    </div>
                </div>
            </div>
        </b-modal>

    </main-layout>
  </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
import SidebarForm from '../../SidebarForm.vue';
import Treeselect from '@riophae/vue-treeselect'
// import the styles
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
// import { BPagination, BDropdown, BDropdownItem } from "bootstrap-vue";
import Swal from 'sweetalert2'

export default {
  name: 'JobVacancyList',
  metaInfo: {
      titleTemplate: '%s | Job Vacancy'
  },
  components: {
    MainLayout,
    SidebarForm,
    Treeselect,
    // BPagination,
    // BDropdown,
    // BDropdownItem
  },
  data() {
    return {
      listData: null,
      jobVacancyId: '',
      flag: {
        show_new_role_form: false
      },
      role: {
        id: null,
        parent_id: null,
        name: '',
        level: '',
        role_type: 'general'
      },
      recruitmentSetup: {
        job_vacancy_id: '',
        step_ids: []
      },
    }
  },
  computed: {
    screeningGroupList: function () {
      const screeningGroupsStatuses = this.getStatuseByGroupCode('job_applicants_screening_groups')
      if (screeningGroupsStatuses && screeningGroupsStatuses.length) {
        return screeningGroupsStatuses.map(item => {
          return {
            value: item.id,
            text: item.name,
          }
        })
      } else {
        return []
      }
    }
  },
  methods: {
    searchData() {
      this.getListData();
    },
    showRecruitmentStepSetup(item) {
      this.jobVacancyId = item.id
      this.recruitmentSetup.job_vacancy_id = item.id
      this.recruitmentSetup.step_ids = []
      if (item.recruitment_steps.length) {
        item.recruitment_steps.forEach(step => {
          this.recruitmentSetup.step_ids.push(step.step_id)
        })
      }
      this.$refs.recruitmentStepSetupModal.show()
    },
    goToApplicantList(item) {
      let routeData = this.$router.resolve({name: 'JobApplicants', params: { job_id: this.hash_id(item.id) }});
      window.open(routeData.href, '_blank');
      // this.$router.push({name: 'JobApplicants', params: { job_id: this.hash_id(item.id) }});
    },
    getListData: async function () {

      let ref = this;
      let jq = ref.jq();

      try {
        ref.wait_me('.wait_me_list_data')
        const params = Object.assign({}, { page: this.pagination.currentPage, per_page: this.pagination.perPage })
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/job_vacancy_list"), params);
        this.listData = res.data.list.data
        this.paginationData(res.data.list)
      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      }
      finally {
        ref.wait_me('.wait_me_list_data', 'hide')
      }

    },
    updateRecruitmentSetupForJob: async function () {

      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_recruitment_step_data'), this.recruitmentSetup);
        this.$refs.recruitmentStepSetupModal.hide()
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getListData()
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
    deleteDataConfirmed: async function (item) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/delete_job_vacancy_data');
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        // ref.alert(res.msg);
        Swal.fire({
          // position: 'top-end',
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getListData()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    edit_recruitment: async function (item) {
      // ref.$router.push('/configs/recruitments/edit/'+this.hash_id(item.id));
      this.$router.push('/hr/recruitments/add-or-update-job/' + this.hash_id(item.id));
    },
    viewDetails: async function (item) {
      this.$router.push('/hr/recruitments/job-vacancy-details/' + this.hash_id(item.id));
    }
  },
  created: function () {
    this.setup_urls();
  },
  mounted: function () {
    this.getListData();
  }
}
</script>
<style scoped>
/* @import "../../../../static/frest/assets/vendor/libs/animate-css/animate.css"; */
</style>
