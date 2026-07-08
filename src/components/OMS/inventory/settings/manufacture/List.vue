<template>
    <section class="wait_me">
        <main-layout>
            <div class="col-md-12 breadcrumb-wrapper mb-3">
                <span class="text-secondary text-bold-600">Inventory<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-secondary text-bold-600">Settings<i class='bx bxs-right-arrow-alt'></i></span>
                <span class="text-dark">Manufacturer</span>
            </div>
            <div class="card">
                <div class="row">
                <div class="col-md-6">
                    <h5 class="card-header pb-0">Manufacturer</h5>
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
                        <th>Status</th>
                        <th class="text-center">Actions</th>
                    </tr>
                    </thead>
                    <tbody class="table-border-bottom-0">
                        <tr>
                            <td>1</td>
                            <td>KG</td>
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
                            <td>Pound</td>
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
            <div class="col-md-6">
                <div class="form-group">
                <label class="form-label" for="name">Name <span class="text-danger">*</span></label>
                <input type="text" placeholder="Enter Name" id="name"
                    class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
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
            <div class="row mt-1">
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
import MainLayout from '../../../Partials/MainLayout.vue';
export default {
    name: 'inventorySettingsManufactureList',
    metaInfo: {
        titleTemplate: '%s | Category List'
    },
    props: [],
    components: {
        MainLayout
    },
    data() {
        return {
           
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
</style>
