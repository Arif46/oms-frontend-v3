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
    name: 'AddOrUpdateLeadProduct',
    props: [],
    metaInfo: {
        titleTemplate: '%s | Add Or Update Lead Products'
    },
    components: {
        Treeselect
    },
    data() {
        return {
            leadDropdownList: [],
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
        resetData() {
            this.leadProduct = {
                id: '',
                name: '',
                lead_id: null,
                service_id: null,
                status_id: null,
            }
        },
        addLeadAddOrUpdateModal(leadDetails) {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
            this.leadProduct.lead_id = leadDetails.id
        },
        hideAddOrUpdateModal() {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.hide()
        },
        editData(item) {
            this.resetData()
            this.$refs.leadAddOrUpdateModal.show()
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
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_lead_product_data'), this.leadProduct);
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
        reloadRelatedData: function () {
            this.$emit('reloadRelatedData')
        }
    },
    created: function () {
        this.setup_urls();
        // this.getLeadListData()
    },
    mounted: function () {
    }
}
</script>
<style scoped>

</style>
