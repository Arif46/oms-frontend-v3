<template>
  <section class="">
    <main-layout>
      <div class="breadcrumb-wrapper mb-2">
          <span class="text-secondary text-bold-600 pl-2">HR<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-secondary text-bold-600">Assessment<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">Assessment Forms</span>
      </div>

      <div class="card box-shadow-unset" style="background:#EFEFEF;padding:10px">
        <div class="card-body p-0">
            <div class="form-row">
                <div class="col-md-9">
                    <h5 class="card-header text-gradient text-bold-800" style="margin-left: -8px;">Assessment Forms</h5>
                </div>
                <div class="col-md-3 text-right">
                    <router-link to="/hr/assessment/create" style="margin-right: 13px;" class="btn btn-label-secondary btn-sm btn-sm-custom mt-3">
                        <i class="fa fa-plus"></i> Create New Form
                    </router-link>
                </div>
            </div>
        </div>

        <div class="col-sm-12 wait_me_list_data">
          <table class="table table-striped table-sm table-hover wait-me" style="font-size: 20px">
            <thead>
              <tr>
                <th style="width:60px">SL.</th>
                <th>Title</th>
                <th>Assessment Period</th>
                <th>Questions</th>
                <th>Submissions</th>
                <th>Status</th>
                <th style="width:200px;">Actions</th>
              </tr>
            </thead>
            <tbody class="table-border-bottom-0 d-font-size" v-if="listData && listData.length > 0">
              <tr v-for="(item, index) in listData" :key="index">
                <!-- <td>{{ index + pagination.slOffset }}</td> -->
                <td>{{ index + 1 }}</td>
                <td>
                  <div class="d-flex justify-content-start align-items-center">
                      <div class="d-flex flex-column">
                      <span class="text-body text-truncate fw-semibold"><span v-html="item.title"></span></span>
                      <small class="text-truncate text-muted" v-if="item.description">
                          <span v-html="item.description.substring(0, 50) + (item.description.length > 50 ? '...' : '')"></span>
                      </small>
                      </div>
                  </div>
                </td>
                <td>
                  <span v-if="item.assessment_period" class="badge rounded-pill bg-label-primary">{{ dDate(item.assessment_period) }}</span>
                  <!-- <span v-else class="text-muted">All Departments</span> -->
                </td>
                <td>
                  <span class="badge rounded-pill bg-label-info">{{ item.questions_count || 0 }}</span>
                </td>
                <td>
                  <span class="badge rounded-pill bg-label-success">{{ item.answers_count || 0 }}</span>
                </td>
                <td>
                  <span class="badge rounded-pill" :class="item.is_active ? 'bg-label-success' : 'bg-label-secondary'">
                    {{ item.is_active ? 'Active' : 'Inactive' }}
                  </span>
                </td>
                <td class="align-middle">
                  <div class="d-flex justify-content-start align-items-center">
                    <div class="d-flex">
                      <!-- <button class="btn btn-sm btn-icon" v-tooltip="'View Answers'" @click="viewAnswers(item)"><i class="fa fa-list mr-50"></i></button> -->
                      <button class="btn btn-sm btn-icon" v-tooltip="'View'" @click="viewForm(item)"><i class="fa fa-eye mr-50"></i></button>
                      <button class="btn btn-sm btn-icon" v-tooltip="'Edit'" @click="editForm(item)"><i class="fa fa-edit"></i></button>
                      <!-- <button class="btn btn-sm btn-icon" v-tooltip="'Share'" @click="shareForm(item)"><i class="fa fa-share"></i></button> -->
                      <button class="btn btn-sm btn-icon delete-record text-danger" v-tooltip="'Delete'" @click="deleteData(item)"><i class="fa fa-trash-o"></i></button>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
            <tbody v-else class="table-border-bottom-0">
                <tr>
                  <th colspan="7" class="text-center">
                    <span v-if="listData === null">Processing...</span>
                    <span v-else class="text-danger">
                      <i class="fa fa-exclamation-triangle"></i>
                      Found no assessment forms.
                    </span>
                  </th>
                </tr>
            </tbody>
          </table>
        </div>
        <div class="col-sm-12 mb-2 mt-2">
            <div class="dataTables_info" style="margin-top: 7px;position: absolute;">Showing {{ pagination.slOffset + 1 }} to {{ pagination.slOffset + listData.length }} of {{ pagination.totalRows }} entries</div>
            <b-pagination style="float:right;" size="sm" v-model="pagination.currentPage" pills
            :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
            </b-pagination>
        </div>
      </div>

      <!-- Share Modal -->
      <b-modal ref="shareModal" hide-footer size="lg">
        <template #modal-title>
          <span class="text-primary">Share Assessment Form</span>
        </template>
        <div class="row">
          <div class="col-md-12 mb-3">
            <h6>Assign to Employees</h6>
            <treeselect
              v-model="shareData.employee_ids"
              :multiple="true"
              :options="employeeOptions"
              :load-options="loadEmployees"
              placeholder="Select employees..."
              :searchable="true"
            />
          </div>
          <div class="col-md-12 mb-3">
            <button type="button" class="btn btn-primary btn-sm" @click="assignToEmployees">
              <i class="fa fa-user-plus"></i> Assign to Selected Employees
            </button>
          </div>
          <div class="col-md-12">
            <hr>
            <h6>Public Share Link</h6>
            <div class="input-group">
              <input type="text" class="form-control" v-model="publicShareUrl" readonly>
              <div class="input-group-append">
                <button class="btn btn-success" type="button" @click="copyPublicLink" v-if="publicShareUrl">
                  <i class="fa fa-copy"></i> Copy
                </button>
                <button class="btn btn-primary" type="button" @click="generatePublicLink" v-else>
                  <i class="fa fa-link"></i> Generate Link
                </button>
              </div>
            </div>
            <small class="text-muted">Share this link with people outside the office</small>
          </div>
        </div>
        <div class="row mt-3">
          <div class="col text-right">
            <button type="button" class="btn btn-danger btn-sm" @click="$refs.shareModal.hide()">Close</button>
          </div>
        </div>
      </b-modal>

    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import { BPagination } from "bootstrap-vue";
