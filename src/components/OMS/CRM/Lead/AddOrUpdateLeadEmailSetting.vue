<template>
    <b-modal ref="leadAddOrUpdateModal" centered size="lg" hide-footer>
        <template #modal-title>
            <span class="text-primary">{{ leadEmailSetting.id ? 'Update' : 'Add New' }} Email Settings</span>
        </template>

        <!-- <div class="row">
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label" for="email">Email <span class="text-danger">*</span></label>
                    <input type="email" v-model="leadEmailSetting.email" id="email" class="form-control" placeholder="Enter email" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label">Select Email Type <span class="text-danger">*</span></label>
                    <b-form-radio-group
                    v-model="leadEmailSetting.email_type"
                    :options="leadEmailSettingsOptions"
                    ></b-form-radio-group>
                </div>
            </div>
        </div> -->

        <div class="row">
            <div class="col-md-12">
                <table class="table">
                    <tr class="table-active">
                        <th class="">Email <span class="text-danger p-0">*</span></th>
                        <th>Invoicing</th>
                        <th>Administrative</th>
                    </tr>
                    <tr>
                        <td class="m-0 p-0">
                            <input type="email" v-model="leadEmailSetting.email" id="email" class="form-control mt-2" placeholder="Enter email" />
                        </td>
                        <td class="m-0 p-0">
                            <b-form-checkbox v-model="leadEmailSetting.invoicing" class="ml-4">Yes</b-form-checkbox>
                        </td>
                        <td class="m-0 p-0">
                            <b-form-checkbox v-model="leadEmailSetting.administrative" class="ml-4">Yes</b-form-checkbox>
                        </td>
                    </tr>
                </table>
            </div>
        </div>

        <div class="row mt-1">
            <div class="col text-right">
                <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.leadAddOrUpdateModal.hide()">Cancel</button>
                <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-if="leadEmailSetting.id"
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
    name: 'AddOrUpdateLeadEmailSetting',
    props: [],
    metaInfo: {
        titleTemplate: '%s | Add Or Update Email Settings'
    },
    components: {
        Treeselect
    },
    data() {
        return {
            leadDropdownList: [],
            leadEmailSettingsOptions: [
                { value: 'invoicing', text: 'Invoicing' },
                { value: 'administrative', text: 'Administrative' },
            ],
            leadEmailSetting: {
                id: '',
                lead_id: '',
                invoicing: '',
                administrative: '',
                email_type: '',
                email: '',
            },
        }
    },
    computed: {
    },
    methods: {
        resetData() {
            this.leadEmailSetting = {
                id: '',
                lead_id: '',
                invoicing: '',
                administrative: '',
                email_type: '',
                email: '',
            }
        },
        addLeadAddOrUpdateModal(leadDetails) {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
            this.leadEmailSetting.lead_id = leadDetails.id
        },
        hideAddOrUpdateModal() {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.hide()
        },
        editData(item) {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
            this.leadEmailSetting = JSON.parse(JSON.stringify(item))
        },
        saveLeadEmail(leadEmailSettingItem) {
            this.resetData()
            this.leadEmailSetting = leadEmailSettingItem
            this.storeData()
        },
        storeData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_lead_email_setting_data'), this.leadEmailSetting);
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
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_lead_email_setting_data'), this.leadEmailSetting);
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
