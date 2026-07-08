<template>
    <section class="wait_me">
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">Inventory<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Quotation</span>
            </div>



            <div class="card">
                <div class="row">
                <div class="col-md-6">
                    <h5 class="card-header pb-0">Quotations</h5>
                    <span class="badge rounded-pill bg-label-primary ml-4 mt-2 mb-2 hand">Total - 2</span>
                </div>
                <div class="col-md-6 card-body text-right">
                    <router-link class="btn btn-label-secondary" to="/inventory/add-quotation">
                    <i class="fa fa-plus"></i>
                    Add New
                    </router-link>
                </div>
                </div>
                <div class="text-nowrap wait_me_list_data">
                <table class="table">
                    <thead>
                    <tr>
                        <th>SL.</th>
                        <th><i class="bx bx-trending-up"></i></th>
                        <th>Client</th>
                        <th>Total</th>
                        <th>Issued Date</th>
                        <th>Balance</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody class="table-border-bottom-0">
                        <tr class="odd">
                            <td class="control" tabindex="0" style="display: none;"></td>
                            <td class="sorting_1"><a href="app-invoice-preview.html">#5089</a></td>
                            <td><span data-bs-toggle="tooltip" data-bs-html="true" aria-label="<span>Sent<br> Balance: 0<br> Due Date: 05/09/2020</span>"><span class="badge badge-center rounded-pill bg-label-secondary w-px-30 h-px-30"><i class="bx bx-paper-plane bx-xs"></i></span></span></td>
                            <td>
                                <div class="d-flex justify-content-start align-items-center">
                                    <div class="avatar-wrapper">
                                        <div class="avatar avatar-sm me-2"><span class="avatar-initial rounded-circle bg-label-warning">JK</span></div>
                                    </div>
                                    <div class="d-flex flex-column"><a href="pages-profile-user.html" class="text-body text-truncate fw-semibold">Jamal Kerrod</a><small class="text-truncate text-muted">Software Development</small></div>
                                </div>
                            </td>
                            <td><span class="d-none">3077</span>3077</td>
                            <td><span class="d-none">20200509</span>09 May 2020</td>
                            <td><span class="badge bg-label-success"> Paid </span></td>
                            <td>
                                <div class="d-flex align-items-center">
                                    <router-link to="/inventory/create-invoice" v-tooltip="'Create Invoice'"><i class='bx bx-list-check'></i></router-link>
                                </div>
                            </td>
                        </tr>
                        <tr class="even">
                            <td class="  control" tabindex="0" style="display: none;"></td>
                            <td class="sorting_1"><a href="app-invoice-preview.html">#5041</a></td>
                            <td><span data-bs-toggle="tooltip" data-bs-html="true" aria-label="<span>Sent<br> Balance: 0<br> Due Date: 11/19/2020</span>"><span class="badge badge-center rounded-pill bg-label-secondary w-px-30 h-px-30"><i class="bx bx-paper-plane bx-xs"></i></span></span></td>
                            <td>
                                <div class="d-flex justify-content-start align-items-center">
                                    <div class="avatar-wrapper">
                                        <div class="avatar avatar-sm me-2"><img src="https://www.transparentpng.com/download/box/box-cardboard-cube-graphic-png-transparent-P3kNva.png" alt="Avatar" class="rounded-circle"></div>
                                    </div>
                                    <div class="d-flex flex-column"><a href="pages-profile-user.html" class="text-body text-truncate fw-semibold">Shamus Tuttle</a><small class="text-truncate text-muted">Software Development</small></div>
                                </div>
                            </td>
                            <td><span class="d-none">2230</span>2230</td>
                            <td><span class="d-none">20201119</span>19 Nov 2020</td>
                            <td><span class="badge bg-label-success"> Paid </span></td>
                            <td>
                                <div class="d-flex align-items-center">
                                    <router-link to="/inventory/create-invoice" v-tooltip="'Create Invoice'"><i class='bx bx-list-check'></i></router-link>
                                </div>
                            </td>
                        </tr>
                        <tr class="odd">
                            <td class="  control" tabindex="0" style="display: none;"></td>
                            <td class="sorting_1"><a href="app-invoice-preview.html">#5027</a></td>
                            <td><span data-bs-toggle="tooltip" data-bs-html="true" aria-label="<span>Partial Payment<br> Balance: 0<br> Due Date: 09/25/2020</span>"><span class="badge badge-center rounded-pill bg-label-success w-px-30 h-px-30"><i class="bx bx-adjust bx-xs"></i></span></span></td>
                            <td>
                                <div class="d-flex justify-content-start align-items-center">
                                    <div class="avatar-wrapper">
                                        <div class="avatar avatar-sm me-2"><img src="https://www.transparentpng.com/download/box/box-cardboard-cube-graphic-png-transparent-P3kNva.png" alt="Avatar" class="rounded-circle"></div>
                                    </div>
                                    <div class="d-flex flex-column"><a href="pages-profile-user.html" class="text-body text-truncate fw-semibold">Devonne Wallbridge</a><small class="text-truncate text-muted">Software Development</small></div>
                                </div>
                            </td>
                            <td><span class="d-none">2787</span>2787</td>
                            <td><span class="d-none">20200925</span>25 Sep 2020</td>
                            <td><span class="badge bg-label-success"> Paid </span></td>
                            <td>
                                <div class="d-flex align-items-center">
                                    <router-link to="/inventory/create-invoice" v-tooltip="'Create Invoice'"><i class='bx bx-list-check'></i></router-link>
                                </div>
                            </td>
                        </tr>
                        <tr class="even">
                            <td class="  control" tabindex="0" style="display: none;"></td>
                            <td class="sorting_1"><a href="app-invoice-preview.html">#5024</a></td>
                            <td><span data-bs-toggle="tooltip" data-bs-html="true" aria-label="<span>Partial Payment<br> Balance: -$202<br> Due Date: 08/02/2020</span>"><span class="badge badge-center rounded-pill bg-label-success w-px-30 h-px-30"><i class="bx bx-adjust bx-xs"></i></span></span></td>
                            <td>
                                <div class="d-flex justify-content-start align-items-center">
                                    <div class="avatar-wrapper">
                                        <div class="avatar avatar-sm me-2"><img src="https://www.transparentpng.com/download/box/box-cardboard-cube-graphic-png-transparent-P3kNva.png" alt="Avatar" class="rounded-circle"></div>
                                    </div>
                                    <div class="d-flex flex-column"><a href="pages-profile-user.html" class="text-body text-truncate fw-semibold">Ariella Filippyev</a><small class="text-truncate text-muted">Unlimited Extended License</small></div>
                                </div>
                            </td>
                            <td><span class="d-none">5285</span>5285</td>
                            <td><span class="d-none">20200802</span>02 Aug 2020</td>
                            <td><span class="d-none">202</span>202</td>
                            <td>
                                <div class="d-flex align-items-center">
                                    <router-link to="/inventory/create-invoice" v-tooltip="'Create Invoice'"><i class='bx bx-list-check'></i></router-link>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>

                </div>
            </div>
        </main-layout>


        <b-modal ref="designationAddOrUpdateModal" centered hide-footer>
            <template #modal-title>
                <span class="text-primary">Add New</span>
            </template>

            <div class="row">
 
                <div class="col-md-12">
                    <div class="form-group">
                    <label class="form-label" for="name">Name <span class="text-danger">*</span></label>
                    <input type="text" placeholder="Enter Name" id="name"
                        class="form-control" />
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="form-group">
                    <label class="form-label" for="name">Price <span class="text-danger">*</span></label>
                    <input type="text" placeholder="Enter Price" id="name"
                        class="form-control" />
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="form-group">
                        <label for="select2Dark" class="form-label">Category <span class="text-danger">*</span></label>
                        <div class="select2-dark">
                            <select id="select2Dark" class="select2 form-select">
                                <option value="0" selected>Select Category</option>
                                <option value="2">Active</option>
                                <option value="3">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="form-group">
                        <label for="select2Dark" class="form-label">Brand <span class="text-danger">*</span></label>
                        <div class="select2-dark">
                            <select id="select2Dark" class="select2 form-select">
                                <option value="0" selected>Select Brand</option>
                                <option value="2">Active</option>
                                <option value="3">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="form-group">
                        <label for="select2Dark" class="form-label">Unit <span class="text-danger">*</span></label>
                        <div class="select2-dark">
                            <select id="select2Dark" class="select2 form-select">
                                <option value="0" selected>Select Unit</option>
                                <option value="2">Active</option>
                                <option value="3">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="form-group">
                        <label for="select2Dark" class="form-label">Manufacture <span class="text-danger">*</span></label>
                        <div class="select2-dark">
                            <select id="select2Dark" class="select2 form-select">
                                <option value="0" selected>Select Manufacture</option>
                                <option value="2">Active</option>
                                <option value="3">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="form-group">
                        <label for="select2Dark" class="form-label">Origin <span class="text-danger">*</span></label>
                        <div class="select2-dark">
                            <select id="select2Dark" class="select2 form-select">
                                <option value="0" selected>Select Origin</option>
                                <option value="2">Active</option>
                                <option value="3">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="col-md-12">
                    <div class="form-group">
                        <label for="select2Dark" class="form-label">Status <span class="text-danger">*</span></label>
                        <div class="select2-dark">
                            <select id="select2Dark" class="select2 form-select">
                                <option value="0" selected>Select Status</option>
                                <option value="2">Active</option>
                                <option value="3">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="col-md-12">

                    <div class="form-group">
                        <label for="select2Dark" class="form-label">Image </label>
                        <vue-dropzone ref="myVueDropzone" id="dropzone" :options="dropzoneOptions"></vue-dropzone>
                    </div>
                    
                </div>
  
            </div>
            <div class="row mt-3">
                <div class="col text-right">
                    <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.designationAddOrUpdateModal.hide()">Cancel</button>
                    <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light"
                    v-on:click="storeData()">Save</button>
                </div>
            </div>
        </b-modal>
    </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
