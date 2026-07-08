<template>
  <section class="">
    <main-layout>

      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600 pl-2">Settings<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-secondary text-bold-600">Company<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">Products/Services</span>
        </div>
        <div class="card mb-3" style="background:#EFEFEF">
          <div class="card-body">
            <div class="form-row">
              <div class="col-md-4 col-sm-6">
                <input type="text" v-model="search.name" class="form-control" id="name"
                  placeholder="Enter service name">
              </div>
              <div class="col-md-3 col-sm-6">
                <treeselect v-model="search.type" :options="serviceTypes" placeholder="Select Type" autocomplete="off" />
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
  
        <div class="card" style="background:#EFEFEF;padding:10px">
          <div class="card-body p-0">
              <div class="form-row">
                  <div class="col-md-9">
                      <h5 class="card-header text-gradient text-bold-800" style="margin-left: -8px;">Product/Services List</h5>
                  </div>
                  <div class="col-md-3 text-right">
                      <button class="btn btn-label-secondary btn-sm btn-sm-custom" style="margin-right: 13px;" @click="addServiceAddOrUpdateModal()" v-b-toggle.sidebar-backdrop>
                        <i class="fa fa-plus"></i>
                        Add New
                      </button>
                  </div>
              </div>
          </div>
          <div class="col-sm-12">
            <div class="text-nowrap wait_me_list_data">
              <table class="table">
                <thead class="table-light">
                  <tr>
                    <th>SL.</th>
                    <th>Name</th>
                    <th>Type</th>
                    <th class="text-center">Active</th>
                    <th class="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody class="table-border-bottom-0" v-if="listData && listData.length > 0">
                  <tr v-for="(item, index) in listData" :key="index">
                    <td>{{ index + 1 }}</td>
                    <td>{{ item.name }}</td>
                    <td>
                      <span v-if="item.type === 1" v-html="item.type_name" class="badge rounded-pill bg-label-primary"></span>
                      <span v-else v-html="item.type_name" class="badge rounded-pill bg-label-success"></span>
                    </td>
                    <td class="text-center">
                      <b-form-checkbox v-model="item.active_status" v-on:change="statusChange(item)"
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
          </div>
          <div class="col-sm-12 mb-3 mt-2">
            <div class="dataTables_info ml-1" style="margin-top: 7px;position: absolute;">Showing 1 to 7 of {{ totalRowCount }} entries</div>
            <b-pagination class="mr-1" style="float:right;" size="sm" v-model="pagination.currentPage" pills
              :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
            </b-pagination>
        </div>
        </div>
      </div>



      
      <sidebar-modal ref="serviceAddOrUpdateModal" :title="service.id ? 'Update Service' : 'Add New Service'" :width="'500px'">
        <!-- <template #modal-title>
          <span class="text-primary">{{ service.id ? 'Update' : 'Add New' }} Product/Service</span>
        </template> -->
        <div class="p-3 wait_me border-top">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label class="form-label" for="name">Name <span class="text-danger">*</span></label>
                <input type="text" v-model="service.name" placeholder="Enter Service Name" id="name"
                  class="form-control" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label class="form-label">Type <span class="text-danger">*</span></label>
                <treeselect v-model="service.type" :options="serviceTypes"
                  placeholder="Select Type" />
              </div>
            </div>
          </div>
          <div class="row mt-1">
            <div class="col text-right">
              <!-- <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                v-on:click="$refs.serviceAddOrUpdateModal.hide()">Cancel</button> -->
              <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light"
                v-if="service.id" v-on:click="updatedData()">Update</button>
              <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-else
                v-on:click="storeData()">Save</button>
            </div>
          </div>
        </div>
      </sidebar-modal>
      
    </main-layout>
  </section>
</template>
<script>
import MainLayout from '../../../Partials/MainLayout.vue';
import Treeselect from '@riophae/vue-treeselect'
// import the styles
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import Swal from 'sweetalert2'
import { BFormCheckbox } from 'bootstrap-vue'
import SidebarModal from '../../../SidebarModal.vue';

export default {
  name: 'ServiceList',
  metaInfo: {
    titleTemplate: '%s | Services'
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
      totalRowCount: '',
      service: {
        id: '',
        name: '',
        type: null,
      },
      search: {
        name: '',
        active: null,
        type: null,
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
        type: null,
      }
      this.getListData();
    },
    resetData() {
      this.service = {
        id: '',
        name: '',
        active: null,
        type: null,
      }
    },
    addServiceAddOrUpdateModal() {
      this.resetData()
      // this.$refs.serviceAddOrUpdateModal
    },
    hideAddOrUpdateModal() {
      this.resetData()
      // this.$refs.serviceAddOrUpdateModal.hide()
    },
    editData(item) {
      this.addServiceAddOrUpdateModal()
      this.service = JSON.parse(JSON.stringify(item))
    },
    getListData: async function () {

      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_service_list_with_pagination");
      let jq = ref.jq();

      try {

        ref.wait_me('.wait_me_list_data')
        const params = Object.assign(this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage })
        let res = await jq.get(url, params);
        this.totalRowCount = res.data.totalRowCount

        if (res.data.data.data.length) {
          this.listData = res.data.data.data.map(item => {
            const typeObj = this.serviceTypes.find(data => data.id === item.type)
            item.type_name = typeObj ? typeObj.label : ''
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
    storeData: async function () {

      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_service_data'), this.service);
        // this.$refs.serviceAddOrUpdateModal.hide()
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })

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
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_service_data'), this.service);
        // this.$refs.serviceAddOrUpdateModal.hide()
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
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
      let url = ref.apiUrl('api/v1/client/ajax/delete_service_data');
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
    statusChange: async function (item) {
      let ref = this;
      let url = ref.apiUrl('api/v1/client/ajax/service_active_status_change');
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
