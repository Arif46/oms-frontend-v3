<template>
    <section class="">
        <main-layout>

            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">CMR<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Lead Products</span>
            </div>

            <div class="card mb-3">
                <div class="card-body">
                    <div class="form-row mt-1">
                        <div class="col-md-2 col-sm-6">
                            <treeselect v-model="search.lead_id" :options="leadDropdownList"
                                placeholder="Select Lead" autocomplete="off" />
                        </div>
                        <div class="col-md-2 col-sm-6">
                            <treeselect v-model="search.service_id" :options="serviceDropdownList"
                                placeholder="Select Service" autocomplete="off" />
                        </div>
                        <div class="col-md-2 col-sm-6">
                            <treeselect v-model="search.status_id" :options="productOfferStatusList"
                                placeholder="Select Offer Status" autocomplete="off" />
                        </div>
                        <div class="col-md-2 col-sm-6">
                            <div class="form-row">
                                <div class="col-md-6">
                                    <button class="btn btn-label-secondary btn-block btn-sm" @click="searchData()"><i
                                            class="fa fa-search"></i>
                                        Search</button>
                                </div>
                                <div class="col-md-6">
                                    <button class="btn btn-outline-danger btn-block btn-sm"
                                        @click="clearSearchData()">Clear</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="row">
                    <div class="col-md-6">
                        <h5 class="card-header pb-0">Lead Product List</h5>
                        <span class="badge rounded-pill bg-label-primary ml-4 mt-2 mb-2 hand">Total - {{ totalRowCount
                        }}</span>
                    </div>
                    <div class="col-md-6 card-body text-right">
                        <button class="btn btn-label-secondary btn-sm" @click="openAddOrUpdateModal()">
                            <i class="fa fa-plus"></i>
                            Add Lead
                        </button>
                    </div>
                </div>
                <div class="text-nowrap wait_me_list_data">
                    <table class="table">
                        <thead class="table-light">
                            <tr>
                                <th>SL.</th>
                                <th>Lead</th>
                                <th>Service</th>
                                <th>Offer Status</th>
                                <th class="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="table-border-bottom-0" v-if="listData && listData.length > 0">
                            <tr v-for="(item, index) in listData" :key="index">
                                <td>{{ index + 1 }}</td>
                                <td><span v-if="item.lead" v-html="item.lead.name"></span></td>
                                <td>
                                    <span v-if="item.service" v-html="item.service.name"></span>
                                </td>
                                <td>
                                    <span v-if="item.status" v-html="item.status.name"
                                        :class="`badge rounded-pill bg-label-${item.status.color_name}`"></span>
                                </td>
                                <td class="text-center">
                                    <b-dropdown size="sm" variant="link" class="text-dark"
                                        toggle-class="text-decoration-none" no-caret>
                                        <template #button-content>
                                            <span><i class="fa fa-ellipsis-v text-dark" aria-hidden="true"></i></span>
                                        </template>
                                        <b-dropdown-item href="javascript:void(0)" @click="editData(item)">
                                            <i class="fa fa-pencil text-info mr-50"></i> Edit
                                        </b-dropdown-item>
                                        <b-dropdown-item title="Delete" href="javascript:void(0)"
                                            @click="deleteData(item)">
                                            <i class="fa fa-trash text-danger mr-50"></i> Delete
                                        </b-dropdown-item>
                                    </b-dropdown>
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

                    <b-pagination class="mt-1 mr-1" size="sm" align="right" v-model="pagination.currentPage" pills
                        :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
                    </b-pagination>
                </div>
            </div>

            <add-or-update-page ref="addOrUpdateComponent"
                :leadDropdownList="leadDropdownList"
                :productOfferStatusList="productOfferStatusList"
                v-on:getListData="getListData"/>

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
import AddOrUpdatePage from './AddOrUpdatePage.vue';

export default {
    name: 'LeadProductList',
    metaInfo: {
        titleTemplate: '%s | Lead Products'
    },
    components: {
        MainLayout,
        Treeselect,
        BFormCheckbox,
        AddOrUpdatePage
    },
    data() {
        return {
            leadItem: null,
            listData: null,
            showFilter: true,
            totalRowCount: '',
            leadDetails: '',
            leadDropdownList: [],
            search: {
                active: null,
                lead_id: null,
                service_id: null,
                status_id: null,
            },
        }
    },
    computed: {
        productOfferStatusList: function () {
            const productOfferStatuses = this.getStatuseByGroupCode('product_offer_statuses')
            if (productOfferStatuses && productOfferStatuses.length) {
                return productOfferStatuses.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                    }
                })
            } else {
                return []
            }
        },
    },
    methods: {
        searchData() {
            this.getListData();
        },
        clearSearchData() {
            this.search = {
                name: '',
                active: null,
                company_type_id: null,
                website: '',
                priority_status_id: null,
                client_status_id: null,
            }
            this.getListData();
        },
        openAddOrUpdateModal() {
            this.$refs.addOrUpdateComponent.addLeadAddOrUpdateModal()
        },
        hideAddOrUpdateModal() {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.hide()
        },
        editData(item) {
            this.$refs.addOrUpdateComponent.editData(item)
        },
        getLeadListData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {

                let res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_lead_list"));

                this.leadDropdownList = res.data.data

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }

        },
        getListData: async function () {

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/get_lead_product_list_with_pagination");
            let jq = ref.jq();

            try {

                ref.wait_me('.wait_me_list_data')
                const params = Object.assign(this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage })
                let res = await jq.get(url, params);
                this.totalRowCount = res.data.totalRowCount
                this.listData = res.data.data.data
                this.paginationData(res.data.data)

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                ref.wait_me('.wait_me_list_data', 'hide')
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
            let url = ref.apiUrl('api/v1/client/ajax/delete_lead_product_data');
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
        this.getLeadListData();
        this.getListData();
    }
}
</script>
<style scoped>

</style>
  