<template>
    <b-modal ref="leadAddOrUpdateModal" size="lg" hide-footer>
        <template #modal-title>
            <span class="text-primary">{{ lead.id ? 'Update' : 'Add New' }} Key Contact Info</span>
        </template>

        <div class="row">
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="first_name">First Name <span class="text-danger">*</span></label>
                    <input type="text" v-model="lead.first_name" placeholder="Enter Lead First Name" id="first_name"
                        class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="last_name">Last Name <span class="text-danger">*</span></label>
                    <input type="text" v-model="lead.last_name" placeholder="Enter Lead Last Name" id="last_name"
                        class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label">Company Type <span class="text-danger">*</span></label>
                    <treeselect v-model="lead.company_type_id" :options="companyTypes"
                        placeholder="Select Company Type" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="website">Website</label>
                    <input type="url" v-model="lead.website" placeholder="Enter website url" id="website"
                        class="form-control" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label">Priority Status <span class="text-danger">*</span></label>
                    <treeselect v-model="lead.priority_status_id" :options="priorityStatusList"
                        placeholder="Select Priority Status" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label">Client Status <span class="text-danger">*</span></label>
                    <treeselect v-model="lead.client_status_id" :options="clientStatusList"
                        placeholder="Select Client Status" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="source">Source</label>
                    <input type="text" v-model="lead.source" placeholder="Enter source" id="source"
                        class="form-control" />
                </div>
            </div>
        </div>

        <div class="row mt-1">
            <div class="col text-right">
                <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.leadAddOrUpdateModal.hide()">Cancel</button>
                <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-if="lead.id"
                    v-on:click="updatedData()">Update</button>
                <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-else
                    v-on:click="storeData()">Save</button>
            </div>
        </div>
    </b-modal>
</template>
<script>
import Treeselect from '@riophae/vue-treeselect'
import Swal from 'sweetalert2'

export default {
    name: 'UpdateOnlyLeadInfo',
    // props: ['leadDetails'],
    metaInfo: {
        titleTemplate: '%s | Update Lead Info'
    },
    components: {
        Treeselect
    },
    data() {
        return {
            lead: {
                id: '',
                first_name: '',
                last_name: '',
                company_type_id: null,
                website: '',
                priority_status_id: null,
                client_status_id: null,
                source: null,
            },
        }
    },
    computed: {
        companyTypes: function () {
            return this.dropdownList.companyTypes
        },
        priorityStatusList: function () {
            const priorityStatuses = this.getStatuseByGroupCode('priority_statuses')
            if (priorityStatuses && priorityStatuses.length) {
                return priorityStatuses.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                    }
                })
            } else {
                return []
            }
        },
        clientStatusList: function () {
            const clientStatuses = this.getStatuseByGroupCode('client_statuses')
            if (clientStatuses && clientStatuses.length) {
                return clientStatuses.map(item => {
                    return {
                        id: item.id,
                        label: item.name,
                    }
                })
            } else {
                return []
            }
        }
    },
    methods: {
        resetData() {
            this.lead = {
                id: '',
                name: '',
                company_type_id: null,
                website: '',
                priority_status_id: null,
                client_status_id: null,
                source: null,
            }
        },
        hideAddOrUpdateModal() {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.hide()
        },
        editData(item) {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
            this.lead = JSON.parse(JSON.stringify(item))
        },
        updatedData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_only_lead_data'), this.lead);
                this.$refs.leadAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.reloadRelatedData()
                this.hideAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        reloadRelatedData: function () {
            this.$emit('reloadRelatedData')
        }
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
    }
}
</script>
<style scoped>

</style>
  