<template>
  <section class="">
    <main-layout>
      <div class="row">
        <div class="col-md-12 breadcrumb-wrapper mb-3">
          <span class="text-secondary text-bold-600 pl-3"
            >Settings<i class="bx bxs-right-arrow-alt"></i
          ></span>
          <span class="text-secondary text-bold-600"
            >Account<i class="bx bxs-right-arrow-alt"></i
          ></span>
          <span class="text-dark">Account Head</span>
        </div>
        <div class="card mb-3" style="background: #efefef">
          <div class="card-body">
            <div class="form-row mt-1">
              <div class="col-md-3 col-sm-6">
                <treeselect
                  v-model="search.type"
                  :options="accountHeadType"
                  placeholder="Select Type"
                  autocomplete="off"
                  @input="getCompanyHead"
                />
              </div>
  
              <div class="col-md-3 col-sm-6"></div>
  
              
            </div>
          </div>
        </div>
  
        <div class="card" style="background: #efefef; padding: 20px">
          <div class="row">
            <div class="col-md-6">
              <h5 class="card-header text-gradient text-bold-800" style="margin-left: -18px;">
                Account Head
              </h5>
            </div>
            <div class="col-md-6 col-sm-6 text-right mt-2">
                <button
                  class="btn btn-label-secondary btn-sm"
                  @click="addBankModal()"
                >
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
                  <th>Name</th>
                  <th>Description</th>
                  <th>Type</th>
                  <th class="text-center">Opening Balance</th>
                  <th class="text-center">Actions</th>
                </tr>
              </thead>
              <tbody
                class="table-border-bottom-0"
                v-if="listData && listData.length > 0"
              >
                <tr v-for="(item, index) in listData" :key="index">
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.ac_head_title }}</td>
                  <td>{{ item.ac_head_desc }}</td>
                  <td>
                    <span
                      v-if="item.category"
                      v-html="item.category.name"
                    ></span>
                   
                  </td>
                  <td class="text-center" v-html="item.opening_balance"></td>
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
          <div class="col-sm-12 mb-3 mt-2" v-if="paginateData">
            <div
              class="dataTables_info ml-1"
              style="margin-top: 7px; position: absolute"
            >
              Showing 1 to 7 of {{ paginateData.total }} entries
            </div>
            <b-pagination
              class="mr-1"
              style="float: right"
              size="sm"
              v-model="paginateData.current_page"
              pills
              :per-page="paginateData.per_page"
              :total-rows="paginateData.total"
              @input="searchData"
            >
            </b-pagination>
          </div>
        </div>
      </div>


      <b-modal ref="ref_add_bank" size="lg" :title="editDataItem == null ? 'Add Account Head': 'Edit Account Head' " hide-footer>
        <create-company-head
          :categoryData="categoryData"
          @getBankInfos="getBankInfo()"
          :editDataItem="editDataItem"
        />
      </b-modal>
    </main-layout>
  </section>
</template>
<script>
import MainLayout from "../../../Partials/MainLayout.vue";
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import Swal from "sweetalert2";
import { BFormCheckbox } from "bootstrap-vue";
import CompanyHead from "./CompanyHead.vue";
import CreateCompanyHead from "./CreateCompanyHead.vue";

