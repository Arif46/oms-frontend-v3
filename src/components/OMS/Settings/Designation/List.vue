<template>
  <section class="">
    <main-layout>
      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600 pl-2">Settings<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">Designations</span>
        </div>
        
            <div class="card mb-3" style="background:#EFEFEF">
              <div class="card-body">
                <div class="form-row mt-1">
                  <div class="col-md-4 col-sm-6">
                    <input type="text" v-model="search.designation_name" class="form-control" id="name"
                      placeholder="Enter designation name">
                  </div>
                  <div class="col-md-3 col-sm-6">
                    <treeselect v-model="search.department_id" :options="departmentDropdownList" id="department_id"
                      placeholder="Select Department" autocomplete="off" />
                  </div>
                  <div class="col-md-3 col-sm-6">
                    <treeselect v-model="search.active" :options="activeStatusList" id="active"
                      placeholder="Select Active Status" autocomplete="off" />
                  </div>
                  <div class="col-md-2 col-sm-6">
                    <div class="form-row">
                      <div class="col-md-6">
                        <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" @click="searchData()"><i class="fa fa-search"></i>
                          Search</button>
                      </div>
                      <div class="col-md-6">
                          <button class="btn btn-label-warning btn-block btn-sm btn-sm-custom" @click="clearSearchData()">Clear</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
      
            <div class="card" style="background:#EFEFEF;padding:20px">
              <div class="row">
                <div class="col-md-6">
                  <h5 class="card-header text-gradient text-bold-800" style="margin-left: -18px;">Designation List</h5>
                  <!-- <span class="badge rounded-pill bg-label-primary ml-4 mt-2 mb-2 hand">Total - </span> -->
                </div>
                <div class="col-md-6 text-right">
                  <button class="btn btn-label-secondary btn-sm btn-sm-custom" @click="addDesignationAddOrUpdateModal()" v-b-toggle.sidebar-backdrop>
                    <i class="fa fa-plus"></i>
                    Add New
                  </button>
                </div>
              </div>
              <div class="text-nowrap wait_me_list_data">
                <table class="table">
                  <thead class="table-light">
                    <tr>
                      <th>SL.</th>
                      <th>Designation</th>
                      <th>Department</th>
                      <th>Level</th>
                      <th class="text-center">Active</th>
                      <th class="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="table-border-bottom-0" v-if="listData && listData.length > 0">
                    <tr v-for="(item, index) in listData" :key="index">
                      <td>{{ index + 1 }}</td>
                      <td>{{ item.name }}</td>
                      <td>
                        <span v-if="item.department" v-html="item.department.name"
                          class="badge rounded-pill bg-label-secondary"></span>
                      </td>
                      <td>
                        <span class="badge badge-center rounded-pill bg-success" v-if="item.level === 1"
                          v-html="item.level"></span>
                        <span class="badge badge-center rounded-pill bg-secondary" v-else v-html="item.level"></span>
                        <button class="btn btn-xs btn-success ml-2" @click="designationLevelUp(item)"
                          v-tooltip="'Click to Level Up'" v-if="item.level !== 1"><i class="fa fa-level-up"></i></button>
                        <button class="btn btn-xs btn-label-secondary ml-2" @click="designationLevelDown(item)"
                          v-tooltip="'Click to Level Down'" v-if="listData.length !== index+1"><i
                            class="fa fa-level-down"></i></button>
                      </td>
                      <td class="text-center">
                        <b-form-checkbox v-model="item.active_status" v-on:change="designtaionActiveStatusChange(item)"
                          :id="'switch-'+item.id" class="custom-control-success" name="check-button" switch />
                      </td>
                      <td class="text-center">
                          <div class="icon-hover" @click="editData(item)" v-b-toggle.sidebar-backdrop>
                              <i class="fa fa-edit text-info"></i>
                          </div>
                          <div class="icon-hover" @click="deleteData(item)">
                              <i class="fa fa-trash-o text-danger"></i>
                          </div>
                      </td>
                    </tr>
                  </tbody>
                  <tbody v-else class="table-border-bottom-0">
                    <tr>
                      <th colspan="6" class="text-center">
                        <span v-if="listData === null">Processing...</span>
                        <span v-else class="text-danger">
                          <i class="fa fa-exclamation-triangle"></i>
                          Found no data.
                        </span>
                      </th>
                    </tr>
                  </tbody>
                </table>
      
      
              </div>
              <div class="col-sm-12 mb-3 mt-2">
                  <div class="dataTables_info ml-1" style="margin-top: 7px;position: absolute;">Showing 1 to 7 of {{ totalRowCount }} entries</div>
                  <b-pagination class="mr-1" style="float:right;" size="sm" v-model="pagination.currentPage" pills
                    :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
                  </b-pagination>
              </div>
            </div>
      </div>

      
      <!-- <b-modal ref="designationAddOrUpdateModal" centered hide-footer> -->
      <sidebar-modal ref="designationAddOrUpdateModal" :title="designation.id ? 'Update Designation' : 'Add New Designation'" :width="'500px'">
        <!-- <template #modal-title>
          <span class="text-primary">{{ designation.id ? 'Update' : 'Add New' }} Designation</span>
        </template> -->
        <div class="p-3 wait_me border-top">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label class="form-label" for="name">Designation Name <span class="text-danger">*</span></label>
                <input type="text" v-model="designation.name" placeholder="Enter Designation Name" id="name"
                  class="form-control" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label class="form-label" for="level">Designation Level <span class="text-danger">*</span></label>
                <input type="text" v-model="designation.level" placeholder="Enter Designation Level" id="level"
                  class="form-control" />
              </div>
            </div>
            <div class="col-md-12">
              <div class="form-group">
                <label class="form-label">Department</label>
                <treeselect v-model="designation.department_id" :options="departmentDropdownList"
                  placeholder="Select Department" />
              </div>
            </div>
          </div>
          <div class="row mt-1">
            <div class="col text-right">
              <!-- <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                v-on:click="$refs.designationAddOrUpdateModal.hide()">Cancel</button> -->
              <button type="button" class="btn btn-primary btn-sm btn-sm-custom waves-effect waves-float waves-light"
                v-if="designation.id" v-on:click="updatedData()">Update</button>
              <button type="button" class="btn btn-primary btn-sm btn-sm-custom waves-effect waves-float waves-light" v-else
                v-on:click="storeData()">Save</button>
            </div>
          </div>
        </div>
      </sidebar-modal>

    </main-layout>
  </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Treeselect from '@riophae/vue-treeselect'