import Swal from 'sweetalert2'
import Treeselect from '@riophae/vue-treeselect'
import '@riophae/vue-treeselect/dist/vue-treeselect.css'

export default {
  name: 'AssessmentFormList',
  metaInfo: {
      titleTemplate: '%s | Assessment Forms'
  },
  components: {
    MainLayout,
    BPagination,
    Treeselect
  },
  data() {
    return {
      listData: null,
      pagination: {
        currentPage: 1,
        perPage: 20,
        totalRows: 0,
        slOffset: 0
      },
      shareData: {
        form_id: null,
        employee_ids: []
      },
      employeeOptions: [],
      publicShareUrl: '',
      currentForm: null
    }
  },
  created() {
    this.setup_urls();
  },
  mounted() {
    this.getListData();
  },
  methods: {
    searchData() {
      this.getListData();
    },
    paginationData(data) {
      this.pagination.currentPage = data.current_page;
      this.pagination.perPage = data.per_page;
      this.pagination.totalRows = data.total;
      this.pagination.slOffset = (data.current_page - 1) * data.per_page;
    },
    getListData: async function () {
      let ref = this;
      let jq = ref.jq();

      try {
        ref.wait_me('.wait_me_list_data')
        const params = Object.assign({}, { page: this.pagination.currentPage, per_page: this.pagination.perPage })
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_form_list"), params);
        this.listData = res.data.forms.data
        this.paginationData(res.data.forms)
      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      }
      finally {
        ref.wait_me('.wait_me_list_data', 'hide')
      }
    },
    viewForm(item) {
      this.$router.push({ name: 'AssessmentFormView', params: { id: this.hash_id(item.id) } });
    },
    editForm(item) {
      this.$router.push({ name: 'AssessmentFormCreate', params: { id: this.hash_id(item.id) } });
    },
    viewAnswers(item) {
      this.$router.push({ name: 'AssessmentAnswersList', params: { form_id: this.hash_id(item.id) } });
    },
    shareForm(item) {
      this.currentForm = item;
      this.shareData.form_id = item.id;
      this.shareData.employee_ids = [];
      this.publicShareUrl = item.public_share_url || '';
      this.loadEmployees();
      this.$refs.shareModal.show();
    },
    loadEmployees: async function() {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.get(ref.apiUrl("api/v1/client/ajax/assessment_employees_list"));
        this.employeeOptions = res.data.employees.map(emp => ({
          id: emp.id,
          label: emp.label
        }));
      } catch (error) {
        // Silent fail
      }
    },
    assignToEmployees: async function() {
      if (!this.shareData.employee_ids || this.shareData.employee_ids.length === 0) {
        this.alert('Please select at least one employee', 'warning');
        return;
      }

      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/assign_assessment_form'), {
          form_id: this.hash_id(this.shareData.form_id),
          employee_ids: this.shareData.employee_ids
        });
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        });
        this.$refs.shareModal.hide();
      } catch (error) {
        ref.alert(ref.err_msg(error), "error");
      }
    },
    // generatePublicLink: async function() {
    //   let ref = this;
    //   let jq = ref.jq();

    //   try {
    //     let res = await jq.post(ref.apiUrl('api/v1/client/ajax/generate_public_share_link'), {
    //       form_id: this.hash_id(this.shareData.form_id)
    //     });
    //     this.publicShareUrl = res.data.public_share_url;
    //     Swal.fire({
    //       icon: 'success',
    //       title: res.msg,
    //       showConfirmButton: false,
    //       timer: 1500
    //     });
    //   } catch (error) {
    //     ref.alert(ref.err_msg(error), "error");
    //   }
    // },
    copyPublicLink() {
      navigator.clipboard.writeText(this.publicShareUrl).then(() => {
        this.alert('Link copied to clipboard!', 'success');
      });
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
      }).then((result) => {
        if (result.isConfirmed) {
          this.deleteDataConfirmed(item)
        }
      })
    },
    deleteDataConfirmed: async function (item) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/delete_assessment_form');
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        });
        this.getListData()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    }
  }
}
</script>

