<template>
    <b-modal ref="gradedAddOrUpdateModal" size="md" hide-footer>
        <template #modal-title>
            <span class="text-dark">{{ grade.id ? 'Update' : 'Add New' }} Grade</span>
        </template>

        <div class="row">
            <div class="col-md-12">
                <div class="form-group">
                    <label class="form-label" for="name">Name <span class="text-danger">*</span></label>
                    <input type="text" v-model="grade.name" placeholder="Enter Grade Name" id="name"
                        class="form-control" />
                </div>
            </div>
        </div>

        <div class="row mt-1">
            <div class="col text-right">
                <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                    v-on:click="$refs.gradedAddOrUpdateModal.hide()">Cancel</button>
                <button type="button" class="btn btn-primary btn-sm waves-effect waves-float waves-light" v-if="grade.id"
                    v-on:click="updatedData()">Update</button>
                <button type="button" class="btn btn-primary btn-sm waves-effect waves-float waves-light" v-else
                    v-on:click="storeData()">Save</button>
            </div>
        </div>
    </b-modal>
</template>
<script>
import Treeselect from '@riophae/vue-treeselect'
import Swal from 'sweetalert2'

export default {
    name: 'AddOrUpdateGrade',
    metaInfo: {
        titleTemplate: '%s | Add Or Update Grade'
    },
    components: {
        Treeselect
    },
    data() {
        return {
            grade: {
                id: '',
                name: ''
            },
        }
    },
    computed: {
    },
    methods: {
        resetData() {
            this.grade = {
                id: '',
                name: ''
            }
        },
        addGradeAddOrUpdateModal() {
            this.resetData()
            this.$refs.gradedAddOrUpdateModal.show()
        },
        hideGradeAddOrUpdateModal() {
            this.resetData()
            this.$refs.gradedAddOrUpdateModal.hide()
        },
        editData(item) {
            this.addGradeAddOrUpdateModal()
            this.grade = JSON.parse(JSON.stringify(item))
        },
        storeData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_grade_data'), this.grade);
                this.$refs.gradedAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

                this.getGradeListData()
                this.hideGradeAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        updatedData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_grade_data'), this.grade);
                this.$refs.gradedAddOrUpdateModal.hide()
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.getGradeListData()
                this.hideGradeAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        getGradeListData: function () {
            this.$emit('getGradeListData')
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