export default {
  name: "ServiceList",
  metaInfo: {
    titleTemplate: "%s | Services",
  },
  components: {
    MainLayout,
    Treeselect,
    BFormCheckbox,
    CompanyHead,
    CreateCompanyHead,
  },
  data() {
    return {
      categoryData: [],
      listData: null,
      paginateData: null,
      editDataItem: null,
      showFilter: true,
      totalRowCount: "",
      service: {
        id: "",
        name: "",
        type: null,
      },
      search: {
        name: "",
        active: null,
        type: null,
      },
    };
  },
  computed: {
    accountHeadType: function () {
      if (this.categoryData && this.categoryData.length) {
        return this.categoryData.map((item) => {
          return {
            id: item.id,
            label: item.name,
          };
        });
      } else {
        return [];
      }
    },
  },
  methods: {
    getBankInfo(){
       this.getListData();
        this.$refs.ref_add_bank.hide();
    },
    addBankModal() {
      this.editDataItem = null;
      this.$refs.ref_add_bank.show();
    },
    searchData() {
      this.getListData();
    },
    clearSearchData() {
      this.search = {
        name: "",
        active: null,
        type: null,
      };
      this.getListData();
    },
    resetData() {
      this.service = {
        id: "",
        name: "",
        active: null,
        type: null,
      };
    },
    addServiceAddOrUpdateModal() {
      this.resetData();
      // this.$refs.serviceAddOrUpdateModal
    },
    hideAddOrUpdateModal() {
      this.resetData();
      // this.$refs.serviceAddOrUpdateModal.hide()
    },
    editData(item) {
       this.$refs.ref_add_bank.show();
       this.editDataItem = item;
    },

    getCategoryData: async function () {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/get_account_head_category_data");
      let jq = ref.jq();

      try {
        ref.wait_me(".wait_me_list_data");

        let res = await jq.get(url);
        console.log("category", res.data.data);

        this.categoryData = res.data.data;
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },

     getCompanyHead() {
      // Make your GET request here
      const selectedType = this.search.type;
      if (selectedType) {
        this.getListData();
      }
    },

    getListData: async function () {
      let ref = this;
      let url = ref.apiUrl(
        "api/v1/client/ajax/get_account_category_list"
      );
      let jq = ref.jq();

      try {
        ref.wait_me(".wait_me_list_data");
        let params = null;
        if(this.paginateData){
    params = Object.assign(this.search, {
              page: this.paginateData.current_page,
              per_page: this.paginateData.per_page,
        });
        }else{
        params = Object.assign(this.search);
        }
       
        let res = await jq.get(url, params);
        this.listData = res.data.data.data;
        this.paginateData = res.data.data;

       
      } catch (error) {
        this.alert(ref.err_msg(error), "error");
      } finally {
        ref.wait_me(".wait_me_list_data", "hide");
      }
    },

    storeData: async function () {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/store_service_data"),
          this.service
        );
        // this.$refs.serviceAddOrUpdateModal.hide()
        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });

        this.getListData();
        this.hideAddOrUpdateModal();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    updatedData: async function () {
      let ref = this;
      let jq = ref.jq();

      try {
        let res = await jq.post(
          ref.apiUrl("api/v1/client/ajax/update_service_data"),
          this.service
        );
        this.$refs.serviceAddOrUpdateModal.hide();
        Swal.fire({
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getListData();
        this.hideAddOrUpdateModal();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    deleteData: async function (item) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-success",
          cancelButton: "btn btn-danger",
        },
        buttonsStyling: false,
      });

      swalWithBootstrapButtons
        .fire({
          title: "Are you sure to delete?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes",
          cancelButtonText: "No",
          reverseButtons: true,
          customClass: {
            confirmButton: "btn btn-success ml-3",
            cancelButton: "btn btn-danger",
          },
        })
        .then((result) => {
          if (result.isConfirmed) {
            this.deleteDataConfirmed(item);
          }
        });
    },
    deleteDataConfirmed: async function (item) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/delete_account_category");
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        Swal.fire({
          // position: 'top-end',
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getListData();
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
    },
    statusChange: async function (item) {
      let ref = this;
      let url = ref.apiUrl("api/v1/client/ajax/account_category_status_change");
      let jq = ref.jq();

      try {
        let res = await jq.post(url, { id: item.id });
        Swal.fire({
          // position: 'top-end',
          icon: "success",
          title: res.msg,
          showConfirmButton: false,
          timer: 1500,
        });
        this.getCommonDropdownList();
        this.getListData();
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
    this.getCategoryData();
  },
};
</script>
<style scoped></style>