import vue2Dropzone from 'vue2-dropzone';
import 'vue2-dropzone/dist/vue2Dropzone.min.css';
export default {
    name: 'inventoryProductList',
    metaInfo: {
        titleTemplate: '%s | Category List'
    },
    props: [],
    components: {
        MainLayout,
        vueDropzone: vue2Dropzone,
    },
    data() {
        return {
            dropzoneOptions: {
                url: '#',
                thumbnailWidth: 150,
                maxFilesize: 0.5,
                headers: { "My-Awesome-Header": "header value" }
            }
        }
    },
    computed: {
    },
    methods: {
        addDesignationAddOrUpdateModal() {
            this.$refs.designationAddOrUpdateModal.show()
        }
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
        if (this.$route.params.id) {
            this.getLeadById(this.hash_id(this.$route.params.id, false)[0])
        }
    },
}
</script>

<style scoped>

input.form-control {
    padding: 0 0 0 12px !important;
    font-size: 0.8rem !important;
    height: 37px !important;
    line-height: 2 !important;
}
.vue-dropzone {
    border: 1px solid #d4d8dd;
    font-family: Arial,sans-serif;
    letter-spacing: .2px;
    color: #677788;
    transition: .2s linear;
    border-radius: 0.25rem;
}
.dropzone {
    min-height: unset;
}
.bx-list-check {
    vertical-align: middle;
    font-size: 2.15rem;
    line-height: 1;
}
</style>
