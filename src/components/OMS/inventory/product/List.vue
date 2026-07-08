<template>
    <section class="wait_me">
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">Inventory<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Product</span>
            </div>
            <div class="card">
                <div class="row">
                <div class="col-md-6">
                    <h5 class="card-header pb-0">Product</h5>
                    <span class="badge rounded-pill bg-label-primary ml-4 mt-2 mb-2 hand">Total - 2</span>
                </div>
                <div class="col-md-6 card-body text-right">
                    <button class="btn btn-label-secondary" @click="addDesignationAddOrUpdateModal()">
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
                        <th>Price</th>
                        <th>Category</th>
                        <th>Brand</th>
                        <th>Unit</th>
                        <th>Manufacture</th>
                        <th>Origin</th>
                        <th>Status</th>
                        <th class="text-center">Actions</th>
                    </tr>
                    </thead>
                    <tbody class="table-border-bottom-0">
                        <tr>
                            <td>1</td>
                            <td>
                                <div class="d-flex justify-content-start align-items-center user-name">
                                    <div class="avatar-wrapper">
                                        <div class="avatar me-2"><span class="avatar-initial rounded-circle bg-label-warning">GG</span></div>
                                    </div>
                                    <div class="d-flex flex-column"><span class="emp_name text-truncate">Glyn Giacoppo</span><small class="emp_post text-truncate text-muted">Software Test Engineer</small></div>
                                </div>
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                <span class="badge bg-label-primary me-1">Active</span>
                            </td>
                            <td class="text-center">
                            <button @click="editData(item)" class="btn btn-primary btn-sm me-2"><i class="fa fa-pencil mr-50"></i>
                                Edit</button>
                            <button @click="deleteData(item)" class="btn btn-danger btn-sm"><i class="fa fa-trash mr-50"></i>
                                Delete</button> 
                            </td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>
                                <div class="d-flex justify-content-start align-items-center user-name">
                                    <div class="avatar-wrapper">
                                        <div class="avatar me-2"><img src="https://www.transparentpng.com/download/box/box-cardboard-cube-graphic-png-transparent-P3kNva.png" alt="Avatar" class="rounded-circle"></div>
                                    </div>
                                    <div class="d-flex flex-column"><span class="emp_name text-truncate">Evangelina Carnock</span><small class="emp_post text-truncate text-muted">Cost Accountant</small></div>
                                </div>
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                -
                            </td>
                            <td>
                                <span class="badge bg-label-primary me-1">Active</span>
                            </td>
                            <td class="text-center">
                            <button @click="editData(item)" class="btn btn-primary btn-sm me-2"><i class="fa fa-pencil mr-50"></i>
                                Edit</button>
                            <button @click="deleteData(item)" class="btn btn-danger btn-sm"><i class="fa fa-trash mr-50"></i>
                                Delete</button>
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
                        <label for="select2Dark" class="form-label">Manufacturer <span class="text-danger">*</span></label>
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
</style>
