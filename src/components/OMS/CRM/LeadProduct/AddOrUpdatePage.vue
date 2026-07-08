<template>
    <b-modal ref="leadAddOrUpdateModal" size="lg" hide-footer>
        <template #modal-title>
            <span class="text-primary">{{ leadProduct.id ? 'Update' : 'Add New' }} Lead Product</span>
        </template>

        <div class="row">
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label">Service <span class="text-danger">*</span></label>
                    <treeselect v-model="leadProduct.service_id" :options="serviceDropdownList"
                        placeholder="Select Service" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label">Offer Status <span class="text-danger">*</span></label>
                    <treeselect v-model="leadProduct.status_id" :options="productOfferStatusList"
                        placeholder="Select Offer Status" />
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-group">
                    <label class="form-label">Lead <span class="text-danger">*</span></label>
                    <treeselect v-model="leadProduct.lead_id" :options="leadDropdownList"
                        placeholder="Select Lead" />
                </div>
            </div>
        </div>

        <div class="row mt-1">
            <div class="col text-right">
                <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.leadAddOrUpdateModal.hide()">Cancel</button>
                <button type="button" class="btn btn-success btn-sm waves-effect waves-float waves-light" v-if="leadProduct.id"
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
    name: 'AddOrUpdatePage',
    props: ['leadDropdownList', 'productOfferStatusList'],
    metaInfo: {
        titleTemplate: '%s | Add Or Update Lead Products'
    },
    components: {
        Treeselect
    },
    data() {
        return {
            leadProduct: {
                id: '',
                name: '',
                lead_id: null,
                service_id: null,
                status_id: null,
            },
        }
    },
    computed: {
    },
    methods: {
        resetData() {
            this.leadProduct = {
                id: '',
                name: '',
                lead_id: null,
                service_id: null,
                status_id: null,
            }
        },
        addLeadAddOrUpdateModal() {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
        },
        hideAddOrUpdateModal() {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.hide()
        },
        editData(item) {
            this.addLeadAddOrUpdateModal()
            this.leadProduct = JSON.parse(JSON.stringify(item))
        },
        storeData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_lead_product_data'), this.leadProduct);
                this.$refs.leadAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

                this.getListData()
                this.hideAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        updatedData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_lead_product_data'), this.leadProduct);
                this.$refs.leadAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.getListData()
                this.hideAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        getListData: function () {
            this.$emit('getListData')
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
  