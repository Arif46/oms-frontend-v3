<template>
  <section>
    <main-layout>
      <div class="breadcrumb-wrapper mb-2">
        <span class="text-secondary text-bold-600 pl-2">Settings<i class='bx bxs-right-arrow-alt'></i></span>
        <span class="text-dark">Survey List</span>
      </div>

      <div class="card mb-3 box-shadow-unset" style="background:#EFEFEF">
        <div class="card-body" style="padding: 0.9rem;border-radius: 5px;">
          <div class="form-row mt-1">
            <div class="col-md-2 col-sm-6">
              <input type="text" v-model="searchItems.survey_name" class="form-control" placeholder="Enter First Name">
            </div>
            <div class="col-md-2 col-sm-6">
              <div class="form-row">
                <div class="col-md-6">
                  <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" @click="searchData()">
                    <i class="fa fa-search"></i> Search
                  </button>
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
        <div class="form-row">
          <div class="col-md-9">
            <h5 class="card-header text-gradient text-bold-800" style="margin-left: -18px;">Survey List</h5>
          </div>
          <div class="col-md-3 text-right">
            <button class="btn btn-label-secondary btn-sm btn-sm-custom mt-3"  @click="openAddSurveyModal()" v-b-toggle.sidebar-backdrop>
              <i class="fa fa-plus"></i>
              Add New
            </button>
          </div>
        </div>
        <div class="text-nowrap wait_me_list">
          <table class="table">
            <thead>
              <tr>
                <th>SL#</th>
                <th class="text-left">Survey Name</th>
                <th class="">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="listData === null">
                <td class="text-center text-warning" colspan="6">Loading data...</td>
              </tr>
              <tr v-else-if="listData && !listData.length">
                <td class="text-center text-danger" colspan="6">Found no data</td>
              </tr>
              <tr v-else v-for="(item, index) in listData" :key="index">
                <td>{{index+1}}</td>
                <td class="text-left">
                  <span class="text-body text-truncate fw-semibold" v-html="item.survey_name"></span>
                </td>
                <td>
                  <div class="d-inline-block text-nowrap">
                    <!-- <button v-tooltip="'View lead list for send mail'" class="btn btn-sm btn-icon icon-hover text-dark-blue" @click="viewLeadList(item)"><i class="fa fa-list-alt" aria-hidden="true"></i></button>
                    <button v-tooltip="'View Details'" class="btn btn-sm btn-icon icon-hover text-dark-blue" @click="viewDetails(item)"><i class="fa fa-eye" aria-hidden="true"></i></button>
                    <button v-tooltip="'Edit'" class="btn btn-sm btn-icon icon-hover text-primary" @click="editData(item)"  v-b-toggle.sidebar-backdrop><i class="bx bx-edit"></i></button>
                    <button v-tooltip="'Delete'" class="btn btn-sm btn-icon icon-hover text-danger" @click="deleteData(item)"><i class="bx bx-trash"></i></button> -->

                    <button @click="viewLeadList(item)" v-tooltip="'View lead list for send mail'" class="btn rounded-pill btn-icon btn-sm btn-label-blue mr-1">
                      <i class="fa fa-list-alt"></i>
                    </button>
                    <button @click="viewDetails(item)" v-tooltip="'View Details'" class="btn rounded-pill btn-icon btn-sm btn-label-blue mr-1">
                      <i class="fa fa-eye"></i>
                    </button>
                    <a @click="viewSurveyParticipants(item)" href="javascript:void(0)" v-tooltip="'Survey Participants'" class="btn rounded-pill btn-icon btn-sm btn-label-blue mr-1">
                      <i class="fa fa-user"></i>
                    </a>
                    <button @click="editData(item)" v-b-toggle.sidebar-backdrop v-tooltip="'Edit'" class="btn rounded-pill btn-icon btn-sm bg-label-primary mr-1">
                      <i class="bx bx-edit"></i>
                    </button>
                    <button @click="deleteData(item)" v-b-toggle.sidebar-backdrop v-tooltip="'Delete'" class="btn rounded-pill btn-icon btn-sm btn-label-danger">
                      <i class="bx bx-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
          <div class="col-sm-12 mb-3 mt-2">
            <div class="dataTables_info" style="margin-top: 7px; position: absolute;" v-html="pagination_str(listPagination)">
            </div>
            <b-pagination style="float:right;" size="sm" v-model="pagination.currentPage" pills
              :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
            </b-pagination>
          </div>
      </div>

      <add-survey-modal ref="AddSurveyModal" v-on:getListData="getListData" />

      <b-modal ref="surveyDetailsModal" size="lg" hide-footer>
            <template #modal-title>
                <div class="row">
                  <div class="col">
                    <span class="text-dark-blue" v-html="detailsItem.survey_name"></span>
                    <button class="btn btn-sm btn-icon" @click="editSurveyData(detailsItem)" v-b-toggle.sidebar-backdrop><i class="bx bx-edit"></i></button>
                  </div>
                </div>
            </template>


            <div class="row wait_me_details">
                <div class="col">
                  <p class="text-bold-500">Survey Details</p>
                  <div class="table-responsive text-nowrap load">
                    <table class="table">
                      <thead>
                        <tr>
                          <th class="text-white">SL#</th>
                          <th class="text-white" width="50%">Title</th>
                          <th class="text-white">Weight</th>
                          <th class="text-center text-white">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-if="detailsItem && !detailsItem.survey_details.length">
                          <td class="text-center text-danger" colspan="6">Found no data</td>
                        </tr>
                        <template v-else v-for="(item, index) in detailsItem.survey_details">
                          <tr :key="index" v-if="!detailsEditItemIndex || index.toString() != detailsEditItemIndex">
                            <td>{{index+1}}</td>
                            <td>
                              <span class="text-body text-truncate fw-semibold" v-html="item.title"></span>
                            </td>
                            <td>
                              <span class="text-body text-truncate fw-semibold" v-html="item.weight"></span>
                            </td>
                            <td class="text-center">
                              <div class="d-inline-block text-nowrap">
                                <button v-tooltip="'Edit'" class="btn btn-sm btn-icon icon-hover text-primary" @click="detailsEditData(item, index)"><i class="bx bx-edit"></i></button>
                                <button v-tooltip="'Delete'" class="btn btn-sm btn-icon icon-hover text-danger" @click="deleteSurveyDetailData(item, index)"><i class="bx bx-trash"></i></button>
                              </div>
                            </td>
                          </tr>
                          <tr :key="index+1" v-else>
                            <td>{{index+1}}</td>
                            <td>
                              <input type="text" class="form-control" v-model="detailsEditItem.title" placeholder="Enter Title" />
                            </td>
                            <td>
                              <input type="text" class="form-control" v-model="detailsEditItem.weight" placeholder="Enter Weight" />
                            </td>
                            <td class="text-center ">
                              <button v-tooltip="'Save'" class="btn btn-outline-primary btn-sm" @click="updateSurveyDetailData()"><i class="fa fa-check"></i></button>
                              <button v-tooltip="'Cancel'" class="btn btn-outline-danger btn-sm ms-2" @click="cancelDetailsEditData()"><i v-tooltip="'Delete'" class="fa fa-times"></i></button>
                            </td>
                          </tr>
                        </template>
                      </tbody>
                    </table>
                  </div>
                </div>
            </div>
            <div class="row mt-1">
                <div class="col text-right">
                    <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2" v-on:click="$refs.surveyDetailsModal.hide()">Close</button>
                </div>
            </div>
        </b-modal>

      <b-modal ref="leadListModal" size="md" centered scrollable>
          <template #modal-title>
              <div class="row">
                <div class="col">
                  <span class="text-dark-blue" v-html="'Lead List'"></span>
                </div>
              </div>
          </template>

          <div class="wait_me_leadlist">
            <!-- <div class="row">
              <div class="col">
                <div class="d-flex">
                  <div class="form-group" style="width: 350px">
                    <label class="form-label" for="lead_id">Lead Name List <span class="text-danger">*</span></label>
                    <treeselect multiple v-model="lead.lead_id" :options="leadNameList" placeholder="Select Lead Names For Send Mail"
                    id="lead_id" />
                    <div class="invalid-feedback" v-if="leadNameError">
                      {{ leadNameError }}
                    </div>
                  </div>
                  <div class="mt-2">
                    <button v-tooltip="'Send Email To Selected Leads'" class="btn btn-outline-primary btn-sm mt-3 ms-2" @click="sendEmailToLeads()"><span class="text-truncate">Send Email <i class="fa fa-envelope"></i></span></button>
                  </div>
                </div>
              </div>
            </div> -->
            <div class="row">
              <div class="col">
                <span v-if="surveyItem" class="text-body text-truncate fw-semibold" v-html="surveyItem.survey_name"></span>
              </div>
            </div>
            <div class="form-row mt-1">
              <div class="col-sm-7">
                <input type="text" v-model="leadSearch.name" class="form-control" placeholder="Enter Lead Name Or Email">
              </div>
              <div class="col-sm-5">
                <div class="form-row">
                  <div class="col-md-6">
                    <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" @click="leadSearchData()">
                      <i class="fa fa-search"></i> Search
                    </button>
                  </div>
                  <div class="col-md-6">
                    <button class="btn btn-label-warning btn-block btn-sm btn-sm-custom" @click="clearLeadSearch()">Clear</button>
                  </div>
                </div>
              </div>
            </div>
            <div class="form-row mt-2" v-if="checkedEmailCount">
              <div class="col-sm-6">
                <p v-if="checkedEmailCount" class="mb-0 mt-2 font-size-13 text-dark-blue">Checked {{ checkedEmailCount }} {{ checkedEmailCount > 1 ? 'leads' : 'lead' }}</p>
              </div>
              <div class="col-sm-6 text-right">
                <i v-tooltip="'Send Email'" @click="sendEmailToLeads()" class="fa fa-envelope-o text-primary-link hand"></i>
              </div>
            </div>
            <div v-if="mailBoxShow" class="row mt-2 wait_me_send_mail">
              <div class="col">
                <div class="row">
                  <div class="col p-4 pb-1">
                    <h3 class="text-center">Are you sure to send mail those selected leads?</h3>
                    <div class="form-group">
                      <label class="form-label" for="mail_content">Put mail content</label><span class="text-danger"> * </span>
                      <textarea type="text" class="form-control" rows="5" id="mail_content" v-model="mailContent"
                      placeholder="Enter mail content" />
                    </div>
                  </div>
                </div>
                <div class="row">
                  <div class="col text-center">
                    <b-button variant="danger mr-2" @click="mailBoxShow = false">No</b-button>
                    <b-button variant="success" @click="sendEmailToLeadsConfirmed(mailContent)">Yes</b-button>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="!mailBoxShow" class="row mt-2 wait_me_send_mail">
              <div class="col">
                <div class="table-responsive text-nowrap load wait_me_leadlist">
                  <table class="table">
                    <thead>
                      <tr>
                        <th class="text-center text-white">SL#</th>
                        <th width="70%" class="text-left text-white">Lead Name & Email</th>
                        <th class="text-right" style="padding-right: 10px;">
                          <div class="d-flex pull-right">
                            <span class="mt-1 mr-1 text-white">All</span>
                            <div>
                              <b-form-checkbox v-model="checkAllLead" class="ml-25" @change="checkAllleadItem()">
                              </b-form-checkbox>
                            </div>
                            </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-if="leadNameList && !leadNameList.length">
                        <td class="text-center text-danger" colspan="6">Found no data</td>
                      </tr>
                      <template v-else >
                        <tr v-for="(item, index) in leadNameList" :key="index">
                          <td class="text-center">{{index+1}}</td>
                          <td class="text-left">
                            <div class="d-flex flex-column">
                              <span class="text-body text-truncate fw-semibold" v-html="item.name"></span>
                              <span class="font-size-12 text-muted" v-html="item.email"></span>
                            </div>
                          </td>
                          <td class="text-right">
                            <b-form-checkbox
                                :id="'index-'+index"
                                class="mt-1"
                                v-model="item.batch_checked"
                                @change="leadItemChecked(item)"
                                >
                            </b-form-checkbox>
                            <!-- <button v-tooltip="'Send Email'" class="btn btn-outline-primary btn-sm" @click="sendEmailToLeads()"><span class="text-truncate"><i class="fa fa-envelope"></i></span></button> -->
                          </td>
                        </tr>
                      </template>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <template #modal-footer>
            <div class="w-100">
              <b-button
                variant="danger"
                size="sm"
                class="float-right"
                @click="$refs.leadListModal.hide()"
              >
                Close
              </b-button>
            </div>
          </template>
      </b-modal>

    </main-layout>
  </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import { BPagination, BDropdown, BDropdownItem, BSidebar, VBModal } from "bootstrap-vue";