// import the styles
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import Swal from 'sweetalert2'
import { BFormCheckbox } from 'bootstrap-vue'
import SidebarModal from '../../SidebarModal.vue';

export default {
  name: 'DesignationList',
  metaInfo: {
    titleTemplate: '%s | Designations'
  },
  components: {
    MainLayout,
    Treeselect,
    BFormCheckbox,
    SidebarModal
  },
  data() {
    return {
      listData: null,
      showFilter: true,
      flag: {
        show_new_role_form: false
      },
      totalRowCount: '',
      designation: {
        id: '',
        name: '',
        level: null,
        department_id: null,
      },
      search: {
        designation_name: '',
        active: null,
        department_id: null,
      }
    }
  },
  computed: {
  },
  methods: {
    searchData() {
      this.getListData();
    },
    clearSearchData() {
      this.search = {
        name: '',
        active: null,
        department_id: null,
      }
      this.getListData();
    },
    resetDeparment() {
      this.designation = {
        id: '',
        designation_name: '',
        level: null,
        department_id: null,
      }
    },
    addDesignationAddOrUpdateModal() {
      this.resetDeparment()
      // this.$refs.designationAddOrUpdateModal.showSidebar()
    },
    hideAddOrUpdateModal() {
      this.resetDeparment()
      this.$refs.designationAddOrUpdateModal.hideSidebar()
    },
    editData(item) {
      this.addDesignationAddOrUpdateModal()
      this.designation = JSON.parse(JSON.stringify(item))
    },
    getListData: async function () {

      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_designation_list_with_pagination");
      let jq = ref.jq();

      try {

        ref.wait_me('.wait_me_list_data')
        const params = Object.assign(this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage })
        let res = await jq.get(url, params);
        this.totalRowCount = res.data.totalRowCount

        if (res.data.data.data.length) {
          this.listData = res.data.data.data.map(item => {
            item.active_status = item.active ? true : false
            return Object.assign(item)
          })
        } else {
          this.listData = []
        }
        this.paginationData(res.data.data)

      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      }
      finally {
        ref.wait_me('.wait_me_list_data', 'hide')
      }

    },
    getCommonDropdownList: async function () {

      let ref = this;
      let url = `${this.base_url}/api/v1/get_common_dropdown_list`;
      let jq = ref.jq();

      try {
        let res = await jq.get(url);
        this.$store.commit('setDropdowns', res.data);
      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      }
    },
    storeData: async function () {

      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_designation_data'), this.designation);
        this.$refs.designationAddOrUpdateModal.hideSidebar()
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })

        this.getCommonDropdownList()

        this.getListData()
        this.hideAddOrUpdateModal()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    updatedData: async function () {

      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_designation_data'), this.designation);
        this.$refs.designationAddOrUpdateModal.hideSidebar()
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getCommonDropdownList()
        this.getListData()
        this.hideAddOrUpdateModal()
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
      let url = ref.apiUrl('api/v1/client/ajax/delete_designation_data');
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        Swal.fire({
          // position: 'top-end',
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getCommonDropdownList()
        this.getListData()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    designtaionActiveStatusChange: async function (item) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/designation_active_status_change');
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        Swal.fire({
          // position: 'top-end',
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getCommonDropdownList()
        this.getListData()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    designationLevelUp: async function (item) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/designation_level_up');
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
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
    designationLevelDown: async function (item) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/designation_level_down');
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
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

</style>
