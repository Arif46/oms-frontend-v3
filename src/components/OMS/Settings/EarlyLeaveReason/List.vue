<template>
  <section class="">
    <main-layout>
      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600">Settings<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">Early Leave Reasons</span>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <div class="col-md-6">
            <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2">Early Leave Reason List</h5>
            <!-- <span class="badge rounded-pill bg-label-primary ml-4 mt-2 mb-2 hand">Total - </span> -->
          </div>
          <div class="col-md-6 card-body text-right">
            <button class="btn btn-label-secondary btn-sm btn-sm-custom" style="margin-right: 13px;" @click="openSidebarModal()" v-b-toggle.sidebar-backdrop>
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
                <th>Reason</th>
                <th>Active</th>
                <th class="text-center">Actions</th>
              </tr>
            </thead>
            <tbody class="table-border-bottom-0" v-if="listData && listData.length > 0">
              <tr v-for="(item, index) in listData" :key="index">
                <td>{{ index + 1 }}</td>
                <td>{{ item.reason }}</td>
                <td>
                  <b-form-checkbox v-model="item.active_status" v-on:change="activeStatusChange(item)"
                    :id="'switch-'+item.id" class="custom-control-success" name="check-button" switch />
                </td>
                <td class="text-center">
                  <button class="btn btn-sm btn-icon" @click="editData(item)"  v-b-toggle.sidebar-backdrop><i class="bx bx-edit"></i></button>
                  <button class="btn btn-sm btn-icon delete-record text-danger" @click="deleteData(item)"><i class="bx bx-trash"></i></button>
                  <!-- <b-dropdown size="sm" variant="link" class="text-dark" toggle-class="text-decoration-none" no-caret>
                    <template #button-content>
                      <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                    </template>
                    <b-dropdown-item href="javascript:void(0)" @click="editData(item)">
                      <i class="fa fa-pencil text-info mr-50"></i> Edit
                    </b-dropdown-item>
                    <b-dropdown-item href="javascript:void(0)" @click="deleteData(item)">
                      <i class="fa fa-trash text-danger mr-50"></i> Delete
                    </b-dropdown-item>
                  </b-dropdown> -->
                </td>
              </tr>
            </tbody>
            <tbody v-else class="table-border-bottom-0">
                <tr>
                  <th colspan="5" class="text-center">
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
      </div>


      <!-- <b-modal ref="deparmentAddOrUpdateModal" centered hide-footer> -->
      <sidebar-modal id="sidebarModal" :title="earlyLeaveReason.id ? 'Update Early Leave Reason' : 'Add New Early Leave Reason'" :width="'500px'">
        <div class="p-3 sidebar-wait-me border-top">
          <!-- <template #modal-title>
            <span class="text-primary">{{ earlyLeaveReason.id ? 'Update' : 'Add New' }} earlyLeaveReason</span>
          </template> -->

          <div class="row">
            <div class="col-md-12">
              <div class="form-group">
                <label class="form-label" for="reason">Early Leave Reason <span class="text-danger">*</span></label>
                <input type="text" v-model="earlyLeaveReason.reason" placeholder="Enter early leave reason" id="reason"
                  class="form-control" />
              </div>
            </div>
          </div>
          <div class="row mt-1">
            <div class="col text-right">
              <!-- <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                v-on:click="$refs.deparmentAddOrUpdateModal.hide()">Cancel</button> -->
              <button type="button" class="btn btn-primary btn-sm btn-sm-custom waves-effect waves-float waves-light"
                v-if="earlyLeaveReason.id" v-on:click="updatedData()">Update</button>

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
  name: 'EarlyLeaveReason',
  metaInfo: {
    titleTemplate: '%s | Early Leave Reasons'
  },
  components: {
    MainLayout,
    Treeselect,
    BFormCheckbox,
    SidebarModal
  },
  data() {
    return {
      showBackdrop: true,
      landscape: false,
      listTreeViewMode: true,
      listData: null,
      jobVacancyId: '',
      flag: {
        show_new_role_form: false
      },
      earlyLeaveReason: {
        id: '',
        reason: '',
      },
    }
  },
  computed: {
  },
  created: function () {
    this.setup_urls();
  },
  mounted: function () {
    this.getListData();
  },
  methods: {
    searchData() {
      this.getListData();
    },
    resetForm() {
      this.earlyLeaveReason = {
        id: '',
        reason: '',
      }
    },
    toggleSidebar(){
      this.showBackdrop = !this.showBackdrop
    },
    openSidebarModal() {
      this.resetForm()
      this.toggleSidebar()
      // this.$refs.sidebarModal.show()
    },
    hideSidebarAddOrUpdateModal() {
      this.resetForm()
      // this.$refs.sidebarModal.hide()
      this.$bvModal.hide('sidebarModal')
      // this.$refs['sidebarModal'].hide()
    },
    editData(item) {
      this.openSidebarModal()
      this.earlyLeaveReason = JSON.parse(JSON.stringify(item))
    },
    getListData: async function () {

      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_early_leave_reason_list");
      let jq = ref.jq();

      try {

        ref.wait_me('.wait_me_list_data')
        let res = await jq.get(url);
        if (res.data.list.length) {
          this.listData = res.data.list.map(item => {
            item.active_status = item.active ? true : false
            return Object.assign(item)
          });
        }

      } catch (error) {
        this.alert(ref.err_msg(error), 'error')
      }
      finally {
        ref.wait_me('.wait_me_list_data', 'hide')
      }

    },
    storeData: async function () {

      let ref = this;
      let jq = ref.jq();

      ref.wait_me('.sidebar-wait-me');

      try {
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_early_leave_reason_data'), this.earlyLeaveReason);

        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getListData()
        this.hideSidebarAddOrUpdateModal()
        this.getCommonDropdownList()
      }catch(err){
        ref.alert(ref.err_msg(err), "error");
      }finally{
        ref.wait_me('.sidebar-wait-me', 'hide');
      }
    },
    updatedData: async function () {

      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_early_leave_reason_data'), this.earlyLeaveReason);
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getListData()
        this.hideSidebarAddOrUpdateModal()
        this.getCommonDropdownList()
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
      let url = ref.apiUrl('api/v1/client/ajax/delete_early_leave_reason_data');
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
        this.getCommonDropdownList()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    activeStatusChange: async function (item) {
      let ref = this;
      let jq = ref.jq();

      try {
        const params = { id: item.id }
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/early_leave_reason_active_status_change'), params);
        Swal.fire({
          // position: 'top-end',
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getListData()
        this.getCommonDropdownList()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
  },
}
</script>
<style scoped>

</style>
