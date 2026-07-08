<template>
  <section class="">
    <main-layout>
      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600 pl-2">Settings<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">Departments</span>
        </div>
        <div class="card" style="background:#EFEFEF;padding:15px">
          <div class="row">
            <div class="col-md-9">
              <h5 class="card-header text-gradient text-bold-800" style="margin-left: -18px;">{{ listTreeViewMode ? `Department Tree` : `Department List` }}</h5>
            </div>
            <div class="col-md-3 text-right" >
              <template v-if="!listTreeViewMode" >
                <button class="btn btn-primary btn-sm btn-sm-custom mr-3" @click="listTreeViewMode = !listTreeViewMode">
                    <i class="fa fa-tree"></i>
                    Tree Mode
                </button>
              </template>
              <template v-else >
                <button class="btn btn-label-secondary btn-sm btn-sm-custom mr-3" @click="listTreeViewMode = !listTreeViewMode">
                    <i class="fa fa-pencil"></i>
                    Edit Mode
                </button>
              </template>
              <button class="btn btn-label-secondary btn-sm btn-sm-custom" @click="AddDeparmentAddOrUpdateModal()" v-b-toggle.sidebar-backdrop>
                <i class="fa fa-plus"></i>
                Add New
              </button>
            </div>
          </div>
          <div class="row wait_me_list_data" v-if="listTreeViewMode">
            <div class="col-md-12 text-center">
              <department-tree-view :treeViewData="treeViewData" :landscape="landscape"/>
            </div>
          </div>
          <div v-else class="text-nowrap wait_me_list_data">
            <table class="table">
              <thead class="table-light">
                <tr>
                  <th>SL.</th>
                  <th>Name</th>
                  <th>Parent</th>
                  <th class="text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="table-border-bottom-0" v-if="listData && listData.length > 0">
                <tr v-for="(item, index) in listData" :key="index">
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.name }}</td>
                  <td>
                    <span v-if="item.parent" v-html="item.parent.name"></span>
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
      </div>



      <!-- <b-modal ref="deparmentAddOrUpdateModal" centered hide-footer> -->
        <sidebar-modal ref="sidebarModal" :title="department.id ? 'Update Department' : 'Add New Department'" :width="'500px'">

        <div class="p-3 sidebar-wait-me border-top">
          <!-- <template #modal-title>
            <span class="text-primary">{{ department.id ? 'Update' : 'Add New' }} Department</span>
          </template> -->

          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label class="form-label">Department Name <span class="text-danger">*</span></label>
                <input type="text" v-model="department.name" placeholder="Enter Department Name" id="salary"
                  class="form-control" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label class="form-label">Department Parent</label>
                <treeselect v-model="department.parent_id" :options="departmentDropdownList"
                  placeholder="Select Department Parent" />
              </div>
            </div>
          </div>
          <div class="row mt-1">
            <div class="col text-right">
              <!-- <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                v-on:click="$refs.deparmentAddOrUpdateModal.hide()">Cancel</button> -->
              <button type="button" class="btn btn-primary btn-sm btn-sm-custom waves-effect waves-float waves-light"
                v-if="department.id" v-on:click="updatedData()">Update</button>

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
import DepartmentTreeView from './DepartmentTreeView.vue';
import SidebarModal from '../../SidebarModal.vue';

export default {
  name: 'DepartmentList',
  metaInfo: {
    titleTemplate: '%s | Departments'
  },
  components: {
    MainLayout,
    Treeselect,
    DepartmentTreeView,
    SidebarModal
  },
  data() {
    return {
      landscape: false,
      listTreeViewMode: true,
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
      department: {
        id: '',
        name: '',
        parent_id: null
      },
    }
  },
  computed: {
    // departmentDropdownList: function () {
    //   let dropdowList = []
    //   if (this.listData && this.listData.length) {
    //     this.listData.forEach(item => {
    //       if (!item.parent_id) {
    //         console.log('item', item)
    //         dropdowList.push({
    //           id: item.id,
    //           label: item.name,
    //         })
    //       }
    //     })
    //   }
    //   return dropdowList
    // },
    treeViewData: function () {
      
      const treeListData = {
        name: 'Department',
        image_url: "https://static.refined-x.com/static/avatar.jpg",
        class: ["rootNode"],
        children:  this.createTreeListData(this.listData)
      }
      console.log('treeListData', treeListData)
      return treeListData
    },
  },
  methods: {
    searchData() {
      this.getListData();
    },
    createTreeListData: function (deparments, parentId = null) {
      
      const departmentTreeList = []

      let mydepartmentList
      if (deparments && deparments.length) {

        if (parentId === null) {
          mydepartmentList = deparments.filter(item => item.parent_id === null)
        } else {
          mydepartmentList = deparments.filter(item => item.parent_id === parentId)
        }

        mydepartmentList.map(item => {
          const departmentObj = {
            id: item.id,
            name: item.name,
            image_url: "https://static.refined-x.com/static/avatar.jpg",
            parent_id: item.parent_id,
          }

          const childred = this.createTreeListData(deparments, item.id)
          if (childred.length > 0) {
            departmentObj.children = childred
          }

          departmentTreeList.push(departmentObj)
        })

      }

      return departmentTreeList

    },
    resetDeparment() {
      this.department = {
        id: '',
        name: '',
        parent_id: null
      }
    },
    AddDeparmentAddOrUpdateModal() {
      this.resetDeparment()
      //this.$refs.deparmentAddOrUpdateModal
    },
    hideDeparmentAddOrUpdateModal() {
      this.resetDeparment()
      // this.$refs.deparmentAddOrUpdateModal.hide()
    },
    editData(item) {
      this.AddDeparmentAddOrUpdateModal()
      this.department = JSON.parse(JSON.stringify(item))
    },
    goToApplicantList(item) {
      let routeData = this.$router.resolve({ name: 'JobApplicants', params: { job_id: this.hash_id(item.id) } });
      window.open(routeData.href, '_blank');
    },
    getListData: async function () {

      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_department_list");
      let jq = ref.jq();

      try {

        ref.wait_me('.wait_me_list_data')
        let res = await jq.get(url);
        this.listData = res.data.department;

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
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_department_data'), this.department);
        //this.$refs.deparmentAddOrUpdateModal.hide()

        ref.$refs.sidebarModal.hideSidebar();

        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getCommonDropdownList()
        this.getListData()
        this.hideDeparmentAddOrUpdateModal()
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
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_department_data'), this.department);
        // this.$refs.deparmentAddOrUpdateModal.hide()
        Swal.fire({
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.getCommonDropdownList()
        this.getListData()
        this.hideDeparmentAddOrUpdateModal()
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
      let url = ref.apiUrl('api/v1/client/ajax/delete_department_data');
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
    edit_recruitment: async function (item) {
      this.$router.push('/hr/recruitments/add-or-update-job/' + this.hash_id(item.id));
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
