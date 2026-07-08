<template>
    <section>
      <main-layout>
        <div class="breadcrumb-wrapper mb-2" style="margin-top:-.5rem;">
          <span class="text-dark text-bold-600 pl-3">HR </span>
          <i class='bx bxs-right-arrow-alt'></i>
          <span class="text-dark text-bold-600">Assessment </span>
          <i class='bx bxs-right-arrow-alt'></i>
          <span class="text-secondary">Assign Form</span>
        </div>
  
        <!-- Search card -->
        <div class="card mb-3 box-shadow-unset">
          <div class="card-body" style="padding: 0.9rem;border-radius: 5px; background:#EFEFEF">
            <div class="form-row mt-1">
              <div class="col-md-2 col-sm-6">
                <input type="text" v-model="search.employee_code" class="form-control" placeholder="Enter Employee Code">
              </div>
              <div class="col-md-2 col-sm-6">
                <treeselect v-model="search.employee_id" :options="sort_alphabetical_employeeList"
                  placeholder="Select Employee" autocomplete="off" />
              </div>
              <div class="col-md-2 col-sm-6">
                <treeselect v-model="search.designation_id" :options="designationDropdownList"
                  id="department_id" placeholder="Select Designation" autocomplete="off" />
              </div>
              <div class="col-md-2 col-sm-6">
                <treeselect v-model="search.department_id" :options="departmentDropdownList"
                  id="department_id" placeholder="Select Department" autocomplete="off" />
              </div>
              <div class="col-md-2 col-sm-6">
                <flat-pickr class="form-control" v-model="search.joining_date"
                  :config="{ maxDate: 'today'}" placeholder="Select Joining Date">
                </flat-pickr>
              </div>
  
              <div class="col-md-1 col-sm-6">
                <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom"
                  @click="searchData()" style="background:#273144;color:#ffffff">
                  <i class="fa fa-search"></i> Search
                </button>
              </div>
              <div class="col-md-1 col-sm-6">
                <button class="btn btn-label-warning btn-block btn-sm btn-sm-custom"
                  @click="clearSearchData()">
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
  
        <!-- Summary badges -->
        <div class="card mb-3 box-shadow-unset">
          <div class="card-body" style="border-radius: 5px; background:#EFEFEF">
            <div style="display: flex; flex-wrap: wrap; gap: 10px;">
              <div style="padding: 7px !important;" class="badge badge-success">
                Total Employees: {{ totalRowCount }}
              </div>
              <div v-for="(designation, index) in employeeDesignationList" :key="designation.id || index">
                <span :class="getBadgeClassByIndex(index)" style="padding: 7px !important;" class="badge">
                  {{ (designation.designation_name || 'No Designation') + ': ' + (designation.total_employees || 0) }}
                </span>
              </div>
            </div>
          </div>
        </div>
  
        <!-- Table -->
        <div class="card box-shadow-unset" style="background:#EFEFEF;padding:10px">
          <div class="card-body p-0">
            <div class="form-row">
              <div class="col-md-9">
                <h5 class="card-header text-gradient text-bold-800" style="margin-left: -8px;">
                  Active Employee List
                </h5>
              </div>
            </div>
          </div>
  
          <div class="col-sm-12">
            <table class="table table-striped table-sm table-hover wait-me">
              <thead>
                <tr>
                  <th class="text-center" style="width:50px;">SL</th>
                  <th>Employee</th>
                  <th>Contact</th>
  
                  <th style="width:200px;">Internal</th>
                  <th style="width:200px;">External</th>
  
                  <th>Status</th>
                  <th style="width:120px;">Actions</th>
                </tr>
              </thead>
  
              <tbody class="table-border-bottom-0">
                <tr v-if="listData === null">
                  <td class="text-center text-warning" colspan="7">Loading data...</td>
                </tr>
  
                <tr v-else-if="listData && !listData.length">
                  <td class="text-center text-danger" colspan="7">Found no data</td>
                </tr>
  
                <tr v-else v-for="(item, index) in listData" :key="index">
                  <td class="align-middle text-center">
                    <span class="d-font-size">{{ index + pagination.slOffset }}</span>
                  </td>
  
                  <!-- Employee -->
                  <td>
                    <div class="d-flex justify-content-start align-items-center">
                      <div class="avatar-wrapper">
                        <div class="avatar avatar-sm me-2">
                          <img v-if="item.avatar && item.avatar.exists" :src="item.avatar.url" alt="Avatar" class="rounded-circle"/>
                          <span v-else class="avatar-initial rounded-circle bg-label-info">
                            {{ item.avatar && item.avatar.ni ? item.avatar.ni : 'NA' }}
                          </span>
                        </div>
                      </div>
  
                      <div class="d-flex flex-column">
                        <div class="hand text-truncate fw-semibold emp-detail-link">
                          <span v-html="item.first_name"></span>
                          <span class="ms-1" v-if="item.last_name" v-html="item.last_name"></span>
                          <span class="ms-1" v-if="item.nickname">({{ item.nickname }})</span>
                        </div>
  
                        <small class="text-truncate text-muted">
                          <span
                            v-if="item.designation"
                            v-html="item.designation.name"
                            :class="item.designation.level === 1 ? 'badge rounded-pill bg-label-danger mr-1': ''">
                          </span>
  
                          <span v-if="item.designation && item.designation.department"
                            v-html="item.designation.department.name"
                            class="badge rounded-pill bg-label-secondary ml-1">
                          </span>
                        </small>
  
                        <small class="text-muted" v-if="item.joining_date">
                          Joining Date: {{ dDate(item.joining_date) }}
                        </small>
                      </div>
                    </div>
                  </td>
  
                  <!-- Contact -->
                  <td class="align-middle">
                    <div class="d-flex justify-content-start align-items-center">
                      <div class="d-flex flex-column">
                        <span class="text-body text-truncate">
                          <i class='bx bx-envelope font-size-12'></i>
                          <span v-html="cn(item, 'email', 'N/A')" class="font-size-12"></span>
                        </span>
                        <small class="text-truncate text-muted" v-if="cn(item, 'parsed_primary_phone', null)">
                          <i class='bx bx-phone font-size-12'></i>
                          <span v-html="item.parsed_primary_phone" class="font-size-12"></span>
                        </small>
                      </div>
                    </div>
                  </td>
  
                  <!-- Internal -->
                  <td class="align-middle">
                    <div v-if="item.assigned_internal && item.assigned_internal.length" class="assignee-stack">
                      <div v-for="(a, ai) in item.assigned_internal" :key="'in-'+ai" class="assignee-chip">
  
                        <div class="assignee-avatar" v-tooltip="a.name || 'Internal'">
                          <img v-if="a.avatar_url" :src="a.avatar_url" alt="avatar"/>
                          <span v-else class="assignee-initial">
                            {{ getInitials(a.name) }}
                          </span>
                        </div>
  
                        <button
                          v-if="a.submitted && a.answer_id"
                          class="btn btn-xs btn-success assignee-view-btn"
                          v-tooltip="'View Answer'"
                          @click="viewSubmittedAnswer(a.answer_id, item)"
                        >
                          View
                        </button>
                      </div>
                    </div>
                    <span v-else class="text-muted font-size-12">—</span>
                  </td>
  
                  <!-- External -->
                  <td class="align-middle">
                    <div v-if="item.assigned_external && item.assigned_external.length" class="assignee-stack">
                      <div v-for="(a, ai) in item.assigned_external" :key="'ex-'+ai" class="assignee-chip">
  
                        <div class="assignee-avatar external" v-tooltip="a.email || 'External'">
                          <span class="assignee-initial">
                            {{ getEmailInitials(a.email) }}
                          </span>
                        </div>
  
                        <button
                          v-if="a.submitted && a.answer_id"
                          class="btn btn-xs btn-success assignee-view-btn"
                          v-tooltip="'View Answer'"
                          @click="viewSubmittedAnswer(a.answer_id, item)"
                        >
                          View
                        </button>
                      </div>
                    </div>
                    <span v-else class="text-muted font-size-12">—</span>
                  </td>
  
                  <!-- Status -->
                  <td class="align-middle">
                    <span v-if="item.employment_status === 0" class="badge bg-danger text-white">Resigned</span>
                    <span v-else class="badge bg-success text-white">Active</span>
                  </td>
  
                  <!-- Actions -->
                  <td class="align-middle">
                    <!-- ✅ If NOT assigned => show Assign (+) -->
                    <div
                      class="icon-hover"
                      v-tooltip="'Assign Form'"
                      @click="assignFormData(item)"
                    >
                      <i class="fa fa-plus text-info"></i>
                    </div>
  
                    <!-- ✅ If assigned => hide Assign, show Assign View (eye) -->
                    <div
                       v-if="item.has_assignment"
                      class="icon-hover"
                      v-tooltip="'Assign Form View'"
                      @click="viewAssignment(item)"
                    >
                      <i class="fa fa-eye text-success"></i>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
  
          <!-- Pagination -->
          <div class="col-sm-12 mb-3 mt-2">
            <div class="dataTables_info" style="margin-top: 7px; position: absolute;">
              {{ pagination_str(listPaginateData) }}
            </div>
  
            <b-pagination
              style="float:right;"
              size="sm"
              v-model="pagination.currentPage"
              pills
              :per-page="pagination.perPage"
              :total-rows="pagination.totalRows"
              @input="searchData"
            />
          </div>
        </div>
  
      </main-layout>
    </section>
  </template>
  
  <script>
  import MainLayout from '../../Partials/MainLayout.vue';
  import { BPagination, BDropdown, BDropdownItem, BModal } from "bootstrap-vue";
  import Treeselect from "@riophae/vue-treeselect";
  
  export default {
    name: 'EmployeeList',
    metaInfo: { titleTemplate: '%s | Employees' },
    components: {
      MainLayout,
      BPagination,
      BDropdown,
      BDropdownItem,
      Treeselect,
      BModal
    },
    data() {
      return {
        totalRowCount: 0,
        listData: null,
        employeeList: [],
        employeeDesignationList: [],
        search: {
          employee_code: '',
          employee_id: null,
          joining_date: null,
          designation_id: null,
          department_id: null,
          status: null,
        },
        listPaginateData: null,
        employeeStatusList: [
          { id: 0, label: "Resigned" },
          { id: 1, label: "Active" }
        ],
      }
    },
    computed: {
      sort_alphabetical_employeeList(){
        return this.employeeList.sort((a,b)=> a.label.localeCompare(b.label))
      },
      statusDropdownList() {
        return this.employeeStatusList;
      },
    },
    created() {
      this.setup_urls();
    },
    mounted() {
      this.getListData()
      this.getActiveEmployees()
    },
    methods: {
      searchData() {
        this.getListData();
      },
      clearSearchData() {
        this.search = {
          employee_code: '',
          employee_id: null,
          joining_date: null,
          designation_id: null,
          department_id: null,
          status: null,
        }
        this.getListData();
      },
  
      // ✅ Submitted answer view
      // viewSubmittedAnswer(answerId, item) {
      //   this.$router.push(`/hr/assessment/assignment/answer/${answerId}`);
      // },

      viewSubmittedAnswer(answerId, item) {
        const fullName = `${item.first_name || ""} ${item.last_name || ""}`.trim();
        this.$router.push({
          path: `/hr/assessment/assignment/answer/${answerId}`,
          query: {
            employeeName: fullName,
          },
        });
      },
      
  
      // ✅ helpers
      getInitials(name){
        if(!name) return 'IN';
        const parts = String(name).trim().split(/\s+/).slice(0,2);
        return parts.map(p => (p[0] || '').toUpperCase()).join('') || 'IN';
      },
      getEmailInitials(email){
        if(!email) return 'EX';
        const x = String(email).trim();
        return x.slice(0,2).toUpperCase();
      },
  
      getListData: async function () {
        let ref = this;
        let jq = ref.jq();
  
        try {
          ref.wait_me('.wait-me')
          const params = Object.assign(this.search, {
            page: this.pagination.currentPage,
            per_page: this.pagination.perPage
          })
  
          let res = await jq.get(ref.apiUrl('api/v1/client/ajax/current_employee_list_with_pagination'), params);
  
          this.totalRowCount = res.data.totalRow
          this.listData = res.data.employees.data
  
          // backend must send:
          // item.has_assignment (bool)
          // item.assigned_internal[] { avatar_url, name, submitted, answer_id }
          // item.assigned_external[] { email, submitted, answer_id }
  
          this.employeeDesignationList = res.data.designation_wise_data
          this.paginationData(res.data.employees)
          this.listPaginateData = res.data.employees;
  
        } catch (error) {
          this.alert(ref.err_msg(error), 'error')
        }
        finally {
          ref.wait_me('.wait-me', 'hide')
        }
      },
  
      getActiveEmployees: async function () {
        let ref = this;
        let jq = ref.jq();
  
        try {
          let res = await jq.get(ref.apiUrl('api/v1/client/ajax/active_employee_list'));
          if (res.data.employees.length) {
            this.employeeList = res.data.employees.map(item => ({
              id: item.id,
              label: `${item.first_name} ${item.last_name}`,
            }))
          }
        } catch (error) {
          this.alert(ref.err_msg(error), 'error')
        }
      },
  
      // assignFormData(item) {
      //   this.$router.push(`/hr/assessment/employee-assign-form/${this.hash_id(item.id)}`);
      // },

      assignFormData(item) {
        const fullName = `${item.first_name || ""} ${item.last_name || ""}`.trim();

        this.$router.push({
          path: `/hr/assessment/employee-assign-form/${this.hash_id(item.id)}`,
          query: {
            employeeName: fullName,
          },
        });
      },
  
      viewAssignment(item) {
        this.$router.push(`/hr/assessment/assign-form-view/${this.hash_id(item.id)}`);
      },
  
      getBadgeClassByIndex(index) {
        switch(index) {
          case 0: return 'badge-info';
          case 1: return 'badge-primary';
          case 2: return 'badge-warning';
          case 3: return 'badge-danger';
          case 4: return 'badge-success';
          case 5: return 'badge-light';
          case 6: return 'badge-dark';
          case 7: return 'badge-info';
          case 8: return 'badge-primary';
          case 9: return 'badge-warning';
          case 10: return 'badge-danger';
          case 11: return 'badge-success';
          default: return 'badge-secondary';
        }
      },
    }
  }
  </script>
  
  <style>
  .emp-detail-link{
    font-size: 12px;
  }
  .emp-detail-link:hover{
    color: blueviolet;
  }
  ::placeholder, .box-shadow-unset , .vue-treeselect__placeholder{
    color: #2E4365!important;
  }
  table{
    background: #ffffff;
    border-radius: 10px;
  }
  
  /* ✅ Assignee UI */
  .assignee-stack{
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .assignee-chip{
    display: flex;
    align-items: center;
    gap: 6px;
    background: #fff;
    border: 1px solid #e5e7eb;
    padding: 4px 6px;
    border-radius: 999px;
  }
  .assignee-avatar{
    width: 28px;
    height: 28px;
    border-radius: 999px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #e0f2fe;
    border: 1px solid #bae6fd;
    font-size: 11px;
    font-weight: 700;
    color: #075985;
  }
  .assignee-avatar.external{
    background: #fef3c7;
    border: 1px solid #fde68a;
    color: #92400e;
  }
  .assignee-avatar img{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .assignee-view-btn{
    padding: 2px 8px !important;
    font-size: 11px !important;
    line-height: 1.1 !important;
    border-radius: 999px !important;
  }
  .btn-xs{
    padding: 2px 8px !important;
    font-size: 11px !important;
  }
  </style>
  