import AddSurveyModal from './AddSurveyModal.vue';
import Treeselect from '@riophae/vue-treeselect'
import Swal from 'sweetalert2'
import Vue from "vue";
import vSelect from "vue-select";

Vue.component("v-select", vSelect);
import "vue-select/dist/vue-select.css";

export default {
  name: 'SurveyList',
  metaInfo: {
    titleTemplate: '%s | Survey List'
  },
  components: {
    MainLayout,
    BPagination,
    BDropdown,
    BDropdownItem,
    AddSurveyModal,
    Treeselect,
    BSidebar,
    VBModal
  },
  data() {
    return {
      listPagination:null,
      listData: null,
      showFilter: true,
      detailsItem: '',
      detailsEditMode: false,
      detailsEditItem: '',
      detailsEditItemIndex: '',
      surveyItem: '',
      editItem: '',
      searchItems: {
        survey_name: '',
      },
      // leadNameList: [],
      leadNameList: [],
      lead: {
        lead_id: []
      },
      leadNameError: '',
      defaultNull: '',
      leadSearch: {
        name: '',
        email: '',
      },
      checkAll: false,
      checkAllLead: false,
      mailBoxShow: false,
      mailContent: 'Thank you for being valued customer. Your opinion is very important to us and would like to get your feedback how we are doing. The information you provide will help us to improve our customer experience for you and entire application users. Please take 2 mins for oms application survey.'
    }
  },
  computed: {
    checkedEmailCount: function () {
      const filteredLeads = this.leadNameList.filter(item => item.batch_checked == true)
        return filteredLeads.length
    },
  },
  methods: {
    clearSearchData() {
      this.searchItems = {
        survey_name: '',
      }
      this.searchData()
    },
    searchData() {
      this.getListData();
    },
    getListData: async function () {
      let ref = this;
      let jq = ref.jq();
      try {
        ref.wait_me('.wait_me_list')
        const params = Object.assign({}, this.searchItems, { page: this.pagination.currentPage, per_page: this.pagination.perPage })
        let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_survey_list_data'), params);
        ref.listPagination=res.data.list;
        this.listData = res.data.list.data

        this.paginationData(res.data.list);

      } catch (error) {
        this.alert(ref.res_msg(error), 'error')
      }
      finally {
        ref.wait_me('.wait_me_list', 'hide')
      }
    },
    editData: function (item) {
      this.$refs.AddSurveyModal.setData(item)
    },
    openAddSurveyModal: function () {
      this.$refs.AddSurveyModal.setData()
    },
    deleteData: async function (item) {

      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: 'btn btn-primary',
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
          confirmButton: 'btn btn-primary ml-3',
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
      let jq = ref.jq();

      try {
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_company_survey_data'), { id: item.id });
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
    editSurveyData: function (item) {
      this.$refs.surveyDetailsModal.hide()
      this.$refs.AddSurveyModal.setData(item)
    },
    viewDetails: function (item) {
      this.detailsItem = item
      this.cancelDetailsEditData()
      this.$refs.surveyDetailsModal.show()
    },
    detailsEditData: function (item, index) {
      this.detailsEditMode = true
      this.detailsEditItem = item
      this.detailsEditItemIndex = index.toString()
    },
    cancelDetailsEditData: function () {
      this.detailsEditMode = false
      this.detailsEditItem = ''
      this.detailsEditItemIndex = ''
    },
    deleteSurveyDetailData: async function (item, index) {
      let ref = this;
      let jq = ref.jq();

      try {
        ref.wait_me('wait_me_details')
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_company_survey_detail_data'), { id: item.id });
        this.detailsItem.survey_details.splice(index, 1)
        this.getListData()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      } finally {
        ref.wait_me('wait_me_details', 'hide')
      }
    },
    updateSurveyDetailData: async function () {
        let ref = this;
        let jq = ref.jq();
        try {
            ref.wait_me('wait_me_details')
            let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_company_survey_detail_data'), this.detailsEditItem);
            this.cancelDetailsEditData()
            this.getListData()
        } catch (error) {
            this.alert(ref.err_msg(error), 'error')
        } finally {
          ref.wait_me('wait_me_details', 'hide')
        }
    },
    clearLeadSearch() {
      this.leadSearch = {
        name: '',
      }
      this.leadSearchData()
    },
    leadSearchData() {
      this.getLeadListData();
    },
    viewLeadList: function (item) {
      this.surveyItem = item
      this.$refs.leadListModal.show()
      this.getLeadListData()
    },
    getLeadListData: async function () {
      let ref = this;
      let jq = ref.jq();
      try {
        ref.wait_me('.wait_me_leadlist')
        let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_lead_name_list'), this.leadSearch);
        ref.leadNameList=res.data.list;

      } catch (error) {
        this.alert(ref.res_msg(error), 'error')
      }
      finally {
        ref.wait_me('.wait_me_leadlist', 'hide')
      }
    },
    leadItemChecked: async function (item) {
        item.batch_checked != item.batch_checked
    },
    checkAllleadItem: async function () {
        if (this.checkAllLead == true) {

          const filteredLeads = this.leadNameList.map(item => {
            item.batch_checked = true
            return Object.assign(item)
          })
          this.leadNameList = filteredLeads
          this.checkAllLead == false
        } else {

          const filteredLeads = this.leadNameList.map(item => {
            item.batch_checked = false
            return Object.assign(item)
          })
          this.leadNameList = filteredLeads
          this.checkAllLead == true
        }
        console.log('this.leadNameList', this.leadNameList)
    },
    sendEmailToLeads2: async function () {
      this.mailBoxShow = true

      const swalWithBootstrapButtons = Swal.mixin({
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger'
          },
          buttonsStyling: false
        })

        const mailContent = 'Thank you for being valued customer. Your opinion is very important to us and would like to get your feedback how we are doing. The information you provide will help us to improve our customer experience for you and entire application users. Please take 2 mins for oms application survey.'

        let level = 'Put mail content';
        let placeholder = 'Enter mail content';
        let html_input = '<div class="form-group"><label for="swal_input">'+ level +':</label><input id="swal_input" type="text" class="form-control" placeholder="'+placeholder+'"></div>';

        swalWithBootstrapButtons.fire({
          title: 'Are you sure to send mail those selected leads?',
          // text: "You won't be able to revert this!",
          html: html_input,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes',
          cancelButtonText: 'No',
          reverseButtons: true,
          customClass: {
            confirmButton: 'btn btn-primary ml-3',
            cancelButton: 'btn btn-danger'
          },
          preConfirm: () => {
              return [
                  document.getElementById('swal_input').value
              ]
          }
        }).then((result) => {
          if (result.isConfirmed) {
            this.sendEmailToLeadsConfirmed(result.value[0])
          }
        })
    },
    sendEmailToLeads: async function () {
      this.mailBoxShow = true
    },
    sendEmailToLeadsConfirmed: async function (swal_input) {
      let ref = this;
      let jq = ref.jq();

      try {
        ref.wait_me('.wait_me_send_mail')
        const params = {
          leadlist: this.leadNameList,
          company_survey_id: this.surveyItem.id,
          mailContent: swal_input
        }
        let res = await jq.post(ref.apiUrl('api/v1/client/ajax/send_survey_invitation_email'), params);
        Swal.fire({
          // position: 'top-end',
          icon: 'success',
          title: res.msg,
          showConfirmButton: false,
          timer: 1500
        })
        this.mailBoxShow = false
        this.getListData()
      } catch (err) {
        ref.alert(ref.err_msg(err), "error");
      }
      finally {
        ref.wait_me('.wait_me_send_mail', 'hide')
      }
    },
    viewSurveyParticipants (item) {
      this.$router.push(`/crm/survey/view/${this.hash_id(item.id)}`)
    },
  },
  created: function () {
    this.setup_urls()
    this.getListData()
  }
}
</script>
<style>
.page-item.active .page-link, .page-item.active .page-link:hover, .page-item.active .page-link:focus, .pagination li.active > a:not(.page-link), .pagination li.active > a:not(.page-link):hover, .pagination li.active > a:not(.page-link):focus {
    background-color: #2CA01C;
    border-color: #2CA01C;
    color: #fff;
    box-shadow: 0 0.125rem 0.25rem rgb(147 158 170 / 40%);
}
/* button */
.btn-primary{
    color:#fff;
    background-color: #35c322!important;
    border-color: #35c322!important;
    box-shadow:unset;
}
.shepherd-element .shepherd-button:not(:disabled).btn-primary:hover{
    color:#fff !important;
    background-color: #35c322!important;
    border-color: #35c322!important;
    box-shadow:unset;
}
.btn-check:focus+.shepherd-element .shepherd-button:not(:disabled).btn-primary,.shepherd-element .shepherd-button:not(:disabled).btn-primary:focus,.shepherd-element .shepherd-button:not(:disabled).btn-primary.focus{
    color:#fff;
    background-color: #35c322!important;
    border-color: #35c322!important;
    box-shadow:unset;
}
.btn-check:checked+.shepherd-element .shepherd-button:not(:disabled).btn-primary,.btn-check:active+.shepherd-element .shepherd-button:not(:disabled).btn-primary,.shepherd-element .shepherd-button:not(:disabled).btn-primary:active,.shepherd-element .shepherd-button:not(:disabled).btn-primary.active,.shepherd-element .shepherd-button:not(:disabled).btn-primary.show.dropdown-toggle,.show>.shepherd-element .shepherd-button:not(:disabled).btn-primary.dropdown-toggle{
    color:#fff !important;
    background-color: #35c322!important;
    border-color: #35c322!important;
}
.btn-check:checked+.shepherd-element .shepherd-button:not(:disabled).btn-primary:focus,.btn-check:active+.shepherd-element .shepherd-button:not(:disabled).btn-primary:focus,.shepherd-element .shepherd-button:not(:disabled).btn-primary:active:focus,.shepherd-element .shepherd-button:not(:disabled).btn-primary.active:focus,.shepherd-element .shepherd-button:not(:disabled).btn-primary.show.dropdown-toggle:focus,.show>.shepherd-element .shepherd-button:not(:disabled).btn-primary.dropdown-toggle:focus{
    box-shadow:unset;
}
.shepherd-element .shepherd-button:not(:disabled).btn-primary.disabled,.shepherd-element .shepherd-button:not(:disabled).btn-primary:disabled{
    color:#fff !important;
    background-color: #35c322!important;
    border-color: #35c322!important;
    box-shadow:unset;
}

/* button  */
/* treeselect */
.vue-treeselect--single .vue-treeselect__option--selected {
    background: #2CA01C!important;
    font-weight: 400!important;

}
.vue-treeselect__option--highlight {
    background: #2CA01C!important;
}
.vue-treeselect__option--highlight .vue-treeselect__label-container .vue-treeselect__label{
  color: white!important;
}
.vue-treeselect--single .vue-treeselect__option--selected .vue-treeselect__label-container .vue-treeselect__label{
  color: white!important;
}
/* treeselect */
label.vue-treeselect__label {
  color: black;
}
.text-body {
    color: rgb(65, 65, 65)!important;
    font-size: 12px !important;
}
.vue-treeselect__control {
    padding: 3px !important;
}
.vs__dropdown-toggle {
  height: 27px !important;
}
.vs__selected {
  margin: 1px 2px !important;
  padding: 0px 9px !important;
  font-size: 12px !important;
  height: 23px !important;
}
.vs__search {
  color: #ababab !important;
  font-size: 12px !important;
}
.table > tbody > tr > td {
    padding: 5px 10px !important;
}
.table > thead > tr > th {
    padding: 5px 10px !important;
}
</style>
