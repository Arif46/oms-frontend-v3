<template>
  <section class="">
    <main-layout>
      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600">Settings<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">Payroll Head</span>
        </div>
      </div>

      <div class="card mb-3">
        <div class="card-body">
          <div class="form-row mt-1">
            <div class="col-md-6">
            </div>
            <div class="col-md-4 col-sm-6">
              <input type="text" v-model="search.name" class="form-control" id="name"
                placeholder="Enter name">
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

      <div class="card">
        <div class="row">
          <div class="col-md-6">
            <h5 class="card-header text-gradient text-bold-800 pb-0 mt-2">Payroll Head List</h5>
          </div>
        </div>
        <div class="text-nowrap wait_me_list_data">
          <table class="table">
            <thead class="table-light">
              <tr>
                <th>SL.</th>
                <th>Name</th>
                <th class="text-center">Active</th>
              </tr>
            </thead>
            <tbody class="table-border-bottom-0" v-if="listData && listData.length > 0">
              <tr v-for="(item, index) in listData" :key="index">
                <td>{{ index + 1 }}</td>
                <td>{{ item.name }}</td>
                    <td class="text-center">
                  <b-form-checkbox v-model="item.active_status" v-on:change="payrollHeadActiveStatusChange(item)"
                    :id="'switch-'+item.id" class="custom-control-success" name="check-button" switch />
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
        <div class="col-sm-12">
            <div class="dataTables_info ml-1" style="margin-top: 7px;position: absolute;">Showing 1 to 7 of {{ totalRowCount }} entries</div>
            <b-pagination class="mr-1" style="float:right;" size="sm" v-model="pagination.currentPage" pills
              :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
            </b-pagination>
        </div>
      </div>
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
  name: 'GradeAndStructure',
  metaInfo: {
    titleTemplate: '%s | GradeAndStructure'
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
      grade_and_structure: {
        id: '',
        name: '',
      },
      search: {
        name: '',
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
        name: ''
      }
      this.getListData();
    },
     resetDeparment() {
      this.grade_and_structure = {
        id: '',
        name: ''
      }
    },
    addDesignationAddOrUpdateModal() {
      this.resetDeparment()
    },
    hideAddOrUpdateModal() {
      this.resetDeparment()
      this.$refs.designationAddOrUpdateModal.hideSidebar()
    },
    editData(item) {
      this.addGradeAndStructureAddOrUpdateModal()
      this.grade_and_structure = JSON.parse(JSON.stringify(item))
    },
    getListData: async function () {

      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_grade_and_structure_list_with_pagination");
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
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_grade_and_structure_data'), this.grade_and_structure);
        this.$refs.gradeAndStructureAddOrUpdateModal.hideSidebar()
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
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_grade_and_structure_data'), this.grade_and_structure);
        this.$refs.gradeAndStructureAddOrUpdateModal.hideSidebar()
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
      let url = ref.apiUrl('api/v1/client/ajax/delete_grade_and_structure_data');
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
