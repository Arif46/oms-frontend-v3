<template>
    <b-modal ref="leadAddOrUpdateModal" size="lg" hide-footer>
        <template #modal-title>
            <span class="text-primary">{{ leadAccountManager.id ? 'Update' : 'Assign a ' }} Lead Account Manager</span>
        </template>

        <div class="row">
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label">Assign Account Manager <span class="text-danger">*</span></label>
                    <treeselect v-model="leadAccountManager.user_id" :options="employeeDropdownList"
                        placeholder="Select Account Manager" />
                </div>
            </div>
        </div>

        <div class="row mt-1">
            <div class="col text-right">
                <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.leadAddOrUpdateModal.hide()">Cancel</button>
                <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-if="leadAccountManager.id"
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
    name: 'AssignAccountManager',
    props: [],
    metaInfo: {
        titleTemplate: '%s | Assign Account Manager'
    },
    components: {
        Treeselect
    },
    data() {
        return {
            employeeDropdownList: [],
            leadAccountManager: {
                id: '',
                lead_id: '',
                user_id: null,
                is_primary: null,
                active: null,
                status_id: null,
            },
        }
    },
    computed: {
    },
    methods: {
        resetData() {
            this.leadAccountManager = {
                id: '',
                lead_id: '',
                user_id: null,
                is_primary: null,
                active: null,
                status_id: null,
            }
        },
        addLeadAddOrUpdateModal(leadDetails) {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
            this.leadAccountManager.lead_id = leadDetails.id
        },
        hideAddOrUpdateModal() {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.hide()
        },
        editData(item) {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
            this.leadAccountManager = JSON.parse(JSON.stringify(item))
        },
        storeData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_lead_account_manager_data'), this.leadAccountManager);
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
        updatedData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_lead_account_manager_data'), this.leadAccountManager);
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
        getLeadAccountManagerList: async function () {
            const ref = this
            const jq = ref.jq()

            try {
                const res = await jq.get(ref.apiUrl("api/v1/client/ajax/get_employee_user_list"))
                if (res.data.data && res.data.data.length) {
                    this.employeeDropdownList = res.data.data.map(item => {
                        item.label = `${item.first_name} ${item.last_name}`
                        return Object.assign(item)
                    })
                }

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
        },
        reloadRelatedData: function () {
            this.$emit('reloadRelatedData')
        }
    },
    created: function () {
        this.setup_urls();
        this.getLeadAccountManagerList()
    },
    mounted: function () {
    }
}
</script>
<style scoped>

</style>
  